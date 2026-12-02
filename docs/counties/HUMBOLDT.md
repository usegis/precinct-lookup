# Humboldt County precincts

[All counties](../GIS_DATA.md)

Where the [precinct lookup](https://lookup.usegis.org/)'s data for Humboldt County comes from, and each precinct it draws.

## Where the data comes from

The precinct map is the county's own Election Precincts layer, which has the 2017 special election's precincts, with
pieces of the Statewide Database's map for the June 2026 primary where the Statewide Database's lines changed after
November 2022, where a 2017 precinct is no longer in use, and where no 2017 precinct reaches. The Statewide Database
serves redistricting, which is based on Census population, so its lines are fit to Census blocks and can differ from the
county's own along precinct edges; everywhere else the lookup uses the county's lines. The addresses come from the
county's parcel and site address downloads. The current precincts in the same layer would let the lookup use the
county's own lines everywhere.

- SWDB: [`mprec_023_p26_v01.geojson.zip`](https://statewidedatabase.org/pub/data/P26/c023/mprec_023_p26_v01.geojson.zip)
- GIS: https://cty-gis-web.co.humboldt.ca.us
- Shapes: [`humboldtgov.org View/587`](https://humboldtgov.org/DocumentCenter/View/587) (Election Precincts shapefile, the 2017 special election's, not used); [`Jurisdiction_Boundaries_Public 18`](https://cty-gis-web.co.humboldt.ca.us/server/rest/services/Web/Jurisdiction_Boundaries_Public/MapServer/18) (the same precincts as a layer, patched with SWDB's changes)
- Address: [`humboldtgov.org View/568`](https://humboldtgov.org/DocumentCenter/View/568) (LIS database, site addresses by parcel number, `lis3_Mod_20261102`)
- Parcel: [`humboldtgov.org View/562`](https://humboldtgov.org/DocumentCenter/View/562) (shapefile, `apnhum153sp`, 10/26)
- Lookup: 99.9% of the county's parcel addresses (52,402 of 52,411); on the county's layer, patched with SWDB's map

## Precincts

The 336 precinct outlines the lookup uses, each with a description from Census TIGER 2026 (towns,
highways, streets, lakes), linked to the precinct on the map.

**Voters:** registered voters for the June 2, 2026 primary, from the [Statewide Database](https://statewidedatabase.org/)
(SWDB), which counts them for each precinct in the county's voter file, matched here by precinct number.
85,719 of SWDB's 85,719 voters are in a precinct listed here.

| No. | Description | Voters |
| --- | --- | --- |
| [1CS-1](https://lookup.usegis.org/#12-1CS-1) | Cutten; Hemlock St, Fern St | 889 |
| [1CS-2](https://lookup.usegis.org/#12-1CS-2) | Cutten; Cypress St, Excelsior Rd | 868 |
| [1CS-3](https://lookup.usegis.org/#12-1CS-3) | Pine Hills and Cutten; Cummings Rd, Walnut Dr | 467 |
| [1CS-4](https://lookup.usegis.org/#12-1CS-4) | Pine Hills; Ridgewood Dr, Eggert Rd | 1,149 |
| [1CS-5](https://lookup.usegis.org/#12-1CS-5) | Cutten; La Pointe Rd, Leslie Rd | 125 |
| [1CS-6](https://lookup.usegis.org/#12-1CS-6) | Cutten and Pine Hills; Herron Rd, Pleasant Ave | 219 |
| [1E-26](https://lookup.usegis.org/#12-1E-26) | Eureka; Ponderosa Ct, Ingley St | 457 |
| [1E-27](https://lookup.usegis.org/#12-1E-27) | Eureka and Bayview; Oceanview Cemetary, Weiler Rd | 7 |
| [1E-27A](https://lookup.usegis.org/#12-1E-27A) | Eureka; Hilfiker Ln, Elk River | 32 |
| [1E-28A](https://lookup.usegis.org/#12-1E-28A) | Eureka; Highway 101 | 0 |
| [1E-29](https://lookup.usegis.org/#12-1E-29) | Eureka; Pound Rd, Tooby Rd | 0 |
| [1E-29A](https://lookup.usegis.org/#12-1E-29A) | Eureka | 2 |
| [1E-30](https://lookup.usegis.org/#12-1E-30) | Eureka; M St, N St | 391 |
| [1E-35](https://lookup.usegis.org/#12-1E-35) | Eureka; Willow St | 44 |
| [1E-36](https://lookup.usegis.org/#12-1E-36) | Eureka; E St, G St | 303 |
| [1E-36A](https://lookup.usegis.org/#12-1E-36A) | Eureka; Harris St, Williams St | 53 |
| [1E-37](https://lookup.usegis.org/#12-1E-37) | Eureka; Harris St, K St | 341 |
| [1E-38](https://lookup.usegis.org/#12-1E-38) | Eureka and Pine Hills; Lundblade Dr, Fairway Dr | 875 |
| [1E-39](https://lookup.usegis.org/#12-1E-39) | Eureka; Everding St, Hodgson St | 45 |
| [1E-47](https://lookup.usegis.org/#12-1E-47) | Eureka; W St, Glatt St | 831 |
| [1E-47A](https://lookup.usegis.org/#12-1E-47A) | Eureka; U St, Russ St | 143 |
| [1ES-1](https://lookup.usegis.org/#12-1ES-1) | Alder St, Spruce St, Laurel St | 392 |
| [1ES-2](https://lookup.usegis.org/#12-1ES-2) | Bayview and Eureka; Little Fairfield St, Sea Ave | 865 |
| [1ES-3](https://lookup.usegis.org/#12-1ES-3) | Cutten; Glen Paul Ctr, Fern St | 0 |
| [1ES-4](https://lookup.usegis.org/#12-1ES-4) | Eureka; Hartman Ln, F St | 144 |
| [1F-10](https://lookup.usegis.org/#12-1F-10) | Fortuna; Newburg Rd | 0 |
| [1F--1](https://lookup.usegis.org/#12-1F--1) | Ferndale; Berding St, Arlington Ave | 1,036 |
| [1F--7](https://lookup.usegis.org/#12-1F--7) | Fortuna; 9th St Exn, Picnic Ave | 20 |
| [1F--8](https://lookup.usegis.org/#12-1F--8) | Along Barney St | 3 |
| [1F--9](https://lookup.usegis.org/#12-1F--9) | Fortuna | 12 |
| [1FB-1](https://lookup.usegis.org/#12-1FB-1) | Fernbridge St | 13 |
| [1FS](https://lookup.usegis.org/#12-1FS) | Kingman Pond, Upper Bear River Rd, Bear River Ridge Rd | 109 |
| [1FS-1](https://lookup.usegis.org/#12-1FS-1) | Fortuna; Sunny Heights Rd, N Fisher Rd | 121 |
| [1FS-2](https://lookup.usegis.org/#12-1FS-2) | Fernbridge Dr, Depot St, Palmer Creek Rd | 7 |
| [1FS-3](https://lookup.usegis.org/#12-1FS-3) | Finch Creek Rd, Fernbridge Dr | 17 |
| [1FS-4](https://lookup.usegis.org/#12-1FS-4) | Annahy Dr, Palmer Blvd, Valley Rd | 235 |
| [1FS-5](https://lookup.usegis.org/#12-1FS-5) | Nob Hill Rd | 3 |
| [1FS-6](https://lookup.usegis.org/#12-1FS-6) | Fortuna; Bryant Rd, Eel River | 7 |
| [1FS-7](https://lookup.usegis.org/#12-1FS-7) | Eel River | 0 |
| [1FS-8](https://lookup.usegis.org/#12-1FS-8) | Schirman Way, Sherman Way, Holman Way | 10 |
| [1FS-9](https://lookup.usegis.org/#12-1FS-9) | Rio Dell; Van Duzen River, Metropolitan Rd | 244 |
| [1FSF](https://lookup.usegis.org/#12-1FSF) | Ferndale; Grizzly Bluff Rd, Salt River | 663 |
| [1FSF-1](https://lookup.usegis.org/#12-1FSF-1) | Port Kenyon Rd, Riverside Rd, Meridian Rd | 120 |
| [1FSL](https://lookup.usegis.org/#12-1FSL) | Cockrobin Island Rd, Ropers Slough, Eel River | 2 |
| [1FSL2](https://lookup.usegis.org/#12-1FSL2) | Oil Well Rd, Graham Way, Palmer Creek Rd | 97 |
| [1FSRF](https://lookup.usegis.org/#12-1FSRF) | Price Creek Rd, Howe Creek Rd, Blue Slide Rd | 67 |
| [1LU](https://lookup.usegis.org/#12-1LU) | Loleta and Eureka; Table Bluff Rd, Ropers Slough | 428 |
| [1LU-1](https://lookup.usegis.org/#12-1LU-1) | Fernbridge Dr, Highway 101 | 5 |
| [1LUR](https://lookup.usegis.org/#12-1LUR) | Wiyot Dr, Bay View Dr, Hookton Rd | 69 |
| [1LUS](https://lookup.usegis.org/#12-1LUS) | Loleta; Montgomery St, Pershing St | 316 |
| [1LUS-1](https://lookup.usegis.org/#12-1LUS-1) | Loleta; Shadowbrook St, Shadowbrook Ct | 74 |
| [1MU](https://lookup.usegis.org/#12-1MU) | Mattole River, Mattole Rd, Gooshaw Rd | 187 |
| [1MUF](https://lookup.usegis.org/#12-1MUF) | Chambers Rd, Lighthouse Rd, Conklin Creek Rd | 146 |
| [1MUVF](https://lookup.usegis.org/#12-1MUVF) | Doody Ridge Rd, Ridge Rd, Soper Rd | 0 |
| [1RD](https://lookup.usegis.org/#12-1RD) | Monument Rd, Peak Prairie Ranch Rd, Mount Pierce Lookout Rd | 2 |
| [1RDF](https://lookup.usegis.org/#12-1RDF) | Scotia; Old Ranch Rd, John Deere Rd | 51 |
| [1RDF-1](https://lookup.usegis.org/#12-1RDF-1) | Eel River | 0 |
| [1RDF-2](https://lookup.usegis.org/#12-1RDF-2) | Rio Vista Ln | 13 |
| [1RDF-3](https://lookup.usegis.org/#12-1RDF-3) | North Rd | 0 |
| [1RV-2](https://lookup.usegis.org/#12-1RV-2) | Hillras Way, Airport Rd, Drake Hill Rd | 44 |
| [1RV-3](https://lookup.usegis.org/#12-1RV-3) | Along Loop Rd and Eel River Dr | 0 |
| [1SB10](https://lookup.usegis.org/#12-1SB10) | Humboldt Hill; London Dr, Seaview Dr | 990 |
| [1SB11](https://lookup.usegis.org/#12-1SB11) | Humboldt Hill; Worthington Rd, Ford Ln | 12 |
| [1SB12](https://lookup.usegis.org/#12-1SB12) | Humboldt Hill; College of the Redwoods, Sitka Springs Rd | 28 |
| [1SB13](https://lookup.usegis.org/#12-1SB13) | Ranch Rd, Hookton Rd, Humboldt Bay | 7 |
| [1SB14](https://lookup.usegis.org/#12-1SB14) | Catfish Lake, Lundblade Mill Rd, Tompkins Hill Rd | 47 |
| [1SB15](https://lookup.usegis.org/#12-1SB15) | Pine Hills; Elk River Rd, Wrigley Rd | 5 |
| [1SB-1](https://lookup.usegis.org/#12-1SB-1) | Pine Hills and Humboldt Hill; Pound Rd, Pine Hill Rd | 18 |
| [1SB-2](https://lookup.usegis.org/#12-1SB-2) | Bayview; Higgins St, Meyers Ave | 778 |
| [1SB-3](https://lookup.usegis.org/#12-1SB-3) | Pine Hills; Noe Ave, Bassford Rd | 572 |
| [1SB-3A](https://lookup.usegis.org/#12-1SB-3A) | Pine Hills; Zanone Rd, Elk River Rd | 87 |
| [1SB-4](https://lookup.usegis.org/#12-1SB-4) | Buhne Dr, Ez Lndg, Sole St | 174 |
| [1SB-5](https://lookup.usegis.org/#12-1SB-5) | Humboldt Hill and Eureka; S Broadway St, Hill Rd | 0 |
| [1SB-6](https://lookup.usegis.org/#12-1SB-6) | Humboldt Hill; Sunshine Way, Humboldt Hill Rd | 985 |
| [1SB-7](https://lookup.usegis.org/#12-1SB-7) | Pine Hills and Humboldt Hill; Ford Ln, Rockway Ln | 89 |
| [1SB-7A](https://lookup.usegis.org/#12-1SB-7A) | Humboldt Hill; Haven Hill Rd | 26 |
| [1SB-8](https://lookup.usegis.org/#12-1SB-8) | Pine Hills and Humboldt Hill; Berta Rd, Elk River Rd | 197 |
| [1SB-8A](https://lookup.usegis.org/#12-1SB-8A) | Pine Hills | 7 |
| [1SB-9](https://lookup.usegis.org/#12-1SB-9) | Fields Landing and Humboldt Hill; Fields Landing Dr, Bell Hill Rd | 257 |
| [1SB-19](https://lookup.usegis.org/#12-1SB-19) | Bayview and Eureka; Herrick Ave, Barview Ln | 47 |
| [1SB-20](https://lookup.usegis.org/#12-1SB-20) | Bayview; Alpha St, Sunset Rd | 110 |
| [1SCD](https://lookup.usegis.org/#12-1SCD) | Scotia; Bridge St, Main St | 303 |
| [1SU](https://lookup.usegis.org/#12-1SU) | Redcrest; Shively Rd, Pacific Lumber Company Rd | 0 |
| [1SUF](https://lookup.usegis.org/#12-1SUF) | Redcrest; Holmes Flat Rd, Shively Flat Rd | 263 |
| [1SUF-1](https://lookup.usegis.org/#12-1SUF-1) | Scotia; Eagle Prairie Brg, N Ct | 0 |
| [2BV-1](https://lookup.usegis.org/#12-2BV-1) | Stapp Rd, Gorden Rd, Showers Pass Rd | 4 |
| [2BV-2](https://lookup.usegis.org/#12-2BV-2) | Last Chance Trl, Forest 3N10, Whiting Ridge Trl | 0 |
| [2BV-3](https://lookup.usegis.org/#12-2BV-3) | Buck Mountain Rd, Sway Back, Crook Rdg | 12 |
| [2BV-5](https://lookup.usegis.org/#12-2BV-5) | Chalk Mountain Rd, Little Golden Ga Dr | 0 |
| [2BVF](https://lookup.usegis.org/#12-2BVF) | Sweasey Lake, Burr Valley Rd, Pacific Lambert Company Rd | 314 |
| [2CU](https://lookup.usegis.org/#12-2CU) | Hydesville; Redwood House Rd, Cummings Creek Rd | 116 |
| [2CUS](https://lookup.usegis.org/#12-2CUS) | Wilder Rd, Quiet Ln, Monroe Ln | 433 |
| [2F--1](https://lookup.usegis.org/#12-2F--1) | Fortuna; Home Ave, Quail Hollow Ln | 590 |
| [2F--2](https://lookup.usegis.org/#12-2F--2) | Fortuna; S Main St, Vancil St | 747 |
| [2F--3](https://lookup.usegis.org/#12-2F--3) | Fortuna; Newell Dr, Elizabeth Barcus Way | 808 |
| [2F--3A](https://lookup.usegis.org/#12-2F--3A) | Fortuna; Joseph St, Lawndale Dr | 702 |
| [2F--4](https://lookup.usegis.org/#12-2F--4) | Fortuna; Riverwalk Dr, S 12th St | 525 |
| [2F--5](https://lookup.usegis.org/#12-2F--5) | Fortuna; along Garland Ave | 42 |
| [2F--6](https://lookup.usegis.org/#12-2F--6) | Fortuna; Crest Dr, Empire Dr | 264 |
| [2F-R1](https://lookup.usegis.org/#12-2F-R1) | Fortuna; Redwood Way, S Fortuna Blvd | 796 |
| [2F-R2](https://lookup.usegis.org/#12-2F-R2) | Fortuna; Kenmar Rd, Ross Hill Rd | 1,542 |
| [2F-R3](https://lookup.usegis.org/#12-2F-R3) | Fortuna; Thelma St, Ronald Ave | 518 |
| [2F-R4](https://lookup.usegis.org/#12-2F-R4) | Fortuna; Forest Hills Dr, Forest Hill Dr | 818 |
| [2F-R5](https://lookup.usegis.org/#12-2F-R5) | Fortuna; Sunset View Dr, Traci Way | 93 |
| [2F-R6](https://lookup.usegis.org/#12-2F-R6) | Fortuna; along School St Exn | 0 |
| [2FS-3](https://lookup.usegis.org/#12-2FS-3) | Northwestern Ave, Eel River | 0 |
| [2HV-1](https://lookup.usegis.org/#12-2HV-1) | Fisher Rd | 0 |
| [2HV-2](https://lookup.usegis.org/#12-2HV-2) | Hydesville; P L Haul Rd, N Fisher Rd | 1 |
| [2HVF](https://lookup.usegis.org/#12-2HVF) | Hydesville; Riverbar Rd, Fisher Rd | 156 |
| [2HVW](https://lookup.usegis.org/#12-2HVW) | Hydesville; Johnson Rd, Hill Ln | 775 |
| [2MR](https://lookup.usegis.org/#12-2MR) | Salyer Mad River Rd, Bear Creek Rd, Anderson Ford Rd | 64 |
| [2R--1](https://lookup.usegis.org/#12-2R--1) | Rio Dell; Dinsmore Ranch Rd, Edwards Dr | 919 |
| [2R--2](https://lookup.usegis.org/#12-2R--2) | Rio Dell; Belleview Ave, Northwestern Ave | 1,044 |
| [2RV-1](https://lookup.usegis.org/#12-2RV-1) | Fortuna and Hydesville; Dick Smith Rd, Mill St | 306 |
| [2SH4G](https://lookup.usegis.org/#12-2SH4G) | Barnum Timber la Rd | 0 |
| [2SH-1](https://lookup.usegis.org/#12-2SH-1) | Shelter Cove; Kings Peak Rd, Huckleberry Ln | 118 |
| [2SH-2](https://lookup.usegis.org/#12-2SH-2) | Alderpoint; Rancho Sequoia Dr, Hoagland Rd | 80 |
| [2SH-3](https://lookup.usegis.org/#12-2SH-3) | Cemetery Rd, Sunset Ridge Rd, Pine Mtn Ln | 100 |
| [2SH-4](https://lookup.usegis.org/#12-2SH-4) | Benbow and Garberville; Harris Rd, Lauffer Rd | 39 |
| [2SH-4A](https://lookup.usegis.org/#12-2SH-4A) | Island Mountain Rd, A2 Rd, Bell Springs Rd | 121 |
| [2SH-4B](https://lookup.usegis.org/#12-2SH-4B) | Garberville; County Yard Rd, Bushnell Rd | 7 |
| [2SH-5](https://lookup.usegis.org/#12-2SH-5) | Miranda and Phillipsville; Ave of the Giants, Bear Butte Rd | 177 |
| [2SH-5A](https://lookup.usegis.org/#12-2SH-5A) | Phillipsville; Crook Ln, Spring Canyon Ln | 78 |
| [2SH-6](https://lookup.usegis.org/#12-2SH-6) | Eel Rock Rd, Whitlow Rd, Oldham Rd | 217 |
| [2SH-6N](https://lookup.usegis.org/#12-2SH-6N) | Myers Flat; Williford Rd, Barnum Rd | 14 |
| [2SH-7](https://lookup.usegis.org/#12-2SH-7) | Redway; Dean Creek Rd, Wood Ranch Rd | 55 |
| [2SH-8](https://lookup.usegis.org/#12-2SH-8) | Weott; Panther Gap Rd, Bull Creek Flats Rd | 36 |
| [2SH-9](https://lookup.usegis.org/#12-2SH-9) | Baker Creek Rd, Moody Rd | 0 |
| [2SHF1](https://lookup.usegis.org/#12-2SHF1) | Briceland Thorn Rd, Gibson Creek Rd, Stagecoach Ln | 174 |
| [2SHF3](https://lookup.usegis.org/#12-2SHF3) | Gold Ridge Ln, Alderpoint Rd | 50 |
| [2SHF4](https://lookup.usegis.org/#12-2SHF4) | Benbow and Garberville; Sprowel Creek Rd, Twin Trees Rd | 523 |
| [2SHF6](https://lookup.usegis.org/#12-2SHF6) | Myers Flat; Boy Scout Rd, Camp Rd | 55 |
| [2SHF7](https://lookup.usegis.org/#12-2SHF7) | Redway; Evergreen Rd, Oakridge Dr | 139 |
| [2SHF9](https://lookup.usegis.org/#12-2SHF9) | Redway; Crooked Prairie Rd, Elk Ridge Rd | 300 |
| [2SHGF4](https://lookup.usegis.org/#12-2SHGF4) | Garberville; Sawmill Rd, Mahan Rd | 172 |
| [2SHM8](https://lookup.usegis.org/#12-2SHM8) | Weott; Newton Rd, Madrone Rd | 4 |
| [2SHR1](https://lookup.usegis.org/#12-2SHR1) | Shelter Cove; Telegraph Creek Rd, Toth Rd | 273 |
| [2SHR2](https://lookup.usegis.org/#12-2SHR2) | Shelter Cove; Upper Pacific Dr, Lower Pacific Dr | 243 |
| [2SHS4](https://lookup.usegis.org/#12-2SHS4) | Garberville; Wallan Rd, Arthur Rd | 384 |
| [2SHS4A](https://lookup.usegis.org/#12-2SHS4A) | Garberville; Bear Canyon Rd, Redwood Dr | 0 |
| [2SHS4B](https://lookup.usegis.org/#12-2SHS4B) | Kimtu Ct, Alice Ave | 31 |
| [2SHS4C](https://lookup.usegis.org/#12-2SHS4C) | Bushnell Rd | 1 |
| [2SHS4D](https://lookup.usegis.org/#12-2SHS4D) | Garberville; Hillcrest Dr, Melville Rd | 6 |
| [2SHS4E](https://lookup.usegis.org/#12-2SHS4E) | Garberville; Leino Rd, Sprowl Creek Rd | 9 |
| [2SHS5](https://lookup.usegis.org/#12-2SHS5) | Miranda; Ave of the Giants, Woodside Rd | 204 |
| [2SHS7](https://lookup.usegis.org/#12-2SHS7) | Redway; Redway Dr, Empire Ave | 475 |
| [2SHS8](https://lookup.usegis.org/#12-2SHS8) | Weott; Sewell Blvd, Lum St | 138 |
| [2SHS9](https://lookup.usegis.org/#12-2SHS9) | Orchard Rd, School St, Cemetery Rd | 26 |
| [2SHSC5](https://lookup.usegis.org/#12-2SHSC5) | Thomas Rd, Salmon Creek Rd, Lower Thomas Rd | 241 |
| [2SHSC6](https://lookup.usegis.org/#12-2SHSC6) | Chapman Ranch Rd, Rossi Ranch Ln, Thomas Rd | 7 |
| [2SHVF](https://lookup.usegis.org/#12-2SHVF) | Ettersburg Honeydew Rd, Ettersburg Rd, Eubanks Rd | 168 |
| [2SHW2](https://lookup.usegis.org/#12-2SHW2) | Alderpoint; Alder Ave, Alden Ave | 52 |
| [3A-10](https://lookup.usegis.org/#12-3A-10) | Arcata; Wisteria Way, Heather Ln | 360 |
| [3A-11](https://lookup.usegis.org/#12-3A-11) | Arcata; Sunset Ave, Jay St | 752 |
| [3A-12](https://lookup.usegis.org/#12-3A-12) | Arcata; Granite Ave, Plaza Ave | 274 |
| [3A-13](https://lookup.usegis.org/#12-3A-13) | Arcata; E California Ave, Terrace Ave | 791 |
| [3A-14](https://lookup.usegis.org/#12-3A-14) | Arcata; Stromberg Ave, Stewart Ave | 778 |
| [3A--1](https://lookup.usegis.org/#12-3A--1) | Arcata; S G St, S I St | 434 |
| [3A--2](https://lookup.usegis.org/#12-3A--2) | Arcata; Beverly Dr, Samoa Blvd | 695 |
| [3A--3](https://lookup.usegis.org/#12-3A--3) | Arcata; Bayside Rd, Shirley Blvd | 656 |
| [3A--3A](https://lookup.usegis.org/#12-3A--3A) | Arcata; E 13th St, Redwood Park Rd | 263 |
| [3A--4](https://lookup.usegis.org/#12-3A--4) | Arcata; Community Park Way, 7th St | 730 |
| [3A--5](https://lookup.usegis.org/#12-3A--5) | Arcata; G St, 16th St | 345 |
| [3A--5A](https://lookup.usegis.org/#12-3A--5A) | Arcata; Rossow St, Bayview Ct | 91 |
| [3A--6](https://lookup.usegis.org/#12-3A--6) | Arcata; 14th St, 12th St | 372 |
| [3A--7](https://lookup.usegis.org/#12-3A--7) | Arcata; 10th St, K St | 636 |
| [3A--8](https://lookup.usegis.org/#12-3A--8) | Villa Way, Janes Rd | 142 |
| [3A--9](https://lookup.usegis.org/#12-3A--9) | Arcata; Haeger Ave, Zehndner Ave | 893 |
| [3A-J1](https://lookup.usegis.org/#12-3A-J1) | Arcata; Oxidation Pond, Old Arcata Rd | 392 |
| [3A-J2](https://lookup.usegis.org/#12-3A-J2) | Arcata; Margaret Ln, Charles Ave | 185 |
| [3A-J3](https://lookup.usegis.org/#12-3A-J3) | Arcata | 2 |
| [3A-J4](https://lookup.usegis.org/#12-3A-J4) | Arcata; along Del Mar Vis and Margaret Ln | 4 |
| [3A-JW](https://lookup.usegis.org/#12-3A-JW) | Arcata; Old Arcata Rd, Noga Ln | 142 |
| [3A-JWA](https://lookup.usegis.org/#12-3A-JWA) | Arcata; Bayside Cutoff, Myrtle Ave | 4 |
| [3A-P1](https://lookup.usegis.org/#12-3A-P1) | Arcata; along Vaissade Rd and Moxon Ln | 2 |
| [3A-P2](https://lookup.usegis.org/#12-3A-P2) | Arcata; Weeot Way, Spear Ave | 674 |
| [3A-P2A](https://lookup.usegis.org/#12-3A-P2A) | Arcata; Giuntoli Ln, Courtyard Cir | 820 |
| [3A-P3](https://lookup.usegis.org/#12-3A-P3) | Arcata; W End Rd, Coombs Ct | 252 |
| [3A-P4](https://lookup.usegis.org/#12-3A-P4) | Arcata; Janes Creek Dr, Meadow Creek Way | 333 |
| [3A-P5](https://lookup.usegis.org/#12-3A-P5) | Arcata; Spear Ave | 35 |
| [3A-P6](https://lookup.usegis.org/#12-3A-P6) | Arcata; Mustang Ln, Guintoli Ln | 172 |
| [3A-P7](https://lookup.usegis.org/#12-3A-P7) | Arcata; Mad River Pkwy E, Mad River Pkwy W | 4 |
| [3A-P8](https://lookup.usegis.org/#12-3A-P8) | Arcata; Sierra Way, Kit St | 158 |
| [3A-P10](https://lookup.usegis.org/#12-3A-P10) | Arcata; S Boyd Rd | 0 |
| [3AS10](https://lookup.usegis.org/#12-3AS10) | Hatchery Rd | 0 |
| [3AS-1](https://lookup.usegis.org/#12-3AS-1) | Along Samoa Blvd and State Hwy 255 | 3 |
| [3AS-2](https://lookup.usegis.org/#12-3AS-2) | Arcata; Foster Ave, Janes Rd | 8 |
| [3AS-3](https://lookup.usegis.org/#12-3AS-3) | Aldergrove Rd, Hilton Ln, Hammer Ln | 85 |
| [3AS-4](https://lookup.usegis.org/#12-3AS-4) | Hilton Ln | 3 |
| [3AS-5](https://lookup.usegis.org/#12-3AS-5) | Del Mar Vis, Boynton Prairie Rd, Boynton Prarie Rd | 72 |
| [3AS-7](https://lookup.usegis.org/#12-3AS-7) | Near Glendale Dr | 0 |
| [3AS-9](https://lookup.usegis.org/#12-3AS-9) | Blue Lake; Mad River, Old Fish Hatchery | 92 |
| [3AS-12](https://lookup.usegis.org/#12-3AS-12) | Russell Ln, W End Rd | 34 |
| [3B--1](https://lookup.usegis.org/#12-3B--1) | Blue Lake; Chartin Rd, S Railroad Ave | 849 |
| [3ES-6](https://lookup.usegis.org/#12-3ES-6) | Myrtletown; Oak Ridge Terrace Ln, Eureka Slough | 23 |
| [3ES-7](https://lookup.usegis.org/#12-3ES-7) | Myrtletown and Cutten; Freese Ave, Lucia Ave | 239 |
| [3ES-9](https://lookup.usegis.org/#12-3ES-9) | Myrtletown and Cutten; Redwood Acres Fairgrounds, Hubbard Ln | 12 |
| [3ES-10](https://lookup.usegis.org/#12-3ES-10) | Cummings Rd | 0 |
| [3ES-11](https://lookup.usegis.org/#12-3ES-11) | Near Mitchell Rd | 4 |
| [3ESS6](https://lookup.usegis.org/#12-3ESS6) | Mitchell Rd, Lentell Rd, Browns Rd | 333 |
| [3FW](https://lookup.usegis.org/#12-3FW) | Greenwood Heights Dr, Green Rd, Tree Ln | 259 |
| [3FWF](https://lookup.usegis.org/#12-3FWF) | Greenwood Heights Dr, His Ln, Shale Rd | 161 |
| [3FWF-A](https://lookup.usegis.org/#12-3FWF-A) | Indianola; Ole Hansen Rd, Blue Blossom Ln | 609 |
| [3FWS](https://lookup.usegis.org/#12-3FWS) | Pigeon Point Rd, Pidgeon Point Rd, Myrtle Ave | 670 |
| [3FWS-A](https://lookup.usegis.org/#12-3FWS-A) | Heaven Ln, Cummings Rd | 52 |
| [3GF](https://lookup.usegis.org/#12-3GF) | Palco Rd, Cummings Rd, Elk River Rd | 19 |
| [3GFF](https://lookup.usegis.org/#12-3GFF) | Kneeland Rd, Pacific Lumber Camp Rd | 11 |
| [3GFF-A](https://lookup.usegis.org/#12-3GFF-A) | Langlois Ln, Howard Heights Rd, Howard Heights Dr | 270 |
| [3JC-R](https://lookup.usegis.org/#12-3JC-R) | Nature Ln, Vista Ln, Fickle Hill Rd | 45 |
| [3JCFR](https://lookup.usegis.org/#12-3JCFR) | Idyle Bear Ln, Golf Course Rd, Simmons Ln | 437 |
| [3JCFRA](https://lookup.usegis.org/#12-3JCFRA) | Indianola; Rocky Creek Rd, Old Arcata Rd | 80 |
| [3JCFRB](https://lookup.usegis.org/#12-3JCFRB) | Eureka; Bayside Cutoff, Arcata Bay | 2 |
| [3JCFRC](https://lookup.usegis.org/#12-3JCFRC) | Lindholm Ln | 1 |
| [3JCM](https://lookup.usegis.org/#12-3JCM) | Fickle Hill Rd, Jacoby Creek Rd, Robert Heights Rd | 14 |
| [3JCM-1](https://lookup.usegis.org/#12-3JCM-1) | Near Fickle Hill Rd | 2 |
| [3JCW](https://lookup.usegis.org/#12-3JCW) | Garden Ln, Eric Ln, Robert Heights Ln | 80 |
| [3JCWF](https://lookup.usegis.org/#12-3JCWF) | S Quarry Rd | 0 |
| [3JCWR](https://lookup.usegis.org/#12-3JCWR) | Jacoby Creek Rd, Graham Rd, Fairview Dr | 648 |
| [3JCWRA](https://lookup.usegis.org/#12-3JCWRA) | Stephans Ln, Stevens Ln, Deer Fern Ln | 79 |
| [3KL](https://lookup.usegis.org/#12-3KL) | Mountain View Rd, Tom Shaw Rd, Showers Pass Rd | 46 |
| [3KL-1](https://lookup.usegis.org/#12-3KL-1) | Pacific Lambert Company Rd, Tim Mullen Rd, Barry Rd | 241 |
| [3MA-1](https://lookup.usegis.org/#12-3MA-1) | Manila; Victor Blvd, Peninsula Dr | 413 |
| [3MA-2](https://lookup.usegis.org/#12-3MA-2) | Manila; Gun Club Dr, Carlson Dr | 105 |
| [3MA-3](https://lookup.usegis.org/#12-3MA-3) | Old Samoa Rd, Pacheco Rd, V St | 6 |
| [3PA-1](https://lookup.usegis.org/#12-3PA-1) | Upper Bay Rd, Bay School Rd, Marilann Ct | 55 |
| [3PA-2](https://lookup.usegis.org/#12-3PA-2) | Arcata; Ernest Way, Parton Ln | 331 |
| [3PA-3](https://lookup.usegis.org/#12-3PA-3) | McKinleyville and Arcata; Wymore Rd, Miller Ln | 31 |
| [3PA-3A](https://lookup.usegis.org/#12-3PA-3A) | McKinleyville; Lanphere Rd, Mad River Slough | 106 |
| [3PA-4](https://lookup.usegis.org/#12-3PA-4) | McKinleyville; Warren Creek Rd, W End Rd | 300 |
| [3PA-5](https://lookup.usegis.org/#12-3PA-5) | Mad River Slough | 0 |
| [3PA-6](https://lookup.usegis.org/#12-3PA-6) | 27th St, Foster Ave | 19 |
| [3PESF](https://lookup.usegis.org/#12-3PESF) | Manila; Pedro Ln, Vance Rd | 20 |
| [4E-4F](https://lookup.usegis.org/#12-4E-4F) | Eureka; Indianola Rd, Walker Point Rd | 5 |
| [4E-4J](https://lookup.usegis.org/#12-4E-4J) | Eureka; Indianola Cutoff, Indianola Rd | 0 |
| [4E-11](https://lookup.usegis.org/#12-4E-11) | Eureka; W Washington St, Waterfront Dr | 675 |
| [4E-12](https://lookup.usegis.org/#12-4E-12) | Eureka; W 14th St, W Wabash Ave | 518 |
| [4E-13](https://lookup.usegis.org/#12-4E-13) | Eureka; W Buhne St, W Sonoma St | 1,206 |
| [4E-14](https://lookup.usegis.org/#12-4E-14) | Eureka; B St, Huntoon St | 173 |
| [4E-15](https://lookup.usegis.org/#12-4E-15) | Eureka; Vigo St, W Del Norte St | 4 |
| [4E-20](https://lookup.usegis.org/#12-4E-20) | Eureka; Tomlinson St, Mall Entrance | 56 |
| [4E-21](https://lookup.usegis.org/#12-4E-21) | Eureka; W Dollison St, Pine St | 265 |
| [4E-22](https://lookup.usegis.org/#12-4E-22) | Eureka; W Henderson St, W Creighton St | 490 |
| [4E-23](https://lookup.usegis.org/#12-4E-23) | Eureka; Cottage St, Fort Ave | 517 |
| [4E-24](https://lookup.usegis.org/#12-4E-24) | Eureka; Nevada St, Oregon St | 632 |
| [4E-25](https://lookup.usegis.org/#12-4E-25) | Eureka; Elizabeth St, W Everding St | 609 |
| [4E-31](https://lookup.usegis.org/#12-4E-31) | Eureka; Buhne St, Grotto St | 250 |
| [4E-32](https://lookup.usegis.org/#12-4E-32) | Eureka; Humboldt St, Sonoma St | 868 |
| [4E-33](https://lookup.usegis.org/#12-4E-33) | Eureka; Del Norte St, Huntoon St | 118 |
| [4E-34](https://lookup.usegis.org/#12-4E-34) | Eureka; Hayes St, Buhne St | 210 |
| [4E-34A](https://lookup.usegis.org/#12-4E-34A) | Eureka; J St, Carson St | 130 |
| [4E-40](https://lookup.usegis.org/#12-4E-40) | Eureka; 7th St, P St | 153 |
| [4E-41](https://lookup.usegis.org/#12-4E-41) | Eureka; Jacobs Ave, Eureka Slough | 605 |
| [4E-42](https://lookup.usegis.org/#12-4E-42) | Eureka; R St, S St | 376 |
| [4E-43](https://lookup.usegis.org/#12-4E-43) | Eureka; Eastwood Dr, O St | 314 |
| [4E-44](https://lookup.usegis.org/#12-4E-44) | Eureka; West Ave, East Ave | 731 |
| [4E-45](https://lookup.usegis.org/#12-4E-45) | Eureka; Huntoon Ln, Heather Ln | 176 |
| [4E-46](https://lookup.usegis.org/#12-4E-46) | Eureka; Buhne St, Linda Ln | 123 |
| [4E-46A](https://lookup.usegis.org/#12-4E-46A) | Eureka; Claire Ct, P St | 112 |
| [4E-49](https://lookup.usegis.org/#12-4E-49) | Eureka and Manila; McFarlan St, Dean St | 235 |
| [4E-51](https://lookup.usegis.org/#12-4E-51) | Eureka; Snug Aly, Opera Aly | 253 |
| [4E-52](https://lookup.usegis.org/#12-4E-52) | Eureka; Startare Dr, W Waterfront Dr | 426 |
| [4E-53](https://lookup.usegis.org/#12-4E-53) | Eureka; G St, Grant St | 605 |
| [4E-54](https://lookup.usegis.org/#12-4E-54) | Eureka; J St, M St | 649 |
| [4E-55](https://lookup.usegis.org/#12-4E-55) | Eureka; 8th St, 9th St | 101 |
| [4E-56](https://lookup.usegis.org/#12-4E-56) | Eureka; Wabash Ave, Viewer Aly | 896 |
| [4E-57](https://lookup.usegis.org/#12-4E-57) | Eureka; J St, 17th St | 83 |
| [4ES-3](https://lookup.usegis.org/#12-4ES-3) | Myrtletown; Hoover St, Vernon St | 476 |
| [4ES-4](https://lookup.usegis.org/#12-4ES-4) | Myrtletown; 18th St, Nedra Ave | 664 |
| [4ES-5](https://lookup.usegis.org/#12-4ES-5) | Myrtletown; Edgewood Rd, Middlefield Ln | 397 |
| [4ES-6](https://lookup.usegis.org/#12-4ES-6) | Myrtletown; Pennsylvania Ave, Glenwood St | 439 |
| [4ES-7](https://lookup.usegis.org/#12-4ES-7) | Myrtletown; Harrison Ave, Lucas St | 712 |
| [4ES-8](https://lookup.usegis.org/#12-4ES-8) | Myrtletown; Hall Ave, Viale Ave | 194 |
| [4PE](https://lookup.usegis.org/#12-4PE) | Samoa and Fairhaven; New Navy Base Rd, Vance Rd | 253 |
| [4PE-2](https://lookup.usegis.org/#12-4PE-2) | Samoa Boat Ramp | 1 |
| [4PEF](https://lookup.usegis.org/#12-4PEF) | New Navy Base Rd, Lincoln Rd | 1 |
| [5AS-4](https://lookup.usegis.org/#12-5AS-4) | Fieldbrook | 3 |
| [5AS-5](https://lookup.usegis.org/#12-5AS-5) | McKinleyville and Fieldbrook; Essex Pond, Timmons Rd | 37 |
| [5AS-5A](https://lookup.usegis.org/#12-5AS-5A) | Sunny Acres St, Timmons Rd, Stolpe Ln | 21 |
| [5AS-6](https://lookup.usegis.org/#12-5AS-6) | Essex Pond, Fieldbrook Rd, Glendale Mobile Estate | 56 |
| [5AS-7](https://lookup.usegis.org/#12-5AS-7) | McKinleyville; Essex Gulch Rd, Glendale Dr | 37 |
| [5BL](https://lookup.usegis.org/#12-5BL) | Korbel Dr, Maple Creek Rd, Bald Mountain Rd | 27 |
| [5BL-1](https://lookup.usegis.org/#12-5BL-1) | Old Hwy 200, Liscom Hill Rd, Blue Lake Blvd | 3 |
| [5BLF](https://lookup.usegis.org/#12-5BLF) | Blue Lake; Blue Lake Blvd, Buckley Rd | 275 |
| [5BLF-1](https://lookup.usegis.org/#12-5BLF-1) | Liscom Hill Rd, Laurelwood Ln, Dry Creek Ln | 64 |
| [5BLF-2](https://lookup.usegis.org/#12-5BLF-2) | Near Liscom Hill Rd | 7 |
| [5BLF-3](https://lookup.usegis.org/#12-5BLF-3) | Along Liscom Hill Rd and Hilltop Ln | 26 |
| [5BLFS](https://lookup.usegis.org/#12-5BLFS) | Glendale Dr, Underpass | 10 |
| [5BLFS-1](https://lookup.usegis.org/#12-5BLFS-1) | McAdams Ranch Rd, McAdams Rd, Walton Ln | 221 |
| [5BLS](https://lookup.usegis.org/#12-5BLS) | Fieldbrook; Sawdust Trl, Grassy Creek Rd | 154 |
| [5BM](https://lookup.usegis.org/#12-5BM) | Lake Prairie, Titlow Hill Rd, High Prairie Rd | 38 |
| [5BU](https://lookup.usegis.org/#12-5BU) | Big Lagoon; Hammond Log Pond, Hammond Truck Rd | 236 |
| [5BUS](https://lookup.usegis.org/#12-5BUS) | Westgate Dr, Jennings Rd, Stagecoach Rd | 53 |
| [5BUS-1](https://lookup.usegis.org/#12-5BUS-1) | Big Lagoon; Roundhouse Creek Rd, Oceanview Dr | 53 |
| [5FB](https://lookup.usegis.org/#12-5FB) | Fieldbrook; L 2000, Old Railroad Grade Rd | 32 |
| [5FBS](https://lookup.usegis.org/#12-5FBS) | Fieldbrook and McKinleyville; Rock Pit Rd, Crockett Crossing Rd | 649 |
| [5GP](https://lookup.usegis.org/#12-5GP) | Old Dolly Varden Rd, Stover Rd, Bair Rd | 123 |
| [5KT-1](https://lookup.usegis.org/#12-5KT-1) | Willow Creek; Big Lake, Friday Ridge Rd | 61 |
| [5KT-2](https://lookup.usegis.org/#12-5KT-2) | Willow Creek; Horse Linto Creek Rd, F S N 7N31 | 1 |
| [5KT-3](https://lookup.usegis.org/#12-5KT-3) | Willow Creek and Hoopa; Mill Creek Trl, Mill Creek Lakes | 166 |
| [5KT-4](https://lookup.usegis.org/#12-5KT-4) | Hoopa; Big Hill Rd, Upper Mill Creek Rd | 377 |
| [5KT-5](https://lookup.usegis.org/#12-5KT-5) | Hoopa; Telescope Rd, Bair Rd | 391 |
| [5KT-6](https://lookup.usegis.org/#12-5KT-6) | Hoopa; Hundred Acre Pra Rd, Redwood Grove Rd | 366 |
| [5KT-7](https://lookup.usegis.org/#12-5KT-7) | Hoopa and Weitchpec; Bald Hills Rd, Mosquito Lake | 310 |
| [5KTF1](https://lookup.usegis.org/#12-5KTF1) | Willow Creek; Gypo Ln, South Fork Trinity River | 238 |
| [5KTF2](https://lookup.usegis.org/#12-5KTF2) | Willow Creek; Patterson Rd, Trinity River | 511 |
| [5KTF3](https://lookup.usegis.org/#12-5KTF3) | Willow Creek; Bradburn Ln, Patrica Ln | 134 |
| [5KTS3](https://lookup.usegis.org/#12-5KTS3) | Perch Creek Rd, W Perla Creek Rd, Orleans School Rd | 140 |
| [5MC](https://lookup.usegis.org/#12-5MC) | Snow Camp Lake, P G and E Rd, Maple Creek Rd | 17 |
| [5MCK](https://lookup.usegis.org/#12-5MCK) | Ward Rd, Maple Creek Rd, Barr Rd | 9 |
| [5MK-1](https://lookup.usegis.org/#12-5MK-1) | McKinleyville; School Rd, Fischer Rd | 1,402 |
| [5MK-2](https://lookup.usegis.org/#12-5MK-2) | McKinleyville; Essex Ln, Turner Rd | 950 |
| [5MK-3](https://lookup.usegis.org/#12-5MK-3) | McKinleyville; Bird Ave, Ocean Dr | 758 |
| [5MK-4](https://lookup.usegis.org/#12-5MK-4) | McKinleyville; Holly Dr, Heartwood Dr | 619 |
| [5MK-4A](https://lookup.usegis.org/#12-5MK-4A) | McKinleyville; Dragonfly Dr, Sutter Rd | 913 |
| [5MK-4B](https://lookup.usegis.org/#12-5MK-4B) | McKinleyville; Blackhawk Ln, Sandpiper Ln | 606 |
| [5MK-5](https://lookup.usegis.org/#12-5MK-5) | McKinleyville; Letz Ave, Letz Ln | 1,018 |
| [5MK-5A](https://lookup.usegis.org/#12-5MK-5A) | McKinleyville; Little Pond St, Halfway Ave | 1,025 |
| [5MK-6](https://lookup.usegis.org/#12-5MK-6) | McKinleyville; E Bates Rd, Railroad Dr | 1,153 |
| [5MK-6A](https://lookup.usegis.org/#12-5MK-6A) | McKinleyville; Thiel Ave, McKinleyville Ave | 823 |
| [5MK-7](https://lookup.usegis.org/#12-5MK-7) | McKinleyville; Murray Rd, Babler Rd | 874 |
| [5MK-8](https://lookup.usegis.org/#12-5MK-8) | McKinleyville; Arthur Ln, Dows Prairie Rd | 896 |
| [5MK-9A](https://lookup.usegis.org/#12-5MK-9A) | Fieldbrook; Tip Top Ridge Rd, K and K Rd | 2 |
| [5MK-9B](https://lookup.usegis.org/#12-5MK-9B) | Fieldbrook; along Tip Top Ridge Rd | 0 |
| [5MKS8](https://lookup.usegis.org/#12-5MKS8) | McKinleyville; Patrick Creek Dr | 6 |
| [5MKS8-1](https://lookup.usegis.org/#12-5MKS8-1) | McKinleyville; Patrick Creek Dr | 22 |
| [5MKS9](https://lookup.usegis.org/#12-5MKS9) | Fieldbrook; Old RR Grade N, St Co L 1000 | 1 |
| [5OR](https://lookup.usegis.org/#12-5OR) | Orick; Davison Rd, Freshwater Lagoon | 25 |
| [5ORS](https://lookup.usegis.org/#12-5ORS) | Orick; Hufford Rd, Gunst Rd | 145 |
| [5PA-3](https://lookup.usegis.org/#12-5PA-3) | McKinleyville; Hunts Dr | 6 |
| [5PA-3A](https://lookup.usegis.org/#12-5PA-3A) | McKinleyville; Silva Rd, Reserve Rd | 1 |
| [5PAS](https://lookup.usegis.org/#12-5PAS) | McKinleyville; Clay Rd, Hunts Dr | 101 |
| [5T--1](https://lookup.usegis.org/#12-5T--1) | Trinidad; Ocean, Edwards St | 254 |
| [5TU-1](https://lookup.usegis.org/#12-5TU-1) | Westhaven-Moonstone and Fieldbrook; K and K Rd, Truck Rd | 180 |
| [5TU-2](https://lookup.usegis.org/#12-5TU-2) | Westhaven-Moonstone; Stagecoach Rd, Patricks Point Dr | 301 |
| [5TU-3](https://lookup.usegis.org/#12-5TU-3) | Westhaven-Moonstone and McKinleyville; Crannell Rd, Adams Fox Farm Rd | 337 |
| [5TU-4](https://lookup.usegis.org/#12-5TU-4) | Westhaven-Moonstone; 6th Ave, Westhaven Dr S | 423 |
