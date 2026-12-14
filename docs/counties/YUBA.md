# Yuba County precincts

[All counties](../GIS_DATA.md)

Where the [precinct lookup](https://lookup.usegis.org/)'s data for Yuba County comes from, and each precinct it draws.

## Where the data comes from

The precinct map is a file from the county, December 2026, from a records request, which the lookup uses but doesn't
post. The county publishes its consolidated precincts, which group several registration precincts for an election, but
not the registration precincts themselves; a registration precinct layer next to them would keep the lookup current
after each redraw without a new file. The addresses are the county's public address points.

- GIS: https://gis.yuba.org, https://services5.arcgis.com
- Shapes: [`services5.arcgis.com ConsolidatedVotingPrecinct_082026 0`](https://services5.arcgis.com/THtdW72WxYCCmIVL/arcgis/rest/services/ConsolidatedVotingPrecinct_082026/FeatureServer/0) (consolidated precincts only)
- Shapes: [`gis.yuba.org Public_MapService_MIL1`](https://gis.yuba.org/arcgis/rest/services/Public_MapService_MIL1/MapServer) (`Precinct` layer, not current)
- Address: [`gis.yuba.org Addressing/Addressing_public 0`](https://gis.yuba.org/arcgis/rest/services/Addressing/Addressing_public/FeatureServer/0)
- Shapes: a file from the county, December 2026; used to build the lookup, not posted
- Lookup: 99.9% of the county's address points (33,834 of 33,835)

## Precincts

The 77 precinct outlines the lookup uses, each with a description from Census TIGER 2026 (towns,
highways, streets, lakes), linked to the precinct on the map.

**Voters:** registered voters for the June 2, 2026 primary, from the [Statewide Database](https://statewidedatabase.org/)
(SWDB), which counts them for each precinct in the county's voter file, matched here by precinct number.
46,074 of SWDB's 46,810 voters are in a precinct listed here.

| No. | Description | Voters |
| --- | --- | --- |
| [1001](https://lookup.usegis.org/#58-1001) | Linda; Moss Glen Loop, Cobbler Ln | 910 |
| [1002](https://lookup.usegis.org/#58-1002) | Linda; Pond View Dr, Rupert Ave | 901 |
| [1003](https://lookup.usegis.org/#58-1003) | Linda; Grove Ave, Montclair Ave | 835 |
| [1004](https://lookup.usegis.org/#58-1004) | Linda; Hammonton Smartville Rd, Dunning Ave | 711 |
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
| [2007](https://lookup.usegis.org/#58-2007) | Marysville; Blue St, Ramirez St | 491 |
| [2008](https://lookup.usegis.org/#58-2008) | Marysville; Hobart Dr, Glen St | 509 |
| [2009](https://lookup.usegis.org/#58-2009) | Linda; Riverside Dr, Cottonwood Ave | 444 |
| [2010](https://lookup.usegis.org/#58-2010) | Marysville; 5th St, 6th St | 532 |
| [2011](https://lookup.usegis.org/#58-2011) | Marysville; Ellis Lake, Rubel St | 364 |
| [2012](https://lookup.usegis.org/#58-2012) | Marysville; 22nd, 18th St | 249 |
| [2013](https://lookup.usegis.org/#58-2013) | Levee, Feather River, Highway 70 | 599 |
| [3001](https://lookup.usegis.org/#58-3001) | Olivehurst; Powerline Rd, 8th Ave | 701 |
| [3002](https://lookup.usegis.org/#58-3002) | Olivehurst; 4th Ave, 3rd Ave | 844 |
| [3003](https://lookup.usegis.org/#58-3003) | Olivehurst; Beverly Ave, Baugh St | 734 |
| [3004](https://lookup.usegis.org/#58-3004) | Olivehurst; Western Ave, Pacific Ave | 799 |
| [3005](https://lookup.usegis.org/#58-3005) | Olivehurst; McGowan Pkwy, Mary Ave | 696 |
| [3006](https://lookup.usegis.org/#58-3006) | Olivehurst and Linda; Murphy Rd, Feather River Blvd | 446 |
| [3007](https://lookup.usegis.org/#58-3007) | Linda; Arboga Rd, Melody Rd | 765 |
| [3008](https://lookup.usegis.org/#58-3008) | Olivehurst; Olivehurst Ave, 11th Ave | 768 |
| [3009](https://lookup.usegis.org/#58-3009) | Olivehurst; Citation, Arboga Rd | 486 |
| [3010](https://lookup.usegis.org/#58-3010) | Olivehurst; Lever Ave, Via Grande | 822 |
| [3011](https://lookup.usegis.org/#58-3011) | Olivehurst; Deaton Dr, Larry St | 245 |
| [3012](https://lookup.usegis.org/#58-3012) | Olivehurst and Linda; Chestnut Rd, Aspen Way | 0 |
| [3013](https://lookup.usegis.org/#58-3013) | Olivehurst; Skyway, Sky Harbor Dr | 0 |
| [3014](https://lookup.usegis.org/#58-3014) | Olivehurst; McGowan Pkwy | 0 |
| [3015](https://lookup.usegis.org/#58-3015) | Olivehurst; Sundari, Angelica | 0 |
| [4001](https://lookup.usegis.org/#58-4001) | Plumas Lake; Minories Dr, Ivy Hatch Way | 582 |
| [4002](https://lookup.usegis.org/#58-4002) | Plumas Lake; Lake of the Woods, Levee Rd | 844 |
| [4003](https://lookup.usegis.org/#58-4003) | Olivehurst and Plumas Lake; Broadway St, Country Club Rd | 711 |
| [4004](https://lookup.usegis.org/#58-4004) | Olivehurst; Maplehurst St, Valley Meadows Dr | 512 |
| [4005](https://lookup.usegis.org/#58-4005) | Plumas Lake; Lost Creek Ranch Dr, Algodon Rd | 831 |
| [4006](https://lookup.usegis.org/#58-4006) | Wheatland; Camp Beale Hwy, Wheatland Rd | 884 |
| [4007](https://lookup.usegis.org/#58-4007) | Wheatland; Hudson, Mesa St | 687 |
| [4008](https://lookup.usegis.org/#58-4008) | Plumas Lake; Hoffman Plumas Rd, Forty Mile Rd | 298 |
| [4009](https://lookup.usegis.org/#58-4009) | Plumas Lake; Tiburon Way, Monterey Way | 636 |
| [4010](https://lookup.usegis.org/#58-4010) | Plumas Lake; High Noon Dr, Paddington Way | 860 |
| [4011](https://lookup.usegis.org/#58-4011) | Plumas Lake; Independence Trl, Plumas Lake Blvd | 538 |
| [4012](https://lookup.usegis.org/#58-4012) | Wheatland; Evergreen Ave, Evergreen Dr | 877 |
| [4013](https://lookup.usegis.org/#58-4013) | Olivehurst; Bamboo, Meadow Ranch St | 649 |
| [4014](https://lookup.usegis.org/#58-4014) | Olivehurst; Wheeler Ranch, Jewelflower | 648 |
| [4015](https://lookup.usegis.org/#58-4015) | Plumas Lake; Bidwell Bar Dr, Golden Gate Dr | 832 |
| [4016](https://lookup.usegis.org/#58-4016) | Plumas Lake; Abrozo Way, Sugarstick Dr | 913 |
| [4017](https://lookup.usegis.org/#58-4017) | Plumas Lake; Atherton Way, Jamison Creek Way | 764 |
| [4018](https://lookup.usegis.org/#58-4018) | Plumas Lake; Notting Hill Way, Stepney Way | 568 |
| [4019](https://lookup.usegis.org/#58-4019) | Plumas Lake; Rio Grande Dr, Colorado Dr | 444 |
| [5001](https://lookup.usegis.org/#58-5001) | Dobbins; Lake Francis, Oregon Hill Rd | 599 |
| [5002](https://lookup.usegis.org/#58-5002) | Challenge-Brownsville; Sly Creek Reservoir, La Porte Rd | 235 |
| [5003](https://lookup.usegis.org/#58-5003) | Challenge-Brownsville; Vierra Rd, Lague Rd | 151 |
| [5004](https://lookup.usegis.org/#58-5004) | Rices Texas Hill Rd, Rices Crossing Rd, Regent Way | 640 |
| [5005](https://lookup.usegis.org/#58-5005) | Challenge-Brownsville; Willow Glen Rd, New York House Rd | 875 |
| [5006](https://lookup.usegis.org/#58-5006) | Beale AFB; Bear River, Camp Far West Rd | 750 |
| [5007](https://lookup.usegis.org/#58-5007) | Loma Rica; Smith Rd, Hill Rd | 725 |
| [5008](https://lookup.usegis.org/#58-5008) | Loma Rica; Fruitland Rd, Los Verjeles Rd | 881 |
| [5009](https://lookup.usegis.org/#58-5009) | Marysville; Tanabe Rd, Jack Slough Rd | 753 |
| [5010](https://lookup.usegis.org/#58-5010) | Spring Valley Rd, Stern, Sicard Flat Rd | 846 |
| [5011](https://lookup.usegis.org/#58-5011) | Scott Forbes Rd, Township Rd, Long Bar Rd | 659 |
| [5012](https://lookup.usegis.org/#58-5012) | Linda; Hammonton Smartville Rd, Brophy Rd | 171 |
| [5013](https://lookup.usegis.org/#58-5013) | Smartsville; Chuck Yeager Rd, Hammonton Rd | 233 |
| [5014](https://lookup.usegis.org/#58-5014) | Camptonville; Highway 49, Old Toll Rd | 480 |
| [5015](https://lookup.usegis.org/#58-5015) | Collins Lake Rd, Collins Lake, Skyview Ct | 211 |
| [5016](https://lookup.usegis.org/#58-5016) | Loma Rica; Kimberly Rd, Fargo | 702 |
| [5017](https://lookup.usegis.org/#58-5017) | Beale AFB; Gavin Mandry Dr, Warren Shingle Rd | 99 |
| [5018](https://lookup.usegis.org/#58-5018) | Dobbins; Lake Mildred, Frenchtown Rd | 257 |
