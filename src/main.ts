import * as L from 'leaflet'
import leafletStyle from 'leaflet/dist/leaflet.css?inline'
import type { Feature, Polygon, Position } from 'geojson'
import { lookup, lookupLink } from './lookup.ts'
import type { Found, Shapes, Source } from './lookup.ts'

export * from './lookup.ts'
export * from './disclaimer.ts'
export type Env = Pick<typeof globalThis, 'document' | 'fetch'>

// A link to a precinct, like 41-44007, 07-RICH101 or 42-10-0512: county and number.
const LINK = /^(\d\d)-0*([0-9A-Z][0-9A-Z.-]*)$/i

const NO_SHAPES: Shapes = { type: 'FeatureCollection', features: [] }
const TILES = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
const ATTRIBUTION = 'Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCan, Esri Japan, METI, Esri China (Hong Kong), ' +
  'Esri Korea, Esri (Thailand), NGCC, &copy; OpenStreetMap contributors, and the GIS User Community'
const DEEPEST = 19
const DEEPEST_START = 18
const PRECINCT = { color: '#000', weight: 1, fill: false, interactive: false }
const VEIL = { stroke: false, fillColor: '#808080', fillOpacity: 1, interactive: false }
const FADE = { stroke: false, fillColor: '#fff', fillOpacity: 0.4, interactive: false }
const BOOST = { stroke: false, fillColor: '#f00', fillOpacity: 0.5, interactive: false }
const WIDE = 1// screens past each edge that the shapes are drawn, so a drag doesn't uncover the map
const CAPITOL: L.LatLngTuple = [38.5767, -121.4934]
const CAPITOL_ZOOM = 16
const WORLD: Position[] = [[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]]

// Esri's street map, opening on the State Capitol, with the veil, the fade, the boost and the outline over it.
function precinctMap (element: HTMLElement): [L.Map, L.TileLayer] {
  const map = L.map(element, { maxZoom: DEEPEST, center: CAPITOL, zoom: CAPITOL_ZOOM })
  map.zoomControl.setPosition('bottomright')
  map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a> | Powered by <a href="https://www.esri.com">Esri</a>')
  const tiles = L.tileLayer(TILES, { maxZoom: DEEPEST, attribution: ATTRIBUTION }).addTo(map)
  map.createPane('veil').style.zIndex = '390'
  map.createPane('fade').style.zIndex = '395'
  map.createPane('boost').style.zIndex = '396'
  return [map, tiles]
}

