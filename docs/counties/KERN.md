# Kern County precincts

[All counties](../GIS_DATA.md)

Where the [precinct lookup](https://lookup.usegis.org/)'s data for Kern County comes from, and each precinct it draws.

## Where the data comes from

The precinct map is the county's public layer. Kern has no countywide public address layer, so the addresses are pieced
together: Bakersfield's address points, parcels from Ridgecrest, Shafter, Delano, Tehachapi and Arvin, and the county's
road ranges for everything else. About 79% of voters are in precincts with real addresses; road ranges are rougher, so
the lookup is about 96% right overall. Site addresses on the county's own parcel layer would cover the whole county.

- GIS: https://services5.arcgis.com
- Shapes: [`Precinct_Boundaries_gdb 0`](https://services5.arcgis.com/Y8jwjGUWbRjuqpG5/arcgis/rest/services/Precinct_Boundaries_gdb/FeatureServer/0) (12/26)
- Address: [`General/Addresses 0`](https://gis.bakersfieldcity.us/webmaps/rest/services/General/Addresses/MapServer/0) (Bakersfield)
- Parcel: [`Ridgecrest_Parcels 0`](https://services7.arcgis.com/CIKEHhFZvmGqSSdD/arcgis/rest/services/Ridgecrest_Parcels/FeatureServer/0) (Ridgecrest)
- Parcel: [`Shafter_Parcels_2026 0`](https://services1.arcgis.com/4usxdjWKL0Lq9x6D/arcgis/rest/services/Shafter_Parcels_2026/FeatureServer/0) (Shafter)
- Parcel: [`delano_tax_parcels_smartgov_2025 1`](https://services3.arcgis.com/DBTMLM7aNO6MIQcc/arcgis/rest/services/delano_tax_parcels_smartgov_2025/FeatureServer/1) (Delano)
- Parcel: [`2026FinalParcels 0`](https://services5.arcgis.com/Ocbw5yCqFWsnoj5b/arcgis/rest/services/2026FinalParcels/FeatureServer/0) (Tehachapi, Arvin)
- Roads: [`Centerline_Roads 0`](https://services5.arcgis.com/Y8jwjGUWbRjuqpG5/arcgis/rest/services/Centerline_Roads/FeatureServer/0)
- Lookup: ~96%, an estimate: about 79% of voters are in precincts with real addresses (99.98%); the rest have only road ranges, about 72% right in the towns checked before their parcels

## Precincts

The 1,827 precinct outlines the lookup uses, each with a description from Census TIGER 2026 (towns,
highways, streets, lakes), linked to the precinct on the map.

**Voters:** registered voters for the June 2, 2026 primary, from the [Statewide Database](https://statewidedatabase.org/)
(SWDB), which counts them for each precinct in the county's voter file, matched here by precinct number.
460,603 of SWDB's 460,638 voters are in a precinct listed here.

**Name:** the county's own name for the precinct, as the county writes it.

| No. | Name | Description | Voters |
| --- | --- | --- | --- |
| [10010](https://lookup.usegis.org/#15-10010) | Abbott 1 | Redrock Inyokern Rd, Red Rock Canyon Rd, Highway 14 | 0 |
| [10015](https://lookup.usegis.org/#15-10015) | Adele | Pyramid Rd, Eastmont Rd, Highway 178 | 3 |
| [10080](https://lookup.usegis.org/#15-10080) | Airport 5 | Spectrum Pkwy, Industry Parkway Dr, Bentrott Way | 11 |
| [10084](https://lookup.usegis.org/#15-10084) | Airport 8 | Oildale; along Airport Dr and Petrol Rd | 0 |
| [10085](https://lookup.usegis.org/#15-10085) | Alfred | River Rd, Levee Dr, Bison Dr | 0 |
| [10087](https://lookup.usegis.org/#15-10087) | Airport 11 | Oildale; Ortiz Ct, Petrol Rd | 0 |
| [10088](https://lookup.usegis.org/#15-10088) | Airport 12 | Along Ortiz Ct | 0 |
| [10089](https://lookup.usegis.org/#15-10089) | Almond 89 | Delano; Scheitlin Ave, Highway 99 | 3 |
| [10090](https://lookup.usegis.org/#15-10090) | Almond - IT | Delano; Davis Ave, Garzoli Ave | 12 |
| [10091](https://lookup.usegis.org/#15-10091) | Almond 1 - IT | Elmo Hwy, Browning Rd, Driver Rd | 13 |
| [10226](https://lookup.usegis.org/#15-10226) | Bake 102 | Bakersfield; Levanto St, Isola Comacina Dr | 626 |
| [11134](https://lookup.usegis.org/#15-11134) | Ball | Rivergrove; River Acres Dr, Adolphus Ave | 131 |
| [11150](https://lookup.usegis.org/#15-11150) | Beech 50 | Poplar Ave | 24 |
| [11151](https://lookup.usegis.org/#15-11151) | Pop | Shafter; Foxen Spring Dr, Manhattan St | 201 |
| [11152](https://lookup.usegis.org/#15-11152) | Beech | San Diego St, Orange Ave E, Poplar Ave | 114 |
| [11153](https://lookup.usegis.org/#15-11153) | Beech 1 | Smith Corner and Cherokee Strip; Orange Ave E, San Diego St | 423 |
| [11154](https://lookup.usegis.org/#15-11154) | Beech 2 | S Beech Ave, Ashley Emili Ln, Beech Ave | 5 |
| [11155](https://lookup.usegis.org/#15-11155) | Bella Vista | Weldon; Forest Trail Route 34E31, Forest Trail Route 34E34 | 514 |
| [11156](https://lookup.usegis.org/#15-11156) | Beech 3 | Near S Beech Ave | 0 |
| [11170](https://lookup.usegis.org/#15-11170) | Benner | Benner Ave, Benner St, Wasco Pond Rd | 9 |
| [11171](https://lookup.usegis.org/#15-11171) | Benner 1 - IT | Benner Ave, Benner St, Billings Ave | 57 |
| [11172](https://lookup.usegis.org/#15-11172) | Benner 2 | Wasco Pond Rd, W Cecil Way, Highway 43 | 32 |
| [11173](https://lookup.usegis.org/#15-11173) | Benner 3 - T | Melcher Rd, Mettler Ave, Casey Ave | 15 |
| [11174](https://lookup.usegis.org/#15-11174) | Benner 4 | Along Schuster Rd and Mettler Ave | 2 |
| [11175](https://lookup.usegis.org/#15-11175) | Benner 5 | Along Sherwood Ave | 0 |
| [11190](https://lookup.usegis.org/#15-11190) | Bodfish | Bodfish; Caliente Bodfish Rd, Rim Rd | 430 |
| [11194](https://lookup.usegis.org/#15-11194) | Borel 4 | Bakersfield; Rancho Viejo Dr, Claro de Luna Dr | 468 |
| [11195](https://lookup.usegis.org/#15-11195) | Borel 1 | Laramie Ave, Riverton St, Marseilles Ct | 88 |
| [11196](https://lookup.usegis.org/#15-11196) | Borel 2 | Seventh Standard Rd | 0 |
| [11197](https://lookup.usegis.org/#15-11197) | Borel 3 | 7th Standard Rd, Golden State Hwy, Seventh Standard Rd | 1 |
| [11200](https://lookup.usegis.org/#15-11200) | Boyd | Kimberlina Rd, Highway 43, Wasco Ave | 0 |
| [11201](https://lookup.usegis.org/#15-11201) | Boyd 1 | Along Central Valley Hwy and Dresser Ave | 4 |
| [11202](https://lookup.usegis.org/#15-11202) | Bravo | Cherry Ave, Coberly Rd, S Beech Ave | 0 |
| [11203](https://lookup.usegis.org/#15-11203) | Breckenridge | Tarina; Co Rte 218, Breckenridge Rd | 12 |
| [11209](https://lookup.usegis.org/#15-11209) | Browning 1 | Airport Ave, Driver Rd, Woollomes Ave | 31 |
| [11290](https://lookup.usegis.org/#15-11290) | Calloway | McCombs Ave, Calloway Cnl, Root Ave | 38 |
| [11291](https://lookup.usegis.org/#15-11291) | Camden | Dresser Ave, Kimberlina Rd, Merced Ave | 49 |
| [11292](https://lookup.usegis.org/#15-11292) | Camden 2 | Jumper St, Kimberlina Rd, Jumper Ave | 6 |
| [11387](https://lookup.usegis.org/#15-11387) | Cherry 4 | Near Imperial St | 0 |
| [11390](https://lookup.usegis.org/#15-11390) | China Lake | Ridgecrest; Snort Access Rd, Range Access Rd | 0 |
| [11462](https://lookup.usegis.org/#15-11462) | Choctaw | Rivergrove; Round Mountain Rd, Uplands of the Kern Dr | 100 |
| [11466](https://lookup.usegis.org/#15-11466) | Citrus 2 | View St, Comanche Dr, Cliff Ave | 76 |
| [11488](https://lookup.usegis.org/#15-11488) | Colony 8 | Filburn Ave, Filburn St, Root Ave | 3 |
| [11530](https://lookup.usegis.org/#15-11530) | Delano 1 | Delano; Lincoln Ln, Cesar Chavez Ln | 563 |
| [11539](https://lookup.usegis.org/#15-11539) | Delano 39 | Near Garces Hwy | 0 |
| [11540](https://lookup.usegis.org/#15-11540) | Delano 2 - IT | Delano; County Line Road (Ave 0), Co Rte J44 | 452 |
| [11541](https://lookup.usegis.org/#15-11541) | Delano 18 | Delano; Wasco Pond Rd | 2 |
| [11542](https://lookup.usegis.org/#15-11542) | Delano 19 | Delano; Woollomes Ave | 4 |
| [11543](https://lookup.usegis.org/#15-11543) | Delano 20 | Delano; along Woollomes Ave | 2 |
| [11544](https://lookup.usegis.org/#15-11544) | Delano 21 | Delano; Timmons Ave, Almond Tree Way | 767 |
| [11545](https://lookup.usegis.org/#15-11545) | Delano 22 | Delano; W Cecil Way, Lytle Ave | 1 |
| [11546](https://lookup.usegis.org/#15-11546) | Delano 23 | Delano; 15th Ave, Belmont St | 528 |
| [11547](https://lookup.usegis.org/#15-11547) | Delano 24 | Delano | 0 |
| [11548](https://lookup.usegis.org/#15-11548) | Delano 25 | Delano; 5th Dr, Salem St | 430 |
| [11549](https://lookup.usegis.org/#15-11549) | Delano 26 | Delano; Ave Castro, Ave Ruiz | 784 |
| [11550](https://lookup.usegis.org/#15-11550) | Delano 3 - IT | Delano; Randolph St, Norwalk St | 733 |
| [11551](https://lookup.usegis.org/#15-11551) | Delano 27 | Delano; W Cecil Ave, Cll Fernandez | 320 |
| [11552](https://lookup.usegis.org/#15-11552) | Delano 28 - IT | Delano; Lamplight Ln, Meadow Ave | 376 |
| [11553](https://lookup.usegis.org/#15-11553) | Delano 29 - IT | Delano; York St, Chaparral Dr | 736 |
| [11557](https://lookup.usegis.org/#15-11557) | Delano 32 | Delano; Asti St, Kernell Ave | 555 |
| [11560](https://lookup.usegis.org/#15-11560) | Delano 4 - IT | Delano; N El Dorado Cir, N Cabrillo Way | 618 |
| [11570](https://lookup.usegis.org/#15-11570) | Delano 5 - IT | Delano; Girard St, 19th Pl | 680 |
| [11580](https://lookup.usegis.org/#15-11580) | Delano 6 - I | Delano; Thomas Way, Oxford St | 771 |
| [11590](https://lookup.usegis.org/#15-11590) | Delano 7 | Delano; Del Sol Pkwy, Diaz Ave | 538 |
| [11600](https://lookup.usegis.org/#15-11600) | Delano 8 - IT | Delano; Fremont St, Glenwood St | 495 |
| [11610](https://lookup.usegis.org/#15-11610) | Delano 9 | Delano; High St, S High St | 125 |
| [11620](https://lookup.usegis.org/#15-11620) | Delano 10 - IT | Delano; Via Tuscania Ave, Val Verde Ln | 885 |
| [11621](https://lookup.usegis.org/#15-11621) | Delano 11 | Delano; Austin St, Clinton St | 731 |
| [11622](https://lookup.usegis.org/#15-11622) | Delano 12 | Delano; Browning Rd | 0 |
| [11625](https://lookup.usegis.org/#15-11625) | Delano 13 - IT | Delano; Patton St, Oleander St | 522 |
| [11626](https://lookup.usegis.org/#15-11626) | Delano 14 - IT | Delano; Morningside Way, Heather Way | 403 |
| [11627](https://lookup.usegis.org/#15-11627) | Delano 15 | Delano; Garzoli Ave | 0 |
| [11628](https://lookup.usegis.org/#15-11628) | Delano 16 - IT | Delano; County Line Rd, Bellagio St | 740 |
| [11630](https://lookup.usegis.org/#15-11630) | Delmac 1 - IT | Hronis St, Bassett Ave, Zachary Ave | 27 |
| [11632](https://lookup.usegis.org/#15-11632) | Delmac 2 - IT | Lake Woolholmes, Reed Rd, Famoso Porterville Hwy | 24 |
| [11656](https://lookup.usegis.org/#15-11656) | Desert | Los Angeles Aqueduct Rd, Cow Heaven Canyon Rd, Horse Canyon Rd | 2 |
| [11683](https://lookup.usegis.org/#15-11683) | Driver 1 | Slater Rd, Highway 99, Dresser Ave | 7 |
| [11684](https://lookup.usegis.org/#15-11684) | Driver 2 | Rd 5037, Rd 5039, Rd 5035 | 18 |
| [11689](https://lookup.usegis.org/#15-11689) | Drummond | Inyokern; Pollock St, N Oriole St | 7 |
| [11690](https://lookup.usegis.org/#15-11690) | Enzo | China Lake Acres; N Mercury St, Graaf Ave | 0 |
| [11702](https://lookup.usegis.org/#15-11702) | Dyer 2 | Mount Poso Conservation Plant Rd, Famoso-Woody Rd, Granite Rd | 33 |
| [11703](https://lookup.usegis.org/#15-11703) | Dyer 3 | Bronze Hill Rd, Gretlein Rd, Bur Clover Rd | 84 |
| [11707](https://lookup.usegis.org/#15-11707) | Dyer 7 | Famosa Rd, Famoso-Woody Rd, Garcia Rd | 0 |
| [11719](https://lookup.usegis.org/#15-11719) | Emily | Kernville and Lake Isabella; Lake Isabella, Sierra Way | 512 |
| [11721](https://lookup.usegis.org/#15-11721) | Erskine | Lake Isabella; Erskine Creek Rd, Morella Rd | 159 |
| [11723](https://lookup.usegis.org/#15-11723) | Etchart | Near Snow Rd | 3 |
| [11725](https://lookup.usegis.org/#15-11725) | Evans 1 | Lake Isabella and Wofford Heights; Old State Rd, Sawmill Rd | 711 |
| [11752](https://lookup.usegis.org/#15-11752) | Famoso 52 | Mc Combs Rd, Phillips Rd, Driver Rd | 0 |
| [11753](https://lookup.usegis.org/#15-11753) | Browning | McFarland | 0 |
| [11754](https://lookup.usegis.org/#15-11754) | Famoso | Calloway Cnl, S Garzoli Ave, Whisler Rd | 1 |
| [11755](https://lookup.usegis.org/#15-11755) | Famoso 1 | Famoso Porterville Hwy, Driver Rd, Famoso-Woody Rd | 8 |
| [11756](https://lookup.usegis.org/#15-11756) | Famoso 2 - IT | Fay Ridge Rd, Quality Rd, Mc Farland Woody Rd | 38 |
| [11757](https://lookup.usegis.org/#15-11757) | Famoso 3 | Sherwood Ave | 3 |
| [11758](https://lookup.usegis.org/#15-11758) | Famoso 4 | Stradley Ave, Hiett Ave, Sherwood Ave | 0 |
| [11759](https://lookup.usegis.org/#15-11759) | Famoso 5 | Kimberlina Rd | 0 |
| [11762](https://lookup.usegis.org/#15-11762) | Fay Ranch | Weldon and Onyx; Fay Ranch Rd, Reservation Rd | 458 |
| [11814](https://lookup.usegis.org/#15-11814) | Forest | Glennville; Raljon Lake, Democrat Rd | 157 |
| [11838](https://lookup.usegis.org/#15-11838) | Friant 2 | Dresser Ave | 0 |
| [11840](https://lookup.usegis.org/#15-11840) | Friant 4 | Merced Ave, Fresno Ave, Cherry Ave | 0 |
| [11853](https://lookup.usegis.org/#15-11853) | Garden 2 | Martin Ave, Mayer Ave, Koch Rd | 41 |
| [11854](https://lookup.usegis.org/#15-11854) | Garden 4 | Imperial St, Scaroni Ave, Wasco Ave | 5 |
| [11855](https://lookup.usegis.org/#15-11855) | Garden 5 | Bussell Rd, Cannon St, Snow Rd | 10 |
| [11856](https://lookup.usegis.org/#15-11856) | Garden 6 | Plumwood St, Bussell Rd, Stockdale Hwy | 31 |
| [11857](https://lookup.usegis.org/#15-11857) | Garden 7 | Rosa Way, Coberly Rd, Creek Rd | 1 |
| [11864](https://lookup.usegis.org/#15-11864) | Garden 14 | Near Highway 43 | 0 |
| [11865](https://lookup.usegis.org/#15-11865) | Garden 15 | Stockdale Hwy | 0 |
| [11866](https://lookup.usegis.org/#15-11866) | Garden 16 | Trask St | 0 |
| [11867](https://lookup.usegis.org/#15-11867) | Garden 17 | Near Stockdale Hwy | 0 |
| [11870](https://lookup.usegis.org/#15-11870) | Garlock 1 | Mesquite Canyon Rd, Charlie Rd, Inyokern Hwy Rd 587 | 1 |
| [11873](https://lookup.usegis.org/#15-11873) | Garlock 3 | Garlock Rd | 0 |
| [11915](https://lookup.usegis.org/#15-11915) | Green 1 | Rosedale; Howze Ave, Superior Rd | 18 |
| [11937](https://lookup.usegis.org/#15-11937) | Haggard | Along Round Mountain Rd | 1 |
| [11940](https://lookup.usegis.org/#15-11940) | Havilah 1 | King Solomon Mine Rd, Heritage Way, Kendall Rd | 23 |
| [11941](https://lookup.usegis.org/#15-11941) | Havilah 2 | Saddle Springs Rd, Piute Mountain Rd, Sequoia Rd | 0 |
| [11943](https://lookup.usegis.org/#15-11943) | Havilah 4 | Co Rte 214, Kern Canyon Rd, Breckenridge Rd | 25 |
| [11944](https://lookup.usegis.org/#15-11944) | Havilah 5 | Stage Coach Dr, Quail Canyon Rd, Piute Meadows Rd | 27 |
| [11945](https://lookup.usegis.org/#15-11945) | Hiett - IT | Delano; Garces Hwy, Brutton St | 92 |
| [11947](https://lookup.usegis.org/#15-11947) | Havilah 7 | Lazelle St, Breckinridge Ave, Breckenridge Ave | 9 |
| [11950](https://lookup.usegis.org/#15-11950) | Hiett 50 | Casey Ave, Co Hwy 44, Ave O | 108 |
| [11983](https://lookup.usegis.org/#15-11983) | Industrial 1 | Lucadia Ave, Quinn Rd, Petrol Rd | 48 |
| [11984](https://lookup.usegis.org/#15-11984) | Industrial 2 | Industrial Farm Rd, Lerdo Hwy, Quality Rd | 10 |
| [11985](https://lookup.usegis.org/#15-11985) | Industrial 3 | Near Coffee Rd | 0 |
| [11987](https://lookup.usegis.org/#15-11987) | Industrial 5 | Near Highway 65 | 0 |
| [11989](https://lookup.usegis.org/#15-11989) | Inyo 2 | Inyokern; near Three Flags Hwy | 0 |
| [11990](https://lookup.usegis.org/#15-11990) | Inyokern 1 | Inyokern; Doren St, Janice St | 256 |
| [11991](https://lookup.usegis.org/#15-11991) | Inyokern 2 | Leliter Rd, Solo Rd, Seibenthal Rd | 666 |
| [11992](https://lookup.usegis.org/#15-11992) | Inyokern 3 | Willcox Ave, N Black Mountain Blvd, Black Mountain Blvd | 0 |
| [11993](https://lookup.usegis.org/#15-11993) | Inyokern 4 | Along Oriole St | 0 |
| [11995](https://lookup.usegis.org/#15-11995) | Inyokern 6 | China Lake Acres; Anita Ave, W Ward Ave | 0 |
| [11996](https://lookup.usegis.org/#15-11996) | Inyokern 7 | Inyokern; Freeman Rd, Red Rock Canyon Rd | 348 |
| [11997](https://lookup.usegis.org/#15-11997) | Inyokern 8 | Along Ward Ave and Sunset | 2 |
| [12000](https://lookup.usegis.org/#15-12000) | Inyokern 10 | Sun Pl, Calsilco Ave | 0 |
| [12001](https://lookup.usegis.org/#15-12001) | Inyokern 11 | Star Pl, Pluto St, Calsilco Ave | 0 |
| [12005](https://lookup.usegis.org/#15-12005) | Inyokern 15 | Inyokern; Ridgecrest Blvd, Argus | 0 |
| [12006](https://lookup.usegis.org/#15-12006) | Inyokern 16 | Inyokern and China Lake Acres; Sunset, Ward Ave | 0 |
| [12010](https://lookup.usegis.org/#15-12010) | James 1 | Emigrant Pass Rd, Oilfield Rd, Oilfields Rd | 46 |
| [12011](https://lookup.usegis.org/#15-12011) | James 2 | Oildale; Black Gold Rd, Gusher Ct | 1 |
| [12014](https://lookup.usegis.org/#15-12014) | James 4 | Highway 65, James Rd | 0 |
| [12040](https://lookup.usegis.org/#15-12040) | Jawbone 1 | Abbott Dr, Redrock Randsburg Rd, Saltdale Rd | 3 |
| [12042](https://lookup.usegis.org/#15-12042) | Jawbone 2 | Cantil Rd, Redrock Randsburg Rd, Rogers Rd | 1 |
| [12049](https://lookup.usegis.org/#15-12049) | Joaquin 49 | McFarland; Elmo Hwy, Perkins Ave | 4 |
| [12050](https://lookup.usegis.org/#15-12050) | Joaquin 7 | McFarland; Taylor Ave | 3 |
| [12051](https://lookup.usegis.org/#15-12051) | Jay | Near Snow Rd | 6 |
| [12052](https://lookup.usegis.org/#15-12052) | Joaquin 0 | McFarland; Taylor Ave, Hanawalt Ave | 13 |
| [12053](https://lookup.usegis.org/#15-12053) | Joaquin | Perkins Ave | 2 |
| [12054](https://lookup.usegis.org/#15-12054) | Joaquin 1 | Liebengood St, E Perkins Ave, Famoso Porterville Hwy | 31 |
| [12055](https://lookup.usegis.org/#15-12055) | Joaquin 2 - IT | McFarland; Peterson Rd, Elmo Hwy | 55 |
| [12056](https://lookup.usegis.org/#15-12056) | Joaquin 3 | McFarland; Whisler Rd, Driver Rd | 4 |
| [12057](https://lookup.usegis.org/#15-12057) | Joaquin 4 | Near Hanawalt Ave | 2 |
| [12058](https://lookup.usegis.org/#15-12058) | Joaquin 5 | Along Stradley Ave and Sherwood Ave | 12 |
| [12059](https://lookup.usegis.org/#15-12059) | Joaquin 6 | Garzoli Ave | 3 |
| [12127](https://lookup.usegis.org/#15-12127) | Kermit 2 - IT | Wallace Rd | 6 |
| [12163](https://lookup.usegis.org/#15-12163) | Knob Hill | Famoso Rd, Tule Rd, Ward Rd | 20 |
| [12164](https://lookup.usegis.org/#15-12164) | Knoll | S Kelso Valley Rd, Kelso Valley Rd, Janice Ave | 50 |
| [12165](https://lookup.usegis.org/#15-12165) | Kyte 1 | Poplar Ave, Shafter Ave, Dresser Ave | 0 |
| [12166](https://lookup.usegis.org/#15-12166) | Kyte 2 | Jack Ave, Merced Ave, Highway 43 | 8 |
| [12167](https://lookup.usegis.org/#15-12167) | Kyte 3 | Dresser Ave, Shafter Ave, Jack Ave | 0 |
| [12168](https://lookup.usegis.org/#15-12168) | Kyte 4 | Shafter; Potter St, Escalante Ave | 771 |
| [12169](https://lookup.usegis.org/#15-12169) | Kyte 5 | Wasco Ave, Jack Ave | 19 |
| [12171](https://lookup.usegis.org/#15-12171) | Lake Isabella 1 | Lake Isabella; Webb Ave, Ronita Ln | 415 |
| [12172](https://lookup.usegis.org/#15-12172) | Lake Isabella 2 | Lake Isabella and Mountain Mesa; Keyesville Rd, Dutch Flat Rd | 780 |
| [12173](https://lookup.usegis.org/#15-12173) | Lake Isabella 3 | Lake Isabella; Kem Ave, Pecos Ave | 127 |
| [12174](https://lookup.usegis.org/#15-12174) | Lake Isabella 4 | Lake Isabella; Lake Isabella Blvd, Suhre St | 154 |
| [12175](https://lookup.usegis.org/#15-12175) | Lake Isabella 5 | Lake Isabella; Irwin Ave, Edna St | 419 |
| [12231](https://lookup.usegis.org/#15-12231) | Lerdo 1 | Imperial Rd, Burbank St | 0 |
| [12232](https://lookup.usegis.org/#15-12232) | Lerdo 2 | Frontage Rd | 0 |
| [12233](https://lookup.usegis.org/#15-12233) | Lerdo 3 | Shafter; Lerdo Correctional Facility, Amos Rd | 5 |
| [12250](https://lookup.usegis.org/#15-12250) | Linns Valley 1 | Glennville; Whites Mill Rd, Sandy Creek Fire Rd | 158 |
| [12277](https://lookup.usegis.org/#15-12277) | Madera 1 | Neumann Rd, Scaroni Ave, Madera Ave | 24 |
| [12382](https://lookup.usegis.org/#15-12382) | Magunden 12 | Goodmanville; Shadow Hills Dr, Meadows of the Kern Dr | 118 |
| [12384](https://lookup.usegis.org/#15-12384) | Magunden 14 | Green Hills St, Lene Pl, Comanche Dr | 31 |
| [12385](https://lookup.usegis.org/#15-12385) | Magunden 15 | Bakersfield; Old Alfred Harrell Hwy, Alfred Harrell Hwy | 5 |
| [12392](https://lookup.usegis.org/#15-12392) | Maple 3 | W Tulare Ave, Scaroni Ave, Neumann Rd | 69 |
| [12396](https://lookup.usegis.org/#15-12396) | Meadow 1 | Near Breckenridge Rd | 0 |
| [12400](https://lookup.usegis.org/#15-12400) | Cali | McFarland; W Sherwood Ave, 8th St | 142 |
| [12401](https://lookup.usegis.org/#15-12401) | Cali 1 | McFarland; W Kern Ave, Harlow Ave | 139 |
| [12402](https://lookup.usegis.org/#15-12402) | Cali 2 | McFarland; Robertson Ave, 3rd Pl | 192 |
| [12403](https://lookup.usegis.org/#15-12403) | Cali 3 | McFarland; W Perkins Ave, Coker Ave | 295 |
| [12412](https://lookup.usegis.org/#15-12412) | Melcher 2 | Delano; Wasco Pond Rd, W Cecil Way | 1 |
| [12413](https://lookup.usegis.org/#15-12413) | Melcher 3 - IT | Consuelo St, Delores Ave, Contessa Ave | 330 |
| [12414](https://lookup.usegis.org/#15-12414) | Melcher 4 - IT | Stradley Ave, Melcher Rd, Albany St | 8 |
| [12415](https://lookup.usegis.org/#15-12415) | Merced 1 | Merced Ave | 0 |
| [12438](https://lookup.usegis.org/#15-12438) | Ming | Bakersfield; Rudal Rd, Lake Ming | 2 |
| [12505](https://lookup.usegis.org/#15-12505) | Mt Mesa | Squirrel Mountain Valley; Shadow Mtn Rd, Ve Trl | 614 |
| [12585](https://lookup.usegis.org/#15-12585) | Mc Farland 85 | McFarland; S Browning Rd, Cliff Ave | 85 |
| [12586](https://lookup.usegis.org/#15-12586) | Mc Farland 86 | McFarland; B St | 21 |
| [12587](https://lookup.usegis.org/#15-12587) | Mc Farland 87 | McFarland; San Lucas St, San Pedro St | 119 |
| [12588](https://lookup.usegis.org/#15-12588) | Mc Farland 88 | McFarland; Wiley St, Marshall St | 118 |
| [12589](https://lookup.usegis.org/#15-12589) | Mc Farland | McFarland; Mast Ave, Nill Ave | 0 |
| [12590](https://lookup.usegis.org/#15-12590) | Mc Farland 0 | McFarland; near Elmo Hwy | 0 |
| [12591](https://lookup.usegis.org/#15-12591) | Mc Farland 1 | McFarland; San Lucas St, San Pedro St | 181 |
| [12592](https://lookup.usegis.org/#15-12592) | Mc Farland 2 | McFarland; E Sherwood Ave, Wiley St | 157 |
| [12593](https://lookup.usegis.org/#15-12593) | Mc Farland 3 | McFarland; Taylor Ave, Hanawalt Ave | 315 |
| [12594](https://lookup.usegis.org/#15-12594) | Mc Farland 4 | McFarland; along Elmo Hwy and Davis Ave | 0 |
| [12595](https://lookup.usegis.org/#15-12595) | Mc Farland 5 | McFarland; Melcher Rd | 0 |
| [12596](https://lookup.usegis.org/#15-12596) | Mc Farland 6 | McFarland; Kimo Ct, Cozumel Ct | 386 |
| [12597](https://lookup.usegis.org/#15-12597) | Mc Farland 7 | McFarland; Brentwood Ct, Fernwood St | 323 |
| [12598](https://lookup.usegis.org/#15-12598) | Mc Farland 8 | McFarland; Elmo Hwy, Kendrea St | 364 |
| [12599](https://lookup.usegis.org/#15-12599) | Mc Farland 9 | McFarland; Ebell St, Flame St | 851 |
| [12600](https://lookup.usegis.org/#15-12600) | Mc Farland 10 | McFarland; Lockwood Ave, Browning Rd | 347 |
| [12601](https://lookup.usegis.org/#15-12601) | Mc Farland 11 | McFarland; Perkins Ave, Sherwood Ave | 0 |
| [12602](https://lookup.usegis.org/#15-12602) | Mc Farland 12 | McFarland; Harlow Ave, San Juan St | 393 |
| [12603](https://lookup.usegis.org/#15-12603) | Mc Farland 13 | McFarland; Fletcher St, Garden Prince Ct | 325 |
| [12604](https://lookup.usegis.org/#15-12604) | Mc Farland 14 | McFarland; along Frontage Rd and Perkins Ave | 0 |
| [12605](https://lookup.usegis.org/#15-12605) | Mc Farland 15 | McFarland; W Sherwood Ave, 11th St | 112 |
| [12606](https://lookup.usegis.org/#15-12606) | Mc Farland 16 | McFarland; Richards Dr, Woodruff Ave | 102 |
| [12607](https://lookup.usegis.org/#15-12607) | Mc Farland 17 | McFarland; along San Lucas St and B St | 24 |
| [12608](https://lookup.usegis.org/#15-12608) | Mc Farland 18 | McFarland; Valincia Dr, San Josew Way | 136 |
| [12609](https://lookup.usegis.org/#15-12609) | Mc Farland 19 | McFarland; Costa Alyssa Ct, Ensenata Dr | 129 |
| [12620](https://lookup.usegis.org/#15-12620) | Mc Kelvey 1 | Oildale; Pine Meadow Dr, Greenwood Meadow Ln | 664 |
| [12622](https://lookup.usegis.org/#15-12622) | Mc Kelvey 2 | Oildale; Highland Hills St, Rio del Norte St | 364 |
| [12623](https://lookup.usegis.org/#15-12623) | Mc Kelvey 3 | Oildale; Dani Rose Ln, Berry Meadow Way | 475 |
| [12624](https://lookup.usegis.org/#15-12624) | Mc Kelvey 4 | Oildale; McGinnis St, Marlow Ct | 93 |
| [12625](https://lookup.usegis.org/#15-12625) | Mc Kelvey 5 | Oildale; McKelvey Ave, Skye Dr | 604 |
| [12626](https://lookup.usegis.org/#15-12626) | Mc Kelvey 6 | Oildale; W Pilot Ave, Misty Meadow Dr | 305 |
| [12627](https://lookup.usegis.org/#15-12627) | Mc Kelvey 7 | Oildale; Sunset Meadow Ln, Meadow Rise Ct | 573 |
| [12631](https://lookup.usegis.org/#15-12631) | Nectarine 1 | Nauman Ave, Palm Tree Dr, Beaujolias St | 7 |
| [12650](https://lookup.usegis.org/#15-12650) | Norris 2 | Noah Ave, Cranbrook Ave, Cherrywood Ave | 719 |
| [12655](https://lookup.usegis.org/#15-12655) | Norris 5 | Bakersfield; near Coffee Rd | 5 |
| [12656](https://lookup.usegis.org/#15-12656) | Norris 6 | Iron Oak Dr, Hickory Hills Ave, Forest Park St | 756 |
| [12657](https://lookup.usegis.org/#15-12657) | Norris 7 | Palm Tree Cir, Lovetta Ave, Olcott Ave | 634 |
| [12659](https://lookup.usegis.org/#15-12659) | Norris 9 | Forest Oaks Ave, Bluetail Ln, Bay Laurel Ave | 144 |
| [12660](https://lookup.usegis.org/#15-12660) | Norris 10 | Norris Rd | 1 |
| [12661](https://lookup.usegis.org/#15-12661) | Norris 11 | Near Cripple Creek Ave | 0 |
| [12662](https://lookup.usegis.org/#15-12662) | Norris 12 | Birch Creek Ct, Oak Hills Ave, Sonya Ct | 273 |
| [12663](https://lookup.usegis.org/#15-12663) | Norris 13 | Near Palm Tree Cir | 0 |
| [12664](https://lookup.usegis.org/#15-12664) | Norris 14 | Bakersfield; Pembroke Ave, Cimarron St | 652 |
| [12670](https://lookup.usegis.org/#15-12670) | Oil 1 | Oildale; Bighorn Meadow Dr, W Day Ave | 203 |
| [12680](https://lookup.usegis.org/#15-12680) | Oil 2 | Oildale; Manor St, Elmer Ln | 354 |
| [12690](https://lookup.usegis.org/#15-12690) | Oil 3 | Oildale; Ashby St, Barnett St | 765 |
| [12700](https://lookup.usegis.org/#15-12700) | Oil 4 | Oildale; W Day Ave, Day Ave | 451 |
| [12705](https://lookup.usegis.org/#15-12705) | Oil 5 | Oildale; N Hills Dr, Countryside Dr | 433 |
| [12707](https://lookup.usegis.org/#15-12707) | Oil 7 | Oildale; Tennis Dr, Tennis Ln | 212 |
| [12708](https://lookup.usegis.org/#15-12708) | Oil 8 | Oildale; N Chester Ave Exd, Majors Ct | 6 |
| [12709](https://lookup.usegis.org/#15-12709) | Oil 9 | Oildale; Meadow Grove Ct, Dalea St | 499 |
| [12710](https://lookup.usegis.org/#15-12710) | Oil 10 | N Chester Frontage Ave | 0 |
| [12711](https://lookup.usegis.org/#15-12711) | Oil 11 | Oildale | 0 |
| [12712](https://lookup.usegis.org/#15-12712) | Oil 12 | Kern Rd, Reed Canyon Rd, Oilfields Rd | 16 |
| [12713](https://lookup.usegis.org/#15-12713) | Oil 13 | N Chester Frontage Ave | 0 |
| [12714](https://lookup.usegis.org/#15-12714) | Oil 14 | Oildale | 0 |
| [12719](https://lookup.usegis.org/#15-12719) | Oil 19 | Oildale; Jesse D Rd, Wesley Ln | 0 |
| [12720](https://lookup.usegis.org/#15-12720) | Oil 20 | Chester Ave | 0 |
| [12721](https://lookup.usegis.org/#15-12721) | Oil 21 | Oildale; Sheridan Ave, Highmoor Ave | 141 |
| [12722](https://lookup.usegis.org/#15-12722) | Oil 22 | Oildale; Bedford Way, E Norris Rd | 568 |
| [12723](https://lookup.usegis.org/#15-12723) | Oil 23 | Bakersfield; Warren Ave, Oilfield Svc Rd | 31 |
| [12725](https://lookup.usegis.org/#15-12725) | Olcese | Choctaw Valley and Bakersfield; Pyramid Rd, Eastmont Rd | 187 |
| [12727](https://lookup.usegis.org/#15-12727) | Oil 27 | Oildale; Twinleaf Dr, Sun Rose Ave | 539 |
| [12741](https://lookup.usegis.org/#15-12741) | Onyx 1 | Onyx; Canebrake Rd, Chimney Peak Rd | 268 |
| [12757](https://lookup.usegis.org/#15-12757) | Orange 7 | Along Pepper Dr | 3 |
| [12760](https://lookup.usegis.org/#15-12760) | Orange 10 | Palmora Dr, Nathan St, Edison Rd | 0 |
| [12766](https://lookup.usegis.org/#15-12766) | Orchard 2 | Pioneer Dr | 0 |
| [12767](https://lookup.usegis.org/#15-12767) | Owens | Lupine Ln, Jacks Creek Rd, Pine Hollow Ave | 21 |
| [12843](https://lookup.usegis.org/#15-12843) | Petroleum 3 | Alvin Way, David Ln, Ashworth Rd | 2 |
| [12844](https://lookup.usegis.org/#15-12844) | Petroleum 4 | Snow Peak Way, Maranatha Rd, Amberhill Ln | 47 |
| [12846](https://lookup.usegis.org/#15-12846) | Pistachio | Mast Ave | 0 |
| [12847](https://lookup.usegis.org/#15-12847) | Piute | Bodfish and Lake Isabella; Bodfish Canyon Rd, S Alpine Way | 630 |
| [12848](https://lookup.usegis.org/#15-12848) | Posey 1 | Along Round Mountain Rd | 0 |
| [12849](https://lookup.usegis.org/#15-12849) | Posey 2 | Round Mountain Rd | 0 |
| [12865](https://lookup.usegis.org/#15-12865) | Quail | Val Di Chiana Dr, Cortona Ct, Brook Hollow Dr | 256 |
| [12866](https://lookup.usegis.org/#15-12866) | Quinn 1 - IT | Grapefruit St, Richgrove Dr, Richgrove Rd | 29 |
| [12867](https://lookup.usegis.org/#15-12867) | Quinn 2 | Delano; 5th Ave, Quincy St | 415 |
| [12868](https://lookup.usegis.org/#15-12868) | Quinn 3 | Delano; Morse Blvd, S Dover Pkwy | 511 |
| [12869](https://lookup.usegis.org/#15-12869) | Quinn 4 | Delano; S Lexington St, S Randolph St | 867 |
| [12870](https://lookup.usegis.org/#15-12870) | Quinn 5 | Delano; Rounds St, Princeton St | 556 |
| [12871](https://lookup.usegis.org/#15-12871) | Quinn 6 | Delano; Veneto St, County Line Road (Ave 0) | 540 |
| [12872](https://lookup.usegis.org/#15-12872) | Quinn 7 | Delano; Stradley Ave, Dover St | 614 |
| [12873](https://lookup.usegis.org/#15-12873) | Quinn 8 | Delano; Kalibo St, Alila Ave | 694 |
| [12874](https://lookup.usegis.org/#15-12874) | Quinn 9 | Delano; W 13th Ave, W 15th Pl | 448 |
| [12875](https://lookup.usegis.org/#15-12875) | Quinn 10 | Delano; Xenia St, Yahweh Ct | 456 |
| [12876](https://lookup.usegis.org/#15-12876) | Quinn 11 | Delano; Santa Barbara Cir, Maganda Ave | 492 |
| [12880](https://lookup.usegis.org/#15-12880) | Rand 1 | Johannesburg and Randsburg; Redrock Randsburg Rd, BLM Rd R43 | 111 |
| [12881](https://lookup.usegis.org/#15-12881) | Rand 2 | Johannesburg; Goler Rd, Garlock Rd | 0 |
| [12887](https://lookup.usegis.org/#15-12887) | Rankin | Bodfish; Saddle Springs Rd, Piute Mountain Rd | 3 |
| [12910](https://lookup.usegis.org/#15-12910) | Richland 1 | Along W Los Angeles St and W Lerdo Hwy | 1 |
| [12912](https://lookup.usegis.org/#15-12912) | Richland 2 | Madera Ave, Mannel Ave, Shafter Ave | 7 |
| [12913](https://lookup.usegis.org/#15-12913) | Richland 3 | Fresno Ave, W Tulare Ave, Bender Ave | 27 |
| [12915](https://lookup.usegis.org/#15-12915) | Richland 5 | Shafter; Poplar Ave, Mettler Ave | 0 |
| [12916](https://lookup.usegis.org/#15-12916) | Richard 6 | Bender Ave, Madera Ave, Highway 43 | 10 |
| [12919](https://lookup.usegis.org/#15-12919) | Ridge 19 | Ridgecrest; S Inyo St, W Willow Ave | 526 |
| [12920](https://lookup.usegis.org/#15-12920) | Ridgecrest 0 | Ridgecrest; W Upjohn Ave, W Iowa Ave | 726 |
| [12921](https://lookup.usegis.org/#15-12921) | Ridgecrest 1 | Ridgecrest; W Perdew Ave, Alene Ave | 715 |
| [12922](https://lookup.usegis.org/#15-12922) | Ridgecrest 2 | Ridgecrest; Sylvia Ave, N Scott St | 404 |
| [12923](https://lookup.usegis.org/#15-12923) | Ridgecrest 3 | Ridgecrest; N Florence St, N Helena St | 437 |
| [12924](https://lookup.usegis.org/#15-12924) | Ridgecrest 4 | Ridgecrest; N Mono St, N Yorktown St | 546 |
| [12925](https://lookup.usegis.org/#15-12925) | Ridgecrest 5 | Ridgecrest; S Desert Candles St, E Wilson Ave | 708 |
| [12926](https://lookup.usegis.org/#15-12926) | Ridgecrest 6 | Ridgecrest; S Alvord St, S Sanders St | 646 |
| [12927](https://lookup.usegis.org/#15-12927) | Ridgecrest 7 | Ridgecrest; W Vulcan Ave, Mayo St | 624 |
| [12928](https://lookup.usegis.org/#15-12928) | Ridgecrest 8 | Ridgecrest; N Richmond Rd, Forrestal St | 510 |
| [12929](https://lookup.usegis.org/#15-12929) | Ridgecrest 9 | Ridgecrest; W Felspar Ave, W Kevin Ct | 931 |
| [12930](https://lookup.usegis.org/#15-12930) | Ridgecrest 10 | Ridgecrest; N Sunland St, N Broadway St | 583 |
| [12931](https://lookup.usegis.org/#15-12931) | Ridgecrest 11 | Ridgecrest; San Bernardino Blvd, E Bowman Rd | 667 |
| [12932](https://lookup.usegis.org/#15-12932) | Ridgecrest 12 | Ridgecrest; Allen St, W Rader Ave | 506 |
| [12933](https://lookup.usegis.org/#15-12933) | Ridgecrest 13 | Ridgecrest; W Wasp Ave, W Bataan Ave | 557 |
| [12935](https://lookup.usegis.org/#15-12935) | Ridgecrest 15 | Ridgecrest; N Mahan St, Carolyn St | 434 |
| [12936](https://lookup.usegis.org/#15-12936) | Ridgecrest 16 | Ridgecrest; N Inyo St, N Mahan St | 651 |
| [12937](https://lookup.usegis.org/#15-12937) | Ridgecrest 17 | Ridgecrest; N Knox Rd, Nimitz Ave | 87 |
| [12938](https://lookup.usegis.org/#15-12938) | Ridgecrest 18 | Ridgecrest; Mayo St, Sims St | 557 |
| [12939](https://lookup.usegis.org/#15-12939) | Ridgecrest 19 | Ridgecrest; W Church Ave, W Wilson Ave | 688 |
| [12940](https://lookup.usegis.org/#15-12940) | Ridgecrest 20 | Ridgecrest; N Erwin St, N Mono Ct | 671 |
| [12941](https://lookup.usegis.org/#15-12941) | Ridgecrest 21 | Ridgecrest; La Casa Mobile Home Park St, E Bataan Ave | 774 |
| [12942](https://lookup.usegis.org/#15-12942) | Ridgecrest 22 | Ridgecrest; N Heritage Dr, Montefino Dr | 612 |
| [12943](https://lookup.usegis.org/#15-12943) | Ridgecrest 23 | Ridgecrest; E Church Ave, White Oak Ln | 860 |
| [12944](https://lookup.usegis.org/#15-12944) | Ridgecrest 24 | Ridgecrest; W Treat Ave, College Heights Blvd | 666 |
| [12945](https://lookup.usegis.org/#15-12945) | Ridgecrest 25 | Ridgecrest; W Ward Ave, W Joyner Ave | 360 |
| [12946](https://lookup.usegis.org/#15-12946) | Ridgecrest 26 | Ridgecrest; N Norma St, N Sanders St | 265 |
| [12947](https://lookup.usegis.org/#15-12947) | Ridgecrest 47 | Ridgecrest; Balsam St, N Alvord St | 424 |
| [12996](https://lookup.usegis.org/#15-12996) | River Dell | Kernville; Sirretta St, Frontier Trl | 709 |
| [12998](https://lookup.usegis.org/#15-12998) | Riverside | Scaroni Ave, W Los Angeles St | 5 |
| [13047](https://lookup.usegis.org/#15-13047) | Rosedale 7 | Near Seventh Standard Rd | 0 |
| [13068](https://lookup.usegis.org/#15-13068) | Saco 1 | Near Greenwood Glen Ln | 0 |
| [13070](https://lookup.usegis.org/#15-13070) | Sage | Ridgecrest; E Javis Ave, S Richmond Rd | 223 |
| [13071](https://lookup.usegis.org/#15-13071) | Sage 1 | S Brady St, Goss St, Church Ave | 21 |
| [13072](https://lookup.usegis.org/#15-13072) | Sage 2 | N Primavera St, N Wildflower St, N Brady St | 689 |
| [13073](https://lookup.usegis.org/#15-13073) | Sage 3 | College Heights Blvd, Jacks Ranch Rd, Bennett | 7 |
| [13074](https://lookup.usegis.org/#15-13074) | Sage 4 | Motorcross Rd, Mesquite Canyon Rd, S Tor Rd | 10 |
| [13075](https://lookup.usegis.org/#15-13075) | Sage 5 | Rademacher Way, S Gordon St, S Helena Ct | 46 |
| [13076](https://lookup.usegis.org/#15-13076) | Sage 6 | Ridgecrest Heights and Ridgecrest; Kendall Ave, W Springer Ave | 440 |
| [13077](https://lookup.usegis.org/#15-13077) | Sage 7 | China Lake Acres and Inyokern; N Indian Wells St, Ridgecrest Blvd | 337 |
| [13078](https://lookup.usegis.org/#15-13078) | Sage 8 | China Lake Acres; W Ward Ave, Johnston Ave | 732 |
| [13079](https://lookup.usegis.org/#15-13079) | Sage 9 | E Dolphin Ave, E Franklin Ave, Sunland St | 679 |
| [13082](https://lookup.usegis.org/#15-13082) | Sage 12 | China Lake Acres; N Victor St | 0 |
| [13083](https://lookup.usegis.org/#15-13083) | Sage 13 | Ridgecrest; along S Norma St and Downs St | 0 |
| [13084](https://lookup.usegis.org/#15-13084) | Sage 14 | Phoenix, Primavera St, Radar Ave | 32 |
| [13090](https://lookup.usegis.org/#15-13090) | Shafco 1 | N Beech Ave, Beech Ave, Dresser Ave | 12 |
| [13092](https://lookup.usegis.org/#15-13092) | Shafco 2 | Along Beech Ave | 0 |
| [13097](https://lookup.usegis.org/#15-13097) | Shafco 7 | Thomas Ln, Thomas | 75 |
| [13098](https://lookup.usegis.org/#15-13098) | Shafter 8 | Shafter; Emerald Grove Dr, Cotton Creek Dr | 738 |
| [13100](https://lookup.usegis.org/#15-13100) | Shafter 1 | Shafter; W Tulare Ave, Sammy Way | 394 |
| [13101](https://lookup.usegis.org/#15-13101) | Shafter | Shafter; along Lerdo Hwy | 0 |
| [13102](https://lookup.usegis.org/#15-13102) | Shafter 9 | Shafter; Mendota St, Carver St | 4 |
| [13103](https://lookup.usegis.org/#15-13103) | Shafter 10 | Shafter; S Central Valley Hwy, Santa Fe Way | 17 |
| [13104](https://lookup.usegis.org/#15-13104) | Shafter 11 | Shafter; 7th Standard Rd, Fanucchi Way E | 0 |
| [13105](https://lookup.usegis.org/#15-13105) | Shafter 12 | Shafter; Fanucchi Way, S Central Valley Hwy | 28 |
| [13106](https://lookup.usegis.org/#15-13106) | Shafter 13 | Shafter; near Beltran St | 0 |
| [13107](https://lookup.usegis.org/#15-13107) | Shafter 14 | Shafter; Elizabeth Ave, Oakmont St | 845 |
| [13108](https://lookup.usegis.org/#15-13108) | Shafter 15 | Shafter; Lerdo Hwy | 0 |
| [13109](https://lookup.usegis.org/#15-13109) | Shafter 16 | Shafter; Renfro Rd, Zerker Rd S | 0 |
| [13110](https://lookup.usegis.org/#15-13110) | Shafter 2 | Shafter; N Schnaidt St, Golden West Ave | 807 |
| [13112](https://lookup.usegis.org/#15-13112) | Shafter 18 | Shafter; Woodbrook Dr, Red Pine Dr | 600 |
| [13113](https://lookup.usegis.org/#15-13113) | Shafter 19 | Shafter; Zerker Rd, Verdugo Ln | 0 |
| [13114](https://lookup.usegis.org/#15-13114) | Shafter 20 | Shafter; Raymond St, Silver Falls Ln | 422 |
| [13115](https://lookup.usegis.org/#15-13115) | Shafter 21 | Shafter; Redwood Dr, Handel Ave | 516 |
| [13116](https://lookup.usegis.org/#15-13116) | Shafter 22 | Shafter; Rodeo St, W Los Angeles St | 560 |
| [13117](https://lookup.usegis.org/#15-13117) | Shafter 23 | Shafter; Zerker Rd, Zerker Rd S | 0 |
| [13118](https://lookup.usegis.org/#15-13118) | Shafter 24 | Shafter; E Lerdo Hwy, Aviation St | 3 |
| [13119](https://lookup.usegis.org/#15-13119) | Shafter 25 | Shafter; E Los Angeles St, E Los Angeles Ave | 0 |
| [13120](https://lookup.usegis.org/#15-13120) | Shafter 3 | Shafter; E Euclid Ave, E Marengo Ave | 680 |
| [13121](https://lookup.usegis.org/#15-13121) | Shafter 26 | Shafter; Faber St, Cross St | 711 |
| [13122](https://lookup.usegis.org/#15-13122) | Shafter 27 | Shafter; Soaring Heights Way, Gossamer Grove Blvd | 889 |
| [13123](https://lookup.usegis.org/#15-13123) | Shafter 28 | Shafter; along Zerker Rd and Zerker Rd S | 0 |
| [13125](https://lookup.usegis.org/#15-13125) | Shafter 30 | Shafter; W Ash Ave, S Wall St | 282 |
| [13126](https://lookup.usegis.org/#15-13126) | Shafter 31 | Shafter; State Ave, Weyand Way | 467 |
| [13127](https://lookup.usegis.org/#15-13127) | Shafter 32 | Shafter; E Lerdo Hwy | 8 |
| [13128](https://lookup.usegis.org/#15-13128) | Shafter 33 | Shafter; Rodriguez Ave, Olson Ave | 462 |
| [13129](https://lookup.usegis.org/#15-13129) | Shafter 34 | Shafter; S Schnaidt St, W Marengo Ave | 223 |
| [13130](https://lookup.usegis.org/#15-13130) | Shafter 4 | Shafter; E Tulare Ave, Fresno Ave | 432 |
| [13131](https://lookup.usegis.org/#15-13131) | Shafter 35 | Shafter; Mettler Ave | 32 |
| [13132](https://lookup.usegis.org/#15-13132) | Shafter 36 | Shafter; Mayer Ln, Park Ln | 85 |
| [13133](https://lookup.usegis.org/#15-13133) | Shafter 37 | Zerker Rd S, Zerker Exit | 0 |
| [13134](https://lookup.usegis.org/#15-13134) | Shafter 38 | Shafter; Canal Way | 0 |
| [13135](https://lookup.usegis.org/#15-13135) | Shafter 39 | Shafter; Rd 5035, Wallace Rd | 0 |
| [13136](https://lookup.usegis.org/#15-13136) | Shafter 40 | Shafter | 0 |
| [13137](https://lookup.usegis.org/#15-13137) | Shafter 41 | Shafter; Burbank St | 1 |
| [13138](https://lookup.usegis.org/#15-13138) | Shafter 42 | Shafter; S Beech Ave, E Ash Ave | 15 |
| [13139](https://lookup.usegis.org/#15-13139) | Shafter 43 | Shafter; Majestic Falls Ln, Laurel Meadows Ln | 421 |
| [13140](https://lookup.usegis.org/#15-13140) | Shafter 44 | Shafter | 192 |
| [13141](https://lookup.usegis.org/#15-13141) | Shafter 45 | Renfro Rd | 0 |
| [13142](https://lookup.usegis.org/#15-13142) | Shafter 46 | Shafter; Golds Ave | 0 |
| [13143](https://lookup.usegis.org/#15-13143) | Shafter 47 | Shafter; Pacific Ave, Munzer St | 25 |
| [13144](https://lookup.usegis.org/#15-13144) | Shafter 48 | Shafter; Nickel St, E Ash Ave | 166 |
| [13145](https://lookup.usegis.org/#15-13145) | Shafter 6 | Shafter; along Burbank St | 0 |
| [13146](https://lookup.usegis.org/#15-13146) | Shafter 7 | Shafter; E Munzer St, N Shafter Ave | 44 |
| [13168](https://lookup.usegis.org/#15-13168) | Snow 1 | Bakersfield; Shane St, Jenica St | 71 |
| [13172](https://lookup.usegis.org/#15-13172) | Snowflake 2 | Seventh Standard Rd | 21 |
| [13173](https://lookup.usegis.org/#15-13173) | Snowflake 3 | Bakersfield; along Isaak Ln | 1 |
| [13181](https://lookup.usegis.org/#15-13181) | Southern | Along Coffee Rd | 0 |
| [13182](https://lookup.usegis.org/#15-13182) | Southern 1 | Mustang Way, Stallion Way, Cavanagh Way | 69 |
| [13183](https://lookup.usegis.org/#15-13183) | Southern 2 | Saco Rd, Colombo St, Lencioni Ave | 1 |
| [13184](https://lookup.usegis.org/#15-13184) | Southern 3 | Mc Murtrey Ave, Quinn Rd | 0 |
| [13187](https://lookup.usegis.org/#15-13187) | Southern 5 | Padron Ct | 12 |
| [13188](https://lookup.usegis.org/#15-13188) | Southern 6 | Along Colombo and Quinn Rd | 0 |
| [13189](https://lookup.usegis.org/#15-13189) | Southern 7 | Along Golden State Hwy | 0 |
| [13194](https://lookup.usegis.org/#15-13194) | Southlake 1 | Weldon; Goat Ranch Rd, Larson Rd | 529 |
| [13195](https://lookup.usegis.org/#15-13195) | Spangler | Lake Woollomes, Woollomes Ave, Airport Ave | 4 |
| [13293](https://lookup.usegis.org/#15-13293) | Stradley | Delano; S Albany St, Schuster Rd | 0 |
| [13369](https://lookup.usegis.org/#15-13369) | Tangerine 5 | Near Comanche Dr | 0 |
| [13370](https://lookup.usegis.org/#15-13370) | Tangerine 6 | Pioneer Dr | 0 |
| [13383](https://lookup.usegis.org/#15-13383) | Chalk 2 | Bakersfield-Glennville Rd, Five Dogs Range Rd, Woody Rd | 6 |
| [13384](https://lookup.usegis.org/#15-13384) | Chalk 3 | Along Garces Hwy | 0 |
| [13385](https://lookup.usegis.org/#15-13385) | Tasha | Near Round Mountain Rd | 0 |
| [13444](https://lookup.usegis.org/#15-13444) | Tiny 1 | Industry Parkway Dr, Quinn Rd | 0 |
| [13445](https://lookup.usegis.org/#15-13445) | Tiny 2 | Wishon Dr, Industry Parkway Dr | 1 |
| [13446](https://lookup.usegis.org/#15-13446) | Tiny 3 | Mc Murtrey Ave, Wishon Dr | 0 |
| [13473](https://lookup.usegis.org/#15-13473) | Uffert | Lake Isabella and Bodfish; Co Rd 483, Black Gulch Rd | 683 |
| [13475](https://lookup.usegis.org/#15-13475) | Utt | Eaglecrest Rd, Highway 65, Imigrant Pass Rd | 0 |
| [13502](https://lookup.usegis.org/#15-13502) | Walker Basin 2 | Co Rte 218 | 0 |
| [13602](https://lookup.usegis.org/#15-13602) | Whisler 2 | Blankenship Ave, Sherwood Ave | 6 |
| [13640](https://lookup.usegis.org/#15-13640) | Wofford Hgts | Wofford Heights and Kernville; Bristlecone Dr, Sierra Vista Dr | 663 |
| [13659](https://lookup.usegis.org/#15-13659) | Woody 1 | Woody; Woody Rd, Blue Mountain Rd | 133 |
| [13663](https://lookup.usegis.org/#15-13663) | Woollomes 3 - IT | Spangler Rd, Brockman Rd, Kyte Ave | 17 |
| [13664](https://lookup.usegis.org/#15-13664) | Woollomes 4 - IT | Wallace Rd, Peterson Rd, Zerker Rd S | 14 |
| [15105](https://lookup.usegis.org/#15-15105) | Bake 105 | Bakersfield; Montague Ave, Mezzadro Ave | 548 |
| [15106](https://lookup.usegis.org/#15-15106) | Bake 106 | Bakersfield; Paladino Dr, Bike Path | 478 |
| [15107](https://lookup.usegis.org/#15-15107) | Bake 107 | Bakersfield; Camino Grande Rd, County Dump Rd | 0 |
| [15108](https://lookup.usegis.org/#15-15108) | Bake 108 | Bakersfield; Panorama Dr, County Dump Rd | 956 |
| [15109](https://lookup.usegis.org/#15-15109) | Bake 109 | Bakersfield; Raphael Ave, Tuscany Villas Dr | 735 |
| [15110](https://lookup.usegis.org/#15-15110) | Bake 110 | Bakersfield; Park Palisade Dr, Park Place Dr | 343 |
| [15111](https://lookup.usegis.org/#15-15111) | Bake 111 | Bakersfield; Blossom Ridge Dr, Calico Village Dr | 486 |
| [15113](https://lookup.usegis.org/#15-15113) | Bake 113 | Bakersfield; Pavilion Dr, Commodore Dr | 771 |
| [15114](https://lookup.usegis.org/#15-15114) | Bake 114 | Bakersfield; Silver Falls Ave, Alexander Falls Ave | 558 |
| [15120](https://lookup.usegis.org/#15-15120) | Bake 120 | Bakersfield; Green Hill St, Green Hills St | 31 |
| [15122](https://lookup.usegis.org/#15-15122) | Bake 122 | Bakersfield; High Country Dr, Sable Point Dr | 548 |
| [15123](https://lookup.usegis.org/#15-15123) | Bake 123 | Bakersfield; Great Country Dr, Stablegate Dr | 565 |
| [15124](https://lookup.usegis.org/#15-15124) | Bake 124 | Bakersfield; Quinto Real Ave, Midge Dr | 478 |
| [15125](https://lookup.usegis.org/#15-15125) | Bake 125 | Bakersfield; Isaak Ln, Snow Rd | 116 |
| [15126](https://lookup.usegis.org/#15-15126) | Bake 126 | Bakersfield; Silverthorne Dr, Revere Beach Dr | 797 |
| [15128](https://lookup.usegis.org/#15-15128) | Bake 128 | Bakersfield; Ruthburg Way, Basalt St | 667 |
| [15131](https://lookup.usegis.org/#15-15131) | Bake 131 | Bakersfield; Nord Ave, Nord Rd | 0 |
| [15132](https://lookup.usegis.org/#15-15132) | Bake 132 | Bakersfield; Casa Club Dr, Muirfield Dr | 513 |
| [15133](https://lookup.usegis.org/#15-15133) | Bake 133 | Bakersfield; Mantova Ave, Cedar Bluff Ave | 379 |
| [15134](https://lookup.usegis.org/#15-15134) | Bake 134 | Bakersfield; along Nord Ave and Nord Rd | 0 |
| [15135](https://lookup.usegis.org/#15-15135) | Bake 135 | Bakersfield; City Hils Dr, Pilar Way | 872 |
| [15136](https://lookup.usegis.org/#15-15136) | Bake 136 | Bakersfield; Toscana Dr, Oslo Pl | 742 |
| [15137](https://lookup.usegis.org/#15-15137) | Bake 137 | Bakersfield; Segovia Way, Cordonata Way | 449 |
| [15138](https://lookup.usegis.org/#15-15138) | Bake 138 | Bakersfield; Lozano Way, Paradiso Way | 429 |
| [15139](https://lookup.usegis.org/#15-15139) | Bake 139 | Bakersfield; Allegeny Ct | 0 |
| [15140](https://lookup.usegis.org/#15-15140) | Bake 140 | Bakersfield; Cattle King Dr, Wimbledon Way | 304 |
| [15141](https://lookup.usegis.org/#15-15141) | Bake 141 | Bakersfield; Goodmanville Access Rd, County Dump Rd | 0 |
| [15142](https://lookup.usegis.org/#15-15142) | Bake 142 | Bakersfield; Thorner St, Harpy Eagle Ave | 597 |
| [15143](https://lookup.usegis.org/#15-15143) | Bake 143 | Bakersfield; Beardsley Cnl, Snow Rd | 2 |
| [15144](https://lookup.usegis.org/#15-15144) | Bake 144 | Bakersfield; Vista Finestra Dr, Sunny Hills Ct | 163 |
| [20012](https://lookup.usegis.org/#15-20012) | Acorn 1 | Gamble Springs Cannyon Rd, Cayote Blvd, Antelope Dr | 2 |
| [20014](https://lookup.usegis.org/#15-20014) | Acre 14 | Ave 21, Spring St, Ave 6 | 0 |
| [20034](https://lookup.usegis.org/#15-20034) | Aerial Acres 1 | North Edwards; Green Blvd, Tamarack Ave | 52 |
| [20036](https://lookup.usegis.org/#15-20036) | Aerial Acres 3 | North Edwards; Dacre Ave, Rosewood Blvd | 0 |
| [20110](https://lookup.usegis.org/#15-20110) | Amalie | Back Canyon Rd, High Ridge Rd, Sequoia Springs Rd | 253 |
| [20121](https://lookup.usegis.org/#15-20121) | Amargo 1 | Boron; Boron Ave, Cherryhill Dr | 799 |
| [20122](https://lookup.usegis.org/#15-20122) | Amargo 2 | Boron; Kostopolous Ave, Jerome St | 0 |
| [20123](https://lookup.usegis.org/#15-20123) | Amargo 3 | Gephart Rd, Suckow Rd, Twenty Mule Team Rd | 0 |
| [20124](https://lookup.usegis.org/#15-20124) | Amargo 4 | Rosewood Blvd | 0 |
| [20126](https://lookup.usegis.org/#15-20126) | Amargo 6 | Boron; Boron Frontage Rd S, Twenty Mule Team Rd | 0 |
| [20127](https://lookup.usegis.org/#15-20127) | Amargo 7 | Near Jessie St | 0 |
| [20175](https://lookup.usegis.org/#15-20175) | Ark 1 | Keene; Clear Creek Rd, Hart Oaks Dr | 233 |
| [20179](https://lookup.usegis.org/#15-20179) | Arroyo 1 | Mojave; Center, Center Rd | 5 |
| [20184](https://lookup.usegis.org/#15-20184) | Arroyo 4 | Mojave; Koch St, Ganesha St | 416 |
| [20185](https://lookup.usegis.org/#15-20185) | Arroyo 5 | Mojave; Edwin St, Lee St | 41 |
| [20232](https://lookup.usegis.org/#15-20232) | Bake 202 | Bakersfield; Sandra Dr, Ivan Ave | 719 |
| [20236](https://lookup.usegis.org/#15-20236) | Bake 206 | Bakersfield; Raider Dr, Chester Village Ln | 482 |
| [20237](https://lookup.usegis.org/#15-20237) | Bake 207 | Bakersfield; Sunland Ave, Alberta St | 637 |
| [20243](https://lookup.usegis.org/#15-20243) | Bake 213 | Bakersfield; Akers Rd, Sara Jane St | 655 |
| [20244](https://lookup.usegis.org/#15-20244) | Bake 214 | Bakersfield; Ridgemont St, Loudon St | 521 |
| [20245](https://lookup.usegis.org/#15-20245) | Bake 215 | Bakersfield; Gwendolyn St, Arlana St | 340 |
| [20246](https://lookup.usegis.org/#15-20246) | Bake 216 | Bakersfield; El Potrero Ln, Mesa Grande St | 388 |
| [20247](https://lookup.usegis.org/#15-20247) | Bake 217 | Bakersfield; Teal St, McCourry St | 744 |
| [20248](https://lookup.usegis.org/#15-20248) | Bake 218 | Bakersfield; Letzring Ln, Verbena Dr | 502 |
| [20249](https://lookup.usegis.org/#15-20249) | Bake 219 | Bakersfield; Rocky Road Ave, Adanac Ct | 452 |
| [20250](https://lookup.usegis.org/#15-20250) | Bake 220 | Bakersfield; Gasoline Alley Dr, Auto Mall Dr | 308 |
| [20251](https://lookup.usegis.org/#15-20251) | Bake 221 | Bakersfield; Castlepoint St, Rockford Ave | 496 |
| [20252](https://lookup.usegis.org/#15-20252) | Bake 222 | Bakersfield; Pinewood Lake, Pinewood Lake Dr | 420 |
| [20253](https://lookup.usegis.org/#15-20253) | Bake 223 | Bakersfield; Adidas Ave, Tretorn Ave | 690 |
| [20254](https://lookup.usegis.org/#15-20254) | Bake 224 | Bakersfield; Baybrook Way, Arbor Glen Way | 579 |
| [20255](https://lookup.usegis.org/#15-20255) | Bake 225 | Bakersfield; Tyndall Ave, Jaspar Ave | 474 |
| [20256](https://lookup.usegis.org/#15-20256) | Bake 226 | Bakersfield; Crosswind Way, Whirlwind Dr | 307 |
| [20257](https://lookup.usegis.org/#15-20257) | Bake 227 | Bakersfield; Dolfield Ave, Connie Ave | 820 |
| [20258](https://lookup.usegis.org/#15-20258) | Bake 228 | Bakersfield; Marina Dr, Annette St | 760 |
| [20259](https://lookup.usegis.org/#15-20259) | Bake 229 | Bakersfield; White Sands Dr, Pendragon St | 536 |
| [20260](https://lookup.usegis.org/#15-20260) | Bake 230 | Bakersfield; Gardenwood Ln, Cypress Glen Blvd | 489 |
| [20261](https://lookup.usegis.org/#15-20261) | Bake 231 | Bakersfield; Kapral Way, Robinwood St | 491 |
| [20262](https://lookup.usegis.org/#15-20262) | Bake 232 | Bakersfield; Seasons Dr, Winter Ridge Dr | 802 |
| [20263](https://lookup.usegis.org/#15-20263) | Bake 233 | Bakersfield; Basque St, Ambrister Dr | 457 |
| [20265](https://lookup.usegis.org/#15-20265) | Bake 235 | Bakersfield; Bathurst Ave, Brisbane Ave | 769 |
| [20266](https://lookup.usegis.org/#15-20266) | Bake 236 | Bakersfield; Donnalynn St, Cobern St | 525 |
| [20267](https://lookup.usegis.org/#15-20267) | Bake 237 | Bakersfield; Campagnoni St, Highway 99 | 0 |
| [20268](https://lookup.usegis.org/#15-20268) | Bake 238 | Bakersfield | 0 |
| [20269](https://lookup.usegis.org/#15-20269) | Bake 239 | Bakersfield; Serene Oak Dr, Sierra Redwood Dr | 589 |
| [20270](https://lookup.usegis.org/#15-20270) | Bake 240 | Bakersfield; Marcy St, Centaur St | 655 |
| [20271](https://lookup.usegis.org/#15-20271) | Bake 241 | Bakersfield; Crescent Ridge St, Granite Hills St | 385 |
| [20272](https://lookup.usegis.org/#15-20272) | Bake 242 | Bakersfield; Tapo Ridge Dr, Capitan Dr | 423 |
| [20273](https://lookup.usegis.org/#15-20273) | Bake 243 | Bakersfield; Sosa Dr, Brazil Ave | 705 |
| [20274](https://lookup.usegis.org/#15-20274) | Bake 244 | Bakersfield; Silver Dollar, Granite Pointe Pkwy | 501 |
| [20275](https://lookup.usegis.org/#15-20275) | Bake 245 | Bakersfield; Giovanetti Ave, Stone Meadows Dr | 464 |
| [20279](https://lookup.usegis.org/#15-20279) | Bake 249 | Bakersfield; Antonia Way, S Eye St | 545 |
| [20280](https://lookup.usegis.org/#15-20280) | Bake 250 | Bakersfield; Planz Rd, Parkland Ct | 241 |
| [20281](https://lookup.usegis.org/#15-20281) | Bake 251 | Bakersfield; Highway 119, Walkers Glen Ln | 885 |
| [20282](https://lookup.usegis.org/#15-20282) | Bake 252 | Bakersfield; March Meadows Way, Spring Blossom St | 732 |
| [20283](https://lookup.usegis.org/#15-20283) | Bake 253 | Bakersfield; Panama Ln, Jerno St | 463 |
| [20284](https://lookup.usegis.org/#15-20284) | Bake 254 | Bakersfield; Bradley Ave, Custer Ave | 1,032 |
| [20285](https://lookup.usegis.org/#15-20285) | Bake 255 | Bakersfield | 2 |
| [20286](https://lookup.usegis.org/#15-20286) | Bake 256 | Bakersfield; Crosshaven Ave, Whitegate Ave | 540 |
| [20287](https://lookup.usegis.org/#15-20287) | Bake 257 | Bakersfield; Trailrock Ave, Greenrock Ave | 468 |
| [20288](https://lookup.usegis.org/#15-20288) | Bake 258 | Bakersfield; Dayton Ave, Westhaven Ave | 517 |
| [20289](https://lookup.usegis.org/#15-20289) | Bake 259 | Bakersfield; Gemline Ave, Larson Ln | 451 |
| [20290](https://lookup.usegis.org/#15-20290) | Bake 260 | Bakersfield; Millington Ave, Carrotwood Ave | 428 |
| [20291](https://lookup.usegis.org/#15-20291) | Bake 261 | Bakersfield; Valley Plz, Lum Ave | 478 |
| [20292](https://lookup.usegis.org/#15-20292) | Bake 262 | Bakersfield; Coventry Dr, Cambria Ave | 502 |
| [20293](https://lookup.usegis.org/#15-20293) | Bake 263 | Bakersfield; Hendricks Ln, Lacey St | 460 |
| [20294](https://lookup.usegis.org/#15-20294) | Bake 264 | Bakersfield; Indian Gulch St, Wilderness Dr | 384 |
| [20295](https://lookup.usegis.org/#15-20295) | Bake 265 | Bakersfield; Drift Creek St, Raven Pass St | 585 |
| [20296](https://lookup.usegis.org/#15-20296) | Bake 266 | Bakersfield; Linden Tree Ave, Bristol Spring Ave | 517 |
| [20298](https://lookup.usegis.org/#15-20298) | Bake 268 | Bakersfield; Miller Ridge Dr, Viewcrest Dr | 773 |
| [20299](https://lookup.usegis.org/#15-20299) | Bake 269 | Bakersfield; Aquamarine Peak Way, Moonstone Peak Dr | 617 |
| [20301](https://lookup.usegis.org/#15-20301) | Stormy 1 | Bakersfield; Quaking Aspen St, Ambergrove St | 444 |
| [21136](https://lookup.usegis.org/#15-21136) | Beale 1 | General Beale Rd | 2 |
| [21138](https://lookup.usegis.org/#15-21138) | Bealeville 1 | Highway 58 | 0 |
| [21139](https://lookup.usegis.org/#15-21139) | Bealeville 2 | Caliente Bodfish Rd, Bena Rd, Highway 58 | 0 |
| [21142](https://lookup.usegis.org/#15-21142) | Bear Mountain | Keene; Oaks Rancho, Bena Rd | 7 |
| [21143](https://lookup.usegis.org/#15-21143) | Bear Valley 1 | Bear Valley Springs; Jacaranda Dr, Stirrup Way | 744 |
| [21144](https://lookup.usegis.org/#15-21144) | Bear Valley 2 | Bear Valley Springs; Rollingoak Dr, Greenwater Dr | 736 |
| [21145](https://lookup.usegis.org/#15-21145) | Bear Valley 3 | Bear Valley Springs; Oakflat Dr, San Juan Dr | 763 |
| [21146](https://lookup.usegis.org/#15-21146) | Bear Valley 4 | Bear Valley Springs; Skyline Dr, Cumberland Rd | 350 |
| [21147](https://lookup.usegis.org/#15-21147) | Bear Valley 5 | Bear Valley Springs; Bvs Frontage, Pheasant Ct | 33 |
| [21148](https://lookup.usegis.org/#15-21148) | Bear Valley 6 | Bear Valley Springs; Cub Lake, Four Island Lake | 820 |
| [21149](https://lookup.usegis.org/#15-21149) | Bear Valley 7 | Bear Valley Springs; Fox Ridge Ct, Butterfield Way | 584 |
| [21150](https://lookup.usegis.org/#15-21150) | Bear Valley 8 | Mountain Oak | 0 |
| [21151](https://lookup.usegis.org/#15-21151) | Bear Valley 9 | Bear Valley Springs; Buttercup Ct, Sageland Ct | 26 |
| [21152](https://lookup.usegis.org/#15-21152) | Bear Valley 10 | Bear Valley Springs; Cummings Valley Rd, Bailey Rd | 0 |
| [21153](https://lookup.usegis.org/#15-21153) | Bear Valley 11 | Along Bailey Rd | 0 |
| [21154](https://lookup.usegis.org/#15-21154) | Bear Valley 12 | Bear Valley Springs; Deertrail Dr, Paramount Dr | 612 |
| [21162](https://lookup.usegis.org/#15-21162) | Bena 2 | Bena Rd, Edison Hwy, General Beale Rd | 0 |
| [21163](https://lookup.usegis.org/#15-21163) | Bena 3 | Baker Grange Rd, J St, Bena Rd | 7 |
| [21180](https://lookup.usegis.org/#15-21180) | Birch | California City; La Vista Ave, California City Blvd | 4 |
| [21181](https://lookup.usegis.org/#15-21181) | Birch 1 | California City; Sequoia Blvd, Mercedes Blvd | 1 |
| [21182](https://lookup.usegis.org/#15-21182) | Big Oak | Tejon Creek, Chalet Dr, Zermatt Dr | 2 |
| [21222](https://lookup.usegis.org/#15-21222) | Burke 4 | Lambs Ave | 17 |
| [21235](https://lookup.usegis.org/#15-21235) | Burke 14 | Along Curnow Rd | 0 |
| [21236](https://lookup.usegis.org/#15-21236) | Burke 15 | Highway 99 | 15 |
| [21237](https://lookup.usegis.org/#15-21237) | Burke 16 | McCormac Ave | 35 |
| [21257](https://lookup.usegis.org/#15-21257) | Cache Creek 1 | Paradise Way, Wild Flower Canyon Rd, Sierra Leon Rd | 0 |
| [21259](https://lookup.usegis.org/#15-21259) | Cache Creek 3 | Piute Pass, Rockhouse Rd, Pony Express Rd | 46 |
| [21261](https://lookup.usegis.org/#15-21261) | Cactus 1 | Rosamond; Green Vw, 47th St W | 5 |
| [21262](https://lookup.usegis.org/#15-21262) | Cactus 2 | Rosamond; 51st St W, Ashe Ave | 14 |
| [21263](https://lookup.usegis.org/#15-21263) | Cactus 3 | Rosamond; 50th St W | 3 |
| [21264](https://lookup.usegis.org/#15-21264) | Cactus 4 | Rosamond; Constellation Ave, 45th St W | 2 |
| [21265](https://lookup.usegis.org/#15-21265) | Cactus 5 | Rosamond; Ace Ave, Sweetser Rd | 16 |
| [21266](https://lookup.usegis.org/#15-21266) | Cactus 6 | Rosamond; Covert, Sherwood | 6 |
| [21269](https://lookup.usegis.org/#15-21269) | Cactus 9 | Rosamond; Truman Rd, 30th St W | 0 |
| [21270](https://lookup.usegis.org/#15-21270) | Cowboy 1 | California City; Great Circle Dr, Jacaranda Ave | 484 |
| [21271](https://lookup.usegis.org/#15-21271) | Cowboy 2 | California City; Manzanita Ave, 88th St | 440 |
| [21272](https://lookup.usegis.org/#15-21272) | Cowboy 3 | California City; Hanover Dr, Desert Butte Blvd | 589 |
| [21273](https://lookup.usegis.org/#15-21273) | Calif City 73 | California City; Hyundai-Kia Blvd, Arroyo Ave | 117 |
| [21274](https://lookup.usegis.org/#15-21274) | Lupine | California City; Aspen Ave, Bay Ave | 219 |
| [21275](https://lookup.usegis.org/#15-21275) | Calif City 11 | California City; Twenty Mule Team Pkwy, Randsburg Mojave Rd | 510 |
| [21278](https://lookup.usegis.org/#15-21278) | Calif City 14 | California City; Holly Ave, Fir Ave | 227 |
| [21279](https://lookup.usegis.org/#15-21279) | Calif City | California City; Gantt Rd, Remuda Ct | 4 |
| [21280](https://lookup.usegis.org/#15-21280) | Calif City 1 | California City; Baron Blvd, Lindbergh Blvd | 135 |
| [21281](https://lookup.usegis.org/#15-21281) | Calif City 2 | California City; 90th St, Beachwood Ave | 545 |
| [21282](https://lookup.usegis.org/#15-21282) | Calif City 3 | California City; Calhoun Dr, Adler Dr | 549 |
| [21283](https://lookup.usegis.org/#15-21283) | Calif City 4 | California City; Poppy Blvd, Jimson Ave | 519 |
| [21284](https://lookup.usegis.org/#15-21284) | Calif City 84 | California City; Landis Dr, Victor Way | 92 |
| [21285](https://lookup.usegis.org/#15-21285) | Calif City 6 | California City; Leiman Rd, Thomas St | 49 |
| [21286](https://lookup.usegis.org/#15-21286) | Bubbles | California City; Lyn St, Evelyn Ave | 312 |
| [21287](https://lookup.usegis.org/#15-21287) | Calif City 8 | California City; Fernwood Ave, Greenwood Ave | 754 |
| [21288](https://lookup.usegis.org/#15-21288) | Calif City 9 | California City; Stallion Ave, Wonder Ave | 0 |
| [21289](https://lookup.usegis.org/#15-21289) | Calif City 10 | California City; 89th St, Lupine Loop Dr | 698 |
| [21290](https://lookup.usegis.org/#15-21290) | Calif City 15 | California City; Lake Shore Dr, Bancroft Ct | 214 |
| [21291](https://lookup.usegis.org/#15-21291) | Cameron | 90th St W, Aqueduct Rd, Oak Creek Rd | 0 |
| [21299](https://lookup.usegis.org/#15-21299) | Calif City 23 | California City; Mendiburu Rd, Irene Ave | 577 |
| [21300](https://lookup.usegis.org/#15-21300) | Cowboy | California City; along Tamarack Ave | 0 |
| [21301](https://lookup.usegis.org/#15-21301) | Canfield 1 | Old River; Par St, Beam Ave | 40 |
| [21302](https://lookup.usegis.org/#15-21302) | Canfield 2 | Lakeside; Gosford Rd, Eberle Rd | 32 |
| [21303](https://lookup.usegis.org/#15-21303) | Canfield 3 | Carlock Rd, Applepear St, Progress Rd | 29 |
| [21383](https://lookup.usegis.org/#15-21383) | Challenger | California City; 55th St, Europe Ave | 0 |
| [21387](https://lookup.usegis.org/#15-21387) | Chevalier 1 | Costajo Rd, Dolly Rd, Billie Way | 164 |
| [21389](https://lookup.usegis.org/#15-21389) | Chevalier 3 | Along Houghton Rd | 0 |
| [21477](https://lookup.usegis.org/#15-21477) | Coles Levee 3 | Lakeside; Bear Mountain Blvd, Milluv Rd | 170 |
| [21495](https://lookup.usegis.org/#15-21495) | Comet 5 | Colgate Rd, Midland Dr, W Point Blvd | 0 |
| [21501](https://lookup.usegis.org/#15-21501) | Copus 1 | Natalie Rd, Adobe Rd, Mettler Frontage Rd E | 15 |
| [21502](https://lookup.usegis.org/#15-21502) | Copus 2 | Legray Rd, Natalie Rd, Mettler Frontage Rd E | 2 |
| [21503](https://lookup.usegis.org/#15-21503) | Copus 3 | Mettler Frontage Rd E | 1 |
| [21509](https://lookup.usegis.org/#15-21509) | Crystal | 135th St, Koeffler St, 140th St | 4 |
| [21511](https://lookup.usegis.org/#15-21511) | Cummings 1 | Cummings Valley Rd, (Highline Extension Road), Highway 202 | 237 |
| [21512](https://lookup.usegis.org/#15-21512) | Cummings 2 | Banducci Rd, William Tell Trl, Reindeer Dr | 362 |
| [21513](https://lookup.usegis.org/#15-21513) | Cummings 3 | Golden Hills; Jeffery Rd, Old Town Rd | 269 |
| [21514](https://lookup.usegis.org/#15-21514) | Cummings 4 | Golden Hills; Old Town Rd, Stacey Ln | 83 |
| [21515](https://lookup.usegis.org/#15-21515) | Cummings 5 | Jury Ranch Dr, Jury St, Bertram Cir | 70 |
| [21516](https://lookup.usegis.org/#15-21516) | Cummings 6 | Along Woodford-Tehachapi Rd and Quail Springs Rd | 0 |
| [21517](https://lookup.usegis.org/#15-21517) | Cummings 7 | Woodford-Tehachapi Rd, Marcel Dr, Rail View Ct | 18 |
| [21518](https://lookup.usegis.org/#15-21518) | Cummings 8 | Tehachapi; Stud Horse Canyon, Marcel Dr | 7 |
| [21519](https://lookup.usegis.org/#15-21519) | Cummings 9 | Golden Hills; Dove Tail Ct, Fir Dr | 112 |
| [21520](https://lookup.usegis.org/#15-21520) | Cummings 10 | Keene; Woodford Tehachapi Rd, El Rita Rd | 8 |
| [21521](https://lookup.usegis.org/#15-21521) | Cummings 11 | Keene; Broome Rd, Woodford-Tehachapi Rd | 5 |
| [21523](https://lookup.usegis.org/#15-21523) | Cummings 13 | Golden Hills; McCarthy Dr, Valley Vista Dr | 571 |
| [21524](https://lookup.usegis.org/#15-21524) | Cummings 14 | Old Town Rd | 14 |
| [21531](https://lookup.usegis.org/#15-21531) | David 1 | Shafter Rd | 14 |
| [21533](https://lookup.usegis.org/#15-21533) | David 3 | Highway 223 | 4 |
| [21535](https://lookup.usegis.org/#15-21535) | David 5 | Lake Paulina, Sir Lancelot St, Adobe Rd | 20 |
| [21634](https://lookup.usegis.org/#15-21634) | Delta 1 - P | Pumpkin Center and Bakersfield; Emerson Way, Palma Ln | 78 |
| [21637](https://lookup.usegis.org/#15-21637) | Dennison 2 | Burnett Rd, Goodrick Dr | 2 |
| [21660](https://lookup.usegis.org/#15-21660) | Desert Lake 1 | Boron; Desert Lake Frontage Rd N, Juniper Ave | 363 |
| [21710](https://lookup.usegis.org/#15-21710) | Edgemont 1 | North Edwards; Vista del Oro Ave, Deserita Ave | 152 |
| [21711](https://lookup.usegis.org/#15-21711) | Edgemont 2 | North Edwards; Claymine Rd, Clement St | 194 |
| [21712](https://lookup.usegis.org/#15-21712) | Edgemont 3 | North Edwards; Castle Butte Rd, La Mesa St | 15 |
| [21716](https://lookup.usegis.org/#15-21716) | Edgemont 6 | North Edwards; Flint St, Clockel Ave | 8 |
| [21717](https://lookup.usegis.org/#15-21717) | Edison 3 | Hermosa Rd, Muller Rd, S Edison Rd | 9 |
| [21721](https://lookup.usegis.org/#15-21721) | Edwards 1 | North Edwards; Foothill Ave, Lorraine Ave | 69 |
| [21722](https://lookup.usegis.org/#15-21722) | Edwards 2 | North Edwards; N Edwards Frontage Rd, Barstow Rd | 122 |
| [21752](https://lookup.usegis.org/#15-21752) | Fairview 2 | Vern St, Kenny St, Rigby Ave | 407 |
| [21781](https://lookup.usegis.org/#15-21781) | Field 1 | Lakeside; Eberle Rd, Lindsay Rd | 507 |
| [21848](https://lookup.usegis.org/#15-21848) | Gate | Bakersfield; S J St, Ming Ave | 393 |
| [21878](https://lookup.usegis.org/#15-21878) | General 1 | Bear Valley Springs; along E Bear Mountain Blvd | 0 |
| [21885](https://lookup.usegis.org/#15-21885) | Gold 1 | Golden Hills; Sunnybrook Dr, Stage Dr | 557 |
| [21886](https://lookup.usegis.org/#15-21886) | Gold 2 | Golden Hills; Santa Barbara Dr, Madre St | 803 |
| [21887](https://lookup.usegis.org/#15-21887) | Gold 3 | Golden Hills; Tiffany Cir, White Oak Ave | 188 |
| [21888](https://lookup.usegis.org/#15-21888) | Gold 4 | Golden Hills; Oak Knoll Dr, Mariposa Ave | 452 |
| [21889](https://lookup.usegis.org/#15-21889) | Gold 5 | Golden Hills; Moon Dr, Brite Valley Rd | 705 |
| [21890](https://lookup.usegis.org/#15-21890) | Gold 6 | Golden Hills; Westwood Blvd, Luana Dr | 219 |
| [21893](https://lookup.usegis.org/#15-21893) | Golden Hills 1 | Golden Hills; Carriage Dr, Quail Springs Rd | 576 |
| [21894](https://lookup.usegis.org/#15-21894) | Golden Hills 2 | Golden Hills; Mid Way, Golden Star Blvd | 711 |
| [21895](https://lookup.usegis.org/#15-21895) | Golden Hills 3 | Golden Hills; Loop St, Foothill Dr | 144 |
| [21896](https://lookup.usegis.org/#15-21896) | Golden Hills 4 | Golden Hills; San Gabriel Dr, Westwood Blvd | 562 |
| [21897](https://lookup.usegis.org/#15-21897) | Golden Hills 5 | Golden Hills; Tom Sawyer Lake, Bald Mountain Dr | 556 |
| [21899](https://lookup.usegis.org/#15-21899) | Goliath | Legray Rd, Laval Rd, Sebastian Rd | 9 |
| [21905](https://lookup.usegis.org/#15-21905) | Grape | General Beale Rd, Highway 58 | 2 |
| [21923](https://lookup.usegis.org/#15-21923) | Greenwich 1 | Golden Hills and Tehachapi; Reeves St, Red Apple Ave | 140 |
| [21924](https://lookup.usegis.org/#15-21924) | Greenwich 2 | Mountain Meadows; Grimsel Dr, Matterhorn Dr | 800 |
| [21925](https://lookup.usegis.org/#15-21925) | Greenwich 3 | Mountain Meadows; Dennison Rd, Cheyenne Ave | 248 |
| [21926](https://lookup.usegis.org/#15-21926) | Greenwich 4 | Cameron Canyon Rd, Rocky Ct, Abajo Ave | 72 |
| [21927](https://lookup.usegis.org/#15-21927) | Greenwich 5 | Cameron Canyon Rd, Tehachapi Blvd | 0 |
| [21931](https://lookup.usegis.org/#15-21931) | Greenwich 9 | Tehachapi Blvd, Highway 58 | 0 |
| [21948](https://lookup.usegis.org/#15-21948) | Highline 3 | Tehachapi; Wyman Rd, Pinon St | 0 |
| [21951](https://lookup.usegis.org/#15-21951) | Highline 1 | Tehachapi; near Highline Rd | 0 |
| [21981](https://lookup.usegis.org/#15-21981) | Houghton | Di Giorgio Rd, Lamb Ave, Adobe Rd | 74 |
| [21999](https://lookup.usegis.org/#15-21999) | Bake 1999 | Bakersfield | 3 |
| [22000](https://lookup.usegis.org/#15-22000) | Bake 2000 | Bakersfield; Lansing Dr, Palmer Dr | 607 |
| [22001](https://lookup.usegis.org/#15-22001) | Bake 2001 | Bakersfield; S Montclair St, Stockdale Hwy | 21 |
| [22002](https://lookup.usegis.org/#15-22002) | Bake 2002 | Bakersfield; Real Rd, Wetherley Dr | 524 |
| [22003](https://lookup.usegis.org/#15-22003) | Bake 2003 | Bakersfield; Park Circle Dr, Parkwood Ct | 340 |
| [22004](https://lookup.usegis.org/#15-22004) | Bake 2004 | Bakersfield; Soranno Ave, Oro Vista Ave | 392 |
| [22005](https://lookup.usegis.org/#15-22005) | Bake 2005 | Bakersfield; Nordic Dr, New Stine Rd | 424 |
| [22006](https://lookup.usegis.org/#15-22006) | Bake 2006 | Bakersfield; Hasti Acres Dr, Ming Ave | 586 |
| [22007](https://lookup.usegis.org/#15-22007) | Bake 2007 | Bakersfield; W High School, Fjord Dr | 154 |
| [22008](https://lookup.usegis.org/#15-22008) | Bake 2008 | Bakersfield; Hahn Ave, Santanna Ave | 476 |
| [22009](https://lookup.usegis.org/#15-22009) | Bake 2009 | Bakersfield; Reeder Ave, Mardelle St | 531 |
| [22010](https://lookup.usegis.org/#15-22010) | Bake 2010 | Bakersfield; Foxboro Ave, Hallisey St | 468 |
| [22011](https://lookup.usegis.org/#15-22011) | Bake 2011 | Bakersfield; Fiorito St | 1 |
| [22012](https://lookup.usegis.org/#15-22012) | Bake 2012 | Bakersfield | 12 |
| [22013](https://lookup.usegis.org/#15-22013) | Bake 2013 | Bakersfield; Valhalla Dr, McDonald Way | 561 |
| [22014](https://lookup.usegis.org/#15-22014) | Bake 2014 | Bakersfield; Midnight Creek Way, Cache Creek Ln | 709 |
| [22015](https://lookup.usegis.org/#15-22015) | Bake 2015 | Old River and Bakersfield; Rio Verde Dr, Laredo Dr | 475 |
| [22016](https://lookup.usegis.org/#15-22016) | Bake 2016 | Bakersfield and Old Stine; Wetherley Dr, Western Dr | 349 |
| [22017](https://lookup.usegis.org/#15-22017) | Bake 2017 | Bakersfield; Gosford Rd, McCutchen Rd | 413 |
| [22018](https://lookup.usegis.org/#15-22018) | Bake 2018 | Bakersfield; Cadbury Dr, Whitman Ave | 510 |
| [22019](https://lookup.usegis.org/#15-22019) | Bake 2019 | Bakersfield; Magdelena Ave, Scenic View Dr | 305 |
| [22020](https://lookup.usegis.org/#15-22020) | Bake 2020 | Bakersfield; S H St, Colony | 0 |
| [22021](https://lookup.usegis.org/#15-22021) | Bake 2021 | Bakersfield; along Hosking Ave | 0 |
| [22023](https://lookup.usegis.org/#15-22023) | Bake 2023 | Bakersfield; S H St, Mc Kee Rd | 1 |
| [22024](https://lookup.usegis.org/#15-22024) | Bake 2024 | Bakersfield; Sechrest Ave, Stokes Ave | 425 |
| [22026](https://lookup.usegis.org/#15-22026) | Bake 2026 | Bakersfield | 1 |
| [22027](https://lookup.usegis.org/#15-22027) | Bake 2027 | Bakersfield; Oak St, Highway 58 | 0 |
| [22028](https://lookup.usegis.org/#15-22028) | Bake 2028 | Bakersfield; Chastain Way, Saint Clair Ct | 164 |
| [22029](https://lookup.usegis.org/#15-22029) | Bake 2029 | Bakersfield; Manihiki Ave, Degranvelle Dr | 609 |
| [22030](https://lookup.usegis.org/#15-22030) | Bake 2030 | Bakersfield; Kathy Suzanne Way, Tori Lorene Ave | 564 |
| [22031](https://lookup.usegis.org/#15-22031) | Bake 2031 | Bakersfield; March Ave, Colony Park Dr | 699 |
| [22032](https://lookup.usegis.org/#15-22032) | Bake 2032 | Bakersfield; Coney Island Dr, Liberty Island Dr | 570 |
| [22033](https://lookup.usegis.org/#15-22033) | Bake 2033 | Bakersfield; Crystal Springs Dr, Silver Creek Rd | 565 |
| [22034](https://lookup.usegis.org/#15-22034) | Bake 2034 | Bakersfield; Declaration Way, Trinidad Ave | 624 |
| [22035](https://lookup.usegis.org/#15-22035) | Bake 2035 | Bakersfield; Ocean Jasper Dr, Smoky Quartz Dr | 398 |
| [22036](https://lookup.usegis.org/#15-22036) | Bake 2036 | Bakersfield; Vespucci Ave, Cool Rush Ter | 904 |
| [22037](https://lookup.usegis.org/#15-22037) | Bake 2037 | Bakersfield; Maine Ave, Samuelson St | 487 |
| [22038](https://lookup.usegis.org/#15-22038) | Bake 2038 | Bakersfield; Rio Grande Ln, Rio Lobo Ln | 419 |
| [22040](https://lookup.usegis.org/#15-22040) | Bake 2040 | Bakersfield; Saint Helens Ave, Kelso Peak Ave | 406 |
| [22041](https://lookup.usegis.org/#15-22041) | Bake 2041 | Bakersfield; Baguette Ave, Empress Tree Dr | 620 |
| [22042](https://lookup.usegis.org/#15-22042) | Bake 2042 | Bakersfield; Parker Ave, San Marino Dr | 512 |
| [22043](https://lookup.usegis.org/#15-22043) | Bake 2043 | Bakersfield; Woodmere Dr, District Blvd | 4 |
| [22045](https://lookup.usegis.org/#15-22045) | Bake 2045 | Bakersfield; Kennedy Way, Kennedy Ave | 581 |
| [22046](https://lookup.usegis.org/#15-22046) | Bake 2046 | Bakersfield; Twinkle Ln, Prism Way | 707 |
| [22047](https://lookup.usegis.org/#15-22047) | Bake 2047 | Bakersfield; Hathaway Ave, Cape Cod Ave | 577 |
| [22048](https://lookup.usegis.org/#15-22048) | West Pky 48 | Old Stine; Williamson Way | 0 |
| [22050](https://lookup.usegis.org/#15-22050) | West Pky 50 | Old Stine | 0 |
| [22101](https://lookup.usegis.org/#15-22101) | Blue Oak 1 | Stallion Springs and Bear Valley Springs; Giraudo Rd, Pellisier Rd | 260 |
| [22102](https://lookup.usegis.org/#15-22102) | Blue Oak 2 | Bear Valley Rd, Brown Ln | 7 |
| [22103](https://lookup.usegis.org/#15-22103) | Blue Oak 3 | Stallion Springs; Edward St | 3 |
| [22201](https://lookup.usegis.org/#15-22201) | Jaime - IT | Chevalier Rd, Kaiser Ln, Shafter Rd | 47 |
| [22202](https://lookup.usegis.org/#15-22202) | Jameson 1 | Tehachapi Willow Springs Rd, Jameson St, Chantico Rd | 6 |
| [22205](https://lookup.usegis.org/#15-22205) | Keene 1 | Keene; Avenue E, Therachapi Woodford | 53 |
| [22209](https://lookup.usegis.org/#15-22209) | Kelso 1 | Jawbone Canyon Rd, Sc 176, Gold Canyon Rd | 2 |
| [22226](https://lookup.usegis.org/#15-22226) | Legray 3 | Legray Rd | 0 |
| [22228](https://lookup.usegis.org/#15-22228) | Legray 5 | N Wheeler Ridge Rd, A St, Rose St | 0 |
| [22234](https://lookup.usegis.org/#15-22234) | Liebre 1 | Beartrap Rd, Tejon Ranch Lake, The Pump Plant Rd | 0 |
| [22235](https://lookup.usegis.org/#15-22235) | Liebre 2 | 300th St W, California Aqueduct, 295th St W | 2 |
| [22257](https://lookup.usegis.org/#15-22257) | Lorraine | Walker Basin Rd, St Candor, Caliente Creek Rd | 297 |
| [22283](https://lookup.usegis.org/#15-22283) | Madrona | El Adobe; Alderwood St, Elijah Way | 165 |
| [22421](https://lookup.usegis.org/#15-22421) | Meridian 1 | N Wheeler Ridge Rd, Valos Rd, David Rd | 46 |
| [22450](https://lookup.usegis.org/#15-22450) | Mojave 1 | Mojave; Camelot Blvd, Old Horse Thief Trl | 460 |
| [22451](https://lookup.usegis.org/#15-22451) | Mojave 1 | Mojave; Highway 14 | 0 |
| [22452](https://lookup.usegis.org/#15-22452) | Mojave 2 | Mojave; Myer Rd, Victor Ave | 309 |
| [22453](https://lookup.usegis.org/#15-22453) | Mojave 3 | Mojave and Rosamond; Sierra Hwy, Division St | 333 |
| [22454](https://lookup.usegis.org/#15-22454) | Mojave 4 | Mojave; I St, Cerro Gordo Rd | 0 |
| [22455](https://lookup.usegis.org/#15-22455) | Mojave 5 | Along Meyer Rd and Myer Rd | 0 |
| [22456](https://lookup.usegis.org/#15-22456) | Mojave 6 | Mojave Blvd, E Trotter Ave, Trotter Ave | 3 |
| [22460](https://lookup.usegis.org/#15-22460) | Mojave 10 | Mojave; along United St | 0 |
| [22462](https://lookup.usegis.org/#15-22462) | Mojave 12 | Rob Ave, Ave 22, Snake Ave | 0 |
| [22463](https://lookup.usegis.org/#15-22463) | Mojave 13 | Mojave; Airport Blvd, Farlin St | 0 |
| [22464](https://lookup.usegis.org/#15-22464) | Mojave 14 | Mojave; Mountain Vw, General Petroleum Rd | 29 |
| [22465](https://lookup.usegis.org/#15-22465) | Mojave 15 | Mojave; Cerro Gordo St, Belshaw St | 397 |
| [22467](https://lookup.usegis.org/#15-22467) | Mojave 17 | Meyer St, Highway 14, Sequoia Blvd | 0 |
| [22469](https://lookup.usegis.org/#15-22469) | Mojave 19 | United St, Dominion St, Lone Butte Rd | 0 |
| [22471](https://lookup.usegis.org/#15-22471) | Mojave 21 | California City; Snake Ave, 20th St | 0 |
| [22472](https://lookup.usegis.org/#15-22472) | Mojave 22 | Arroyo Ave | 0 |
| [22475](https://lookup.usegis.org/#15-22475) | Mojave 25 | Ave 22, Meyer St, Rosewood Blvd | 0 |
| [22478](https://lookup.usegis.org/#15-22478) | Mojave 28 | Mojave; United St | 4 |
| [22480](https://lookup.usegis.org/#15-22480) | Monolith 1 | Pine Canyon Rd, Hackmore Rd, Umtali Rd | 498 |
| [22482](https://lookup.usegis.org/#15-22482) | Monolith 2 | Tehachapi; Indian Creek Rd, Stevenson Rd | 1 |
| [22483](https://lookup.usegis.org/#15-22483) | Monolith 3 | Highway 58 | 0 |
| [22484](https://lookup.usegis.org/#15-22484) | Mojave 31 | E Bishop Dr, Altus Ave, 20th St | 0 |
| [22486](https://lookup.usegis.org/#15-22486) | Mojave 33 | California City | 0 |
| [22487](https://lookup.usegis.org/#15-22487) | Mojave 34 | E Proteus Rd | 0 |
| [22492](https://lookup.usegis.org/#15-22492) | Mojave 39 | Dominion St, Arroyo Ave, Rosewood Blvd | 0 |
| [22495](https://lookup.usegis.org/#15-22495) | Mountain 1 | Keene; Dugway Rd, Oaks Rancho Rd | 3 |
| [22518](https://lookup.usegis.org/#15-22518) | Munzer 9 | Bakersfield; along Hidden Creek Way | 4 |
| [22519](https://lookup.usegis.org/#15-22519) | Munzer 13 | Bakersfield | 0 |
| [22520](https://lookup.usegis.org/#15-22520) | Muroc 1 | Edwards AFB; Yeager Blvd, Kincheloe Ave | 135 |
| [22522](https://lookup.usegis.org/#15-22522) | Muroc 2 | Edwards AFB; Buckhorn Lake, Redman Rd | 52 |
| [22523](https://lookup.usegis.org/#15-22523) | Muroc 3 | Edwards AFB; Mercury Blvd, Lancaster Blvd | 68 |
| [22600](https://lookup.usegis.org/#15-22600) | Neumarkel | Neumarkel Rd, Mountain View Rd, Panama Rd | 7 |
| [22601](https://lookup.usegis.org/#15-22601) | Neumarkel 1 | Rock Pile Rd, Buena Vista Blvd, General Beale Rd | 2 |
| [22602](https://lookup.usegis.org/#15-22602) | Neumarkel 2 | Sunset Blvd, Richondson Rd, Highway 223 | 2 |
| [22658](https://lookup.usegis.org/#15-22658) | Oak 1 | Near Cameron Canyon Rd | 0 |
| [22659](https://lookup.usegis.org/#15-22659) | Oak 2 | Star Lite Rd, 60th St W, Rosewood Blvd | 0 |
| [22661](https://lookup.usegis.org/#15-22661) | Oak 4 | Near Highway 58 | 0 |
| [22664](https://lookup.usegis.org/#15-22664) | Oak 7 | Along Randsburg Cutoff Rd | 0 |
| [22668](https://lookup.usegis.org/#15-22668) | Oak 11 | Randsburg Cutoff Rd, Los Angeles Aqueduct, Aqueduct Rd | 0 |
| [22670](https://lookup.usegis.org/#15-22670) | Oak 13 | Near Highway 58 | 0 |
| [22791](https://lookup.usegis.org/#15-22791) | Panama 1 | Van Horne Rd, Van Horn Rd, Akers Rd | 16 |
| [22792](https://lookup.usegis.org/#15-22792) | Panama 2 | Pumpkin Center; Curnow Rd, Holladay Ave | 99 |
| [22793](https://lookup.usegis.org/#15-22793) | Panama 3 | Lakeside; Ashe Rd, Stine Rd | 101 |
| [22795](https://lookup.usegis.org/#15-22795) | Panama 5 | Engle Rd | 5 |
| [22797](https://lookup.usegis.org/#15-22797) | Panama 7 | Bugni Ave, Wible Rd, S H St | 9 |
| [22798](https://lookup.usegis.org/#15-22798) | Panama 8 | Bakersfield | 4 |
| [22803](https://lookup.usegis.org/#15-22803) | Parish 3 | Main St | 0 |
| [22804](https://lookup.usegis.org/#15-22804) | Parish 4 | Sycamore Rd, Wheelridge Dr, Duncan St | 11 |
| [22805](https://lookup.usegis.org/#15-22805) | Parish 5 | Weedpatch and Lamont; Sunset Blvd, Buena Vista Blvd | 91 |
| [22806](https://lookup.usegis.org/#15-22806) | Parish 6 | S Edison Rd, Edison Rd, Creekside Dr | 39 |
| [22841](https://lookup.usegis.org/#15-22841) | Phillips 1 | Pine Tree Canyon Rd, Phillips Rd, 30th St | 0 |
| [22842](https://lookup.usegis.org/#15-22842) | Phillips 2 | California City; 30th St, Highway 14 | 0 |
| [22900](https://lookup.usegis.org/#15-22900) | Red Rock 1 | Munsey Rd, Cheyenne Blvd, Valley Rd | 106 |
| [22902](https://lookup.usegis.org/#15-22902) | Red Rock 2 | California City; Washburn Blvd, Harriet Ave | 0 |
| [22903](https://lookup.usegis.org/#15-22903) | Red Rock 3 | Cantil Rd, Highway 14, Second Los Angeles Aqueduct | 0 |
| [23013](https://lookup.usegis.org/#15-23013) | Rockpile 4 | Veron Rd, Vernon St, Sycamore Rd | 2 |
| [23016](https://lookup.usegis.org/#15-23016) | Rockpile 6 | Frick Rd, Tejon Hwy, Fnick | 0 |
| [23017](https://lookup.usegis.org/#15-23017) | Rockpile 1 | Along Highway 223 and E Bear Mountain Blvd | 0 |
| [23020](https://lookup.usegis.org/#15-23020) | Rosamond 1 | Rosamond; Glendower St, Frontage Rd | 617 |
| [23021](https://lookup.usegis.org/#15-23021) | Rosamond 10 | Rosamond; Laurel St, 25th St W | 673 |
| [23022](https://lookup.usegis.org/#15-23022) | Rosamond 11 | Rosamond; Sierra Hwy, El Rey St | 614 |
| [23023](https://lookup.usegis.org/#15-23023) | Rosamond 12 | Rosamond; Trakell St, Janine St | 958 |
| [23024](https://lookup.usegis.org/#15-23024) | Rosamond 13 | Rosamond; Juniper Ridge Ln, Bradford Ave | 395 |
| [23025](https://lookup.usegis.org/#15-23025) | Rosamond 14 | Rosamond; Westpark Dr, Monje St | 499 |
| [23026](https://lookup.usegis.org/#15-23026) | Rosamond 15 | Rosamond; S Holliday Ave, Summer Breeze Ave | 660 |
| [23027](https://lookup.usegis.org/#15-23027) | Rosamond 16 | Rosamond; Werner St, Mount Saint Helen St | 403 |
| [23028](https://lookup.usegis.org/#15-23028) | Rosamond 17 | Rosamond; 35th St, Industrial St | 850 |
| [23029](https://lookup.usegis.org/#15-23029) | Rosamond 18 | Rosamond; Beaudette, Frontage Rd | 708 |
| [23030](https://lookup.usegis.org/#15-23030) | Rosamond 2 | Rosamond; Palo Verde Blvd, Richfield Ave | 832 |
| [23031](https://lookup.usegis.org/#15-23031) | Rosamond 3 | Rosamond; Gertrude St, Melvin St | 480 |
| [23032](https://lookup.usegis.org/#15-23032) | Rosamond 32 | Rosamond; Astoria Ave, 45th St W | 2 |
| [23034](https://lookup.usegis.org/#15-23034) | Rosamond 4 | Rosamond; along Dawn Rd | 0 |
| [23035](https://lookup.usegis.org/#15-23035) | Rosamond 5 | Rosamond; Imperial Ave, Brabaham Ave | 374 |
| [23036](https://lookup.usegis.org/#15-23036) | Rosamond 6 | Rosamond; Stone Ave, Gillman Ave | 17 |
| [23037](https://lookup.usegis.org/#15-23037) | Rosamond 7 | Willow Springs Rd, Sopp Rd, Rosamond Blvd | 0 |
| [23038](https://lookup.usegis.org/#15-23038) | Rosamond 8 | Vision St, W Rosamond Blvd, Rosamond Blvd | 0 |
| [23039](https://lookup.usegis.org/#15-23039) | Rosamond 9 | Rosamond; Laurel St, Elder Ave | 4 |
| [23050](https://lookup.usegis.org/#15-23050) | Rover | Rosamond Blvd | 0 |
| [23081](https://lookup.usegis.org/#15-23081) | Saguaro 1 | Mojave and Rosamond; Montiverde Rd, Backus Rd | 402 |
| [23082](https://lookup.usegis.org/#15-23082) | Saguaro 2 | Rosamond; Astoria Ave, Gaskell Rd | 846 |
| [23083](https://lookup.usegis.org/#15-23083) | Saguaro 3 | Patterson, 220th St W, Patterson Rd | 5 |
| [23085](https://lookup.usegis.org/#15-23085) | Saguaro 5 | Rosamond; Favorito Ave, Hamilton Rd | 338 |
| [23086](https://lookup.usegis.org/#15-23086) | Samora | Chevalier Rd | 6 |
| [23148](https://lookup.usegis.org/#15-23148) | Sierra | Co Rte 589, Big Springs Dr, Franceschi Rd | 7 |
| [23198](https://lookup.usegis.org/#15-23198) | Spring Cyn 1 | Power Line | 0 |
| [23200](https://lookup.usegis.org/#15-23200) | Spring Cyn 3 | 270th St, 265th St W, 245th St W | 9 |
| [23201](https://lookup.usegis.org/#15-23201) | Springs 1 | Bear Valley Springs; Deer Trl | 0 |
| [23205](https://lookup.usegis.org/#15-23205) | Spud 1 | Bena Rd, Comanche Dr, Neumarkel Rd | 2 |
| [23210](https://lookup.usegis.org/#15-23210) | Stallion | Stallion Springs; Condor Pl, Mustang Dr | 71 |
| [23211](https://lookup.usegis.org/#15-23211) | Stallion 1 | Stallion Springs; High Gun Dr, Buckpasser Dr | 648 |
| [23212](https://lookup.usegis.org/#15-23212) | Stallion 2 | Stallion Springs; Stallion Springs Dr, St Andrews Dr | 707 |
| [23215](https://lookup.usegis.org/#15-23215) | Stallion 5 | Stallion Springs; Preakness Dr, Spyglass Dr | 662 |
| [23216](https://lookup.usegis.org/#15-23216) | Stallion 6 | Stallion Springs; Comanche Point Rd, Jacks Hill Rd | 134 |
| [23221](https://lookup.usegis.org/#15-23221) | Star 1 | Along Ferrell Ln | 0 |
| [23224](https://lookup.usegis.org/#15-23224) | Star 4 | Trumbull, Rafaela Trl | 0 |
| [23225](https://lookup.usegis.org/#15-23225) | Star 5 | Shasta Ln, Smitters Ln, Howland Dr | 0 |
| [23239](https://lookup.usegis.org/#15-23239) | Stine 1 | Old Stine; Frazier Ave, Westwood St | 382 |
| [23240](https://lookup.usegis.org/#15-23240) | Stine 2 | Old Stine; Griffiths St, Curran St | 466 |
| [23241](https://lookup.usegis.org/#15-23241) | Stine 3 | Old Stine and Bakersfield; Madrid Ave, Granada Ave | 718 |
| [23242](https://lookup.usegis.org/#15-23242) | Stine 4 | Old Stine; Wible Rd, Belle Terrace Ave | 0 |
| [23245](https://lookup.usegis.org/#15-23245) | Stine 5 | Old Stine; Cherokee Dr, Brave Ave | 386 |
| [23302](https://lookup.usegis.org/#15-23302) | Sunshine | Randsburg and Johannesburg; R 83, Sunshine Mine Rd | 0 |
| [23304](https://lookup.usegis.org/#15-23304) | Sycamore 2 | Along E Bear Mountain Blvd | 0 |
| [23394](https://lookup.usegis.org/#15-23394) | Teale 1 | El Paso Creek Rd, Napa Rd, Sweet Cherry Ln | 5 |
| [23401](https://lookup.usegis.org/#15-23401) | Tehachapi 1 | Tehachapi; W A St, Mount View Ave | 558 |
| [23402](https://lookup.usegis.org/#15-23402) | Tehachapi 2 | Tehachapi; E Tehachapi Blvd, Anita Dr | 514 |
| [23403](https://lookup.usegis.org/#15-23403) | Tehachapi 3 | Tehachapi; Kelton St, Aspen Dr | 325 |
| [23404](https://lookup.usegis.org/#15-23404) | Tehachapi 4 | Tehachapi; Clasico Dr, Alder Ave | 375 |
| [23405](https://lookup.usegis.org/#15-23405) | Tehachapi 5 | Tehachapi; Clearview St, White Oak Dr | 386 |
| [23406](https://lookup.usegis.org/#15-23406) | Tehachapi 6 | Tehachapi; Burnett Rd, Capitol Hills Pkwy | 219 |
| [23407](https://lookup.usegis.org/#15-23407) | Tehachapi 7 | Tehachapi; Las Colinas St, Valley Blvd | 110 |
| [23408](https://lookup.usegis.org/#15-23408) | Tehachapi 8 | Tehachapi; Miller Ln, Tucker Rd | 69 |
| [23409](https://lookup.usegis.org/#15-23409) | Tehachapi 9 | Tehachapi; Administration Dr, Bailey Rd | 0 |
| [23412](https://lookup.usegis.org/#15-23412) | Tehachapi 12 | Tehachapi; City Dump Rd, Enterprise Way | 364 |
| [23413](https://lookup.usegis.org/#15-23413) | Tehachapi 13 | Tehachapi; Canyon Dr E, Canyon Dr W | 375 |
| [23414](https://lookup.usegis.org/#15-23414) | Tehachapi 14 | Tehachapi; S Curry St, Mesquite Dr | 636 |
| [23415](https://lookup.usegis.org/#15-23415) | Tehachapi 15 | Tehachapi; Tucker Rd | 26 |
| [23417](https://lookup.usegis.org/#15-23417) | Tehachapi 17 | Tehachapi; W E St, W F St | 134 |
| [23419](https://lookup.usegis.org/#15-23419) | Tehachapi 19 | Tehachapi; E E St, E F St | 417 |
| [23420](https://lookup.usegis.org/#15-23420) | Tehachapi 20 | Tehachapi; Sherwood Pl, Hickory Ave | 723 |
| [23421](https://lookup.usegis.org/#15-23421) | Tehachapi 21 | Tehachapi; Highline Rd, S Dennison Rd | 59 |
| [23422](https://lookup.usegis.org/#15-23422) | Tehachapi 22 | Tehachapi; S Curry St, Bamboo Ct | 120 |
| [23424](https://lookup.usegis.org/#15-23424) | Tehachapi 24 | Tehachapi; along W Tehachapi Blvd | 0 |
| [23425](https://lookup.usegis.org/#15-23425) | Tehachapi 25 | Tehachapi; Welch Ct, Brentwood Dr | 54 |
| [23426](https://lookup.usegis.org/#15-23426) | Tehachapi 26 | Tehachapi; Bartlett St, S Curry St | 50 |
| [23443](https://lookup.usegis.org/#15-23443) | Tejon Canyon 3 | Rancho Rd, Laval Rd, Pastoria Way | 10 |
| [23451](https://lookup.usegis.org/#15-23451) | Tropico 2 | Rosamond; Tropico Rd, W Rosamond Blvd | 279 |
| [23452](https://lookup.usegis.org/#15-23452) | Tropico 3 | Rosamond; Cathy Ave, Roland Ave | 726 |
| [23454](https://lookup.usegis.org/#15-23454) | Tucker 1 | Tehachapi; Griffin St, Weir St | 24 |
| [23455](https://lookup.usegis.org/#15-23455) | Tucker 2 | Golden Hills and Tehachapi; Cherry Ln, Quarker Rd | 119 |
| [23457](https://lookup.usegis.org/#15-23457) | Tucker 3 | Robin Ln, Casey Dr, Apache St | 12 |
| [23461](https://lookup.usegis.org/#15-23461) | Twin Oaks 1 | Near Cameron Canyon Rd | 0 |
| [23465](https://lookup.usegis.org/#15-23465) | Tyler 2 | Rosamond; Westland Dr, Voyager St | 541 |
| [23466](https://lookup.usegis.org/#15-23466) | Tyler 3 | Willow Springs Rd, Robert Ranch Rd, 110th St W | 4 |
| [23467](https://lookup.usegis.org/#15-23467) | Tyler 4 | 100th St W | 0 |
| [23468](https://lookup.usegis.org/#15-23468) | Tyler 5 | Tehachapi Willow Springs Rd | 0 |
| [23469](https://lookup.usegis.org/#15-23469) | Tyler 6 | Trotter Ave | 0 |
| [23475](https://lookup.usegis.org/#15-23475) | Valley 1 | Stallion Springs; San Joaquin Dr, Sacramento Way | 74 |
| [23476](https://lookup.usegis.org/#15-23476) | Valley 2 | Stallion Springs; Comanche Point Rd, Horsethief Dr | 188 |
| [23477](https://lookup.usegis.org/#15-23477) | Valley 3 | Bear Valley, Bear Valley Rd | 0 |
| [23505](https://lookup.usegis.org/#15-23505) | Walker Basin 5 | Stage Coach Dr | 4 |
| [23508](https://lookup.usegis.org/#15-23508) | Walker Basin 8 | Sphinx Ct, Stagecoach Dr, Oak Tree Estate Dr | 6 |
| [23590](https://lookup.usegis.org/#15-23590) | Wheeler 1 | Edmonston Pumping Plant Rd, Field Rd, Laval Rd | 61 |
| [23635](https://lookup.usegis.org/#15-23635) | Willow 3 | Oak Creek Rd | 5 |
| [23639](https://lookup.usegis.org/#15-23639) | Willow 7 | Oak Creek Rd | 0 |
| [23644](https://lookup.usegis.org/#15-23644) | Wonder Acres 1 | Co Rd No 629, Randsburg Cutoff Rd, Aqueduct Rd | 0 |
| [23645](https://lookup.usegis.org/#15-23645) | Wonder Acres 2 | Randsburg Cutoff Rd, Randsbrug Cutoff Rd, Ave 1 | 0 |
| [23647](https://lookup.usegis.org/#15-23647) | Wonder Acres 4 | Wonder Ave | 0 |
| [23648](https://lookup.usegis.org/#15-23648) | Woodford | Keene; Valley Oak Rd, Silverberry Ct | 147 |
| [23651](https://lookup.usegis.org/#15-23651) | Wonder Acres 7 | Highway 58, Highway 14 | 0 |
| [23668](https://lookup.usegis.org/#15-23668) | Yucca 2 | Rosamond; Diamond St, W Rosamond Blvd | 380 |
| [23669](https://lookup.usegis.org/#15-23669) | Yucca 3 | Rosamond; Lode Starr Rd, 10th St W | 901 |
| [23672](https://lookup.usegis.org/#15-23672) | Yucca 6 | Rosamond; 59th St, Sammy's Shortcut | 49 |
| [23674](https://lookup.usegis.org/#15-23674) | Yucca 7 | Hidden Trail Rd, Masqarita Ln, 58th St W | 13 |
| [23766](https://lookup.usegis.org/#15-23766) | Zip 16 | Near Veron Rd | 2 |
| [25270](https://lookup.usegis.org/#15-25270) | Bake 270 | Bakersfield; Silver Crossing St, River Mist Ave | 716 |
| [25271](https://lookup.usegis.org/#15-25271) | Bake 271 | Bakersfield; Spring Creek Loop, Shadow Stone St | 810 |
| [25272](https://lookup.usegis.org/#15-25272) | Bake 272 | Bakersfield; Brewer Creek Dr, Hawk Creek Dr | 570 |
| [25273](https://lookup.usegis.org/#15-25273) | Bake 273 | Bakersfield; Pine Trail Dr, Sugar Pine Dr | 653 |
| [25274](https://lookup.usegis.org/#15-25274) | Bake 274 | Bakersfield; Alum Ave | 2 |
| [25275](https://lookup.usegis.org/#15-25275) | Bake 275 | Bakersfield; Cattle Dr, Prarie Ln | 0 |
| [25277](https://lookup.usegis.org/#15-25277) | Bake 277 | Bakersfield; along Adobe Rd and Weed Patch Loop | 0 |
| [25278](https://lookup.usegis.org/#15-25278) | Bake 278 | Bakersfield; S Fairfax Rd | 0 |
| [25279](https://lookup.usegis.org/#15-25279) | Bake 279 | Bakersfield; Adobe Rd | 0 |
| [25280](https://lookup.usegis.org/#15-25280) | Bake 280 | Bakersfield; Romero Rd, Mardal Ave | 494 |
| [25281](https://lookup.usegis.org/#15-25281) | Bake 281 | Bakersfield; Canyon Clover Dr, Shadow Stone St | 283 |
| [25282](https://lookup.usegis.org/#15-25282) | Bake 282 | Bakersfield; Winter Pasture Ave, Kanosh Cobble Dr | 328 |
| [25284](https://lookup.usegis.org/#15-25284) | Bake 284 | Bakersfield; Meredith Dr, Laurel Dr | 284 |
| [25285](https://lookup.usegis.org/#15-25285) | Bake 285 | Bakersfield; Meredith Dr, S P St | 72 |
| [25288](https://lookup.usegis.org/#15-25288) | Bake 288 | Bakersfield; Buena Vista Blvd, Colson St | 0 |
| [25289](https://lookup.usegis.org/#15-25289) | Bake 289 | Bakersfield; Kaytlain Ave, Noella Rd | 713 |
| [25290](https://lookup.usegis.org/#15-25290) | Bake 290 | Bakersfield; Jackson Ridge Ave, Hawkeye Dr | 563 |
| [25291](https://lookup.usegis.org/#15-25291) | Bake 291 | Bakersfield; Kettlerock Mtn Ct, Greenhorn Mountain Ct | 586 |
| [25292](https://lookup.usegis.org/#15-25292) | Bake 292 | Bakersfield; Harvest Moon Ave, Great Harvest Dr | 794 |
| [25293](https://lookup.usegis.org/#15-25293) | Bake 293 | Bakersfield; Southern Breeze Dr, Mattnick Dr | 400 |
| [25294](https://lookup.usegis.org/#15-25294) | Bake 294 | Bakersfield | 0 |
| [25295](https://lookup.usegis.org/#15-25295) | Bake 295 | Bakersfield and Pumpkin Center; Giminiani Ln, Hughes Ln | 0 |
| [25296](https://lookup.usegis.org/#15-25296) | Bake 296 | Bakersfield; Wible Rd | 2 |
| [25297](https://lookup.usegis.org/#15-25297) | Bake 297 | Bakersfield; Sycamore Creek Dr, Rhine Dr | 381 |
| [25298](https://lookup.usegis.org/#15-25298) | Bake 298 | Bakersfield; Fencl Ct | 9 |
| [25299](https://lookup.usegis.org/#15-25299) | Bake 299 | Bakersfield; Trojes Ave, Medallion Rose Ave | 599 |
| [30037](https://lookup.usegis.org/#15-30037) | Air 1 | Oildale; State Rd, Highway 99 | 8 |
| [30039](https://lookup.usegis.org/#15-30039) | Air 3 | Oildale; Castaic Ave, Lisle St | 477 |
| [30040](https://lookup.usegis.org/#15-30040) | Airport 1 | Oildale; Esther Dr, Ann Arbor Dr | 550 |
| [30082](https://lookup.usegis.org/#15-30082) | Airport 6 | Oildale; near Airport Dr | 0 |
| [30083](https://lookup.usegis.org/#15-30083) | Airport 7 | Skyway Dr, Boughton Dr, Airport Dr | 116 |
| [30085](https://lookup.usegis.org/#15-30085) | Airport 9 | Unicorn Rd, Pegasus Dr, Highway 99 | 3 |
| [30086](https://lookup.usegis.org/#15-30086) | Airport 10 | Bentrott Way, Seventh Standard Rd | 0 |
| [30150](https://lookup.usegis.org/#15-30150) | Arp 1 | Oildale; Beardsley Ave, McCord Ave | 416 |
| [30160](https://lookup.usegis.org/#15-30160) | Arp 2 | Oildale; Belmont Ave, Covey Ave | 651 |
| [30170](https://lookup.usegis.org/#15-30170) | Arp 3 | Oildale; Moneta Ave, N Chester Ave | 261 |
| [30175](https://lookup.usegis.org/#15-30175) | Arp 4 | Oildale; Johns St, Angus Ln | 7 |
| [30177](https://lookup.usegis.org/#15-30177) | Arp 6 | Warren Ave | 2 |
| [30178](https://lookup.usegis.org/#15-30178) | Arp 7 | Manor St | 0 |
| [30181](https://lookup.usegis.org/#15-30181) | Arp 10 | Oildale | 0 |
| [30182](https://lookup.usegis.org/#15-30182) | Arp 11 | Oildale; Manor St, Ferguson Ave | 0 |
| [30186](https://lookup.usegis.org/#15-30186) | Arp 16 | Oildale; Hart St, Hopkins Ave | 347 |
| [30187](https://lookup.usegis.org/#15-30187) | Arp 17 | Oildale; Belle Ave, Harding Ave | 99 |
| [30188](https://lookup.usegis.org/#15-30188) | Arp 18 | Oildale; Angus Ln, Midsummer Dr | 0 |
| [30301](https://lookup.usegis.org/#15-30301) | Bake 301 | Bakersfield; Isla Verde St, Tierra Verde St | 243 |
| [30302](https://lookup.usegis.org/#15-30302) | Bake 302 | Bakersfield; La Mesa Dr, Miner St | 595 |
| [30303](https://lookup.usegis.org/#15-30303) | Bake 303 | Bakersfield; Pasatiempo Dr, Loma Linda Dr | 119 |
| [30304](https://lookup.usegis.org/#15-30304) | Bake 304 | Bakersfield; Bucknell St, Annapolis Dr | 779 |
| [30305](https://lookup.usegis.org/#15-30305) | Bake 305 | Bakersfield; Telegraph Ave, Princeton Ave | 701 |
| [30306](https://lookup.usegis.org/#15-30306) | Bake 306 | Bakersfield; Cornell St, Hollins St | 407 |
| [30308](https://lookup.usegis.org/#15-30308) | Bake 308 | Bakersfield; Noble Ave, Berger St | 570 |
| [30309](https://lookup.usegis.org/#15-30309) | Bake 309 | Bakersfield; Idaho St, Saint Marys St | 547 |
| [30310](https://lookup.usegis.org/#15-30310) | Bake 310 | Bakersfield; Summit Cir, Noel Pl | 355 |
| [30311](https://lookup.usegis.org/#15-30311) | Bake 311 | Bakersfield; along Panorama Dr and Mount Vernon Ave | 1 |
| [30313](https://lookup.usegis.org/#15-30313) | Bake 313 | Bakersfield; Christmas Tree Ln, Eton St | 626 |
| [30314](https://lookup.usegis.org/#15-30314) | Bake 314 | Bakersfield; Wenatchee Ave, Dwight St | 702 |
| [30315](https://lookup.usegis.org/#15-30315) | Bake 315 | Bakersfield; Villa la Jolla, Noble Ave | 627 |
| [30316](https://lookup.usegis.org/#15-30316) | Bake 316 | Bakersfield; Redlands Dr, Colgate Ln | 362 |
| [30317](https://lookup.usegis.org/#15-30317) | Bake 317 | Bakersfield; Mall View Rd, Bernard St | 516 |
| [30318](https://lookup.usegis.org/#15-30318) | Bake 318 | Bakersfield; Harvard Dr, Purdue Dr | 574 |
| [30319](https://lookup.usegis.org/#15-30319) | Bake 319 | Bakersfield; Cross Valley Canal, Refinery Ave | 41 |
| [30320](https://lookup.usegis.org/#15-30320) | Bake 320 | Bakersfield; Candlewood Dr, Cardinal Ave | 485 |
| [30321](https://lookup.usegis.org/#15-30321) | Bake 321 | Bakersfield; Harmony Dr, Crest Dr | 670 |
| [30323](https://lookup.usegis.org/#15-30323) | Bake 323 | Bakersfield; Covina St, Apollo St | 517 |
| [30324](https://lookup.usegis.org/#15-30324) | Bake 324 | Bakersfield; 33rd St, 32nd St | 674 |
| [30325](https://lookup.usegis.org/#15-30325) | Bake 325 | Bakersfield; Merlin Way, Crown Ave | 568 |
| [30326](https://lookup.usegis.org/#15-30326) | Bake 326 | Bakersfield; Stockton St, Magnolia St | 572 |
| [30328](https://lookup.usegis.org/#15-30328) | Bake 328 | Bakersfield; Hill Dale Plz, Cliffwood Way | 599 |
| [30334](https://lookup.usegis.org/#15-30334) | Bake 334 | Bakersfield; Country Club Villas Acc, Wingspan Ln | 502 |
| [30335](https://lookup.usegis.org/#15-30335) | Bake 335 | Bakersfield | 166 |
| [30336](https://lookup.usegis.org/#15-30336) | Bake 336 | Bakersfield; Cross Valley Canal, Mohawk St | 0 |
| [30337](https://lookup.usegis.org/#15-30337) | Bake 337 | Bakersfield; Medio Luna Ave, Incline Dr | 555 |
| [30338](https://lookup.usegis.org/#15-30338) | Bake 338 | Bakersfield; Sky Ranch Ave, Diamond Oaks Ave | 342 |
| [30339](https://lookup.usegis.org/#15-30339) | Bake 339 | Bakersfield; La Salle Ct, Auburn Oaks Dr | 581 |
| [30340](https://lookup.usegis.org/#15-30340) | Bake 340 | Bakersfield; Fallgatter St, Peacock Park Ln | 51 |
| [30341](https://lookup.usegis.org/#15-30341) | Bake 341 | Bakersfield; Kern River | 3 |
| [30342](https://lookup.usegis.org/#15-30342) | Bake 342 | Bakersfield; Panorama Dr, Westbluff Ct | 11 |
| [30343](https://lookup.usegis.org/#15-30343) | Bake 343 | Bakersfield; Jewett Ave, 38th St | 436 |
| [30344](https://lookup.usegis.org/#15-30344) | Bake 344 | Bakersfield; Union Ave Lp, 24th St | 0 |
| [30346](https://lookup.usegis.org/#15-30346) | Bake 346 | Bakersfield; Palo Verde, Real Rd | 211 |
| [30347](https://lookup.usegis.org/#15-30347) | Bake 347 | Bakersfield; Highland Knolls Dr, Kirkcaldy Dr | 551 |
| [30348](https://lookup.usegis.org/#15-30348) | Bake 348 | Bakersfield; Mira Loma Dr, Charter Oaks Ave | 443 |
| [30349](https://lookup.usegis.org/#15-30349) | Bake 349 | Bakersfield; Buck Owens Blvd, Highway 204 | 87 |
| [30350](https://lookup.usegis.org/#15-30350) | Bake 350 | Bakersfield; La Mirada Dr, Marella Way | 267 |
| [30351](https://lookup.usegis.org/#15-30351) | Bake 351 | Bakersfield; N Stine Rd, N McDonald Way | 693 |
| [30352](https://lookup.usegis.org/#15-30352) | Bake 352 | Bakersfield; Dunsmuir Rd, Bus Park S | 235 |
| [30353](https://lookup.usegis.org/#15-30353) | Bake 353 | Bakersfield; San Dimas St, 34th St | 565 |
| [30354](https://lookup.usegis.org/#15-30354) | Bake 354 | Bakersfield; Stockdale Cir, Partridge Ave | 665 |
| [30357](https://lookup.usegis.org/#15-30357) | Bake 357 | Bakersfield; Drake St, Aspen St | 870 |
| [30359](https://lookup.usegis.org/#15-30359) | Bake 359 | Bakersfield; Beach Park Loop, 21st St | 0 |
| [30360](https://lookup.usegis.org/#15-30360) | Bake 360 | Bakersfield; Easton Dr, Commerce Dr | 0 |
| [30363](https://lookup.usegis.org/#15-30363) | Bake 363 | Bakersfield; Quail Park Dr, Wide Loop Rd | 395 |
| [30364](https://lookup.usegis.org/#15-30364) | Bake 364 | Bakersfield; Deseret Way, Westfield Rd | 495 |
| [30365](https://lookup.usegis.org/#15-30365) | Bake 365 | Bakersfield; Coronado Ave, Mission Hills St | 581 |
| [30366](https://lookup.usegis.org/#15-30366) | Bake 366 | Bakersfield; Truxtun Ave, Empire Dr | 0 |
| [30367](https://lookup.usegis.org/#15-30367) | Bake 367 | Bakersfield; Goldwood Ave, Ironwood Way | 328 |
| [30368](https://lookup.usegis.org/#15-30368) | Bake 368 | Bakersfield; Catalina Dr, Glenbrook Ave | 650 |
| [30369](https://lookup.usegis.org/#15-30369) | Bake 369 | Bakersfield; Kleinpell Ave, Stockdale Frontage Hwy | 567 |
| [30370](https://lookup.usegis.org/#15-30370) | Bake 370 | Bakersfield; De Parsia Ave, Vyn Dr | 506 |
| [30371](https://lookup.usegis.org/#15-30371) | Bake 371 | Bakersfield; Sherrell Way, Latham St | 293 |
| [30372](https://lookup.usegis.org/#15-30372) | Bake 372 | Bakersfield; Kimberly Ave, Hooper Ave | 193 |
| [30373](https://lookup.usegis.org/#15-30373) | Bake 373 | Bakersfield; Park Dr | 29 |
| [30374](https://lookup.usegis.org/#15-30374) | Bake 374 | Bakersfield; Green Haven, Lennox Ave | 410 |
| [30375](https://lookup.usegis.org/#15-30375) | Bake 375 | Bakersfield; Rio Bravo Dr, Hesketh Dr | 704 |
| [30376](https://lookup.usegis.org/#15-30376) | Bake 376 | Bakersfield; Highway 178 | 0 |
| [30378](https://lookup.usegis.org/#15-30378) | Bake 378 | Bakersfield; Weir Water Control, Kern River | 0 |
| [30379](https://lookup.usegis.org/#15-30379) | Bake 379 | Bakersfield; Weir Water Control, Golden State Rd | 2 |
| [30383](https://lookup.usegis.org/#15-30383) | Bake 383 | Bakersfield; Charger Ave, Claymore St | 393 |
| [30384](https://lookup.usegis.org/#15-30384) | Bake 384 | Bakersfield; Brock Way, Champagne Way | 533 |
| [30385](https://lookup.usegis.org/#15-30385) | Bake 385 | Bakersfield; Olive Dr, Harbor Club Dr | 721 |
| [30386](https://lookup.usegis.org/#15-30386) | Bake 386 | Bakersfield; Lighthouse Dr, Windriver Dr | 490 |
| [30387](https://lookup.usegis.org/#15-30387) | Bake 387 | Bakersfield; Feather River Dr, Live Oak Way | 514 |
| [30388](https://lookup.usegis.org/#15-30388) | Bake 388 | Bakersfield; Truxtun Ave, Kern River | 0 |
| [30389](https://lookup.usegis.org/#15-30389) | Bake 389 | Bakersfield; Chase Ave, Mountain Ave | 798 |
| [30390](https://lookup.usegis.org/#15-30390) | Bake 390 | Bakersfield; Palisades Cir, Westlake Dr | 524 |
| [30391](https://lookup.usegis.org/#15-30391) | Bake 391 | Bakersfield | 0 |
| [30392](https://lookup.usegis.org/#15-30392) | Bake 392 | Bakersfield; Manhattan Dr, Rain Check Dr | 768 |
| [30393](https://lookup.usegis.org/#15-30393) | Bake 393 | Bakersfield; Seneca Falls Ave, Rose River Falls Ave | 683 |
| [30394](https://lookup.usegis.org/#15-30394) | Bake 394 | Bakersfield; Bedford Green Dr, Old Wood Dr | 173 |
| [30396](https://lookup.usegis.org/#15-30396) | Bake 396 | Bakersfield; Brandywine Falls Ave, Victoria Falls Ave | 323 |
| [30398](https://lookup.usegis.org/#15-30398) | Bake 398 | Bakersfield; W Columbus St, Physicians Blvd | 132 |
| [31178](https://lookup.usegis.org/#15-31178) | Bernard | La Cresta; Bernard St | 0 |
| [31210](https://lookup.usegis.org/#15-31210) | Brundage | East Niles; Fairfax Rd, Deacon Ave | 46 |
| [31211](https://lookup.usegis.org/#15-31211) | Brundage 1 | East Niles | 0 |
| [31212](https://lookup.usegis.org/#15-31212) | Brundage 2 | East Niles; Sugarloaf Ln, E Brundage Ln | 230 |
| [31213](https://lookup.usegis.org/#15-31213) | Brundage 3 | East Niles; along Edison Hwy and E Brundage Ln | 0 |
| [31216](https://lookup.usegis.org/#15-31216) | Brundage 6 | East Niles; along Weedpatch Hwy | 2 |
| [31217](https://lookup.usegis.org/#15-31217) | Brundage 7 | East Niles | 0 |
| [31389](https://lookup.usegis.org/#15-31389) | China Grade | China Grade Lp, Alfred Harrell Hwy | 0 |
| [31473](https://lookup.usegis.org/#15-31473) | Coffee | Near Norris Rd | 18 |
| [31478](https://lookup.usegis.org/#15-31478) | College 1 | Hillcrest; Corrientes St, Elton Ave | 599 |
| [31479](https://lookup.usegis.org/#15-31479) | College 2 | Hillcrest; Sandy Ln, Shelley Ln | 558 |
| [31641](https://lookup.usegis.org/#15-31641) | Descanso 1 | Hillcrest; Webster St, Niles St | 630 |
| [31642](https://lookup.usegis.org/#15-31642) | Descanso 2 | Hillcrest; Pentz St, Barlow St | 913 |
| [31665](https://lookup.usegis.org/#15-31665) | Douglas | Oildale; Galaxy Ave, W China Grade Lp | 622 |
| [31705](https://lookup.usegis.org/#15-31705) | East | East Niles; Coremark Ct | 6 |
| [31740](https://lookup.usegis.org/#15-31740) | Fairhaven 1 | Bakersfield; Meany Ave, Downing Ave | 85 |
| [31741](https://lookup.usegis.org/#15-31741) | Fairhaven 2 | Standard St, Gibson St, Shell St | 8 |
| [31772](https://lookup.usegis.org/#15-31772) | Fernwood 2 | Oildale; S Oildale Dr, Cinnamon Ln | 804 |
| [31935](https://lookup.usegis.org/#15-31935) | Gunden | East Niles; College Ave, Poppy St | 43 |
| [31939](https://lookup.usegis.org/#15-31939) | Hart 1 | Oildale; N Chester Ave | 0 |
| [31950](https://lookup.usegis.org/#15-31950) | Highland | Oildale; Howard Ave, Wells Ave | 696 |
| [31953](https://lookup.usegis.org/#15-31953) | Hill 1 | East Niles; Crestline Rd, Hillburn Rd | 104 |
| [31954](https://lookup.usegis.org/#15-31954) | Hill 2 | East Niles and Bakersfield; Montello St, Sterling Rd | 206 |
| [31955](https://lookup.usegis.org/#15-31955) | Hill 3 | East Niles; Niles St, El Serento Dr | 57 |
| [31956](https://lookup.usegis.org/#15-31956) | Hillburn 1 | East Niles; Caliente St, Ridgedale St | 464 |
| [31958](https://lookup.usegis.org/#15-31958) | Hillburn 2 | East Niles; Vale St, Oregon St | 507 |
| [31959](https://lookup.usegis.org/#15-31959) | Hillburn 3 | East Niles; Pictoria Dr, Avondale Dr | 301 |
| [31960](https://lookup.usegis.org/#15-31960) | Hillcrest 1 | Hillcrest; Cam Sierra, Glenwood Dr | 732 |
| [32170](https://lookup.usegis.org/#15-32170) | La Cresta 1 | La Cresta; La Cresta Dr, Hermosa Dr | 439 |
| [32213](https://lookup.usegis.org/#15-32213) | Langley 1 | Greenacres; along Meacham Rd | 15 |
| [32214](https://lookup.usegis.org/#15-32214) | Langley 2 | Greenacres; Greenacres Dr, Calloway Frontage Rd | 595 |
| [32236](https://lookup.usegis.org/#15-32236) | Lime 1 | East Niles; along Kern Canyon Rd | 0 |
| [32238](https://lookup.usegis.org/#15-32238) | Lime 3 | Highway 184 | 6 |
| [32240](https://lookup.usegis.org/#15-32240) | Lincoln | Oildale; Grant Dr, Woodrow Ave | 814 |
| [32253](https://lookup.usegis.org/#15-32253) | Lodge | East Bakersfield; along Del Amo Way | 59 |
| [32300](https://lookup.usegis.org/#15-32300) | Magunden 2 | Hillcrest; Locust Ravine, Cypress Cir | 574 |
| [32310](https://lookup.usegis.org/#15-32310) | Magunden 3 | Hillcrest; Cam Primavera, Scott Pl | 431 |
| [32320](https://lookup.usegis.org/#15-32320) | Magunden 4 | East Niles; Parklander, Sherman | 637 |
| [32330](https://lookup.usegis.org/#15-32330) | Magunden 5 | Bakersfield Country Club; Fairmount St, Dalehurst Dr | 618 |
| [32340](https://lookup.usegis.org/#15-32340) | Magunden 6 | Bakersfield Country Club; Claremont Dr, Flintridge Dr | 593 |
| [32350](https://lookup.usegis.org/#15-32350) | Magunden 7 | East Niles; Lynwood St, Pageant St | 896 |
| [32360](https://lookup.usegis.org/#15-32360) | Magunden 8 | East Niles; Blossom St, Meadows St | 401 |
| [32370](https://lookup.usegis.org/#15-32370) | Magunden 9 | East Niles; Mills Dr, Denison Ln | 849 |
| [32381](https://lookup.usegis.org/#15-32381) | Magunden 11 | East Niles; Nettie Ct, Latham St | 64 |
| [32383](https://lookup.usegis.org/#15-32383) | Magunden 13 | East Niles; Greenwood Dr, Niles St | 821 |
| [32386](https://lookup.usegis.org/#15-32386) | Magunden 16 | East Niles; Tony St, Fruit Way | 591 |
| [32441](https://lookup.usegis.org/#15-32441) | Minner 1 | Oildale; Woodrow Ave, Wilson Ave | 335 |
| [32442](https://lookup.usegis.org/#15-32442) | Minner 2 | Oildale; Ferguson Ave, Doyle St | 265 |
| [32443](https://lookup.usegis.org/#15-32443) | Minner 3 | Oildale; Minner Ave, California St | 58 |
| [32493](https://lookup.usegis.org/#15-32493) | Morning | East Niles; Edison Hwy | 0 |
| [32527](https://lookup.usegis.org/#15-32527) | Mc Cray 1 | Oildale; Charlana Dr, Douglas St | 505 |
| [32528](https://lookup.usegis.org/#15-32528) | Mc Cray 2 | Oildale; Hurrle Ave, 2nd Nor St | 199 |
| [32531](https://lookup.usegis.org/#15-32531) | Mc Curdy 1 | East Niles; Culver St, Pesante Rd | 608 |
| [32532](https://lookup.usegis.org/#15-32532) | Mc Curdy 2 | East Niles; Shalimar Dr, Normandy Dr | 499 |
| [32533](https://lookup.usegis.org/#15-32533) | Mc Curdy 3 | East Niles; Gardenia Ave, Camellia Dr | 322 |
| [32534](https://lookup.usegis.org/#15-32534) | Mc Curdy 4 | East Niles; Plaza St, Isabell Rd | 527 |
| [32632](https://lookup.usegis.org/#15-32632) | Niles | East Bakersfield and Hillcrest; Mount Vernon Ave, Virginia St | 542 |
| [32633](https://lookup.usegis.org/#15-32633) | Niles 1 | Bakersfield; Niles St, Lake St | 21 |
| [32640](https://lookup.usegis.org/#15-32640) | Norris 1 | Jordan St, Gatlin St, Kimberly Ave | 364 |
| [32641](https://lookup.usegis.org/#15-32641) | Norris 8 | Weldon Ave, Peanut Ave, Westpark St | 436 |
| [32652](https://lookup.usegis.org/#15-32652) | Norris 3 | Crestmore St, Lucille Ave, Desmond Ct | 656 |
| [32654](https://lookup.usegis.org/#15-32654) | Norris 4 | Okeefe St, Rasmussen St, Penny Marie Ave | 730 |
| [32721](https://lookup.usegis.org/#15-32721) | Oildale 1 | Oildale; Washington Ave, Oildale Dr | 194 |
| [32722](https://lookup.usegis.org/#15-32722) | Oildale 2 | Oildale; E Warren Ave, American Cir | 532 |
| [32731](https://lookup.usegis.org/#15-32731) | Olive 1 | Carter Ave, Tallman Ave, Beth St | 658 |
| [32732](https://lookup.usegis.org/#15-32732) | Olive 2 | Sandalwood St, Oakleaf St, Cherry Glen Ct | 129 |
| [32733](https://lookup.usegis.org/#15-32733) | Olive 3 | Pryor St, Nomi St, Logan St | 181 |
| [32735](https://lookup.usegis.org/#15-32735) | Olive 5 | Witte St, Krebs Rd | 53 |
| [32736](https://lookup.usegis.org/#15-32736) | Olive 6 | Dole Ct, Vista del Rio Ct, Victor St | 519 |
| [32737](https://lookup.usegis.org/#15-32737) | Olive 7 | Golden State Hwy, Knudsen Dr | 0 |
| [32738](https://lookup.usegis.org/#15-32738) | Olive 8 | Near Snow Rd | 0 |
| [32740](https://lookup.usegis.org/#15-32740) | Olive 10 | Normandy Rose Ave, Abby Rose Ave, Sultry Rose Ct | 125 |
| [32741](https://lookup.usegis.org/#15-32741) | Olive 11 | Knudsen Dr | 1 |
| [32742](https://lookup.usegis.org/#15-32742) | Olive 12 | Near Hageman Rd | 5 |
| [32750](https://lookup.usegis.org/#15-32750) | Orange 1 | East Niles; Palomino Dr, Penny St | 414 |
| [32751](https://lookup.usegis.org/#15-32751) | Orange 2 | East Niles; Lambada Ave, Cha Ca Ct | 329 |
| [32752](https://lookup.usegis.org/#15-32752) | Orange 3 | East Niles; Eastwind Cir, Rhine Valley Dr | 639 |
| [32754](https://lookup.usegis.org/#15-32754) | Orange 4 | Breckenridge Rd, Beaujolias St, Pepper Dr | 0 |
| [32755](https://lookup.usegis.org/#15-32755) | Orange 5 | East Niles; Royal Way, Adena St | 564 |
| [32756](https://lookup.usegis.org/#15-32756) | Orange 6 | East Niles; Haupt Ave, Ponderosa Ave | 652 |
| [32762](https://lookup.usegis.org/#15-32762) | Orange 12 | East Niles; Andromeda Ln, Polaris Ave | 412 |
| [32764](https://lookup.usegis.org/#15-32764) | Orange 14 | East Niles; Mackenzie Ct, Dahlgren Ct | 325 |
| [32765](https://lookup.usegis.org/#15-32765) | Orange 15 | East Niles; Ocotillo Dr, Vista Colina Dr | 581 |
| [32831](https://lookup.usegis.org/#15-32831) | Petrol 1 | Oildale; Carrier Parkway Ave, James Rd | 1 |
| [32835](https://lookup.usegis.org/#15-32835) | Petrol 5 | Merle Haggard Dr, Merle Harrard Dr | 0 |
| [32837](https://lookup.usegis.org/#15-32837) | Petrol 7 | Near James Rd | 0 |
| [32997](https://lookup.usegis.org/#15-32997) | Riverview 1 | Along Hart St | 9 |
| [32998](https://lookup.usegis.org/#15-32998) | Riverview 2 | Oildale; near Beardsley Ave | 2 |
| [33002](https://lookup.usegis.org/#15-33002) | Riverview 6 | Bakersfield; near S Oildale Dr | 0 |
| [33040](https://lookup.usegis.org/#15-33040) | Rosedale 1 | Greenacres; Jason Ln, Torrey Dr | 586 |
| [33041](https://lookup.usegis.org/#15-33041) | Rosedale | Bakersfield | 6 |
| [33042](https://lookup.usegis.org/#15-33042) | Rosedale 2 | Greenacres; Baron Ave, Dee Dee Ave | 724 |
| [33044](https://lookup.usegis.org/#15-33044) | Rosedale 4 | Greenacres; Paul Ave, Mallory St | 511 |
| [33045](https://lookup.usegis.org/#15-33045) | Rosedale 5 | Greenacres; Michele Ave, Cave Ave | 489 |
| [33046](https://lookup.usegis.org/#15-33046) | Rosedale 6 | Greenacres; Enger St, Dean Ave | 396 |
| [33159](https://lookup.usegis.org/#15-33159) | Skyline 1 | La Cresta; La Colina Dr, Arroyita Dr | 542 |
| [33160](https://lookup.usegis.org/#15-33160) | Skyline 2 | La Cresta; Hawthorne Ave, Hillcrest Dr | 512 |
| [33161](https://lookup.usegis.org/#15-33161) | Skyline 3 | La Cresta; Lomita Verde Dr, Alturas Dr | 417 |
| [33209](https://lookup.usegis.org/#15-33209) | Standard 1 | Oildale; Naylor St, Christ the King School | 0 |
| [33211](https://lookup.usegis.org/#15-33211) | Standard 3 | Oildale; Carrere St, E Arvin St | 54 |
| [33221](https://lookup.usegis.org/#15-33221) | Sterling 1 | East Niles; Zinnia St, Bohna St | 275 |
| [33222](https://lookup.usegis.org/#15-33222) | Sterling 2 | Potomac Park; Dorrance St, Richards Ave | 921 |
| [33223](https://lookup.usegis.org/#15-33223) | Sterling 3 | East Niles; Leeta St, Rush St | 143 |
| [33224](https://lookup.usegis.org/#15-33224) | Sterling 4 | Potomac Park and East Niles; Oswell Front St, Ross St | 318 |
| [33225](https://lookup.usegis.org/#15-33225) | Sterling 5 | East Niles; Sterling Rd | 1 |
| [33226](https://lookup.usegis.org/#15-33226) | Sterling 6 | East Niles; near Austin St | 7 |
| [33227](https://lookup.usegis.org/#15-33227) | Sterling 7 | East Niles; near Camellia Dr | 0 |
| [33228](https://lookup.usegis.org/#15-33228) | Sterling 8 | East Niles; near Sterling Rd | 1 |
| [33229](https://lookup.usegis.org/#15-33229) | Sterling 9 | East Niles; Deacon Ave | 14 |
| [33231](https://lookup.usegis.org/#15-33231) | Sterling 11 | Fairfax; along Kidson Hill Ct and Spencer Meadows Pt | 0 |
| [33232](https://lookup.usegis.org/#15-33232) | Sterling 12 | East Niles | 3 |
| [33233](https://lookup.usegis.org/#15-33233) | Sterling 13 | East Niles; near Sterling Rd | 2 |
| [33365](https://lookup.usegis.org/#15-33365) | Tangerine 1 | Vineland Rd, Eucalyptus Dr, Edison Rd | 34 |
| [33371](https://lookup.usegis.org/#15-33371) | Tangerine 7 | East Niles; near Adena St | 0 |
| [33372](https://lookup.usegis.org/#15-33372) | Tangerine 8 | Near Eucalyptus Dr | 1 |
| [33374](https://lookup.usegis.org/#15-33374) | Tangerine 10 | Nathan St | 12 |
| [33390](https://lookup.usegis.org/#15-33390) | Teakwood 1 | Oildale; Teakwood Dr, Roberts Ln Service | 199 |
| [33391](https://lookup.usegis.org/#15-33391) | Teakwood 2 | Oildale and Bakersfield; Pierce Rd, State Rd | 46 |
| [33392](https://lookup.usegis.org/#15-33392) | Teakwood 3 | Oildale | 1 |
| [33393](https://lookup.usegis.org/#15-33393) | Teakwood 4 | Oildale; McKinley Ave, State Rd | 447 |
| [33394](https://lookup.usegis.org/#15-33394) | Teakwood 5 | Oildale | 0 |
| [33491](https://lookup.usegis.org/#15-33491) | Virginia 1 | Potomac Park; Yampa St, Louella Dr | 289 |
| [33492](https://lookup.usegis.org/#15-33492) | Virginia 2 | Potomac Park; Exchange St, Potomac Ave | 389 |
| [33493](https://lookup.usegis.org/#15-33493) | Virginia 3 | Potomac Park; Wilma St, Hazel St | 573 |
| [33499](https://lookup.usegis.org/#15-33499) | Warren 1 | Oildale; Decatur St, California St | 359 |
| [33500](https://lookup.usegis.org/#15-33500) | Warren 2 | Oildale; Yosemite Dr, Lincoln Ave | 507 |
| [35600](https://lookup.usegis.org/#15-35600) | Bake 600 | Bakersfield; Boulder Creek Pl, Pelican Hill Dr | 100 |
| [35601](https://lookup.usegis.org/#15-35601) | Bake 601 | Bakersfield; Laurel Park Ave, Remington Park Dr | 577 |
| [35602](https://lookup.usegis.org/#15-35602) | Bake 602 | Bakersfield; Jasmine Park Dr, Sand Creek Dr | 597 |
| [35603](https://lookup.usegis.org/#15-35603) | Bake 603 | Bakersfield; Roehampton Ave, Hurlingham Dr | 297 |
| [35604](https://lookup.usegis.org/#15-35604) | Bake 604 | Bakersfield; Academy Ave, Bellfounder Dr | 590 |
| [35605](https://lookup.usegis.org/#15-35605) | Bake 605 | Bakersfield; Harvest Creek Rd, Mendocino Dr | 125 |
| [35606](https://lookup.usegis.org/#15-35606) | Bake 606 | Bakersfield; along Coffee Rd | 0 |
| [35621](https://lookup.usegis.org/#15-35621) | Bake 621 | Bakersfield; Acacia Ave | 0 |
| [35623](https://lookup.usegis.org/#15-35623) | Bake 623 | Bakersfield; Jet Way, Coffee Rd | 46 |
| [35624](https://lookup.usegis.org/#15-35624) | Bake 624 | Bakersfield; Battersea Park Dr, Calloway Dr | 453 |
| [35626](https://lookup.usegis.org/#15-35626) | Bake 626 | Along Morning Dr | 0 |
| [35628](https://lookup.usegis.org/#15-35628) | Bake 628 | Bakersfield; Scarlett River Dr, Scenic River Ln | 719 |
| [35629](https://lookup.usegis.org/#15-35629) | Bake 629 | Bakersfield; Centennial Plaza Way, Sun Harbor Dr | 459 |
| [35630](https://lookup.usegis.org/#15-35630) | Bake 630 | Bakersfield; Riverlakes Dr, Pebble Creek Dr | 785 |
| [35631](https://lookup.usegis.org/#15-35631) | Bake 631 | Bakersfield; Granite Falls Dr, Main Plaza Dr | 590 |
| [35632](https://lookup.usegis.org/#15-35632) | Bake 632 | Bakersfield; Equestrian Ave, Native Dancer Dr | 115 |
| [35633](https://lookup.usegis.org/#15-35633) | Bake 633 | Bakersfield; Polo Dr, Stageline Dr | 438 |
| [35634](https://lookup.usegis.org/#15-35634) | Bake 634 | Bakersfield; Iroquois Ln, Cheyenne Dr | 707 |
| [35635](https://lookup.usegis.org/#15-35635) | Bake 635 | Bakersfield; Mondavi Way, Crown Pointe Dr | 664 |
| [35636](https://lookup.usegis.org/#15-35636) | Bake 636 | Bakersfield | 0 |
| [35638](https://lookup.usegis.org/#15-35638) | Bake 638 | Bakersfield; Mohican Dr, Dapple Way | 440 |
| [35639](https://lookup.usegis.org/#15-35639) | Bake 639 | Bakersfield; Park West Cir, Park West Way | 67 |
| [35640](https://lookup.usegis.org/#15-35640) | Bake 640 | Bakersfield; Efada Dr, Spanke Rd | 364 |
| [35641](https://lookup.usegis.org/#15-35641) | Bake 641 | Bakersfield; Office Park Dr, Truxtun Ave | 48 |
| [35642](https://lookup.usegis.org/#15-35642) | Bake 642 | Bakersfield; Westwind Dr, Highway 58 | 0 |
| [35643](https://lookup.usegis.org/#15-35643) | Bake 643 | Bakersfield; along California Ave | 14 |
| [35644](https://lookup.usegis.org/#15-35644) | Bake 644 | Bakersfield; Georgia Dr, Dotson St | 68 |
| [35645](https://lookup.usegis.org/#15-35645) | Bake 645 | Bakersfield; Via Fontenelle Dr, Moraga Ct | 775 |
| [35646](https://lookup.usegis.org/#15-35646) | Bake 646 | Bakersfield; Villa Cassia St, Potenza Ln | 610 |
| [35651](https://lookup.usegis.org/#15-35651) | Bake 651 | Bakersfield; Sill Pl, Easthills Dr | 127 |
| [35652](https://lookup.usegis.org/#15-35652) | Bake 652 | Bakersfield; Dracena St, Oak St | 523 |
| [35658](https://lookup.usegis.org/#15-35658) | Bake 658 | Bakersfield; Treasure Island St, Quicksilver Dr | 534 |
| [35659](https://lookup.usegis.org/#15-35659) | Bake 659 | Bakersfield; Southpass Dr, Chinook Ave | 598 |
| [35660](https://lookup.usegis.org/#15-35660) | Bake 660 | Bakersfield; Islands Dr, Aviara Dr | 447 |
| [35661](https://lookup.usegis.org/#15-35661) | Bake 661 | Bakersfield; Starside Dr, Seabeck Ave | 708 |
| [35663](https://lookup.usegis.org/#15-35663) | Bake 663 | Bakersfield; Sonoma Way, Pine Ridge Way | 152 |
| [35664](https://lookup.usegis.org/#15-35664) | Bake 664 | Bakersfield; Watergrass Rd, Broadstone Pl | 192 |
| [35665](https://lookup.usegis.org/#15-35665) | Bake 665 | Bakersfield; Bandolero Way, Copper Creek Way | 575 |
| [35668](https://lookup.usegis.org/#15-35668) | Bake 668 | Bakersfield; El Toro Viejo Rd, Wolf River Ave | 568 |
| [35669](https://lookup.usegis.org/#15-35669) | Bake 669 | Bakersfield; Polo View Dr, Goal Point St | 564 |
| [35670](https://lookup.usegis.org/#15-35670) | Bake 670 | Bakersfield | 0 |
| [35671](https://lookup.usegis.org/#15-35671) | Bake 671 | Bakersfield; Coyote Springs Dr, Sioux Creek Dr | 398 |
| [35672](https://lookup.usegis.org/#15-35672) | Bake 672 | Bakersfield; Iron Creek Ave, Rustic Creek Dr | 405 |
| [35675](https://lookup.usegis.org/#15-35675) | Bake 675 | Bakersfield; Queensbury Dr, Buxton Hill Dr | 760 |
| [35676](https://lookup.usegis.org/#15-35676) | Bake 676 | Bakersfield and Cottonwood; E Brundage Ln, Padre St | 313 |
| [35677](https://lookup.usegis.org/#15-35677) | Bake 677 | Bakersfield; Plute Pass St, Grant Grove St | 613 |
| [35678](https://lookup.usegis.org/#15-35678) | Bake 678 | Bakersfield; Seth Alexander Way, Morning Dr | 863 |
| [35680](https://lookup.usegis.org/#15-35680) | Bake 680 | Bakersfield and Bakersfield Country Club; Highway 178 | 0 |
| [35681](https://lookup.usegis.org/#15-35681) | Bake 681 | Bakersfield; Mosasco St, Verdugo Ln | 15 |
| [35682](https://lookup.usegis.org/#15-35682) | Bake 682 | Bakersfield; Coxwold Abbey Ct, Old Drovers Ln | 351 |
| [35683](https://lookup.usegis.org/#15-35683) | Bake 683 | Bakersfield; E Brundage Ln | 15 |
| [35688](https://lookup.usegis.org/#15-35688) | Bake 688 | Bakersfield; Access Rd, Manor St | 0 |
| [35691](https://lookup.usegis.org/#15-35691) | Bake 691 | Bakersfield; Corbett Canyon Dr, Trentadue Dr | 748 |
| [35693](https://lookup.usegis.org/#15-35693) | Bake 693 | Bakersfield and Oildale; Airport Dr, Pierce Rd | 0 |
| [35694](https://lookup.usegis.org/#15-35694) | Bake 694 | Knudsen Dr, Whip Cream Way | 0 |
| [35695](https://lookup.usegis.org/#15-35695) | Bake 695 | Bakersfield; Lake Victoria Dr, Elizabeth Grove Ct | 511 |
| [35696](https://lookup.usegis.org/#15-35696) | Bake 696 | Bakersfield; Via Lugano, Windjammer Dr | 653 |
| [35697](https://lookup.usegis.org/#15-35697) | Bake 697 | Bakersfield; Bay Colony Dr, Loch Lloyd Ln | 481 |
| [35698](https://lookup.usegis.org/#15-35698) | Bake 698 | Bakersfield; Saint Lawrence Dr, Topaz Ln | 522 |
| [35699](https://lookup.usegis.org/#15-35699) | Bake 699 | Bakersfield; W Columbus St | 1 |
| [40086](https://lookup.usegis.org/#15-40086) | Allen 1 | Rosedale; Lone Oak Dr, Brockridge Ct | 540 |
| [40087](https://lookup.usegis.org/#15-40087) | Allen 2 | Rosedale | 0 |
| [40138](https://lookup.usegis.org/#15-40138) | Annette 2 | Lost Hills; along Aloma St and Warren St | 0 |
| [40139](https://lookup.usegis.org/#15-40139) | Annette 1 | Aloma St, Warren St | 0 |
| [40140](https://lookup.usegis.org/#15-40140) | Annette | Lost Hills; Twisselman Rd, Kern Co Land Company Reservoir | 13 |
| [40142](https://lookup.usegis.org/#15-40142) | Antelope | Lost Hills Rd, Highway 33, Truman Ave | 2 |
| [40143](https://lookup.usegis.org/#15-40143) | Appaloosa | Lost Hills; R 344, R 345 | 5 |
| [40144](https://lookup.usegis.org/#15-40144) | Aqueduct | Cappello, Forest Hwy 95, Cerro Noroeste Rd | 56 |
| [40146](https://lookup.usegis.org/#15-40146) | Annette 46 | Highway 41, Kecks Rd, Cottonwodd Creek | 2 |
| [40147](https://lookup.usegis.org/#15-40147) | Annette 47 | Bitterwater Valley Rd, Highway 46 | 0 |
| [40204](https://lookup.usegis.org/#15-40204) | Appaloosa 4 | Cedar Canyon Rd, Annette Rd, Bitterwater Valley Rd | 20 |
| [40212](https://lookup.usegis.org/#15-40212) | Twissel 2 | Near W Side Hwy | 0 |
| [40401](https://lookup.usegis.org/#15-40401) | Bake 401 | Bakersfield; Kirkside Dr, Cypress Point Dr | 540 |
| [40402](https://lookup.usegis.org/#15-40402) | Bake 402 | Bakersfield; Roaring River Ave, Clarion River Way | 283 |
| [40405](https://lookup.usegis.org/#15-40405) | Bake 405 | Bakersfield; Montalvo Dr, Dos Rios Way | 673 |
| [40406](https://lookup.usegis.org/#15-40406) | Bake 406 | Bakersfield; Shetland Dr, Selkirk Dr | 627 |
| [40407](https://lookup.usegis.org/#15-40407) | Bake 407 | Bakersfield; Chewacan Dr, Vancouver Dr | 780 |
| [40409](https://lookup.usegis.org/#15-40409) | Bake 409 | Bakersfield; Cibola Dr, Lordsburg Dr | 731 |
| [40410](https://lookup.usegis.org/#15-40410) | Bake 410 | Bakersfield and Rosedale; Renfro Rd | 0 |
| [40411](https://lookup.usegis.org/#15-40411) | Bake 411 | Bakersfield; Cheshire Dr, Sutton Pl | 361 |
| [40412](https://lookup.usegis.org/#15-40412) | Bake 412 | Bakersfield; Peppertree Ln, Appletree Ln | 617 |
| [40413](https://lookup.usegis.org/#15-40413) | Bake 413 | Bakersfield; Jenkins Frontage Rd, Meritage Ct | 215 |
| [40414](https://lookup.usegis.org/#15-40414) | Bake 414 | Bakersfield; Wonder Ln, Curson Ave | 396 |
| [40415](https://lookup.usegis.org/#15-40415) | Bake 415 | Bakersfield; Landfair Dr, Stonepine Cir N | 699 |
| [40418](https://lookup.usegis.org/#15-40418) | Bake 418 | Bakersfield; Olive Dr, Darlington Ave | 534 |
| [40419](https://lookup.usegis.org/#15-40419) | Bake 419 | Bakersfield; Lavina Ave, Valentano Ave | 755 |
| [40420](https://lookup.usegis.org/#15-40420) | Bake 420 | Bakersfield; Csub Way, Cam Media | 18 |
| [40421](https://lookup.usegis.org/#15-40421) | Bake 421 | Bakersfield; Sunset Canyon Dr, Mountaingate Ln | 740 |
| [40422](https://lookup.usegis.org/#15-40422) | Bake 422 | Bakersfield; Hartford Ave, Grissom St | 640 |
| [40423](https://lookup.usegis.org/#15-40423) | Bake 423 | Bakersfield; Skiles Dr, Barnes Dr | 796 |
| [40424](https://lookup.usegis.org/#15-40424) | Bake 424 | Bakersfield; Westminster Dr, Westholme Blvd | 476 |
| [40425](https://lookup.usegis.org/#15-40425) | Bake 425 | Bakersfield; Hempstead Ln, Pinon Springs Cir E | 651 |
| [40427](https://lookup.usegis.org/#15-40427) | Bake 427 | Bakersfield; Chicory Dr, Ginger Dr | 534 |
| [40428](https://lookup.usegis.org/#15-40428) | Bake 428 | Bakersfield; Cardamon Dr, Parsley Ln | 486 |
| [40429](https://lookup.usegis.org/#15-40429) | Bake 429 | Bakersfield; Via Contento, Las Entradas | 683 |
| [40430](https://lookup.usegis.org/#15-40430) | Bake 430 | Bakersfield; Hannah Denise Ave, Wrangler Dr | 816 |
| [40432](https://lookup.usegis.org/#15-40432) | Bake 432 | Bakersfield; Longmeadow Way, Connery Way | 518 |
| [40433](https://lookup.usegis.org/#15-40433) | Bake 433 | Bakersfield; Campfire Dr, Copernicus Ave | 683 |
| [40434](https://lookup.usegis.org/#15-40434) | Bake 434 | Bakersfield; Shanklin St, Pinehaven Ave | 457 |
| [40435](https://lookup.usegis.org/#15-40435) | Bake 435 | Bakersfield and Rosedale; Providence Pl, Nantucket Pl | 689 |
| [40436](https://lookup.usegis.org/#15-40436) | Bake 436 | Bakersfield; Birkenfeld Ave, Warrenton Ave | 792 |
| [40437](https://lookup.usegis.org/#15-40437) | Bake 437 | Bakersfield; San Esteban Ave, Tierra Blanca Ave | 385 |
| [40439](https://lookup.usegis.org/#15-40439) | Bake 439 | Bakersfield; Aldridge Ave, Cole Brook Ct | 700 |
| [40440](https://lookup.usegis.org/#15-40440) | Bake 440 | Bakersfield; Bridgeport Ln, Ashe Rd | 553 |
| [40441](https://lookup.usegis.org/#15-40441) | Bake 441 | Bakersfield; Grand Lakes Ave, Ming Ave | 574 |
| [40442](https://lookup.usegis.org/#15-40442) | Bake 442 | Bakersfield; Seapines Dr, Barrington St | 496 |
| [40443](https://lookup.usegis.org/#15-40443) | Bake 443 | Bakersfield; Glenflora Ln, Bralorne Ct | 747 |
| [40444](https://lookup.usegis.org/#15-40444) | Bake 444 | Bakersfield; Plaquemines Dr, White Ln | 698 |
| [40445](https://lookup.usegis.org/#15-40445) | Bake 445 | Bakersfield; Whitley Dr, Scenic Way | 621 |
| [40446](https://lookup.usegis.org/#15-40446) | Bake 446 | Bakersfield; Ming Ave, Cll Nobleza | 477 |
| [40447](https://lookup.usegis.org/#15-40447) | Bake 447 | Bakersfield; Sierra Oak Dr, Pin Oak Park Blvd | 629 |
| [40448](https://lookup.usegis.org/#15-40448) | Bake 448 | Bakersfield; Meadowview Dr, Sesame St | 414 |
| [40449](https://lookup.usegis.org/#15-40449) | Bake 449 | Bakersfield; Bellows Ave, Laborough Dr | 518 |
| [40450](https://lookup.usegis.org/#15-40450) | Bake 450 | Bakersfield; Challis Forest Ln, Plumas Wood Ln | 643 |
| [40451](https://lookup.usegis.org/#15-40451) | Bake 451 | Bakersfield; Vista Verde Way, Jamaica Way | 289 |
| [40452](https://lookup.usegis.org/#15-40452) | Bake 452 | Bakersfield; River Oaks Dr, Desert Hills Ave | 503 |
| [40453](https://lookup.usegis.org/#15-40453) | Bake 453 | Bakersfield; Bermuda St, Pebble Beach Dr | 470 |
| [40454](https://lookup.usegis.org/#15-40454) | Bake 454 | Bakersfield; Southampton Blvd, Partsmouth | 638 |
| [40455](https://lookup.usegis.org/#15-40455) | Bake 455 | Bakersfield; Sunlight Star St, Evening Breeze Ave | 589 |
| [40456](https://lookup.usegis.org/#15-40456) | Bake 456 | Bakersfield; Cheyenne Mountain Dr, Vega Meadows Rd | 594 |
| [40457](https://lookup.usegis.org/#15-40457) | Bake 457 | Bakersfield; Jacksonville Ave, Colorado Ave | 460 |
| [40458](https://lookup.usegis.org/#15-40458) | Bake 458 | Bakersfield; Manitou Way, Wilford Ct | 387 |
| [40459](https://lookup.usegis.org/#15-40459) | Bake 459 | Bakersfield; Rambler Ave, Sundance Canyon Dr | 556 |
| [40460](https://lookup.usegis.org/#15-40460) | Bake 460 | Bakersfield; Pacific Breeze Ave, Kenseth St | 580 |
| [40461](https://lookup.usegis.org/#15-40461) | Bake 461 | Bakersfield; Haggin Oaks Dr, Nantes Way | 744 |
| [40462](https://lookup.usegis.org/#15-40462) | Bake 462 | Bakersfield; Ascot Crossing St, Finchley Dr | 677 |
| [40463](https://lookup.usegis.org/#15-40463) | Bake 463 | Bakersfield; Boswellia Dr, Amur Maple Dr | 560 |
| [40464](https://lookup.usegis.org/#15-40464) | Bake 464 | Bakersfield; Brookside Dr, Brookfield Loop | 689 |
| [40465](https://lookup.usegis.org/#15-40465) | Bake 465 | Bakersfield; Rushmore Dr, Mauna Loa Ave | 795 |
| [40466](https://lookup.usegis.org/#15-40466) | Bake 466 | Bakersfield; Stonington St, Tule River Way | 663 |
| [40467](https://lookup.usegis.org/#15-40467) | Bake 467 | Bakersfield; Jenlee Ave, Cotner Ave | 426 |
| [40468](https://lookup.usegis.org/#15-40468) | Bake 468 | Bakersfield; Valley Forge Way, Presidential Rd | 573 |
| [40469](https://lookup.usegis.org/#15-40469) | Bake 469 | Bakersfield; Worrell Ct, Andrieu Ct | 393 |
| [40470](https://lookup.usegis.org/#15-40470) | Bake 470 | Bakersfield; Cam el Canon, Soltierra Pl | 473 |
| [40471](https://lookup.usegis.org/#15-40471) | Bake 471 | Bakersfield; Buena Vista Rd, Avenida Frasca Dr | 824 |
| [40472](https://lookup.usegis.org/#15-40472) | Bake 472 | Bakersfield; Balmorhea St, Fort Sanders Ave | 426 |
| [40473](https://lookup.usegis.org/#15-40473) | Bake 473 | Bakersfield; Mirage Dr, Galway Bay Dr | 694 |
| [40474](https://lookup.usegis.org/#15-40474) | Bake 474 | Bakersfield; Laricina Dr, Moffitt Way | 384 |
| [40475](https://lookup.usegis.org/#15-40475) | Bake 475 | Bakersfield; Prairie Stone Pl, Open Trail Rd | 636 |
| [40477](https://lookup.usegis.org/#15-40477) | Bake 477 | Bakersfield; Outingdale Dr, School House Rd | 502 |
| [40478](https://lookup.usegis.org/#15-40478) | Bake 478 | Bakersfield; S Allen Rd, Mc Cutchen Rd | 540 |
| [40479](https://lookup.usegis.org/#15-40479) | Bake 479 | Bakersfield; Green Rd, Cuyama River St | 788 |
| [40480](https://lookup.usegis.org/#15-40480) | Bake 480 | Bakersfield; Georgia Oak Dr, Ridge Oak | 465 |
| [40482](https://lookup.usegis.org/#15-40482) | Bake 482 | Bakersfield; Panama Ln | 0 |
| [40484](https://lookup.usegis.org/#15-40484) | Bake 484 | Bakersfield; Gosford Rd, Mc Nair Ln | 0 |
| [40485](https://lookup.usegis.org/#15-40485) | Bake 485 | Bakersfield; Mc Divitt Dr, Schirra Ct | 2 |
| [40489](https://lookup.usegis.org/#15-40489) | Bake 489 | Bakersfield; Mountain Oak Rd, Mesa Oak Dr | 745 |
| [40490](https://lookup.usegis.org/#15-40490) | Bake 490 | Bakersfield; Kern River | 0 |
| [40491](https://lookup.usegis.org/#15-40491) | Bake 491 | Bakersfield; Parkgate St, Covent Gardens Dr | 541 |
| [40494](https://lookup.usegis.org/#15-40494) | Bake 494 | Bakersfield; Marazion Hill Ct, White Ln | 473 |
| [40495](https://lookup.usegis.org/#15-40495) | Bake 495 | Bakersfield; Privet Pl, Indian Hawthorne St | 625 |
| [40496](https://lookup.usegis.org/#15-40496) | Bake 496 | Bakersfield; Toluca Dr, San Lazaro | 457 |
| [40497](https://lookup.usegis.org/#15-40497) | Bake 497 | Bakersfield; Carvalho Ct, Lacroix Ct | 731 |
| [40498](https://lookup.usegis.org/#15-40498) | Bake 498 | Bakersfield; White Alder Dr, Checkerbloom Dr | 605 |
| [40499](https://lookup.usegis.org/#15-40499) | Bake 499 | Bakersfield; S Allen Rd, Kern River | 0 |
| [41139](https://lookup.usegis.org/#15-41139) | Bear Creek 1 | Seventh Standard Rd, 7th Standard Rd, Highway 58 | 0 |
| [41140](https://lookup.usegis.org/#15-41140) | Bear Creek 2 | Ccmo Rd, Galainena Grade Rd, Highway 58 | 5 |
| [41141](https://lookup.usegis.org/#15-41141) | Bear Creek 3 | Along Santa Maria Valley Hwy | 0 |
| [41144](https://lookup.usegis.org/#15-41144) | Bear Creek 6 | Along Highway 58 and Santa Maria Valley Hwy | 4 |
| [41145](https://lookup.usegis.org/#15-41145) | Bear Creek 7 | Reward Rd | 4 |
| [41146](https://lookup.usegis.org/#15-41146) | Bear Creek 8 | Franco Western Rd, W Side Hwy, Cymric Rd | 0 |
| [41149](https://lookup.usegis.org/#15-41149) | Bears Den 1 | Along Lokern Rd | 0 |
| [41160](https://lookup.usegis.org/#15-41160) | Belridge 2 | Lerdo Hwy, Contractors Rd, Property Line Rd | 27 |
| [41163](https://lookup.usegis.org/#15-41163) | Belridge 3 | Lokern Rd, Highway 33, Lost Hills Rd | 8 |
| [41166](https://lookup.usegis.org/#15-41166) | Belridge 6 | Lokern Rd, Seventh Standard Rd, Delfern Rd | 0 |
| [41167](https://lookup.usegis.org/#15-41167) | Belridge 7 | Wagon Wheel Rd, Temblor Rd, Zemorra Rd | 0 |
| [41180](https://lookup.usegis.org/#15-41180) | Belridge 80 | Carneros Ave, Temblor Dr, Wagonwheel St | 5 |
| [41181](https://lookup.usegis.org/#15-41181) | Belridge 81 | Along 7th Standard Rd and Seventh Standard Rd | 0 |
| [41185](https://lookup.usegis.org/#15-41185) | Blankenship 2 | Leonard Ave | 0 |
| [41186](https://lookup.usegis.org/#15-41186) | Blankenship 3 | Wasco; Offutt Rd, Gromer Ave | 21 |
| [41187](https://lookup.usegis.org/#15-41187) | Blankenship 4 | Along Scofield Ave | 0 |
| [41240](https://lookup.usegis.org/#15-41240) | Buttonwillow 1 | Buttonwillow; W 2nd St, W 3rd St | 443 |
| [41242](https://lookup.usegis.org/#15-41242) | Buttonwillow 11 | Buttonwillow Dr, Riverside St, W Lerdo Hwy | 20 |
| [41243](https://lookup.usegis.org/#15-41243) | Buttonwillow 12 | 7th Standard Rd, Imperial St, Slow Ln | 6 |
| [41244](https://lookup.usegis.org/#15-41244) | Buttonwillow 13 | Jumper Ave, Imperial St | 3 |
| [41247](https://lookup.usegis.org/#15-41247) | Buttonwillow 7 | Buttonwillow; Buerkle Rd, Elk Grove Rd | 38 |
| [41248](https://lookup.usegis.org/#15-41248) | Buttonwillow 8 | Mirasol Ave, Miraso, Buerkle Rd | 10 |
| [41249](https://lookup.usegis.org/#15-41249) | Buttonwillow 9 | Buttonwillow; Sullivan Rd, Tracy Ave | 75 |
| [41252](https://lookup.usegis.org/#15-41252) | Buttonwillow 4 | Flores Ave, Brandt Rd | 0 |
| [41305](https://lookup.usegis.org/#15-41305) | Canfield 5 | Old River | 1 |
| [41306](https://lookup.usegis.org/#15-41306) | Canfield 6 | Buena Vista Rd | 5 |
| [41307](https://lookup.usegis.org/#15-41307) | Canfield 7 | Near Highway 119 | 17 |
| [41388](https://lookup.usegis.org/#15-41388) | Chevalier 2 | O'Conner Ave, Gray Ct, Geraldine St | 66 |
| [41476](https://lookup.usegis.org/#15-41476) | Coles Levee 2 | S Lake Rd, Mifflin Ln | 0 |
| [41480](https://lookup.usegis.org/#15-41480) | Colony | Wasco; 7th St, Western Ave | 5 |
| [41481](https://lookup.usegis.org/#15-41481) | Colony 1 | Wasco; 9th Pl, Cypress Ave | 140 |
| [41482](https://lookup.usegis.org/#15-41482) | Colony 2 | Western Ave, Poso Dr, Leonard St | 40 |
| [41483](https://lookup.usegis.org/#15-41483) | Colony 3 | Wasco; N Palm Ave, Merced Ave | 63 |
| [41484](https://lookup.usegis.org/#15-41484) | Colony 4 | Central Ave | 8 |
| [41485](https://lookup.usegis.org/#15-41485) | Colony 5 | Root Ave, Poso Ave, Wasco Ave | 4 |
| [41491](https://lookup.usegis.org/#15-41491) | Colony 11 | Prospect Ave, Main St, Dresser Ave | 12 |
| [41495](https://lookup.usegis.org/#15-41495) | Condor 1 | Pine Mountain Club; Cerro Noroeste Rd, Forest Hwy 95 | 1 |
| [41502](https://lookup.usegis.org/#15-41502) | Conner 2 | Millux Rd | 2 |
| [41504](https://lookup.usegis.org/#15-41504) | Corcoran | Dairy Ave, Corcoran Rd, W Side Canal | 6 |
| [41505](https://lookup.usegis.org/#15-41505) | Course | Ironbark Rd, Golf Course Rd, Odyssy Way | 102 |
| [41507](https://lookup.usegis.org/#15-41507) | Crocker | Crocker Springs Rd | 0 |
| [41508](https://lookup.usegis.org/#15-41508) | Crooks | Lost Hills; Carmel Rd, Dairy Ave | 1 |
| [41526](https://lookup.usegis.org/#15-41526) | Cymric 1 | Cymric Rd, W Side Hwy | 0 |
| [41528](https://lookup.usegis.org/#15-41528) | Dairy | Brite Rd, Bellevue Rd, Dunford Rd | 3 |
| [41529](https://lookup.usegis.org/#15-41529) | Dale | Rosedale and Bakersfield; Mistletoe Ave, Southernwood Ave | 693 |
| [41530](https://lookup.usegis.org/#15-41530) | Dirt | Rosedale; Marjoram Dr, Citrus Tree Ct | 439 |
| [41623](https://lookup.usegis.org/#15-41623) | Delfern | Corn Camp Rd, Dargatz Rd, Del Fern Rd | 8 |
| [41624](https://lookup.usegis.org/#15-41624) | Delfino | W Lerdo Hwy, Cord Rd, Main Drain Rd | 1 |
| [41665](https://lookup.usegis.org/#15-41665) | Derrick | Maricopa and Taft; Klipstein Rd, Western Minerals Rd | 82 |
| [41720](https://lookup.usegis.org/#15-41720) | Enos | Rosedale; Gribben Ct | 5 |
| [41769](https://lookup.usegis.org/#15-41769) | Fellows 1 | Fellows; Midoil Rd, State Hwy Rt 33 | 52 |
| [41771](https://lookup.usegis.org/#15-41771) | Fern 1 | Perral Rd, Vlasnik Rd, Milan Rd | 11 |
| [41772](https://lookup.usegis.org/#15-41772) | Midoil | Henry Rd, Co Rd 318 | 0 |
| [41778](https://lookup.usegis.org/#15-41778) | Fog | Along Highway 43 and Enos Ln | 0 |
| [41779](https://lookup.usegis.org/#15-41779) | Ford | Taft; Honolulu Rd, E Cedar St | 12 |
| [41780](https://lookup.usegis.org/#15-41780) | Ford 1 | Ford City; Harrison St, Jackson St | 294 |
| [41781](https://lookup.usegis.org/#15-41781) | Ford 12 | Ford City; Van Buren St, Harrison St | 63 |
| [41790](https://lookup.usegis.org/#15-41790) | Ford 2 | Ford City; Pierce St, Fillmore St | 315 |
| [41791](https://lookup.usegis.org/#15-41791) | Ford 7 | Ford City; N Lincoln St, Division Rd | 127 |
| [41792](https://lookup.usegis.org/#15-41792) | Ford 13 | Ford City; Date St, Pierce St | 110 |
| [41800](https://lookup.usegis.org/#15-41800) | Ford 3 | Brockett, N Lincoln St, Division Rd | 49 |
| [41801](https://lookup.usegis.org/#15-41801) | Ford 10 | Thomas Rd, Twentyone Canyon Rd, Kristin St | 0 |
| [41810](https://lookup.usegis.org/#15-41810) | Ford 4 | Ford City; N Lincoln St, Division Rd | 94 |
| [41811](https://lookup.usegis.org/#15-41811) | Ford 5 | Lake Station Rd, S Lake Rd, Gardner Field Rd | 2 |
| [41812](https://lookup.usegis.org/#15-41812) | Ford 6 | Ford City; Polk St, Greuillea St | 127 |
| [41813](https://lookup.usegis.org/#15-41813) | Ford 9 | Ford City; Birch St, Polk St | 75 |
| [41816](https://lookup.usegis.org/#15-41816) | Ford 11 | Ford City; Tyler St | 36 |
| [41820](https://lookup.usegis.org/#15-41820) | Frazier 1 | Frazier Park; Pico Trl, N Summit Dr | 405 |
| [41821](https://lookup.usegis.org/#15-41821) | Frazier 2 | Frazier Park; S End Dr, E End Dr | 614 |
| [41822](https://lookup.usegis.org/#15-41822) | Frazier 3 | Frazier Park; Mount Pinos Way, Park View Trl | 241 |
| [41823](https://lookup.usegis.org/#15-41823) | Frazier 4 | Frazier Park; Woodrow Way, San Carlos Trl | 57 |
| [41845](https://lookup.usegis.org/#15-41845) | Gale 1 | Frazier Park; Jeep Trl, Frazier Mountain Park Rd | 19 |
| [41846](https://lookup.usegis.org/#15-41846) | Gale 2 | Lebec and Frazier Park; Condor Trl, Manzanita Ct | 1 |
| [41853](https://lookup.usegis.org/#15-41853) | Garden 3 | Stebbins; Seventh Standard Rd, Cannon St | 524 |
| [41854](https://lookup.usegis.org/#15-41854) | Gain | Stebbins; Coronado St W, Bussell Rd | 182 |
| [41858](https://lookup.usegis.org/#15-41858) | Garden 8 | Acari Rd, Swan Ln, Sidding Rd | 65 |
| [41875](https://lookup.usegis.org/#15-41875) | Garwood 1 | Garces Hwy, Pond Rd, Peterson Rd | 64 |
| [41909](https://lookup.usegis.org/#15-41909) | Grapevine 2 | Lebec; Rising Canyon Rd, Tejon Ranch Lake | 7 |
| [41910](https://lookup.usegis.org/#15-41910) | Greeley 1 | Rosedale; Stephanie St, Heath Rd | 106 |
| [41911](https://lookup.usegis.org/#15-41911) | Greeley 2 | Rosedale; Kratzmeyer Rd, Superior Rd | 338 |
| [41913](https://lookup.usegis.org/#15-41913) | Greeley 3 | Rosedale; Quintero Pl, San Marco Pl | 473 |
| [41914](https://lookup.usegis.org/#15-41914) | Greeley 4 | Rosedale; Manor View Ct, Brookview Ct | 370 |
| [41915](https://lookup.usegis.org/#15-41915) | Greeley 5 | Rosedale; Barton Ln, Rodriguez Rd | 161 |
| [41916](https://lookup.usegis.org/#15-41916) | Greeley 6 | Rosedale; West Beltway, Shellie Marie Ave | 214 |
| [41917](https://lookup.usegis.org/#15-41917) | Greeley 7 | Rosedale; Falling Creek Ave, Saddle Mountain Dr | 257 |
| [41918](https://lookup.usegis.org/#15-41918) | Greeley 8 | Rosedale; along Reina Rd and Leonard Alvarado Rd | 0 |
| [41932](https://lookup.usegis.org/#15-41932) | Gun | Tulare Ave, Tulere Ave | 0 |
| [41933](https://lookup.usegis.org/#15-41933) | Gun Club 1 | Tulere Ave, Tulare Ave, Lerdo Hwy | 7 |
| [41934](https://lookup.usegis.org/#15-41934) | Gun Club 2 | Near I- 5 | 2 |
| [41960](https://lookup.usegis.org/#15-41960) | Heath | Rosedale; Moon Ranch St, Black Hawk Ave | 890 |
| [41967](https://lookup.usegis.org/#15-41967) | Hinesley | Rosedale; Three Bars St, Prestonbrook Dr | 154 |
| [42000](https://lookup.usegis.org/#15-42000) | Jackson 0 | Mc Coy Ave, Gun Club Rd, Mc Kibben Rd | 28 |
| [42001](https://lookup.usegis.org/#15-42001) | Jackson 1 | McCoy Ave, Wedel Ave, Poso Dr | 3 |
| [42003](https://lookup.usegis.org/#15-42003) | Jackson 3 | Gun Club Rd, Frey Ave, Dresser Ave | 2 |
| [42217](https://lookup.usegis.org/#15-42217) | Lebec 3 | Hayride Rd, Gorman Post Rd, Tejon Pass Rd | 2 |
| [42218](https://lookup.usegis.org/#15-42218) | Lebec 4 | Lebec and Frazier Park; Digier Rd, Temescal Dr | 299 |
| [42220](https://lookup.usegis.org/#15-42220) | Lebec 1 | Lebec; Cuddy Canyon Rd, Ridge Route Dr | 340 |
| [42222](https://lookup.usegis.org/#15-42222) | Lebec 6 | Lebec; Lebec Svc Rd | 0 |
| [42223](https://lookup.usegis.org/#15-42223) | Lebec 3 | Frazier Park; Harriet Rd, Mount Pinos Way | 111 |
| [42260](https://lookup.usegis.org/#15-42260) | Lost Hills 0 | Lost Hills; Universal St, Bruning Ave | 112 |
| [42261](https://lookup.usegis.org/#15-42261) | Lost Hills 1 | Lost Hills; Dudley Ave, Orlando Ave | 364 |
| [42263](https://lookup.usegis.org/#15-42263) | Lost Hills 3 | Lost Hills; Lawton St, Lawton Dr | 0 |
| [42268](https://lookup.usegis.org/#15-42268) | Lost Hills 8 | Lost Hills; Lawton Dr, Warren St | 0 |
| [42278](https://lookup.usegis.org/#15-42278) | Madera 2 | N Palm Ave, Palm Ave, Fresno Ave | 107 |
| [42279](https://lookup.usegis.org/#15-42279) | Madera 3 | Griffith Ave, Wasco Ave, Jack Ave | 4 |
| [42287](https://lookup.usegis.org/#15-42287) | Mag 3 | Bridle Path Trl | 3 |
| [42390](https://lookup.usegis.org/#15-42390) | Maricopa | Maricopa; Hazelton St, Ruth St | 462 |
| [42391](https://lookup.usegis.org/#15-42391) | Maple 2 | Magnolia Ave, Los Angeles St, Leonard St | 30 |
| [42427](https://lookup.usegis.org/#15-42427) | Mettler 1 | Terraseria Ave, Wheeler Ridge Access Rd, Sabodan St | 13 |
| [42428](https://lookup.usegis.org/#15-42428) | Mettler 2 | Near Highway 166 | 0 |
| [42429](https://lookup.usegis.org/#15-42429) | Mettler 3 | B Rd, Sabodan St, Sabodan Rd | 0 |
| [42430](https://lookup.usegis.org/#15-42430) | Mettler 4 | Sabodan Rd, Grapevine Rd E, Tejon Industrial Dr | 1 |
| [42432](https://lookup.usegis.org/#15-42432) | Mettler 6 | Grapevine Rd | 0 |
| [42433](https://lookup.usegis.org/#15-42433) | Mettler 7 | Coberly West Rd, Valpredo Rd, Highway 166 | 5 |
| [42434](https://lookup.usegis.org/#15-42434) | Mettler 8 | Grapevine Rd, Grapevine Rd E | 0 |
| [42446](https://lookup.usegis.org/#15-42446) | Mini 9 | Mettler Frontage Rd W, Copus Rd, Coberly West Rd | 1 |
| [42447](https://lookup.usegis.org/#15-42447) | Mocal 1 | Derby Acres and Fellows; Mocal Rd, Bill Kirby Rd | 161 |
| [42500](https://lookup.usegis.org/#15-42500) | Morris | Morris Rd, Station Rd | 0 |
| [42510](https://lookup.usegis.org/#15-42510) | Munzer 1 | Kern River Canal Access Rd, Panama Ln, Highway 119 | 0 |
| [42515](https://lookup.usegis.org/#15-42515) | Munzer 6 | Munzer Rd, Highway 43, Olen Ave | 0 |
| [42517](https://lookup.usegis.org/#15-42517) | Munzer 8 - P | Near Alondra Dr | 4 |
| [42521](https://lookup.usegis.org/#15-42521) | Munzer 11 | Rosedale; Stockdale Hwy | 0 |
| [42522](https://lookup.usegis.org/#15-42522) | Munzer 12 | Rosedale | 0 |
| [42624](https://lookup.usegis.org/#15-42624) | Mc Kittrick 1 | McKittrick; Reserve Rd, Addie Ave | 30 |
| [42625](https://lookup.usegis.org/#15-42625) | Mc Kittrick 2 | McKittrick; Reward Rd, Reward Loop | 3 |
| [42626](https://lookup.usegis.org/#15-42626) | Mc Kittrick 3 | Near W Side Hwy | 0 |
| [42630](https://lookup.usegis.org/#15-42630) | Mc Nee 1 | Valley Acres and Dustin Acres; Ricardo St, Airport Rd | 702 |
| [42633](https://lookup.usegis.org/#15-42633) | Mc Nee 3 | Tank Farm Rd, Elk Hills Rd, Valley West Rd | 0 |
| [42637](https://lookup.usegis.org/#15-42637) | Noriega | Rosedale; Wayne Lee Ct, Pams Way | 457 |
| [42638](https://lookup.usegis.org/#15-42638) | Norse | Rosedale; Carparzo Dr, Saint Clement Way | 416 |
| [42723](https://lookup.usegis.org/#15-42723) | Oilfield | Elk Hills Rd, Skyline Rd | 0 |
| [42728](https://lookup.usegis.org/#15-42728) | Olen | Enos Ln, Ironbark Rd, Union Rd | 10 |
| [42769](https://lookup.usegis.org/#15-42769) | Padre | Pine Mountain Club; Ironwood Dr, Sandalwood | 198 |
| [42780](https://lookup.usegis.org/#15-42780) | Paloma 1 | Connecting Slough, Copus Rd, Pieri Rd | 10 |
| [42783](https://lookup.usegis.org/#15-42783) | Paloma 3 | Old River Rd, Copus Rd | 0 |
| [42784](https://lookup.usegis.org/#15-42784) | Paloma 4 | Along I- 5 | 2 |
| [42785](https://lookup.usegis.org/#15-42785) | Paloma 5 | Near I- 5 | 0 |
| [42786](https://lookup.usegis.org/#15-42786) | Paloma 6 | Near Old River Rd | 0 |
| [42787](https://lookup.usegis.org/#15-42787) | Paloma 7 | Near Copus Rd | 0 |
| [42842](https://lookup.usegis.org/#15-42842) | Pine Mountain 1 | Pine Mountain Club; Woodland Dr, Linden Dr | 614 |
| [42843](https://lookup.usegis.org/#15-42843) | Pine Mountain 2 | Pine Mountain Club; Mil Potrero Frontage Rd, Mil Potrero Hwy | 428 |
| [42845](https://lookup.usegis.org/#15-42845) | Pinion Pines 1 | Pine Mountain Club; Yellowstone Dr, Tirol Dr | 179 |
| [42846](https://lookup.usegis.org/#15-42846) | Pinion Pines 2 | Frazier Park and Pine Mountain Club; Tecuya Mountain Rd, W End Dr | 116 |
| [42847](https://lookup.usegis.org/#15-42847) | Pinion Pines 3 | Lake of the Woods; Mount Pinos Rd, Cuddy Valley Rd | 928 |
| [42860](https://lookup.usegis.org/#15-42860) | Preserve 3 | Station Rd, Tupman Rd, Adohr Rd | 14 |
| [42908](https://lookup.usegis.org/#15-42908) | Reward 3 | Along Highway 58 and McKittrick Hwy | 0 |
| [42909](https://lookup.usegis.org/#15-42909) | Reward 4 | Miraso, Buttonwillow Dr | 1 |
| [42920](https://lookup.usegis.org/#15-42920) | Reward 15 | Along Bellevue Rd | 0 |
| [42989](https://lookup.usegis.org/#15-42989) | Rio 2 | Along Seventh Standard Rd | 3 |
| [42991](https://lookup.usegis.org/#15-42991) | Rio 3 | Along Wasco Ave | 0 |
| [42995](https://lookup.usegis.org/#15-42995) | Rio 7 | Ada Rd, Fast Ct, Acari Rd | 153 |
| [42998](https://lookup.usegis.org/#15-42998) | Rio 8 | Along 7th Standard Rd | 0 |
| [43040](https://lookup.usegis.org/#15-43040) | Rosedale 140 | Rosedale; Sunnybank Ave, Arabian Pinto St | 89 |
| [43041](https://lookup.usegis.org/#15-43041) | Rosedale 141 | Rosedale; Greely Rd, Nord Ave | 52 |
| [43042](https://lookup.usegis.org/#15-43042) | Rosedale 142 | Rosedale; San Simeon Ave, El Paso St | 218 |
| [43043](https://lookup.usegis.org/#15-43043) | Rosedale 3 | Rosedale and Bakersfield; Cedar Creek Ave, Rosedale Ln | 745 |
| [43044](https://lookup.usegis.org/#15-43044) | Rosedale 4 | Allen Rd | 2 |
| [43048](https://lookup.usegis.org/#15-43048) | Rosedale 8 | Rosedale and Greenacres; Piedmont Ave, Cactus Dr | 634 |
| [43049](https://lookup.usegis.org/#15-43049) | Rosedale 9 | Rosedale Ln, Noriega Rd | 0 |
| [43050](https://lookup.usegis.org/#15-43050) | Rosedale 10 | Rosedale; Deerfield St, Willow Brook St | 556 |
| [43051](https://lookup.usegis.org/#15-43051) | Rosedale 11 | Rosedale and Bakersfield; Rugger St, Rowland Ave | 302 |
| [43052](https://lookup.usegis.org/#15-43052) | Rosedale 12 | Rosedale; Phairfield St, Mausbach Ave | 789 |
| [43053](https://lookup.usegis.org/#15-43053) | Rosedale 13 | Rosedale; Jewetta Ave W, Greenhaven St | 573 |
| [43054](https://lookup.usegis.org/#15-43054) | Rosedale 14 | Rosedale; Branch Creek St, Classen St | 641 |
| [43055](https://lookup.usegis.org/#15-43055) | Rosedale 15 | Rosedale; Opus One Dr, Chateau Montelena Dr | 691 |
| [43057](https://lookup.usegis.org/#15-43057) | Rosedale 17 | Rosedale; Susan Eileen Ave, Marty Ave | 539 |
| [43058](https://lookup.usegis.org/#15-43058) | Rosedale 18 | Rosedale; Redwood Pass Dr, Redwood Springs Dr | 608 |
| [43059](https://lookup.usegis.org/#15-43059) | Rosedale 19 | Rosedale; Stephenie St, Sammie Ave | 481 |
| [43060](https://lookup.usegis.org/#15-43060) | Rosedale 20 | Rosedale; Klemer St, Tribute Way | 401 |
| [43061](https://lookup.usegis.org/#15-43061) | Rosedale 21 | Rosedale; Flower Crest Ave, Harvest Crest Ave | 346 |
| [43062](https://lookup.usegis.org/#15-43062) | Ross 1 | Trask St | 1 |
| [43063](https://lookup.usegis.org/#15-43063) | Ross 2 | Bakersfield; Kern River | 0 |
| [43080](https://lookup.usegis.org/#15-43080) | Sabodan | S Sabodan St, Sabodan St | 0 |
| [43087](https://lookup.usegis.org/#15-43087) | Sandrini 2 | Sandrini Rd | 8 |
| [43088](https://lookup.usegis.org/#15-43088) | Santos |  | 0 |
| [43101](https://lookup.usegis.org/#15-43101) | Shafter 8 | Shafter | 0 |
| [43170](https://lookup.usegis.org/#15-43170) | South Taft | South Taft; South St, Crystal St | 293 |
| [43171](https://lookup.usegis.org/#15-43171) | South Taft 1 | South Taft; Pico St, Jamison Ln | 123 |
| [43172](https://lookup.usegis.org/#15-43172) | South Taft 2 | Taft; Hovey Hills Rd, Oleson | 1 |
| [43173](https://lookup.usegis.org/#15-43173) | South Taft 3 | Taft; Midoil Rd | 0 |
| [43174](https://lookup.usegis.org/#15-43174) | South Taft 4 | South Taft; Buena Vista Pl, Lierly Ave | 93 |
| [43175](https://lookup.usegis.org/#15-43175) | South Taft 5 | South Taft; A Ave, Pico St | 13 |
| [43290](https://lookup.usegis.org/#15-43290) | Stockdale 2 | Olde Stockdale; Fairway Dr, Hume Ln | 486 |
| [43310](https://lookup.usegis.org/#15-43310) | Taft 1 | Taft; Emmons Park Dr, W Ash St | 34 |
| [43311](https://lookup.usegis.org/#15-43311) | San Emdio 1 | Taft; Irene St, San Emidio St | 70 |
| [43312](https://lookup.usegis.org/#15-43312) | San Emdio 2 | Taft; N 10th St, 8th St | 43 |
| [43317](https://lookup.usegis.org/#15-43317) | Main | Taft; Kern, Main St | 0 |
| [43318](https://lookup.usegis.org/#15-43318) | North | Taft; Kristine St, Kristin St | 0 |
| [43319](https://lookup.usegis.org/#15-43319) | Midoil 1 | Taft; Linda Rd, Midoil Rd | 0 |
| [43320](https://lookup.usegis.org/#15-43320) | Taft 2 | Taft; Mallory Ct, Graydon Ave | 225 |
| [43321](https://lookup.usegis.org/#15-43321) | Taft 21 | Taft; 25 Hill Rd, Vista Via Dr | 157 |
| [43322](https://lookup.usegis.org/#15-43322) | Taft 17 | Taft; Grant Ter, Valley View St | 93 |
| [43323](https://lookup.usegis.org/#15-43323) | Taft 18 | Taft; along 25 Hill Rd | 0 |
| [43324](https://lookup.usegis.org/#15-43324) | Taft 19 | South Taft | 0 |
| [43329](https://lookup.usegis.org/#15-43329) | Taft 29 | Taft; N 10th St | 0 |
| [43330](https://lookup.usegis.org/#15-43330) | Taft 3 | Taft; Supply Row, Front St | 237 |
| [43331](https://lookup.usegis.org/#15-43331) | Taft 8 | Taft; North St, Lucard St | 133 |
| [43332](https://lookup.usegis.org/#15-43332) | Taft 11 | Taft; Woodrow St, Lucard St | 113 |
| [43333](https://lookup.usegis.org/#15-43333) | Taft 12 | Taft; San Emidio St, Warren St | 38 |
| [43339](https://lookup.usegis.org/#15-43339) | Gardner | Taft; Petroleum Club Rd, Taft Correctional Institution | 2 |
| [43340](https://lookup.usegis.org/#15-43340) | Taft 4 | Taft; Suzanne Ln, Woodrow St | 483 |
| [43341](https://lookup.usegis.org/#15-43341) | Taft 13 | Taft; 3rd St | 32 |
| [43342](https://lookup.usegis.org/#15-43342) | Taft 14 | Taft; along Williams Way | 0 |
| [43348](https://lookup.usegis.org/#15-43348) | Taft 16 | 2nd St | 23 |
| [43349](https://lookup.usegis.org/#15-43349) | Taft 15 | Taft; E Kern St, E Lucard St | 147 |
| [43350](https://lookup.usegis.org/#15-43350) | Taft 5 | Taft; Gas Company Rd, Gardner Field Rd | 178 |
| [43351](https://lookup.usegis.org/#15-43351) | Taft 7 | Taft; E Warren St, Williams Way | 206 |
| [43352](https://lookup.usegis.org/#15-43352) | Taft 6 | Taft; Sierra St, Ranier Ave | 353 |
| [43353](https://lookup.usegis.org/#15-43353) | Taft 9 | Taft; Wade Ave, Hillard St | 95 |
| [43355](https://lookup.usegis.org/#15-43355) | Taft 55 | Taft; McKinley St, Alpine Ave | 156 |
| [43360](https://lookup.usegis.org/#15-43360) | Taft Heights 1 | Taft Heights; Philippine St, Harding Ave | 780 |
| [43361](https://lookup.usegis.org/#15-43361) | Taft Heights 2 | Taft; Sunset Ln, Pilgrim Ave | 608 |
| [43456](https://lookup.usegis.org/#15-43456) | Tule 1 | Kern River | 0 |
| [43460](https://lookup.usegis.org/#15-43460) | Tupman 2 | Tupman; Skyline Rd, N Access Rd | 110 |
| [43461](https://lookup.usegis.org/#15-43461) | Tupman 3 | Tupman Rd | 0 |
| [43477](https://lookup.usegis.org/#15-43477) | Valpredo 1 | Mettler; Stevens Dr, Benjie Way | 56 |
| [43479](https://lookup.usegis.org/#15-43479) | View | Along Enos Ln and Union Rd | 0 |
| [43510](https://lookup.usegis.org/#15-43510) | Wasco 1 | Wasco; N Palm Ave, Bettis Ave | 887 |
| [43512](https://lookup.usegis.org/#15-43512) | Wasco 24 | Wasco; E St, 10th Pl | 61 |
| [43513](https://lookup.usegis.org/#15-43513) | Wasco 25 | Wasco; Margalo St, Persimmon St | 357 |
| [43514](https://lookup.usegis.org/#15-43514) | Wasco 26 | Wasco; 10th St | 12 |
| [43520](https://lookup.usegis.org/#15-43520) | Wasco 2 | Wasco; N Griffith Ave, Barker Pl | 466 |
| [43530](https://lookup.usegis.org/#15-43530) | Wasco 3 | Wasco; Birch Ave, Poplar Ave | 200 |
| [43540](https://lookup.usegis.org/#15-43540) | Wasco 4 | Wasco; Sunset St, Via Barcelona Ct | 947 |
| [43550](https://lookup.usegis.org/#15-43550) | Wasco 5 | Wasco; J St, Circle Dr E | 8 |
| [43557](https://lookup.usegis.org/#15-43557) | War | Wasco; 11th St, Douglas Ct | 306 |
| [43558](https://lookup.usegis.org/#15-43558) | Warlock | Wasco; Gaston St, Stephen Ct | 210 |
| [43559](https://lookup.usegis.org/#15-43559) | Warsaw | Wasco; G St, 13th St | 105 |
| [43560](https://lookup.usegis.org/#15-43560) | Wasco 6 | Wasco; Highway 43, Primrose Ct | 275 |
| [43561](https://lookup.usegis.org/#15-43561) | Wasco 7 | Wasco; Mondavi Ct, Grape Vine Ln | 199 |
| [43562](https://lookup.usegis.org/#15-43562) | Wasco 8 | Wasco; Valley Rose Pkwy, Augusta Manor Dr | 131 |
| [43563](https://lookup.usegis.org/#15-43563) | Wasco 9 | Wasco; San Ardo St, Bautista | 533 |
| [43564](https://lookup.usegis.org/#15-43564) | Wasco 10 | Wasco; Poso Ave, Poso Dr | 0 |
| [43566](https://lookup.usegis.org/#15-43566) | Wasco 11 | Wasco; J St | 0 |
| [43567](https://lookup.usegis.org/#15-43567) | Wasco 12 | Wasco; Broadway, 13th St | 230 |
| [43568](https://lookup.usegis.org/#15-43568) | Wasco 13 | Wasco; Unimproved Private Road Prrd, Unamed Unimproved Agr Rd Prrd | 0 |
| [43569](https://lookup.usegis.org/#15-43569) | Wasco 69 | Wasco; 6th Pl, Cedar Ave | 242 |
| [43570](https://lookup.usegis.org/#15-43570) | Wasco 15 | Wasco; N Griffith Ave, Adams St | 244 |
| [43571](https://lookup.usegis.org/#15-43571) | Wasco 16 | Wasco; Oak Ave, 11th St | 204 |
| [43572](https://lookup.usegis.org/#15-43572) | Wasco 17 | Wasco; Annin Ave, N F St | 987 |
| [43573](https://lookup.usegis.org/#15-43573) | Wasco 18 | Wasco; San Clemente Ave, Laguna Niguel Ave | 469 |
| [43574](https://lookup.usegis.org/#15-43574) | Wasco 19 | Wasco; 7th St, Sycamore St | 143 |
| [43575](https://lookup.usegis.org/#15-43575) | Wasco 20 | Wasco | 0 |
| [43576](https://lookup.usegis.org/#15-43576) | Wasco 21 | Wasco; Shamrock Ct, Greenbrier Ct | 838 |
| [43577](https://lookup.usegis.org/#15-43577) | Wasco 22 | Wasco; Bay Meadows Dr, Cherrytree Way | 625 |
| [43578](https://lookup.usegis.org/#15-43578) | Wally | Rosedale; Apachia Ave, Brimhall Rd | 118 |
| [43579](https://lookup.usegis.org/#15-43579) | Wegis | Rosedale; Greeley Rd, Flute Ave | 61 |
| [43580](https://lookup.usegis.org/#15-43580) | Wentz | Rosedale; Wegis Ave, Amy Ave | 427 |
| [43581](https://lookup.usegis.org/#15-43581) | Westdale 1 | Rosedale; Longreach Dr, Westdale Dr | 662 |
| [43583](https://lookup.usegis.org/#15-43583) | Starla | Spring Crossing Dr, Oak Run Ct, Stone River Ct | 68 |
| [43643](https://lookup.usegis.org/#15-43643) | Wolf | Stockdale Hwy, Bellevue Rd, Adohr Rd | 19 |
| [44099](https://lookup.usegis.org/#15-44099) | Bake 4099 | Bakersfield; along Stockdale Hwy | 0 |
| [44100](https://lookup.usegis.org/#15-44100) | Bake 4100 | Bakersfield; Cormier Dr, Rose Petal St | 820 |
| [44101](https://lookup.usegis.org/#15-44101) | Bake 4101 | Bakersfield; Summer Creek Rd, Bridlewood Ln | 536 |
| [44102](https://lookup.usegis.org/#15-44102) | Bake 4102 | Bakersfield; Windsor Park Dr, Loughton Ave | 776 |
| [44103](https://lookup.usegis.org/#15-44103) | Bake 4103 | Bakersfield; Hollyhill Dr, Bloomfield Dr | 281 |
| [44104](https://lookup.usegis.org/#15-44104) | Bake 4104 | Bakersfield; Merriweather Dr, Sherborne Ave | 517 |
| [44105](https://lookup.usegis.org/#15-44105) | Bake 4105 | Bakersfield; Vista del Luna Dr, Vista Bonita Dr | 672 |
| [44106](https://lookup.usegis.org/#15-44106) | Bake 4106 | Bakersfield; Calatrava Dr, Blanket Flower Dr | 619 |
| [44107](https://lookup.usegis.org/#15-44107) | Bake 4107 | Bakersfield; Crown Crest Dr, Thornwood Dr | 708 |
| [44108](https://lookup.usegis.org/#15-44108) | Bake 4108 | Bakersfield; Woodson Bridge Dr, Riverfront Park Dr | 579 |
| [44109](https://lookup.usegis.org/#15-44109) | Bake 4109 | Bakersfield; Stockdale Hwy | 0 |
| [44110](https://lookup.usegis.org/#15-44110) | Bake 4110 | Bakersfield; Mira Sol Dr, Sablewood Dr | 154 |
| [44111](https://lookup.usegis.org/#15-44111) | Bake 4111 | Bakersfield; Highgate Park Blvd, Barbon Beck Ave | 1,123 |
| [44112](https://lookup.usegis.org/#15-44112) | Bake 4112 | Bakersfield; Andretti Ave, Reina Rd | 522 |
| [44113](https://lookup.usegis.org/#15-44113) | Bake 4113 | Bakersfield; Pyramid Peak Dr, Starlight Peak Dr | 806 |
| [44114](https://lookup.usegis.org/#15-44114) | Bake 4114 | Bakersfield; Patrick Henry Dr, Leigh River St | 549 |
| [44115](https://lookup.usegis.org/#15-44115) | Bake 4115 | Bakersfield; Laramie Peak Dr, Rancho Cordova St | 669 |
| [44116](https://lookup.usegis.org/#15-44116) | Bake 4116 | Bakersfield; S Central Valley Hwy | 43 |
| [44117](https://lookup.usegis.org/#15-44117) | Bake 4117 | Bakersfield; Grizzly St, Sterling Silver St | 525 |
| [44118](https://lookup.usegis.org/#15-44118) | Bake 4118 | Bakersfield and Rosedale; Reina Rd, Leonard Alvarado Rd | 90 |
| [44120](https://lookup.usegis.org/#15-44120) | Bake 4120 | Bakersfield; Sunninghill Ave, Hannah Lyn Ave | 301 |
| [44121](https://lookup.usegis.org/#15-44121) | Bake 4121 | Bakersfield; Hanover Cir, Ouray Way | 406 |
| [44122](https://lookup.usegis.org/#15-44122) | Bake 4122 | Bakersfield; along Westdale Dr | 0 |
| [44123](https://lookup.usegis.org/#15-44123) | Bake 4123 | Bakersfield; Muirlands Pkwy, Loden Dr | 752 |
| [44124](https://lookup.usegis.org/#15-44124) | Bake 4124 | Bakersfield; Kern River | 0 |
| [44125](https://lookup.usegis.org/#15-44125) | Bake 4125 | Bakersfield; Central Coast St, Merlot Cellars Dr | 336 |
| [44126](https://lookup.usegis.org/#15-44126) | Bake 4126 | Bakersfield | 0 |
| [44127](https://lookup.usegis.org/#15-44127) | Bake 4127 | Bakersfield and Rosedale; Monarch Palm Ave, Hinault Dr | 758 |
| [44128](https://lookup.usegis.org/#15-44128) | Bake 4128 | Bakersfield; Holt Rinehart Ave, McGraw Hill Dr | 785 |
| [44129](https://lookup.usegis.org/#15-44129) | Bake 4129 | Bakersfield; Panama Ln, Tungsten St | 825 |
| [44130](https://lookup.usegis.org/#15-44130) | Bake 4130 | Bakersfield; Oakley St, Tiverton Dr | 842 |
| [44132](https://lookup.usegis.org/#15-44132) | Bake 4132 | Bakersfield; Winger St, Lamberton St | 519 |
| [44134](https://lookup.usegis.org/#15-44134) | Bake 4134 | Bakersfield; Young St, Carnegie Hall Ln | 451 |
| [44135](https://lookup.usegis.org/#15-44135) | Bake 4135 | Bakersfield; Brookline Ln, Waterford St | 476 |
| [44136](https://lookup.usegis.org/#15-44136) | Bake 4136 | Bakersfield; Jenkins Rd, Sablewood Dr | 0 |
| [44137](https://lookup.usegis.org/#15-44137) | Bake 4137 | Bakersfield; Claudia Autumn Dr, Solecita Way | 436 |
| [44138](https://lookup.usegis.org/#15-44138) | Bake 4138 | Bakersfield; French Park Ln, San Juan Ave | 304 |
| [44139](https://lookup.usegis.org/#15-44139) | Bake 4139 | Bakersfield; Mc Innes Bl, McInnes Blvd | 353 |
| [44140](https://lookup.usegis.org/#15-44140) | Bake 4140 | Bakersfield; Kern River | 0 |
| [44141](https://lookup.usegis.org/#15-44141) | Bake 4141 | Bakersfield; Wegis Ave | 0 |
| [44142](https://lookup.usegis.org/#15-44142) | Bake 4142 | Bakersfield; Arden Villa Dr, Villa Bella Ln | 627 |
| [44143](https://lookup.usegis.org/#15-44143) | Bake 4143 | Bakersfield; Catarata St, Sangrado Dr | 559 |
| [44144](https://lookup.usegis.org/#15-44144) | Bake 4144 | Bakersfield; Sunset Ranch Dr, Pleasant Valley Dr | 451 |
| [44145](https://lookup.usegis.org/#15-44145) | Bake 4145 | Bakersfield; Peninsula Park Dr, River Park Way | 368 |
| [44146](https://lookup.usegis.org/#15-44146) | Bake 4146 | Bakersfield; Ming Ave, Elbury Ave | 247 |
| [44147](https://lookup.usegis.org/#15-44147) | Bake 4147 | Bakersfield; Bolthouse Dr, Park Square Dr | 629 |
| [44148](https://lookup.usegis.org/#15-44148) | Bake 4148 | Bakersfield; Steinbeck Ln, Hoxie Ct | 713 |
| [44149](https://lookup.usegis.org/#15-44149) | Bake 4149 | Bakersfield; S Allen Rd | 0 |
| [50020](https://lookup.usegis.org/#15-50020) | Adobe 1 | Rexland Acres and Bakersfield; Sperry St, Kirk St | 504 |
| [50025](https://lookup.usegis.org/#15-50025) | Adobe 6 | Cottonwood Rd | 7 |
| [50030](https://lookup.usegis.org/#15-50030) | Adobe 2 | Rexland Acres and Bakersfield; Malibar Ave, Buckley Ave | 327 |
| [50032](https://lookup.usegis.org/#15-50032) | Adobe 4 | E Pacheco Rd | 0 |
| [50180](https://lookup.usegis.org/#15-50180) | Arvin 1 | Arvin; N Walnut St, Packard Dr | 568 |
| [50184](https://lookup.usegis.org/#15-50184) | Arvin 11 | Arvin; Malovich Rd | 0 |
| [50186](https://lookup.usegis.org/#15-50186) | Arvin 13 | Arvin; N Hill St, Plumtree Dr | 810 |
| [50187](https://lookup.usegis.org/#15-50187) | Arvin 14 | Arvin; Schipper Ave, Schipper St | 354 |
| [50188](https://lookup.usegis.org/#15-50188) | Arvin 15 | Arvin; Blue Loop Rd, Las Cantas Ave | 448 |
| [50190](https://lookup.usegis.org/#15-50190) | Arvin 2 | Arvin; Shane Ct, Santa Rosa St | 200 |
| [50191](https://lookup.usegis.org/#15-50191) | Pixie 1 | Arvin; Tejon Hwy, Tucker St | 669 |
| [50192](https://lookup.usegis.org/#15-50192) | Pixie 2 | Arvin; Cll Orlando, Chula Vista Ave | 860 |
| [50200](https://lookup.usegis.org/#15-50200) | Arvin 3 | Arvin; Olson Way, Langford Ave | 1,116 |
| [50209](https://lookup.usegis.org/#15-50209) | Towerline 2 | Arvin; Tower Line Rd | 0 |
| [50210](https://lookup.usegis.org/#15-50210) | Arvin 4 | Arvin; Hood St, Haven Dr | 527 |
| [50211](https://lookup.usegis.org/#15-50211) | Arvin 5 | Arvin; La Lila Ave, La Rosa Ave | 421 |
| [50212](https://lookup.usegis.org/#15-50212) | Arvin 6 | Arvin; Potato Rd, Malovich Rd | 0 |
| [50216](https://lookup.usegis.org/#15-50216) | Arvin 8 | Arvin; Trino Ave, Madeline Way | 667 |
| [50217](https://lookup.usegis.org/#15-50217) | Arvin 9 | Arvin; along Millux Rd and El Camino Real | 0 |
| [50218](https://lookup.usegis.org/#15-50218) | Arvin 10 | Arvin; Millux Rd | 0 |
| [50220](https://lookup.usegis.org/#15-50220) | Baker 1 | Cottonwood and Casa Loma; Cheatham Ave, Cottonwood Rd | 613 |
| [50501](https://lookup.usegis.org/#15-50501) | Bake 501 | Bakersfield; Lake St, Niles St Acc Rd | 443 |
| [50502](https://lookup.usegis.org/#15-50502) | Bake 502 | Bakersfield; Oregon St, Miller St | 242 |
| [50503](https://lookup.usegis.org/#15-50503) | Bake 503 | Bakersfield; Pacific St, Niles St | 651 |
| [50504](https://lookup.usegis.org/#15-50504) | Bake 504 | Bakersfield; Beale Ave, Grace St | 62 |
| [50505](https://lookup.usegis.org/#15-50505) | Bake 505 | Bakersfield and La Cresta; Bernard St, Alta Vista Dr | 675 |
| [50506](https://lookup.usegis.org/#15-50506) | Bake 506 | Bakersfield; Lake St, Jackson St | 572 |
| [50507](https://lookup.usegis.org/#15-50507) | Bake 507 | Bakersfield; E Truxtun Ave, Sumner St | 257 |
| [50508](https://lookup.usegis.org/#15-50508) | Bake 508 | Bakersfield; Dolores St, Eureka St | 768 |
| [50509](https://lookup.usegis.org/#15-50509) | Bake 509 | Bakersfield; S Williams St, Clarendon St | 417 |
| [50510](https://lookup.usegis.org/#15-50510) | Bake 510 | Bakersfield; Dr Martin Luther King Jr Blvd, Murdock St | 670 |
| [50511](https://lookup.usegis.org/#15-50511) | Bake 511 | Bakersfield; E 3rd St, Kincaid St | 640 |
| [50512](https://lookup.usegis.org/#15-50512) | Bake 512 | Bakersfield; Liggett St, E 4th St | 649 |
| [50513](https://lookup.usegis.org/#15-50513) | Bake 513 | Bakersfield; 14th St, California Ave | 0 |
| [50514](https://lookup.usegis.org/#15-50514) | Bake 514 | Bakersfield; Cll de Los Ninos, Cll de Oro | 668 |
| [50515](https://lookup.usegis.org/#15-50515) | Bake 515 | Bakersfield; Wilkins St, Clyde St | 452 |
| [50516](https://lookup.usegis.org/#15-50516) | Bake 516 | Bakersfield; 27th St, 26th St | 1 |
| [50517](https://lookup.usegis.org/#15-50517) | Bake 517 | Bakersfield; Encina St, F St | 73 |
| [50518](https://lookup.usegis.org/#15-50518) | Bake 518 | Bakersfield; Candace Ave, Hammond Way | 413 |
| [50519](https://lookup.usegis.org/#15-50519) | Bake 519 | Bakersfield; Sillect Ave, Mulberry Dr | 599 |
| [50520](https://lookup.usegis.org/#15-50520) | Bake 520 | Bakersfield; Myrtle St, Spruce St | 443 |
| [50521](https://lookup.usegis.org/#15-50521) | Bake 521 | Bakersfield; Pine St, 21st St | 507 |
| [50522](https://lookup.usegis.org/#15-50522) | Bake 522 | Bakersfield; 26th St, Highway 204 | 80 |
| [50523](https://lookup.usegis.org/#15-50523) | Bake 523 | Bakersfield; Truxtun Ave, L St | 176 |
| [50524](https://lookup.usegis.org/#15-50524) | Bake 524 | Bakersfield; Pershing St, T St | 545 |
| [50525](https://lookup.usegis.org/#15-50525) | Bake 525 | Bakersfield; 6th St, P St | 580 |
| [50527](https://lookup.usegis.org/#15-50527) | Bake 527 | Bakersfield; Eye St, 21st St | 68 |
| [50528](https://lookup.usegis.org/#15-50528) | Bake 528 | Bakersfield; 11th St, N St | 376 |
| [50529](https://lookup.usegis.org/#15-50529) | Bake 529 | Bakersfield | 0 |
| [50530](https://lookup.usegis.org/#15-50530) | Bake 530 | Bakersfield; Kingscross Ave, Aussie Ave | 728 |
| [50531](https://lookup.usegis.org/#15-50531) | Bake 531 | Bakersfield; F St, E St | 18 |
| [50532](https://lookup.usegis.org/#15-50532) | Bake 532 | Bakersfield; Donna Ave, V St | 591 |
| [50533](https://lookup.usegis.org/#15-50533) | Bake 533 | Bakersfield; Chester Pl, L St | 619 |
| [50535](https://lookup.usegis.org/#15-50535) | Bake 535 | Bakersfield; Workman St, Zephyr Rd | 0 |
| [50536](https://lookup.usegis.org/#15-50536) | Bake 536 | Bakersfield; Zermatt St, Engelberg Dr | 613 |
| [50538](https://lookup.usegis.org/#15-50538) | Bake 538 | Bakersfield; Arkwood St, Lazy River Ln | 459 |
| [50540](https://lookup.usegis.org/#15-50540) | Bake 540 | Bakersfield; Fig St, Berneta Ave | 27 |
| [50541](https://lookup.usegis.org/#15-50541) | Bake 541 | Bakersfield; Ferry St, Maitland Dr | 223 |
| [50542](https://lookup.usegis.org/#15-50542) | Bake 542 | Bakersfield and Rexland Acres; Hartlepool Ave, Warwickshire Ave | 857 |
| [50543](https://lookup.usegis.org/#15-50543) | Bake 543 | Bakersfield; along S P St and Amador Ave | 0 |
| [50544](https://lookup.usegis.org/#15-50544) | Bake 544 | Bakersfield; Hayden Hill St, Quartz Hill Rd | 894 |
| [50545](https://lookup.usegis.org/#15-50545) | Bake 545 | Bakersfield; Canyon Creek Dr, Matson Hill St | 109 |
| [50546](https://lookup.usegis.org/#15-50546) | Bake 546 | Bakersfield; E Panama Rd | 0 |
| [50547](https://lookup.usegis.org/#15-50547) | Bake 547 | Bakersfield; S O St | 15 |
| [50548](https://lookup.usegis.org/#15-50548) | Bake 548 | Bakersfield; Dore Dr, Geneva Ave | 551 |
| [50550](https://lookup.usegis.org/#15-50550) | Bake 550 | Bakersfield; Eye St, H St | 42 |
| [50551](https://lookup.usegis.org/#15-50551) | Bake 551 | Bakersfield; Reynosa Ave, Betty St | 671 |
| [50553](https://lookup.usegis.org/#15-50553) | Bake 553 | Bakersfield; Olenarnold Ave, Englefield Dr | 459 |
| [50555](https://lookup.usegis.org/#15-50555) | Bake 555 | Bakersfield; Hosking Ave | 0 |
| [50557](https://lookup.usegis.org/#15-50557) | Bake 557 | Bakersfield; Columbus St, Height St | 65 |
| [50560](https://lookup.usegis.org/#15-50560) | Bake 560 | Bakersfield; Old Yard Dr, Watts Dr | 8 |
| [50561](https://lookup.usegis.org/#15-50561) | Bake 561 | Bakersfield; Madan St, Symphony St | 237 |
| [50562](https://lookup.usegis.org/#15-50562) | Bake 562 | Bakersfield; R St, S St | 415 |
| [50563](https://lookup.usegis.org/#15-50563) | Bake 563 | Bakersfield; S Fairfax Rd, Criterion Dr | 300 |
| [50565](https://lookup.usegis.org/#15-50565) | Bake 565 | Bakersfield; S Oswell St, Hermosa Rd | 0 |
| [50566](https://lookup.usegis.org/#15-50566) | Bake 566 | Bakersfield; Floral Dr | 0 |
| [50567](https://lookup.usegis.org/#15-50567) | Bake 567 | Bakersfield; Washington St | 3 |
| [50568](https://lookup.usegis.org/#15-50568) | Bake 568 | Bakersfield; S Tulare St, Wallace St | 499 |
| [50572](https://lookup.usegis.org/#15-50572) | Bake 572 | Bakersfield; Michelaine Ave, Leslie Ln | 36 |
| [50573](https://lookup.usegis.org/#15-50573) | Bake 573 | Bakersfield; S Mount Vernon Ave, Gateway Ave | 0 |
| [50576](https://lookup.usegis.org/#15-50576) | Bake 576 | Bakersfield and Fairfax; Tyner Ln, San Mateo Dr | 669 |
| [50578](https://lookup.usegis.org/#15-50578) | Bake 578 | Bakersfield; Casa Grande St, Casino St | 340 |
| [50579](https://lookup.usegis.org/#15-50579) | Bake 579 | Bakersfield; Madison Ave, E Planz Rd | 673 |
| [50580](https://lookup.usegis.org/#15-50580) | Bake 580 | Bakersfield; S Sterling Rd | 0 |
| [50582](https://lookup.usegis.org/#15-50582) | Bake 582 | Bakersfield; Hale St, E Planz Rd | 45 |
| [50583](https://lookup.usegis.org/#15-50583) | Bake 583 | Bakersfield; Lake St, Niles Pl | 156 |
| [50585](https://lookup.usegis.org/#15-50585) | Bake 585 | Bakersfield; 24th St, 22nd St | 249 |
| [50586](https://lookup.usegis.org/#15-50586) | Bake 586 | Bakersfield and Cottonwood; S Milham Dr, E Terrace Way | 334 |
| [50589](https://lookup.usegis.org/#15-50589) | Bake 589 | Bakersfield; along Monticello Ave and Powell Ln | 0 |
| [50593](https://lookup.usegis.org/#15-50593) | Bake 593 | Bakersfield; 16th St, Campus Way | 154 |
| [50597](https://lookup.usegis.org/#15-50597) | Bake 597 | Bakersfield; State Hwy 178 Rmp, Alta Vista Dr | 1 |
| [50700](https://lookup.usegis.org/#15-50700) | Bake 700 | Bakersfield | 0 |
| [50701](https://lookup.usegis.org/#15-50701) | Bake 701 | Bakersfield; 23rd St Frontage Rd, 23rd St | 38 |
| [50702](https://lookup.usegis.org/#15-50702) | Bake 702 | Bakersfield; Count Fleet Way, Pleasantly Perfect Ave | 319 |
| [50703](https://lookup.usegis.org/#15-50703) | Bake 703 | Bakersfield; Shannon Dr | 0 |
| [50704](https://lookup.usegis.org/#15-50704) | Bake 704 | Along Astoria Ave | 0 |
| [50705](https://lookup.usegis.org/#15-50705) | Bake 705 | Bakersfield; E Pacheco Rd | 5 |
| [50707](https://lookup.usegis.org/#15-50707) | Bake 707 | Bakersfield; New Zealand Dr, Bora Bora Ln | 288 |
| [50708](https://lookup.usegis.org/#15-50708) | Bake 708 | Bakersfield and Cottonwood; Citadel | 0 |
| [50709](https://lookup.usegis.org/#15-50709) | Bake 709 | Bakersfield; Corregidora Ave, Salazar Ave | 350 |
| [50711](https://lookup.usegis.org/#15-50711) | Bake 711 | Bakersfield; along E Panama Ln | 8 |
| [50712](https://lookup.usegis.org/#15-50712) | Bake 712 | Bakersfield; along Panama Ln and E Panama Ln | 0 |
| [50713](https://lookup.usegis.org/#15-50713) | Bake 713 | Bakersfield; Fort Denison Ave, Welch Ave | 611 |
| [50714](https://lookup.usegis.org/#15-50714) | Bake 714 | Highway 99 | 6 |
| [50715](https://lookup.usegis.org/#15-50715) | Bake 715 | Bakersfield; Acoma St, Bannock St | 28 |
| [50716](https://lookup.usegis.org/#15-50716) | Bake 716 | Bakersfield; near S Union Ave | 0 |
| [50717](https://lookup.usegis.org/#15-50717) | Bake 717 | Bakersfield; Scarletfire Dr, Calderwood Ln | 370 |
| [50718](https://lookup.usegis.org/#15-50718) | Bake 718 | Bakersfield; along Marvin St | 1 |
| [50719](https://lookup.usegis.org/#15-50719) | Bake 719 | Along Marvin St | 3 |
| [50720](https://lookup.usegis.org/#15-50720) | Bake 720 | E Hosking Ave, Smarty Jones Way | 2 |
| [50721](https://lookup.usegis.org/#15-50721) | Bake 721 | Bakersfield; near S Union Ave | 0 |
| [50723](https://lookup.usegis.org/#15-50723) | Bake 723 | Bakersfield; along S H St and McKee Rd | 0 |
| [50724](https://lookup.usegis.org/#15-50724) | Bake 724 | Bakersfield; Melwood St, Nina St | 574 |
| [50726](https://lookup.usegis.org/#15-50726) | Bake 726 | Bakersfield and Greenfield; Carlsbad Cir, La Jolla St | 398 |
| [50727](https://lookup.usegis.org/#15-50727) | Bake 727 | Bakersfield; Ridge Rd, Cam Real | 11 |
| [50728](https://lookup.usegis.org/#15-50728) | Bake 728 | Bakersfield; along Taft Hwy | 0 |
| [50729](https://lookup.usegis.org/#15-50729) | Bake 729 | Bakersfield; Roosevelt St, Brundage Ln | 69 |
| [50730](https://lookup.usegis.org/#15-50730) | Bake 730 | Bakersfield; along Shamrock Way | 10 |
| [50731](https://lookup.usegis.org/#15-50731) | Bake 731 | Bakersfield; White Ln, Palmacia Dr | 451 |
| [50732](https://lookup.usegis.org/#15-50732) | Bake 732 | Bakersfield; Kingsley Ln, Talisman Dr | 87 |
| [50733](https://lookup.usegis.org/#15-50733) | Bake 733 | Bakersfield; Lantados St, Deanna Way | 523 |
| [50734](https://lookup.usegis.org/#15-50734) | Bake 734 | Bakersfield; Doresta Dr, S Olive St | 45 |
| [50735](https://lookup.usegis.org/#15-50735) | Bake 735 | Bakersfield; Santa Cruz St, Brunswick St | 518 |
| [50736](https://lookup.usegis.org/#15-50736) | Bake 736 | Bakersfield and Benton Park; Loustalot Ln, Haybert Ct | 136 |
| [50739](https://lookup.usegis.org/#15-50739) | Bake 739 | Bakersfield; El Sereno Dr, El Toro Dr | 576 |
| [50741](https://lookup.usegis.org/#15-50741) | Bake 741 | Bakersfield; Camp St, Midas St | 511 |
| [50742](https://lookup.usegis.org/#15-50742) | Bake 742 | Bakersfield; Greenfield Junior High School, Jonah St | 430 |
| [50743](https://lookup.usegis.org/#15-50743) | Bake 743 | Bakersfield; San Vicente Dr, Monitor St | 208 |
| [50744](https://lookup.usegis.org/#15-50744) | Bake 744 | Bakersfield; O Neill Ave, Kyner Ave | 722 |
| [50747](https://lookup.usegis.org/#15-50747) | Bake 747 | Bakersfield | 3 |
| [50748](https://lookup.usegis.org/#15-50748) | Bake 748 | Bakersfield; California Ave, Eye St | 98 |
| [50749](https://lookup.usegis.org/#15-50749) | Bake 749 | Bakersfield; Eye St, Brundage Ln | 129 |
| [50750](https://lookup.usegis.org/#15-50750) | Bake 750 | Bakersfield; Holtby Rd, Palm St | 785 |
| [50751](https://lookup.usegis.org/#15-50751) | Bake 751 | Bakersfield; Forrest St, Blanche St | 493 |
| [50752](https://lookup.usegis.org/#15-50752) | Bake 752 | Bakersfield; Brundage Ln, Oakbank Rd | 479 |
| [50753](https://lookup.usegis.org/#15-50753) | Bake 753 | Bakersfield; Palm St, Bank St | 474 |
| [50759](https://lookup.usegis.org/#15-50759) | Bake 759 | Bakersfield; El Prado Dr, Belle Ter | 27 |
| [50762](https://lookup.usegis.org/#15-50762) | Bake 762 | Bakersfield | 29 |
| [50763](https://lookup.usegis.org/#15-50763) | Bake 763 | Bakersfield | 0 |
| [50764](https://lookup.usegis.org/#15-50764) | Bake 764 | Bakersfield; Taft Hwy | 0 |
| [50765](https://lookup.usegis.org/#15-50765) | Bake 765 | Bakersfield; Chester Ln, Park Way | 575 |
| [50771](https://lookup.usegis.org/#15-50771) | Bake 771 | Bakersfield; Holtby Rd, Dracena St | 574 |
| [50774](https://lookup.usegis.org/#15-50774) | Bake 774 | Bakersfield; near S Union Ave | 0 |
| [50778](https://lookup.usegis.org/#15-50778) | Bake 778 | Bakersfield; Clipper Hills Dr, Big Bear St | 678 |
| [50779](https://lookup.usegis.org/#15-50779) | Bake 779 | Bakersfield; Trabuco Canyon Dr, El Palacio Dr | 631 |
| [50780](https://lookup.usegis.org/#15-50780) | Bake 780 | Bakersfield; Via Lucca, Eubanks Ave | 670 |
| [50781](https://lookup.usegis.org/#15-50781) | Bake 781 | Bakersfield; Tierra Abierta Dr, Baja Dr | 371 |
| [50783](https://lookup.usegis.org/#15-50783) | Bake 783 | Bakersfield; Canaveral Dr, Blanco Dr | 176 |
| [50784](https://lookup.usegis.org/#15-50784) | Bake 784 | Bakersfield | 0 |
| [50786](https://lookup.usegis.org/#15-50786) | Bake 786 | Bakersfield; Crescent School Dr | 0 |
| [50788](https://lookup.usegis.org/#15-50788) | Bake 788 | Bakersfield | 0 |
| [50789](https://lookup.usegis.org/#15-50789) | Bake 789 | Bakersfield; W Sumner St | 0 |
| [50790](https://lookup.usegis.org/#15-50790) | Bake 790 | Bakersfield; Dobrusky Dr, Brundage Ln | 63 |
| [50791](https://lookup.usegis.org/#15-50791) | Bake 791 | Bakersfield; Golden State Jr High School, S P St | 554 |
| [50796](https://lookup.usegis.org/#15-50796) | Bake 796 | Bakersfield; Chimayo St, La Posta St | 106 |
| [51180](https://lookup.usegis.org/#15-51180) | Berneta | Casa Loma; Dawn St, Amador Ave | 177 |
| [51188](https://lookup.usegis.org/#15-51188) | Blossom 2 | Along E Pacheco Rd | 20 |
| [51226](https://lookup.usegis.org/#15-51226) | Burke 6 | Greenfield; Stable Ave, Barton St | 496 |
| [51227](https://lookup.usegis.org/#15-51227) | Burke 7 | Greenfield; Stub Oak Ave, Mornington Ave | 786 |
| [51228](https://lookup.usegis.org/#15-51228) | Burke 8 | Greenfield; Hudson Dr, Helen Way | 451 |
| [51229](https://lookup.usegis.org/#15-51229) | Burke 9 | Greenfield; Chevalier Rd | 0 |
| [51238](https://lookup.usegis.org/#15-51238) | Burke 17 | Greenfield; along Chevalier Rd | 0 |
| [51293](https://lookup.usegis.org/#15-51293) | Canal 1 | E Panama Ln, Mountain View Rd, Byland Abbey Ln | 63 |
| [51294](https://lookup.usegis.org/#15-51294) | Canal 2 | Lamont; Standish Dr, Mayflower Dr | 22 |
| [51295](https://lookup.usegis.org/#15-51295) | Canal 3 | Lamont; Sherman Rd, Cameo Rd | 0 |
| [51296](https://lookup.usegis.org/#15-51296) | Canal 4 | Habecker Rd, East Side Cnl | 0 |
| [51298](https://lookup.usegis.org/#15-51298) | Canal 6 | Fuller Acres; Fuller Dr, Farmers Ln | 309 |
| [51299](https://lookup.usegis.org/#15-51299) | Canal 7 | East Side Cnl | 4 |
| [51313](https://lookup.usegis.org/#15-51313) | Casaloma 3 | Casa Loma; Lomita Dr, Del Mar Dr | 446 |
| [51330](https://lookup.usegis.org/#15-51330) | Castro | Bakersfield; near S H St | 1 |
| [51331](https://lookup.usegis.org/#15-51331) | Castro 1 | Benton Park and Bakersfield; S Oleander Ave, S F St | 807 |
| [51332](https://lookup.usegis.org/#15-51332) | Castro 2 | Benton Park and Bakersfield; Stephens Dr, Cleveland Way | 789 |
| [51333](https://lookup.usegis.org/#15-51333) | Castro 3 | Benton Park and Bakersfield; Terry St, Robbin Rd | 38 |
| [51334](https://lookup.usegis.org/#15-51334) | Castro 4 | Benton Park; Baldwin Rd, Rose Marie Dr | 819 |
| [51490](https://lookup.usegis.org/#15-51490) | Comanche 1 | Herring Rd, Vineland Rd, Creekside Dr | 4 |
| [51492](https://lookup.usegis.org/#15-51492) | Comanche 2 | Arvin; Sycamore Rd, N Rancho Dr | 2 |
| [51493](https://lookup.usegis.org/#15-51493) | Comanche 3 | Burkett Blvd, Kenmar Ln, Malaga Rd | 0 |
| [51503](https://lookup.usegis.org/#15-51503) | Cottonwood 1 | Bruno St, Caminos St, E Mc Kee Rd | 54 |
| [51505](https://lookup.usegis.org/#15-51505) | Cottonwood 3 | Near Cottonwood Rd | 0 |
| [51679](https://lookup.usegis.org/#15-51679) | Dig | Panama Rd, N Comanche Dr, Bear Mountain Winery Rd | 5 |
| [51680](https://lookup.usegis.org/#15-51680) | Under | Di Giorgio; Buena Vista Blvd, Tejon Hwy | 85 |
| [51681](https://lookup.usegis.org/#15-51681) | Ground | Russell St, Campus Dr | 2 |
| [51690](https://lookup.usegis.org/#15-51690) | Drury | East Bakersfield and La Cresta; Miller St, Gage St | 745 |
| [51704](https://lookup.usegis.org/#15-51704) | Earp | Doney St | 77 |
| [51715](https://lookup.usegis.org/#15-51715) | Edison 1 | Edison; Pepper Dr, Jacober Ave | 72 |
| [51726](https://lookup.usegis.org/#15-51726) | Fairfax | Di Miller Dr, Rooster Dr, Manwell Blvd | 0 |
| [51727](https://lookup.usegis.org/#15-51727) | Fairfax 1 | Fairfax; Halleluiah St, Sammons Ave | 664 |
| [51728](https://lookup.usegis.org/#15-51728) | Fairfax 2 | Fairfax; Whittendale St, Shirley Ln | 631 |
| [51729](https://lookup.usegis.org/#15-51729) | Fairfax 3 | Fairfax; Deuel Ct, S Sterling Rd | 70 |
| [51730](https://lookup.usegis.org/#15-51730) | Fairfax 4 | Fairfax; Porterfield Ave, S Sterling Rd | 13 |
| [51732](https://lookup.usegis.org/#15-51732) | Fairfax 6 | Near Bonanza Dr | 0 |
| [51734](https://lookup.usegis.org/#15-51734) | Fairfax 8 | Fairfax | 10 |
| [51735](https://lookup.usegis.org/#15-51735) | Fairfax 9 | E Brundage Ln | 2 |
| [51736](https://lookup.usegis.org/#15-51736) | Fairfax 10 | Fairfax; Tomah St | 9 |
| [51737](https://lookup.usegis.org/#15-51737) | Fairfax 11 | Nanak Rd, Guru Ram Das Ct, Blair Dr | 9 |
| [51738](https://lookup.usegis.org/#15-51738) | Fairfax 12 | Near Highway 184 | 3 |
| [51739](https://lookup.usegis.org/#15-51739) | Fairfax 13 | Berry Rd, E White Ln, Wainio St | 202 |
| [51741](https://lookup.usegis.org/#15-51741) | Fairfax 15 | La Dorita St, S Oswell St | 0 |
| [51753](https://lookup.usegis.org/#15-51753) | Fairview 3 | Near S Union Ave | 0 |
| [51779](https://lookup.usegis.org/#15-51779) | Foothill | Along Malovich Rd | 0 |
| [51970](https://lookup.usegis.org/#15-51970) | Hosking 1 | Bakersfield; along E Hosking Ave | 0 |
| [51972](https://lookup.usegis.org/#15-51972) | Hosking 2 | Bakersfield; E Hosking Ave | 0 |
| [52033](https://lookup.usegis.org/#15-52033) | Jastro | Cottonwood; Cannon Ave, Smith St | 557 |
| [52034](https://lookup.usegis.org/#15-52034) | Java 1 | Weedpatch; Parish Ave, Middleton Ln | 308 |
| [52035](https://lookup.usegis.org/#15-52035) | Java 2 | Weedpatch; Weed Patch Loop, Campbell Dr | 140 |
| [52038](https://lookup.usegis.org/#15-52038) | Java 5 | Lamont | 0 |
| [52040](https://lookup.usegis.org/#15-52040) | Java 7 | Weedpatch; near Buena Vista Blvd | 0 |
| [52056](https://lookup.usegis.org/#15-52056) | Kam 1 | Near Highway 184 | 5 |
| [52057](https://lookup.usegis.org/#15-52057) | Kam 2 | Kam Ave, Cameo Rd, East Side Cnl | 53 |
| [52070](https://lookup.usegis.org/#15-52070) | Keith 1 | La Cresta; River Blvd, Arlington St | 562 |
| [52080](https://lookup.usegis.org/#15-52080) | Keith 2 | La Cresta; Crawford St, Water St | 407 |
| [52081](https://lookup.usegis.org/#15-52081) | Keith 3 | La Cresta; Goodman St, Knotts St | 585 |
| [52082](https://lookup.usegis.org/#15-52082) | Keith 4 | La Cresta; Nelson St, Berger St | 406 |
| [52110](https://lookup.usegis.org/#15-52110) | Kellogg | East Bakersfield; Orange Dr, West Dr | 580 |
| [52140](https://lookup.usegis.org/#15-52140) | Kerr | Kerrnita Rd, Kernita Rd, Vineyard Rd | 72 |
| [52141](https://lookup.usegis.org/#15-52141) | Kerr 1 | E Brundage Ln | 39 |
| [52142](https://lookup.usegis.org/#15-52142) | Kerrnita 2 | Kimber Ave, Kernita Rd | 15 |
| [52143](https://lookup.usegis.org/#15-52143) | Kerrnita 3 | Emmy Dr, Bengston Ave, Big Al Ave | 151 |
| [52144](https://lookup.usegis.org/#15-52144) | Kerrnita 4 | Along Kimber Ave | 0 |
| [52145](https://lookup.usegis.org/#15-52145) | Kerrnita 5 | Redbank Rd | 40 |
| [52146](https://lookup.usegis.org/#15-52146) | Kerrnita 6 | Choate St, Prata St, Hinsley St | 95 |
| [52148](https://lookup.usegis.org/#15-52148) | Kerrnita 8 | Near Muller Rd | 2 |
| [52180](https://lookup.usegis.org/#15-52180) | Lamont 1 | Lamont; San Gorgonio St, Letty Ave | 509 |
| [52182](https://lookup.usegis.org/#15-52182) | Lamont 2 | Lamont; Stobaugh St, San Fernando St | 730 |
| [52183](https://lookup.usegis.org/#15-52183) | Lamont 3 | Lamont; Gregory Ave, Far Hills Ave | 563 |
| [52184](https://lookup.usegis.org/#15-52184) | Lamont 4 | Lamont; Myrtle Ave, Waco Ave | 829 |
| [52185](https://lookup.usegis.org/#15-52185) | Lamont 5 | Lamont; Highway 184, Carnation Ave | 446 |
| [52186](https://lookup.usegis.org/#15-52186) | Lamont 6 | Lamont | 84 |
| [52187](https://lookup.usegis.org/#15-52187) | Lamont 7 | Lamont; East Side Cnl, S Edison Rd | 26 |
| [52188](https://lookup.usegis.org/#15-52188) | Lamont 8 | Lamont | 0 |
| [52189](https://lookup.usegis.org/#15-52189) | Lamont 9 | Lamont; Santa Barbara St, Santa Ana St | 336 |
| [52190](https://lookup.usegis.org/#15-52190) | Lamont 10 | Lamont; Elmco Ave, Velma Ave | 492 |
| [52191](https://lookup.usegis.org/#15-52191) | Lamont 11 | Lamont; Buzz St, Decoy Ct | 205 |
| [52193](https://lookup.usegis.org/#15-52193) | Lamont 13 | Lamont; Collison St | 5 |
| [52395](https://lookup.usegis.org/#15-52395) | Mayfair 1 | S Fairfax Rd, Guerney Rd, Westfield Ave | 79 |
| [52396](https://lookup.usegis.org/#15-52396) | Mayfair 2 | Fuller Acres; Silva St, Enterprise St | 16 |
| [52400](https://lookup.usegis.org/#15-52400) | Mears | Potomac Park and Bakersfield; Ogden St, Monticello Ave | 400 |
| [52405](https://lookup.usegis.org/#15-52405) | Meek 1 | Potomac Park; Bates Ave, Beverly Dr | 877 |
| [52490](https://lookup.usegis.org/#15-52490) | Monte Vista 1 | East Bakersfield; Crestview Dr, Alameda Ave | 680 |
| [52491](https://lookup.usegis.org/#15-52491) | Monte Vista 2 | East Bakersfield; Virginia St, Brown St | 465 |
| [52500](https://lookup.usegis.org/#15-52500) | Mountview 1 | Lamont; Whirlaway St, Man O War St | 148 |
| [52502](https://lookup.usegis.org/#15-52502) | Mountview 3 | E Panama Rd | 27 |
| [52504](https://lookup.usegis.org/#15-52504) | Mountview 5 | Di Giorgio Rd | 7 |
| [52506](https://lookup.usegis.org/#15-52506) | Mountview 6 | Near E Panama Rd | 0 |
| [52507](https://lookup.usegis.org/#15-52507) | Mountview 7 | Lamont; near Mountain View Rd | 6 |
| [52508](https://lookup.usegis.org/#15-52508) | Mountview 8 | Near Mountain View Rd | 0 |
| [52633](https://lookup.usegis.org/#15-52633) | Nita 1 | Vineyard Rd | 5 |
| [52758](https://lookup.usegis.org/#15-52758) | Orange 8 | Along Edison Rd | 0 |
| [52759](https://lookup.usegis.org/#15-52759) | Orange 9 | Edison; Redbank Rd, Edison Hwy | 33 |
| [52766](https://lookup.usegis.org/#15-52766) | Orange 16 | Nauman Ave, Nathan St | 0 |
| [52769](https://lookup.usegis.org/#15-52769) | Orange 19 | East Niles; Dulce Dr | 12 |
| [52804](https://lookup.usegis.org/#15-52804) | Parish 4 | Along Weedpatch Hwy and N Wheeler Ridge Rd | 54 |
| [52828](https://lookup.usegis.org/#15-52828) | Petal 1 | Rexland Acres | 0 |
| [52829](https://lookup.usegis.org/#15-52829) | Petal 2 | Rexland Acres; Rexland Dr, Garden Dr | 630 |
| [52889](https://lookup.usegis.org/#15-52889) | Redbank 1 | Along E Brundage Ln | 0 |
| [52891](https://lookup.usegis.org/#15-52891) | Redbank 3 | Kimber Ave, E Wilson Rd, Harmon Rd | 70 |
| [53012](https://lookup.usegis.org/#15-53012) | Rockpile 3 | N Derby St, Widmere Rd | 7 |
| [53015](https://lookup.usegis.org/#15-53015) | Rockpile 5 | Edmundson Acres; Richardson Rd, Widmere Rd | 6 |
| [53017](https://lookup.usegis.org/#15-53017) | Rockpile 7 | 5th Ave | 0 |
| [53018](https://lookup.usegis.org/#15-53018) | Rockpile 18 | Edmundson Acres; Ruth Ave, Barbara St | 59 |
| [53019](https://lookup.usegis.org/#15-53019) | Rockpile 9 | Edmundson Acres; Barbara St | 51 |
| [53190](https://lookup.usegis.org/#15-53190) | Southgate | Highway 99 | 0 |
| [53449](https://lookup.usegis.org/#15-53449) | Towerline 1 | Malovich Rd | 7 |
| [53472](https://lookup.usegis.org/#15-53472) | Union 2 | Bakersfield; Lawson Rd, Vine Dr | 782 |
| [53486](https://lookup.usegis.org/#15-53486) | Vineyard 2 | Along Main St | 0 |
| [53489](https://lookup.usegis.org/#15-53489) | Vineyard 5 | Lamont; along N Wheeler Ridge Rd | 0 |
| [53491](https://lookup.usegis.org/#15-53491) | Vineyard 7 | Enterprise St | 4 |
| [53495](https://lookup.usegis.org/#15-53495) | Walk 1 | Adobe Rd | 0 |
| [53570](https://lookup.usegis.org/#15-53570) | Weedpatch 1 | Weedpatch and Lamont; Tri Duncan Ave, Field St | 414 |
| [53629](https://lookup.usegis.org/#15-53629) | Willis 1 | Lamont; along S Fairfax Rd and N Wheeler Ridge Rd | 1 |
| [53751](https://lookup.usegis.org/#15-53751) | Zip 1 | S Comanche Dr | 2 |
| [53752](https://lookup.usegis.org/#15-53752) | Zip 2 | Near N Comanche Dr | 3 |
| [53753](https://lookup.usegis.org/#15-53753) | Zip 3 | Along Russell St | 3 |
| [53754](https://lookup.usegis.org/#15-53754) | Zip 4 | Near N Comanche Dr | 11 |
| [53755](https://lookup.usegis.org/#15-53755) | Zip 5 | Near N Comanche Dr | 3 |
| [53756](https://lookup.usegis.org/#15-53756) | Zip 6 | Near Russell St | 5 |
| [53757](https://lookup.usegis.org/#15-53757) | Zip 7 | Near Russell St | 1 |
| [53758](https://lookup.usegis.org/#15-53758) | Zip 8 | Near Russell St | 0 |
| [53759](https://lookup.usegis.org/#15-53759) | Zip 9 | Near Russell St | 4 |
| [53760](https://lookup.usegis.org/#15-53760) | Zip 10 | Near Sunset Blvd | 1 |
| [53761](https://lookup.usegis.org/#15-53761) | Zip 11 | Near Sunset Blvd | 0 |
| [53762](https://lookup.usegis.org/#15-53762) | Zip 12 | Near Buena Vista Blvd | 0 |
| [53763](https://lookup.usegis.org/#15-53763) | Zip 13 | Near Buena Vista Blvd | 0 |
| [53764](https://lookup.usegis.org/#15-53764) | Zip 14 | Near Tejon Hwy | 8 |
| [53765](https://lookup.usegis.org/#15-53765) | Zip 15 | Near E Bear Mountain Blvd | 2 |
| [53767](https://lookup.usegis.org/#15-53767) | Zip 17 | Near Tower Line Rd | 1 |
| [53768](https://lookup.usegis.org/#15-53768) | Zip 18 | Near Tower Line Rd | 3 |
| [53770](https://lookup.usegis.org/#15-53770) | Zip 20 | Along Tejon Hwy and Mountain View Rd | 6 |
