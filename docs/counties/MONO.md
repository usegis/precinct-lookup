# Mono County precincts

[All counties](../GIS_DATA.md)

Where the [precinct lookup](https://lookup.usegis.org/)'s data for Mono County comes from, and each precinct it draws.

## Where the data comes from

Both the precinct map and the addresses come from the county's own public map layers, which the lookup reads again each
time it's rebuilt. When the county updates either layer, the lookup follows without anyone sending a file.

- GIS: https://gis.mono.ca.gov
- Shapes: [`OpenData/Districts 22`](https://gis.mono.ca.gov/webgis/rest/services/OpenData/Districts/MapServer/22) (6/24)
- Address: [`OpenData/e911 2`](https://gis.mono.ca.gov/webgis/rest/services/OpenData/e911/MapServer/2)
- Lookup: 99.9% of the county's address points (9,150 of 9,152)

## Precincts

The 12 precinct outlines the lookup uses, each with a description from Census TIGER 2026 (towns,
highways, streets, lakes), linked to the precinct on the map.

**Voters:** registered voters for the June 2, 2026 primary, from the [Statewide Database](https://statewidedatabase.org/)
(SWDB), which counts them for each precinct in the county's voter file, matched here by precinct number.
7,961 of SWDB's 7,961 voters are in a precinct listed here.

| No. | Description | Voters |
| --- | --- | --- |
| [1](https://lookup.usegis.org/#26-1) | Coleville and Topaz; Mill Canyon Rd, Topaz Lake | 605 |
| [3](https://lookup.usegis.org/#26-3) | Bridgeport and Twin Lakes; Twin Lakes Rd, Twin Lakes | 427 |
| [4](https://lookup.usegis.org/#26-4) | Benton and Chalfant; Highway 6, Fish Slough Rd | 810 |
| [5](https://lookup.usegis.org/#26-5) | June Lake; 2S10, Waugh Lake | 450 |
| [6](https://lookup.usegis.org/#26-6) | Mono City and Lee Vining; Mc Pherson Grade, Conness Lakes | 317 |
| [7](https://lookup.usegis.org/#26-7) | McGee Creek and Aspen Springs; Hilton Creek Lakes, Owens Gorge Rd | 962 |
| [8](https://lookup.usegis.org/#26-8) | Mammoth Lakes; 1517, Adobe Lake | 197 |
| [9](https://lookup.usegis.org/#26-9) | Mammoth Lakes; 3S89 Rd, Canyon Blvd | 951 |
| [10](https://lookup.usegis.org/#26-10) | Mammoth Lakes; Old Mammoth Rd, Meridian Blvd | 904 |
| [11](https://lookup.usegis.org/#26-11) | Paradise and Swall Meadows; Lower Rock Creek Rd, Gorge Rd | 314 |
| [12](https://lookup.usegis.org/#26-12) | Mammoth Lakes; Dry Creek Rd, Forest Trl | 1,373 |
| [13](https://lookup.usegis.org/#26-13) | Mammoth Lakes; Hot Creek Hatchery Rd, Sherwin Lakes | 651 |
