# Siskiyou County precincts

[All counties](../GIS_DATA.md)

Where the [precinct lookup](https://lookup.usegis.org/)'s data for Siskiyou County comes from, and each precinct it draws.

## Where the data comes from

The precinct map is the county's own Election Precincts 2022 layer, with pieces of the Statewide Database's map for the
June 2026 primary in three precincts that map doesn't have, 1028 (Panther Meadows), 1030 (Edgewood 1) and 3028
(Haystack), which hold almost no addresses. The Statewide Database adjusts its precinct shapes to fit Census blocks, so
its lines can differ from the county's own along precinct edges. The street ranges come from the Registrar's street
guide, which lists each street range with its precinct; the county's public address points and the map fill in streets
the guide doesn't list. The layer shows Dunsmuir and Weed as areas with no precinct number, so the map draws them as
2102 and 3111, the 2026 map's numbers. The guide splits each city in two, so 2101 and 3112 answer without an outline.
Those numbers in the layer would let it stand on its own.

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

**Name:** the county's own name for the precinct, as the county writes it.

| No. | Name | Description | Voters |
| --- | --- | --- | --- |
| [1001](https://lookup.usegis.org/#47-1001) | Bogus | Ager Beswick Rd, Copco Lake, Patricia Ave | 265 |
| [1002](https://lookup.usegis.org/#47-1002) | Montague 2 | Airport Willow Creek Rd, Muttoon Gulch, Paradise Craggy Mountain Rd | 311 |
| [1003](https://lookup.usegis.org/#47-1003) | Willow Creek | York Rd, Ager Rd, Montague Ager Rd | 529 |
| [1004](https://lookup.usegis.org/#47-1004) | Copco | Iron Gate Lake Rd, Copco Rd, Fall Creek Rd | 1 |
| [1005](https://lookup.usegis.org/#47-1005) | Iron Gate | Lakeview Rd, Desavado Rd, Lake Cove Rd | 16 |
| [1006](https://lookup.usegis.org/#47-1006) | Hawkinsville 1 | Anderson Grade Rd, Yreka Ager Rd | 10 |
| [1007](https://lookup.usegis.org/#47-1007) | Dorris 2 | Highway 161, Dorris Brownell Rd, Lower Klamath Lake | 176 |
| [1008](https://lookup.usegis.org/#47-1008) | Grass Lake | Antelope Creek Lakes, Rainbow Lake, Usfs 42 N16 | 0 |
| [1009](https://lookup.usegis.org/#47-1009) | Macdoel | Mount Hebron and Macdoel; Gillem Lakes, Usfs 44 N 01 | 225 |
| [1010](https://lookup.usegis.org/#47-1010) | McCloud 1 | McCloud; California Ave, Lawndale Ct | 426 |
| [1011](https://lookup.usegis.org/#47-1011) | McCloud 2 | McCloud; E Colombero Dr, E Minnesota Ave | 360 |
| [1014](https://lookup.usegis.org/#47-1014) | Pondosa | Whitehorse Flat Reservoir, Old Camp Two Rd, White Deer Lake | 1 |
| [1015](https://lookup.usegis.org/#47-1015) | McCloud 3 | McCloud; Wintu Glacier, Highway 89 | 206 |
| [1020](https://lookup.usegis.org/#47-1020) | Tulelake 2 | Highway 139, Tule Lake Sump, Hill Rd | 161 |
| [1021](https://lookup.usegis.org/#47-1021) | Klamathon | Anderson Grade, Klamathon Rd, Cougar St | 60 |
| [1022](https://lookup.usegis.org/#47-1022) | Tennant | Tennant; Usfs 43 N06, Usfs 43 N33 | 37 |
| [1023](https://lookup.usegis.org/#47-1023) | Little Shasta A | Ball Mountain Little Shasta Rd, Cedar Lake, Harry Cash Rd | 246 |
| [1024](https://lookup.usegis.org/#47-1024) | Shasta River 2 | Bowen Centers Rd, Montague Grenada Rd, Oberlin Rd | 173 |
| [1026](https://lookup.usegis.org/#47-1026) | Big Springs | Co Rd A-12, Co Hwy A12, 99-97 Cutoff | 418 |
| [1027](https://lookup.usegis.org/#47-1027) | Montague 4 | Gregory Mountain Rd, Holcomb Rd, W Old Montague Rd | 47 |
| [1032](https://lookup.usegis.org/#47-1032) | Greenhorn 6 | S Phillipe Ln, Fiock Rd, Collier Ln | 172 |
| [1105](https://lookup.usegis.org/#47-1105) | Dorris 1 | Dorris; W 3rd St, W 1st St | 344 |
| [1110](https://lookup.usegis.org/#47-1110) | Montague 1 | Montague; Webb St, S 4th St | 787 |
| [1117](https://lookup.usegis.org/#47-1117) | Tulelake 1 | Tulelake; E St, F St | 249 |
| [2001](https://lookup.usegis.org/#47-2001) | Butteville | Little Crater Lake, Dobkins Lake, Stewart Springs Rd | 64 |
| [2002](https://lookup.usegis.org/#47-2002) | Hammond | Elderberry Dr, Black Bear Loop, Fuller Dr | 19 |
| [2003](https://lookup.usegis.org/#47-2003) | Springs | Eddy Creek Rd, Red Fir Loop, Shasta Valley Rd | 54 |
| [2009](https://lookup.usegis.org/#47-2009) | Dunsmuir 3 | Dunsmuir; Soda Creek Rd, Castle Lake | 297 |
| [2014](https://lookup.usegis.org/#47-2014) | Mt Shasta 3 | Dunsmuir; W A Barr Rd, Toad Lake | 887 |
| [2015](https://lookup.usegis.org/#47-2015) | Mt Shasta 5 | Dunsmuir; Everitt Memorial Hwy, Ski Park Hwy | 572 |
| [2017](https://lookup.usegis.org/#47-2017) | Black Butte | Whitney Glacier, Black Butte Lookout Rd, Clarence King Lake | 0 |
| [2019](https://lookup.usegis.org/#47-2019) | Kinstrey | Pine Grove Dr, Abrams Lake, Davis Place Rd | 813 |
| [2102](https://lookup.usegis.org/#47-2102) | City of Dunsmuir | Dunsmuir; Dunsmuir Ave, Upper Soda Rd | 928 |
| [2110](https://lookup.usegis.org/#47-2110) | Mt Shasta 1 | Mount Shasta; Spring Hill Dr, N Mount Shasta Blvd | 726 |
| [2111](https://lookup.usegis.org/#47-2111) | Mt Shasta 2 | Mount Shasta; N Adams Dr, N Washington Dr | 820 |
| [2115](https://lookup.usegis.org/#47-2115) | Mt Shasta 4 | Mount Shasta; S Mount Shasta Blvd, S Washington Dr | 694 |
| [3001](https://lookup.usegis.org/#47-3001) | Edgewood | Edgewood and Lake Shastina; Sewage Disposal Pond, Edgewood Rd | 232 |
| [3002](https://lookup.usegis.org/#47-3002) | Gazelle | Gazelle; Big Lake, Freeway Lake | 165 |
| [3004](https://lookup.usegis.org/#47-3004) | Grenada | Grenada; Old Hwy 99 S, Cram Gulch Rd | 525 |
| [3006](https://lookup.usegis.org/#47-3006) | Lake Shastina M | Lake Shastina; Mountain Wood Dr, Archer Rd | 619 |
| [3007](https://lookup.usegis.org/#47-3007) | Lake Shastina E | Lake Shastina; Hogan Dr, Palmer Dr | 1,080 |
| [3008](https://lookup.usegis.org/#47-3008) | Little Shasta B | Barton Lake, Salt Lake, Steamboat Lake | 0 |
| [3009](https://lookup.usegis.org/#47-3009) | Mayten | Lake Shastina; E Louie Rd, Little Spring Creek | 374 |
| [3013](https://lookup.usegis.org/#47-3013) | Warren | Edgewood and Carrick; Hoy Rd, Mill Pond | 307 |
| [3014](https://lookup.usegis.org/#47-3014) | Sisson | Deetz Rd, Summit Dr, N Old Stage Rd | 809 |
| [3021](https://lookup.usegis.org/#47-3021) | Weed 3 | College Ave, Aspen Dr, Rancho Pio Rd | 456 |
| [3026](https://lookup.usegis.org/#47-3026) | Montague 3 | Bass Lake, River Ranch Rd | 0 |
| [3111](https://lookup.usegis.org/#47-3111) | City of Weed | Weed; S Weed Blvd, Shastina Dr | 1,317 |
| [4028](https://lookup.usegis.org/#47-4028) | Yreka U | Anderson Grade Rd | 15 |
| [4030](https://lookup.usegis.org/#47-4030) | Forest Mountain | Schulmeyer Rd, Walters Ln, Schulmeyer Gulch Rd | 881 |
| [4110](https://lookup.usegis.org/#47-4110) | Yreka 1 | Yreka; N Foothill Dr, Juniper Dr | 825 |
| [4112](https://lookup.usegis.org/#47-4112) | Yreka 2 | Yreka; Yama St, W Miner St | 754 |
| [4115](https://lookup.usegis.org/#47-4115) | Yreka 3 | Yreka; Apsuun Rd, Greenhorn Reservoir | 846 |
| [4116](https://lookup.usegis.org/#47-4116) | Yreka 4 | Yreka; Lane St, South St | 501 |
| [4118](https://lookup.usegis.org/#47-4118) | Yreka 5 | Yreka; Meadowlark Ln, Turre St | 801 |
| [4121](https://lookup.usegis.org/#47-4121) | Yreka 6 | Yreka; Osgood Mine Rd, Northridge Dr | 668 |
| [5001](https://lookup.usegis.org/#47-5001) | Callahan | Jackson Lake, East Boulder Lake, Eaton Lakes | 122 |
| [5002](https://lookup.usegis.org/#47-5002) | Cecilville | Lower Caribou Lake, Russian Lake, Caribou Lake | 19 |
| [5003](https://lookup.usegis.org/#47-5003) | Greenview | Greenview; Oro Fino Pond, Scott River Rd | 606 |
| [5005](https://lookup.usegis.org/#47-5005) | Etna 2 | Etna; Taylor Lake, Smith Lake | 902 |
| [5007](https://lookup.usegis.org/#47-5007) | Forks of Salmon | Yellow Jacket Rd, Godfrey Ranch Rd, Forest Hwy 93 | 55 |
| [5008](https://lookup.usegis.org/#47-5008) | Fort Jones 2 | Turk Lake, McAdams Creek Rd, Tyler Gulch Rd | 578 |
| [5009](https://lookup.usegis.org/#47-5009) | Klamath River | Dutch Creek Rd, Empire Creek Rd, 48 N 24 | 32 |
| [5010](https://lookup.usegis.org/#47-5010) | Horse Creek | 12 Rd, Horse Creek Rd, 46N53 | 106 |
| [5011](https://lookup.usegis.org/#47-5011) | Happy Camp | Happy Camp; Elk Creek Rd, Devils Punchbowl | 511 |
| [5012](https://lookup.usegis.org/#47-5012) | Hornbrook | Hornbrook; Copco Rd, Iron Gate Lake Rd | 303 |
| [5013](https://lookup.usegis.org/#47-5013) | Hilt | Hilt-Hungry Rd, Trestle Rd, Beaver Creek Rd | 31 |
| [5015](https://lookup.usegis.org/#47-5015) | Quartz Valley | Lower Wright Lake, Emigrant Creek Rd, Campbell Lake | 321 |
| [5016](https://lookup.usegis.org/#47-5016) | Sawyers Bar | Big Blue Lake, Hancock Lake, Paynes Lake | 28 |
| [5017](https://lookup.usegis.org/#47-5017) | Scott Bar | Scott River Rd, Mill Creek Rd, FS Rd 45N63 | 51 |
| [5018](https://lookup.usegis.org/#47-5018) | Seiad | 1040 Rd, 1055 Rd, 1035 Rd | 161 |
| [5019](https://lookup.usegis.org/#47-5019) | Somes Bar | Highway 96, FS Rd 14N01, Cuddihy Lakes | 68 |
| [5024](https://lookup.usegis.org/#47-5024) | Hamburg | Ladd Rd | 48 |
| [5025](https://lookup.usegis.org/#47-5025) | Walker 5 | McKinney Creek Rd, Barkhouse Creek Rd, 46N40 | 76 |
| [5026](https://lookup.usegis.org/#47-5026) | Cottonwood A | Ash Creek Rd, Ditch Creek Rd, CCC Rd | 63 |
| [5028](https://lookup.usegis.org/#47-5028) | Hawkinsville 4 | Hawkinsville Humbug Rd, Old Shasta River Rd, Long Gulch Rd | 99 |
| [5030](https://lookup.usegis.org/#47-5030) | Oak Knoll | Klamath River Rd, Dead End Rd, Yreka Walker Rd | 1 |
| [5032](https://lookup.usegis.org/#47-5032) | Gottville | Klamath River Rd, Klamath River, Humbug Creek Rd | 12 |
| [5034](https://lookup.usegis.org/#47-5034) | Cottonwood B | Hudson Rd, Klamath River | 4 |
| [5036](https://lookup.usegis.org/#47-5036) | Humbug | Humbug Creek Rd, FS Rd 45N91, Yreka Walker Rd | 5 |
| [5038](https://lookup.usegis.org/#47-5038) | Greenhorn 5 | Ridge Rd, Greenhorn Rd, Humbug Rd | 242 |
| [5103](https://lookup.usegis.org/#47-5103) | Etna 1 | Etna; Howell Ave, Collier Way | 414 |
| [5107](https://lookup.usegis.org/#47-5107) | Fort Jones 1 | Fort Jones; Marble View Ave, Newton St | 394 |
