# Lake County precincts

[All counties](../GIS_DATA.md)

Where the [precinct lookup](https://lookup.usegis.org/)'s data for Lake County comes from, and each precinct it draws.

## Where the data comes from

The precinct map is the county's own 2025 precinct layer, which names each precinct but doesn't number it. For 64 of its
81 precincts, the number comes from the Statewide Database's map for the November 2024 general, where the name and the
number cover the same parcels. The other 17 changed in 2025, so for those areas the lookup uses the Statewide Database's
map, which is fit to Census blocks and can differ from the county's own along precinct edges. The addresses are site
addresses on the county's public parcel layer, with its road layer filling in. Numbers on the county's precinct layer
would let the lookup use the county's own lines everywhere.

- SWDB: [`mprec_033_g24_v01.geojson.zip`](https://statewidedatabase.org/pub/data/G24/c033/mprec_033_g24_v01.geojson.zip)
- GIS: https://gis.lakecountyca.gov
- Shapes: [`Districts/Districts 1`](https://gis.lakecountyca.gov/server/rest/services/Districts/Districts/MapServer/1) (2025, names only; 64 of 81 numbered from SWDB's map)
- Parcel: [`Parcels 0`](https://gis.lakecountyca.gov/server/rest/services/Parcels/MapServer/0)
- Roads: [`Elections/Roads 1`](https://gis.lakecountyca.gov/server/rest/services/Elections/Roads/MapServer/1)
- Lookup: 99.9% of the county's parcel addresses (63,227 of 63,236); on the county's layer, patched with SWDB's map

## Precincts

The 81 precinct outlines the lookup uses, each with a description from Census TIGER 2026 (towns,
highways, streets, lakes), linked to the precinct on the map.

**Voters:** registered voters for the November 5, 2024 general, from the [Statewide Database](https://statewidedatabase.org/)
(SWDB), which counts them for each precinct in the county's voter file, matched here by precinct number.
37,669 of SWDB's 37,669 voters are in a precinct listed here.

| No. | Description | Voters |
| --- | --- | --- |
| [111](https://lookup.usegis.org/#17-111) | Middletown; Oat Hill Rd, Detert Reservoir | 699 |
| [112](https://lookup.usegis.org/#17-112) | Middletown; Co Rd 109, Harbin Springs Rd | 464 |
| [113](https://lookup.usegis.org/#17-113) | Hidden Valley Lake; Eagle Rock Rd, Conestoga Rd | 530 |
| [114](https://lookup.usegis.org/#17-114) | Hidden Valley Lake; Coyle Springs Rd, Stonegate Rd | 414 |
| [115](https://lookup.usegis.org/#17-115) | Hidden Valley Lake; N Shore Dr, Hidden Valley Lake | 794 |
| [116](https://lookup.usegis.org/#17-116) | Hidden Valley Lake; Spyglass Rd, Hidden Valley Rd | 891 |
| [117](https://lookup.usegis.org/#17-117) | Hidden Valley Lake; Powder Horn Rd, Donkey Hill Rd | 378 |
| [118](https://lookup.usegis.org/#17-118) | Hidden Valley Lake; Mountain Meadow S, Mountain Meadow N | 655 |
| [120](https://lookup.usegis.org/#17-120) | Hidden Valley Lake; Yankee Valley Rd, Honey Hill Dr | 261 |
| [121](https://lookup.usegis.org/#17-121) | Hidden Valley Lake; Noble Ranch Rd, Canyon Rd | 241 |
| [122](https://lookup.usegis.org/#17-122) | Jerusalem Grade, Jeep Trl, Co Rd 106 | 28 |
| [123](https://lookup.usegis.org/#17-123) | Hidden Valley Lake and Middletown; Grange Rd, Mc Creary Lake | 168 |
| [126](https://lookup.usegis.org/#17-126) | Snow Lake, Riata Rd, Sky High Ridge Rd | 579 |
| [127](https://lookup.usegis.org/#17-127) | Lower Lake; Co Rd 219, Quarterhorse Ln | 573 |
| [128](https://lookup.usegis.org/#17-128) | Clearlake; Dam Rd, Trouble Ln | 43 |
| [130](https://lookup.usegis.org/#17-130) | Perini Rd, Co Rd 142, Perini Cutoff | 18 |
| [131](https://lookup.usegis.org/#17-131) | Lower Lake; Teklas Way, Bell Ave | 140 |
| [132](https://lookup.usegis.org/#17-132) | Rocky Creek Rd, Co Rd 140, Morgan Valley Rd | 40 |
| [141](https://lookup.usegis.org/#17-141) | Clearlake; Lakeside Dr, Huron Ave | 609 |
| [142](https://lookup.usegis.org/#17-142) | Clearlake; Highlands Harbor Rd, Meadowbrook Dr | 498 |
| [211](https://lookup.usegis.org/#17-211) | Clearlake; Borax Lake, Carter Ln | 860 |
| [212](https://lookup.usegis.org/#17-212) | Clearlake; Burns Valley Rd, Woodland Dr | 881 |
| [213](https://lookup.usegis.org/#17-213) | Clearlake; Walnut Ave, Austin Rd | 435 |
| [214](https://lookup.usegis.org/#17-214) | Clearlake; Robin Ln, Rumsey Rd | 557 |
| [215](https://lookup.usegis.org/#17-215) | Clearlake; Alvita Ave, Valley Ave | 475 |
| [216](https://lookup.usegis.org/#17-216) | Clearlake; Palmer Ave, Emory Ave | 351 |
| [217](https://lookup.usegis.org/#17-217) | Clearlake; Davis Ave, Co Rd 213B | 867 |
| [218](https://lookup.usegis.org/#17-218) | Clearlake; 36th Ave, 34th Ave | 846 |
| [219](https://lookup.usegis.org/#17-219) | Clearlake; 18th Ave, 21st Ave | 708 |
| [222](https://lookup.usegis.org/#17-222) | Clearlake; Co Rd 215B, Ogulin Canyon Rd | 15 |
| [311](https://lookup.usegis.org/#17-311) | Upper Lake; Sam Alley Ridge Rd, 16 N 19 Rd | 915 |
| [312](https://lookup.usegis.org/#17-312) | Upper Lake; Lower Blue Lake, Blue Lakes | 675 |
| [341](https://lookup.usegis.org/#17-341) | Nice; High St, Co Rd 309A | 784 |
| [342](https://lookup.usegis.org/#17-342) | Nice; Co Rd 306S, Springe St | 599 |
| [343](https://lookup.usegis.org/#17-343) | Gilbert Creek, Bartlett Springs Rd, Co Rd 303 | 19 |
| [351](https://lookup.usegis.org/#17-351) | Lucerne; Dunstan Rd, Co Rd 307Y | 560 |
| [352](https://lookup.usegis.org/#17-352) | Lucerne; Leslie Rd, Fulton Rd | 516 |
| [353](https://lookup.usegis.org/#17-353) | Lucerne; Panoramic Dr, Co Rd 307By | 584 |
| [354](https://lookup.usegis.org/#17-354) | Co Rd 222, Glenhaven Dr, Co Rd 220 | 164 |
| [361](https://lookup.usegis.org/#17-361) | Lake Pillsbury, 8 W 18 Trl, 20 N 01 Rd | 56 |
| [371](https://lookup.usegis.org/#17-371) | Indian Valley Reservoir, Bartlett Springs Rd, Co Rd 303 | 4 |
| [381](https://lookup.usegis.org/#17-381) | Spring Valley; New Long Valley Rd, Co Rd 221 | 623 |
| [382](https://lookup.usegis.org/#17-382) | Clearlake Oaks; Co Rd 220, Red Rock Ct | 472 |
| [383](https://lookup.usegis.org/#17-383) | Clearlake Oaks; Island Dr, Island Cir | 586 |
| [384](https://lookup.usegis.org/#17-384) | Clearlake Oaks; Orchard Shore Dr, Co Rd 218 | 435 |
| [390](https://lookup.usegis.org/#17-390) | Clearlake; Crestview Dr, Co Rd 206 | 182 |
| [391](https://lookup.usegis.org/#17-391) | Clearlake Oaks; Pomo Rd, Sulphur Bank Mine Rd | 175 |
| [392](https://lookup.usegis.org/#17-392) | Clearlake; Pond Rd, Reid Ln | 16 |
| [411](https://lookup.usegis.org/#17-411) | Lakeport; 20th St, Forest Dr | 695 |
| [412](https://lookup.usegis.org/#17-412) | Lakeport; 11th St, Clearlake Ave | 745 |
| [413](https://lookup.usegis.org/#17-413) | Lakeport; 6th St, Central Park Ave | 725 |
| [414](https://lookup.usegis.org/#17-414) | Lakeport; Parallel Dr, S Main St | 939 |
| [421](https://lookup.usegis.org/#17-421) | North Lakeport and Lakeport; Eachus Lake, Hidden Lake | 447 |
| [422](https://lookup.usegis.org/#17-422) | Lakeport; Dessie Dr, Ora Lake | 483 |
| [430](https://lookup.usegis.org/#17-430) | North Lakeport; Lake Whalen, Zeno Rd | 657 |
| [431](https://lookup.usegis.org/#17-431) | North Lakeport; Westlake Rd, Co Rd 400 | 417 |
| [432](https://lookup.usegis.org/#17-432) | North Lakeport and Lakeport; Crystal Lake Way, Co Rd 400 | 873 |
| [441](https://lookup.usegis.org/#17-441) | Lakeport; S Fork Scotts Creek Rd, Boundary Ridge Trl | 389 |
| [442](https://lookup.usegis.org/#17-442) | Lakeport; Mission Rancheria Rd, Reeves Ln | 446 |
| [451](https://lookup.usegis.org/#17-451) | Kelseyville; Co Rd 541, Kelsey Creek | 492 |
| [452](https://lookup.usegis.org/#17-452) | State Park Rd, Soda Bay Rd, Co Rd 502 | 94 |
| [455](https://lookup.usegis.org/#17-455) | Soda Bay; Junipero Ave, Pine Dr | 259 |
| [461](https://lookup.usegis.org/#17-461) | Vernal Dr, Ridge Rd, Red Rock Rd | 69 |
| [471](https://lookup.usegis.org/#17-471) | Highland Springs Reservoir, Adobe Creek Rd, E Highland Springs Rd | 32 |
| [511](https://lookup.usegis.org/#17-511) | Kelseyville; Co Rd 504, Loasa Rd | 96 |
| [519](https://lookup.usegis.org/#17-519) | Soda Bay; Co Rd 535, Riviera Heights Dr | 441 |
| [520](https://lookup.usegis.org/#17-520) | Kelseyville; Gaddy Ln, Co Rd 505 | 773 |
| [521](https://lookup.usegis.org/#17-521) | Kelseyville; Co Rd 516, Live Oak Dr | 816 |
| [522](https://lookup.usegis.org/#17-522) | Kelseyville; Kelsey Creek Dr, Co Rd 542 | 777 |
| [530](https://lookup.usegis.org/#17-530) | Clearlake Riviera; Konocti Bay Rd, Co Rd 502A | 343 |
| [531](https://lookup.usegis.org/#17-531) | Clearlake Riviera; Hawaina Way, Co Rd 219 | 561 |
| [532](https://lookup.usegis.org/#17-532) | Clearlake Riviera; Co Rd 501, Vista Dr | 753 |
| [533](https://lookup.usegis.org/#17-533) | Clearlake Riviera; Red Hill Rd, Red Hills Rd | 416 |
| [534](https://lookup.usegis.org/#17-534) | Clearlake Riviera; Soda Bay Rd, Co Rd 502 | 545 |
| [541](https://lookup.usegis.org/#17-541) | Little Borax Lake, Co Rd 502J, E Lake Dr | 709 |
| [551](https://lookup.usegis.org/#17-551) | Thurston Lake, Point Lakeview Rd, Anderson Rd | 117 |
| [561](https://lookup.usegis.org/#17-561) | Cobb; Boggs Lake, Co Rd 515A | 771 |
| [571](https://lookup.usegis.org/#17-571) | Cobb; Fox Dr, Co Rd 137P | 521 |
| [581](https://lookup.usegis.org/#17-581) | Cobb; Co Rd 300, Ford Flat Rd | 589 |
| [591](https://lookup.usegis.org/#17-591) | Seigler Canyon Rd, Co Rd 137, Doten Rd | 296 |
| [water](https://lookup.usegis.org/#17-water) | Clear Lake | 0 |
