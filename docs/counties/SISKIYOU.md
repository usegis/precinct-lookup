# Siskiyou County precincts

[All counties](../GIS_DATA.md)

Where the [precinct lookup](https://lookup.usegis.org/)'s data for Siskiyou County comes from, and each precinct it draws.

## Where the data comes from

The precinct map is the county's own Election Precincts 2022 layer, with pieces of the Statewide Database's map for the
June 2026 primary in two places: Dunsmuir and Weed, which the layer shows as areas with no precinct number and the 2026
map numbers 2102 and 3111, and three precincts the 2026 map doesn't have, 1028 (Panther Meadows), 1030 (Edgewood 1) and
3028 (Haystack), which hold almost no addresses. The Statewide Database serves redistricting, which is based on Census
population, so its lines are fit to Census blocks and can differ from the county's own along precinct edges. The
addresses are the county's public address points. With precinct numbers for Dunsmuir and Weed in the layer, the lookup
could use the county's own map everywhere.

- SWDB: [`mprec_093_p26_v01.geojson.zip`](https://statewidedatabase.org/pub/data/P26/c093/mprec_093_p26_v01.geojson.zip)
- GIS: https://services3.arcgis.com (siskiyou)
- Shapes: [`ElectionPrecincts2022 108`](https://services3.arcgis.com/JmPiYilyU1x5zuxM/arcgis/rest/services/ElectionPrecincts2022/FeatureServer/108) (June 2022, patched with SWDB's pieces)
- Address: [`Siskiyou_County_Public_Address_Points 0`](https://services3.arcgis.com/JmPiYilyU1x5zuxM/arcgis/rest/services/Siskiyou_County_Public_Address_Points/FeatureServer/0)
- Lookup: 99.9% of the county's address points (21,522 of 21,523); on the county's layer, patched with SWDB's map

## Precincts

The 83 precinct outlines the lookup uses, each with a description from Census TIGER 2026 (towns,
highways, streets, lakes), linked to the precinct on the map.

**Voters:** registered voters for the June 2, 2026 primary, from the [Statewide Database](https://statewidedatabase.org/)
(SWDB), which counts them for each precinct in the county's voter file, matched here by precinct number.
27,521 of SWDB's 27,521 voters are in a precinct listed here.

| No. | Description | Voters |
| --- | --- | --- |
| [1001](https://lookup.usegis.org/#47-1001) | Ager Beswick Rd, Copco Lake, Patricia Ave | 265 |
| [1002](https://lookup.usegis.org/#47-1002) | Airport Willow Creek Rd, Muttoon Gulch, Paradise Craggy Mountain Rd | 311 |
| [1003](https://lookup.usegis.org/#47-1003) | York Rd, Ager Rd, Montague Ager Rd | 529 |
| [1004](https://lookup.usegis.org/#47-1004) | Iron Gate Lake Rd, Copco Rd, Fall Creek Rd | 1 |
| [1005](https://lookup.usegis.org/#47-1005) | Lakeview Rd, Desavado Rd, Lake Cove Rd | 16 |
| [1006](https://lookup.usegis.org/#47-1006) | Anderson Grade Rd, Yreka Ager Rd | 10 |
| [1007](https://lookup.usegis.org/#47-1007) | Highway 161, Dorris Brownell Rd, Lower Klamath Lake | 176 |
| [1008](https://lookup.usegis.org/#47-1008) | Antelope Creek Lakes, Rainbow Lake, Usfs 42 N16 | 0 |
| [1009](https://lookup.usegis.org/#47-1009) | Mount Hebron and Macdoel; Gillem Lakes, Usfs 44 N 01 | 225 |
| [1010](https://lookup.usegis.org/#47-1010) | McCloud; California Ave, Lawndale Ct | 426 |
| [1011](https://lookup.usegis.org/#47-1011) | McCloud; E Colombero Dr, E Minnesota Ave | 360 |
| [1014](https://lookup.usegis.org/#47-1014) | Whitehorse Flat Reservoir, Old Camp Two Rd, White Deer Lake | 1 |
| [1015](https://lookup.usegis.org/#47-1015) | McCloud; Wintu Glacier, Highway 89 | 206 |
| [1020](https://lookup.usegis.org/#47-1020) | Highway 139, Tule Lake Sump, Hill Rd | 161 |
| [1021](https://lookup.usegis.org/#47-1021) | Anderson Grade, Klamathon Rd, Cougar St | 60 |
| [1022](https://lookup.usegis.org/#47-1022) | Tennant; Usfs 43 N06, Usfs 43 N33 | 37 |
| [1023](https://lookup.usegis.org/#47-1023) | Ball Mountain Little Shasta Rd, Cedar Lake, Harry Cash Rd | 246 |
| [1024](https://lookup.usegis.org/#47-1024) | Bowen Centers Rd, Montague Grenada Rd, Oberlin Rd | 173 |
| [1026](https://lookup.usegis.org/#47-1026) | Co Rd A-12, Co Hwy A12, 99-97 Cutoff | 418 |
| [1027](https://lookup.usegis.org/#47-1027) | Gregory Mountain Rd, Holcomb Rd, W Old Montague Rd | 47 |
| [1032](https://lookup.usegis.org/#47-1032) | S Phillipe Ln, Fiock Rd, Collier Ln | 172 |
| [1105](https://lookup.usegis.org/#47-1105) | Dorris; W 3rd St, W 1st St | 344 |
| [1110](https://lookup.usegis.org/#47-1110) | Montague; Webb St, S 4th St | 787 |
| [1117](https://lookup.usegis.org/#47-1117) | Tulelake; E St, F St | 249 |
| [2001](https://lookup.usegis.org/#47-2001) | Little Crater Lake, Dobkins Lake, Stewart Springs Rd | 64 |
| [2002](https://lookup.usegis.org/#47-2002) | Elderberry Dr, Black Bear Loop, Fuller Dr | 19 |
| [2003](https://lookup.usegis.org/#47-2003) | Eddy Creek Rd, Red Fir Loop, Shasta Valley Rd | 54 |
| [2009](https://lookup.usegis.org/#47-2009) | Dunsmuir; Soda Creek Rd, Castle Lake | 297 |
| [2014](https://lookup.usegis.org/#47-2014) | Dunsmuir; W A Barr Rd, Toad Lake | 887 |
| [2015](https://lookup.usegis.org/#47-2015) | Dunsmuir; Everitt Memorial Hwy, Ski Park Hwy | 572 |
| [2017](https://lookup.usegis.org/#47-2017) | Whitney Glacier, Black Butte Lookout Rd, Clarence King Lake | 0 |
| [2019](https://lookup.usegis.org/#47-2019) | Pine Grove Dr, Abrams Lake, Davis Place Rd | 813 |
| [2102](https://lookup.usegis.org/#47-2102) | Dunsmuir; Dunsmuir Ave, Upper Soda Rd | 928 |
| [2110](https://lookup.usegis.org/#47-2110) | Mount Shasta; Spring Hill Dr, N Mount Shasta Blvd | 726 |
| [2111](https://lookup.usegis.org/#47-2111) | Mount Shasta; N Adams Dr, N Washington Dr | 820 |
| [2115](https://lookup.usegis.org/#47-2115) | Mount Shasta; S Mount Shasta Blvd, S Washington Dr | 694 |
| [3001](https://lookup.usegis.org/#47-3001) | Edgewood and Lake Shastina; Sewage Disposal Pond, Edgewood Rd | 232 |
| [3002](https://lookup.usegis.org/#47-3002) | Gazelle; Big Lake, Freeway Lake | 165 |
| [3004](https://lookup.usegis.org/#47-3004) | Grenada; Old Hwy 99 S, Cram Gulch Rd | 525 |
| [3006](https://lookup.usegis.org/#47-3006) | Lake Shastina; Mountain Wood Dr, Archer Rd | 619 |
| [3007](https://lookup.usegis.org/#47-3007) | Lake Shastina; Hogan Dr, Palmer Dr | 1,080 |
| [3008](https://lookup.usegis.org/#47-3008) | Barton Lake, Salt Lake, Steamboat Lake | 0 |
| [3009](https://lookup.usegis.org/#47-3009) | Lake Shastina; E Louie Rd, Little Spring Creek | 374 |
| [3013](https://lookup.usegis.org/#47-3013) | Edgewood and Carrick; Hoy Rd, Mill Pond | 307 |
| [3014](https://lookup.usegis.org/#47-3014) | Deetz Rd, Summit Dr, N Old Stage Rd | 809 |
| [3021](https://lookup.usegis.org/#47-3021) | College Ave, Aspen Dr, Rancho Pio Rd | 456 |
| [3026](https://lookup.usegis.org/#47-3026) | Bass Lake, River Ranch Rd | 0 |
| [3111](https://lookup.usegis.org/#47-3111) | Weed; S Weed Blvd, Shastina Dr | 1,317 |
| [4028](https://lookup.usegis.org/#47-4028) | Anderson Grade Rd | 15 |
| [4030](https://lookup.usegis.org/#47-4030) | Schulmeyer Rd, Walters Ln, Schulmeyer Gulch Rd | 881 |
| [4110](https://lookup.usegis.org/#47-4110) | Yreka; N Foothill Dr, Juniper Dr | 825 |
| [4112](https://lookup.usegis.org/#47-4112) | Yreka; Yama St, W Miner St | 754 |
| [4115](https://lookup.usegis.org/#47-4115) | Yreka; Apsuun Rd, Greenhorn Reservoir | 846 |
| [4116](https://lookup.usegis.org/#47-4116) | Yreka; Lane St, South St | 501 |
| [4118](https://lookup.usegis.org/#47-4118) | Yreka; Meadowlark Ln, Turre St | 801 |
| [4121](https://lookup.usegis.org/#47-4121) | Yreka; Osgood Mine Rd, Northridge Dr | 668 |
| [5001](https://lookup.usegis.org/#47-5001) | Jackson Lake, East Boulder Lake, Eaton Lakes | 122 |
| [5002](https://lookup.usegis.org/#47-5002) | Lower Caribou Lake, Russian Lake, Caribou Lake | 19 |
| [5003](https://lookup.usegis.org/#47-5003) | Greenview; Oro Fino Pond, Scott River Rd | 606 |
| [5005](https://lookup.usegis.org/#47-5005) | Etna; Taylor Lake, Smith Lake | 902 |
| [5007](https://lookup.usegis.org/#47-5007) | Yellow Jacket Rd, Godfrey Ranch Rd, Forest Hwy 93 | 55 |
| [5008](https://lookup.usegis.org/#47-5008) | Turk Lake, McAdams Creek Rd, Tyler Gulch Rd | 578 |
| [5009](https://lookup.usegis.org/#47-5009) | Dutch Creek Rd, Empire Creek Rd, 48 N 24 | 32 |
| [5010](https://lookup.usegis.org/#47-5010) | 12 Rd, Horse Creek Rd, 46N53 | 106 |
| [5011](https://lookup.usegis.org/#47-5011) | Happy Camp; Elk Creek Rd, Devils Punchbowl | 511 |
| [5012](https://lookup.usegis.org/#47-5012) | Hornbrook; Copco Rd, Iron Gate Lake Rd | 303 |
| [5013](https://lookup.usegis.org/#47-5013) | Hilt-Hungry Rd, Trestle Rd, Beaver Creek Rd | 31 |
| [5015](https://lookup.usegis.org/#47-5015) | Lower Wright Lake, Emigrant Creek Rd, Campbell Lake | 321 |
| [5016](https://lookup.usegis.org/#47-5016) | Big Blue Lake, Hancock Lake, Paynes Lake | 28 |
| [5017](https://lookup.usegis.org/#47-5017) | Scott River Rd, Mill Creek Rd, FS Rd 45N63 | 51 |
| [5018](https://lookup.usegis.org/#47-5018) | 1040 Rd, 1055 Rd, 1035 Rd | 161 |
| [5019](https://lookup.usegis.org/#47-5019) | Highway 96, FS Rd 14N01, Cuddihy Lakes | 68 |
| [5024](https://lookup.usegis.org/#47-5024) | Ladd Rd | 48 |
| [5025](https://lookup.usegis.org/#47-5025) | McKinney Creek Rd, Barkhouse Creek Rd, 46N40 | 76 |
| [5026](https://lookup.usegis.org/#47-5026) | Ash Creek Rd, Ditch Creek Rd, CCC Rd | 63 |
| [5028](https://lookup.usegis.org/#47-5028) | Hawkinsville Humbug Rd, Old Shasta River Rd, Long Gulch Rd | 99 |
| [5030](https://lookup.usegis.org/#47-5030) | Klamath River Rd, Dead End Rd, Yreka Walker Rd | 1 |
| [5032](https://lookup.usegis.org/#47-5032) | Klamath River Rd, Klamath River, Humbug Creek Rd | 12 |
| [5034](https://lookup.usegis.org/#47-5034) | Hudson Rd, Klamath River | 4 |
| [5036](https://lookup.usegis.org/#47-5036) | Humbug Creek Rd, FS Rd 45N91, Yreka Walker Rd | 5 |
| [5038](https://lookup.usegis.org/#47-5038) | Ridge Rd, Greenhorn Rd, Humbug Rd | 242 |
| [5103](https://lookup.usegis.org/#47-5103) | Etna; Howell Ave, Collier Way | 414 |
| [5107](https://lookup.usegis.org/#47-5107) | Fort Jones; Marble View Ave, Newton St | 394 |
