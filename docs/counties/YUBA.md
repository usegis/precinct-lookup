# Yuba County precincts

[All counties](../GIS_DATA.md)

Where the [precinct lookup](https://lookup.usegis.org/)'s data for Yuba County comes from, and each precinct it draws.

## Where the data comes from

The precinct map is the Statewide Database's for the June 2026 primary, made from the precinct information the county
sends the Statewide Database. The Statewide Database serves redistricting, which is based on Census population, so its
lines are fit to Census blocks and can differ from the county's own along precinct edges. The county publishes its
consolidated precincts, which group several registration precincts for an election, but not the registration precincts
themselves. The county's November 2026 consolidated precincts fit the Statewide Database's June map closely: by address,
68 of its 77 precincts fall inside a single consolidated precinct. Five (1008, 3002, 3004, 3008 and 3009) are split
between two, which suggests their lines changed for November. The addresses are the county's public address points. A
registration precinct layer would let the lookup use the county's own lines.

- SWDB: [`mprec_115_p26_v01.geojson.zip`](https://statewidedatabase.org/pub/data/P26/c115/mprec_115_p26_v01.geojson.zip)
- GIS: https://gis.yuba.org, https://services5.arcgis.com
- Shapes: [`services5.arcgis.com ConsolidatedVotingPrecinct_082026 0`](https://services5.arcgis.com/THtdW72WxYCCmIVL/arcgis/rest/services/ConsolidatedVotingPrecinct_082026/FeatureServer/0) (consolidated precincts only)
- Shapes: [`gis.yuba.org Public_MapService_MIL1`](https://gis.yuba.org/arcgis/rest/services/Public_MapService_MIL1/MapServer) (`Precinct` layer, not current)
- Address: [`gis.yuba.org Addressing/Addressing_public 0`](https://gis.yuba.org/arcgis/rest/services/Addressing/Addressing_public/FeatureServer/0)
- Lookup: 99.9% of the county's address points (33,838 of 33,839); on SWDB's map

## Precincts

The 77 precinct outlines the lookup uses, each with a description from Census TIGER 2026 (towns,
highways, streets, lakes), linked to the precinct on the map.

**Voters:** registered voters for the June 2, 2026 primary, from the [Statewide Database](https://statewidedatabase.org/)
(SWDB), which counts them for each precinct in the county's voter file, matched here by precinct number.
46,810 of SWDB's 46,810 voters are in a precinct listed here.

| No. | Description | Voters |
| --- | --- | --- |
| [1001](https://lookup.usegis.org/#58-1001) | Linda; Moss Glen Loop, Cobbler Ln | 910 |
| [1002](https://lookup.usegis.org/#58-1002) | Linda; Pond View Dr, Packard Ave | 901 |
| [1003](https://lookup.usegis.org/#58-1003) | Linda; Grove Ave, Montclair Ave | 835 |
| [1004](https://lookup.usegis.org/#58-1004) | Linda; Hammonton Smartville Rd, Hile Ave | 711 |
| [1005](https://lookup.usegis.org/#58-1005) | Linda; Brent, Roberta | 687 |
| [1006](https://lookup.usegis.org/#58-1006) | Linda; Fernwood Dr, Park Cir | 786 |
| [1007](https://lookup.usegis.org/#58-1007) | Linda and Olivehurst; Lindhurst Ave, Waterfall | 692 |
| [1008](https://lookup.usegis.org/#58-1008) | Linda; Simpson Ln, Babbington Rd | 522 |
| [1009](https://lookup.usegis.org/#58-1009) | Linda; Fall River, Sand Dollar | 507 |
| [1010](https://lookup.usegis.org/#58-1010) | Linda; Sunhaven St, Kirkhill Dr | 721 |
| [1011](https://lookup.usegis.org/#58-1011) | Linda; Griffith Ave, Castlewood Mobile | 785 |
| [1012](https://lookup.usegis.org/#58-1012) | Linda; Lochcarron Dr, Turnberry Dr | 328 |
| [2001](https://lookup.usegis.org/#58-2001) | Marysville; Nadene Dr, Val Dr | 835 |
| [2002](https://lookup.usegis.org/#58-2002) | Marysville; Ahern St, Covillaud St | 822 |
| [2003](https://lookup.usegis.org/#58-2003) | Marysville; E 17th St, Buchanan St | 939 |
| [2004](https://lookup.usegis.org/#58-2004) | Marysville; Sampson St, Boulton Way | 777 |
| [2005](https://lookup.usegis.org/#58-2005) | Marysville; Highway 20, Biz Johnson Dr | 826 |
| [2006](https://lookup.usegis.org/#58-2006) | Linda; Garden Ave, Poplar Ave | 651 |
| [2007](https://lookup.usegis.org/#58-2007) | Marysville; Blue St, Swezy St | 491 |
| [2008](https://lookup.usegis.org/#58-2008) | Marysville; Glen St, Hall St | 509 |
| [2009](https://lookup.usegis.org/#58-2009) | Linda; Cottonwood Ave, Riverside Dr | 444 |
| [2010](https://lookup.usegis.org/#58-2010) | Marysville; 6th St, 5th St | 532 |
| [2011](https://lookup.usegis.org/#58-2011) | Marysville; Ellis Lake, Rubel St | 364 |
| [2012](https://lookup.usegis.org/#58-2012) | Marysville; 22nd, 18th St | 249 |
| [2013](https://lookup.usegis.org/#58-2013) | Levee, Feather River, Highway 70 | 599 |
| [2014](https://lookup.usegis.org/#58-2014) | Saddleback Dr, Ellis Rd, Jack Slough | 173 |
| [3001](https://lookup.usegis.org/#58-3001) | Olivehurst; Powerline Rd, 8th Ave | 701 |
| [3002](https://lookup.usegis.org/#58-3002) | Olivehurst and Linda; Chestnut Rd, Aspen Way | 844 |
| [3003](https://lookup.usegis.org/#58-3003) | Olivehurst; Beverly Ave, Baugh St | 734 |
| [3004](https://lookup.usegis.org/#58-3004) | Olivehurst; Skyway, Pacific Ave | 799 |
| [3005](https://lookup.usegis.org/#58-3005) | Olivehurst; Mary Ave, George Ave | 696 |
| [3006](https://lookup.usegis.org/#58-3006) | Olivehurst and Linda; Murphy Rd, Ella Ave | 446 |
| [3007](https://lookup.usegis.org/#58-3007) | Linda; Melody Rd, Grand Ave | 765 |
| [3008](https://lookup.usegis.org/#58-3008) | Olivehurst; Sundari, Glenmore Dr | 768 |
| [3009](https://lookup.usegis.org/#58-3009) | Olivehurst; Citation, Arboga Rd | 486 |
| [3010](https://lookup.usegis.org/#58-3010) | Olivehurst; Lever Ave, Via Grande | 822 |
| [3011](https://lookup.usegis.org/#58-3011) | Olivehurst; Deaton Dr, Larry St | 245 |
| [4001](https://lookup.usegis.org/#58-4001) | Plumas Lake; Minories Dr, Ivy Hatch Way | 582 |
| [4002](https://lookup.usegis.org/#58-4002) | Plumas Lake; Lake of the Woods, Levee Rd | 844 |
| [4003](https://lookup.usegis.org/#58-4003) | Olivehurst and Plumas Lake; Broadway St, Country Club Rd | 711 |
| [4004](https://lookup.usegis.org/#58-4004) | Olivehurst; Maplehurst St, Valley Meadows Dr | 512 |
| [4005](https://lookup.usegis.org/#58-4005) | Plumas Lake; Lost Creek Ranch Dr, Algodon Rd | 831 |
| [4006](https://lookup.usegis.org/#58-4006) | Wheatland; Camp Beale Hwy, Wheatland Rd | 884 |
| [4007](https://lookup.usegis.org/#58-4007) | Wheatland; Hudson, Mesa St | 687 |
| [4008](https://lookup.usegis.org/#58-4008) | Plumas Lake; Hoffman Plumas Rd, Forty Mile Rd | 298 |
| [4009](https://lookup.usegis.org/#58-4009) | Plumas Lake; Tiburon Way, Monterey Way | 636 |
| [4010](https://lookup.usegis.org/#58-4010) | Plumas Lake; Paddington Way, Sundance Dr | 860 |
| [4011](https://lookup.usegis.org/#58-4011) | Plumas Lake; Independence Trl, Plumas Lake Blvd | 538 |
| [4012](https://lookup.usegis.org/#58-4012) | Wheatland; Evergreen Ave, Evergreen Dr | 877 |
| [4013](https://lookup.usegis.org/#58-4013) | Olivehurst; Bamboo, Meadow Ranch St | 649 |
| [4014](https://lookup.usegis.org/#58-4014) | Olivehurst; Wheeler Ranch, Jewelflower | 648 |
| [4015](https://lookup.usegis.org/#58-4015) | Plumas Lake; Bidwell Bar Dr, Golden Gate Dr | 832 |
| [4016](https://lookup.usegis.org/#58-4016) | Plumas Lake; Abrozo Way, Sugarstick Dr | 913 |
| [4017](https://lookup.usegis.org/#58-4017) | Plumas Lake; Atherton Way, Jamison Creek Way | 764 |
| [4018](https://lookup.usegis.org/#58-4018) | Plumas Lake; Notting Hill Way, Stepney Way | 568 |
| [4019](https://lookup.usegis.org/#58-4019) | Plumas Lake; Rio Grande Dr, Colorado Dr | 444 |
| [5001](https://lookup.usegis.org/#58-5001) | Dobbins; Lake Francis, Woods Creek | 599 |
| [5002](https://lookup.usegis.org/#58-5002) | Challenge-Brownsville; Sly Creek Reservoir, La Porte Rd | 235 |
| [5003](https://lookup.usegis.org/#58-5003) | Challenge-Brownsville; Vierra Rd, Lague Rd | 151 |
| [5004](https://lookup.usegis.org/#58-5004) | Regent Way, Rices Texas Hill Rd, Rices Crossing Rd | 640 |
| [5005](https://lookup.usegis.org/#58-5005) | Challenge-Brownsville; Willow Glen Rd, New York Flat Rd | 875 |
| [5006](https://lookup.usegis.org/#58-5006) | Camp Far West Rd, Bear River, Camp Far West Reservoir | 750 |
| [5007](https://lookup.usegis.org/#58-5007) | Loma Rica; Loma Rica Rd, Spring Valley Rd | 725 |
| [5008](https://lookup.usegis.org/#58-5008) | Loma Rica; Fruitland Rd, Los Verjeles Rd | 881 |
| [5009](https://lookup.usegis.org/#58-5009) | Tanabe Rd, Jack Slough Rd, Mathews Ln | 753 |
| [5010](https://lookup.usegis.org/#58-5010) | Stern, Peoria Rd, Spring Valley Rd | 846 |
| [5011](https://lookup.usegis.org/#58-5011) | Scott Forbes Rd, Township Rd, Long Bar Rd | 659 |
| [5012](https://lookup.usegis.org/#58-5012) | Dantoni Rd, Countryside Mobile, Simpson Dantoni Rd | 171 |
| [5013](https://lookup.usegis.org/#58-5013) | Smartsville; Downey Gunning Rd, Old Bonanza Ranch Rd | 233 |
| [5014](https://lookup.usegis.org/#58-5014) | Camptonville; Highway 49, Old Toll Rd | 480 |
| [5015](https://lookup.usegis.org/#58-5015) | Collins Lake, Collins Lake Rd, Skyview Ct | 211 |
| [5016](https://lookup.usegis.org/#58-5016) | Loma Rica; Kimberly Rd, Fargo | 702 |
| [5017](https://lookup.usegis.org/#58-5017) | Hammonton Rd, Brophy Rd, A Rd | 99 |
| [5018](https://lookup.usegis.org/#58-5018) | Hammonton Smartville Rd, N Earle Rd, Laughlin Rd | 257 |
| [5019](https://lookup.usegis.org/#58-5019) | Beale AFB; Gavin Mandry Dr, Warren Shingle Rd | 220 |
| [5020](https://lookup.usegis.org/#58-5020) | Linda; Bernice Ave, Duggin St | 65 |
| [5021](https://lookup.usegis.org/#58-5021) | Dobbins; Lake Mildred, Frenchtown Rd | 278 |