export function start ({ document, fetch }: Env = globalThis): void {
  document.head.append(Object.assign(document.createElement('style'), { textContent: leafletStyle }))
  const form = document.querySelector('form')!
  const input = document.querySelector('input')!
  const result = document.getElementById('result')!
  const apply = document.querySelector<HTMLButtonElement>('button[type=submit]')!
  const reset = document.querySelector<HTMLButtonElement>('button[type=reset]')!
  const copy = document.querySelector<HTMLAnchorElement>('#copy')!
  const copyLabel = copy.querySelector('span')!
  const print = document.querySelector<HTMLAnchorElement>('#print')!
  const map = document.querySelector<HTMLElement>('#map')!
  const countyData = document.querySelector<HTMLElement>('#county-data')!
  const disclaimer = document.querySelector<HTMLAnchorElement>('#disclaimer')!
  const addressLine = document.querySelector<HTMLElement>('#address-line')!
  const printNote = document.querySelector<HTMLElement>('#print-note')!
  const window = document.defaultView!
  const { history, location, navigator } = window
  let applied = ''
  let shownPrecinct = ''
  let latest = 0
  let outline: L.GeoJSON | undefined
  let veil: L.GeoJSON | undefined
  let fade: L.GeoJSON | undefined
  let boost: L.GeoJSON | undefined
  const renderers: Record<string, L.Renderer> = {}
  const drawIn = (pane: string) => {
    renderers[pane] ??= L.svg({ pane, padding: WIDE })
    return { pane, renderer: renderers[pane] }
  }
  const get = (path: string) => fetch(`counties/${path}.json`).then((reply) => {
    if (!reply.ok) throw new Error(`${reply.status} ${path}`)
    return reply.json()
  })
  // A county with no shapes is not a failure.
  const getShapes = <T>(path: string, none: T): Promise<T> => fetch(`counties/${path}.json`).then((reply) => reply.ok ? reply.json() : none)
  const source: Source = {
    index: () => get('index'),
    file: (county, zip) => get(`${county}/streets/${zip}`),
    mapIndex: (county) => getShapes(`${county}/shapes/index`, {}),
    maps: (county, zip) => getShapes(`${county}/shapes/${zip}`, NO_SHAPES).catch(() => NO_SHAPES)
  }
  const [leaflet, tiles] = precinctMap(map)
  const clearHash = () => history.replaceState(null, '', location.pathname + location.search)
  const hideMap = () => {
    outline?.remove()
    veil?.remove()
    fade?.remove()
    boost?.remove()
    map.classList.remove('precinct')
    map.ariaLabel = 'Map of the California State Capitol'
    countyData.hidden = true
    copy.hidden = true
    print.hidden = true
  }
  const showCountyData = ({ county, number }: Found) => {
    shownPrecinct = `${county}-${number}`
    disclaimer.href = `disclaimer.html#${shownPrecinct}`
    countyData.hidden = false
  }
  // On screen the map opens one step out from a snug fit, so the precinct has room around it; a print stays snug.
  const fit = () => {
    leaflet.invalidateSize()
    const bounds = outline!.getBounds()
    const snug = Math.min(leaflet.getBoundsZoom(bounds, false, L.point(32, 32)), DEEPEST_START)
    const roomy = document.documentElement.classList.contains('printing') ? 0 : 1
    leaflet.setView(bounds.getCenter(), snug - roomy, { animate: false })
  }
  const showMap = async ({ county, number, zip, other }: Found, run: number) => {
    const shapes = (await source.maps(county, zip)).features.filter(({ id }) => id === number || id === other)
    if (run !== latest || !shapes.length) return
    map.classList.add('precinct')
    map.ariaLabel = other ? `Map of precincts ${number} and ${other}` : `Map of precinct ${number}`
    // Everything but the precinct turns a lighter gray, so the precinct keeps its color and contrast.
    const outside: Feature<Polygon> = { ...shapes[0], geometry: { type: 'Polygon', coordinates: [WORLD, ...shapes.flatMap((shape) => shape.geometry.coordinates)] } }
    const inside: Shapes = { type: 'FeatureCollection', features: shapes }
    veil = L.geoJSON(outside, { style: VEIL, ...drawIn('veil') }).addTo(leaflet)
    fade = L.geoJSON(outside, { style: FADE, ...drawIn('fade') }).addTo(leaflet)
    boost = L.geoJSON(inside, { style: BOOST, ...drawIn('boost') }).addTo(leaflet)
    outline = L.geoJSON(inside, { style: PRECINCT, ...drawIn('overlayPane') }).addTo(leaflet)
    fit()
    copy.href = `${location.pathname}#${county}-${number}`
    copyLabel.textContent = 'Copy link'
    copy.hidden = Boolean(other)// a link names one precinct, so it would drop the other
    print.hidden = false
  }
  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    const run = ++latest
    const typed = input.value.trim()
    const link = typed.match(LINK)
    result.textContent = ''
    hideMap()
    try {
      const answer = await (link ? lookupLink(link[1], link[2].toUpperCase(), source) : lookup(typed, source))
      if (run !== latest) return
      result.textContent = answer.text
      if (answer.found) {
        if (link) {
          input.value = `${link[1]}-${link[2].toUpperCase()}`
          history.replaceState(null, '', `#${input.value}`)
        }
        applied = input.value.trim()
        apply.disabled = true
        showCountyData(answer.found)
        await showMap(answer.found, run)
      }
    } catch {
      result.textContent = "Sorry, the street ranges couldn't be loaded. Please try again."
    }
    reset.hidden = false
  })
  input.addEventListener('input', () => {
    const typed = input.value.trim()
    apply.disabled = !typed || typed === applied
    // The URL only ever names a precinct, never an address.
    if (location.hash !== `#${typed}`) clearHash()
  })
  form.addEventListener('reset', () => {
    latest++
    applied = ''
    apply.disabled = true
    result.textContent = ''
    reset.hidden = true
    hideMap()
    clearHash()
    input.focus()
  })
  copy.addEventListener('click', async (event) => {
    event.preventDefault()
    try {
      await navigator.clipboard.writeText(copy.href)
      copyLabel.textContent = 'Copied'
    } catch {
      copyLabel.textContent = 'Press and hold to copy'
    }
  })
  // A printout names the address as plain text, and says when, from where, and whose data it is.
  const notePrint = () => {
    addressLine.textContent = LINK.test(applied) ? '' : applied
    printNote.textContent = `Printed ${new Date().toLocaleDateString('en-CA')} from ${location.host} · County data and disclaimer: ` +
      `${location.host}/disclaimer.html#${shownPrecinct} · Precincts change between elections; confirm with the county elections office.`
  }
  // The map draws for the size it has, so Print sizes it to the page, waits for its tiles, then prints.
  print.addEventListener('click', async (event) => {
    event.preventDefault()
    notePrint()
    document.documentElement.classList.add('printing')
    fit()
    if (tiles.isLoading()) await new Promise((resolve) => tiles.once('load', resolve))
    window.print()
  })
  // Printing from the browser's menu sizes the map to the page too, without waiting for tiles.
  window.addEventListener('beforeprint', () => {
    if (!map.classList.contains('precinct') || document.documentElement.classList.contains('printing')) return
    notePrint()
    document.documentElement.classList.add('printing')
    fit()
  })
  window.addEventListener('afterprint', () => {
    if (!document.documentElement.classList.contains('printing')) return
    document.documentElement.classList.remove('printing')
    fit()
  })
  const openHash = () => {
    const id = location.hash.slice(1)
    if (!LINK.test(id)) return
    input.value = id
    form.requestSubmit()
  }
  window.addEventListener('hashchange', openHash)
  openHash()
}
