# Alpine County precincts

[All counties](../GIS_DATA.md)

Where the [precinct lookup](https://lookup.usegis.org/)'s data for Alpine County comes from, and each precinct it draws.

## Where the data comes from

The precinct map is the Statewide Database's for the June 2026 primary, made from the precinct information the county
sends the Statewide Database, since the county doesn't publish its own. The Statewide Database serves redistricting,
which is based on Census population, so its lines are fit to Census blocks and can differ from the county's own along
precinct edges. The addresses are site addresses on the county's public parcel layer, each parcel's middle standing in
for the home. A precinct layer next to the parcels would let the lookup use the county's own lines.

- SWDB: [`mprec_003_p26_v01.geojson.zip`](https://statewidedatabase.org/pub/data/P26/c003/mprec_003_p26_v01.geojson.zip)
- GIS: https://services1.arcgis.com (AlpineCounty)
- Shapes: available from the county on request
- Parcel: [`AlpineCountyParcels_Viewer 0`](https://services1.arcgis.com/9z9tEfqo0TExR9C8/arcgis/rest/services/AlpineCountyParcels_Viewer/FeatureServer/0)
- Roads: [`CountyStreets911_22_23 1`](https://services1.arcgis.com/9z9tEfqo0TExR9C8/arcgis/rest/services/CountyStreets911_22_23/FeatureServer/1)
- Lookup: 99.9% of the county's parcel addresses (all 1,299); on SWDB's map

## Precincts

The 5 precinct outlines the lookup uses, each with a description from Census TIGER 2026 (towns,
highways, streets, lakes), linked to the precinct on the map.

**Voters:** registered voters for the June 2, 2026 primary, from the [Statewide Database](https://statewidedatabase.org/)
(SWDB), which counts them for each precinct in the county's voter file, matched here by precinct number.
931 of SWDB's 931 voters are in a precinct listed here.

| No. | Description | Voters |
| --- | --- | --- |
| [1](https://lookup.usegis.org/#02-1) | Markleeville; Lp Canyon Rd, Upper Sunset Lake | 208 |
| [2](https://lookup.usegis.org/#02-2) | Alpine Village; Blue Lakes Rd, Lost Lakes | 162 |
| [3](https://lookup.usegis.org/#02-3) | Alpine Village; Old State Hwy 88, Carson River Rd | 128 |
| [4](https://lookup.usegis.org/#02-4) | Bear Valley and Kirkwood; Highland Lakes, Lake Alpine | 204 |
| [5](https://lookup.usegis.org/#02-5) | Mesa Vista; Emigrant Trl, Foothill Rd | 229 |
