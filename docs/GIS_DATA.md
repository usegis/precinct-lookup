# GIS data by county

Each California county's precinct and address sources are below, grouped by how its street ranges are built.
Most counties publish current precincts and addresses themselves, and the state's
[Statewide Database](https://statewidedatabase.org/) (SWDB) posts every county's precincts after each election.
[Sources](SOURCES.md) explains the approach, and the
[one-page report](https://usegis.org/reports/public-gis-data.pdf) summarizes every county.

In the tables, Layer marks a live map layer, which stays as current as the county keeps it. Download marks a
file the county posts for download, and Request marks one it sends on request. SWDB and Census TIGER mark a
stand-in that is not the county's own. LIVE means the county keeps the layer current, and a date says how old
the data is. Each county links to its precincts, with registered voters from SWDB. The state's geoportal keeps
a [list of every county's GIS portal](https://gis.data.ca.gov/pages/local-gov#countygov).

## Street data

Each address with its precinct. The county publishes the house number, street, zipcode and precinct from its
election or GIS system, so the lookup gives the county's own answer. This is extremely accurate.

| County | Streets | Addresses | Precincts |
| --- | --- | --- | --- |
| [El Dorado](counties/EL_DORADO.md) 192K | Request, 11/26 | [Download, 11/26](https://services.arcgis.com/UHg8l1wC48WQyDSO/arcgis/rest/services/Parcels/FeatureServer/1) | [Layer, LIVE](https://services.arcgis.com/UHg8l1wC48WQyDSO/arcgis/rest/services/Precincts/FeatureServer/0) |
| [Inyo](counties/INYO.md) 18K | [Layer, LIVE](https://gis.inyo.gov/server/rest/services/AttributedAddresses/FeatureServer/0)† | [Layer, LIVE](https://gis.inyo.gov/server/rest/services/AddressPoints/FeatureServer/0)† | [Layer, LIVE](https://gis.inyo.gov/server/rest/services/Election_Precincts/FeatureServer/1)† |
| [Monterey](counties/MONTEREY.md) 434K | [Download, 8/26](https://www.countyofmonterey.gov/government/departments-a-h/elections/candidates/voter-data-and-gis-shape-files/) | [Layer, LIVE](https://maps.co.monterey.ca.us/server/rest/services/Locations/Addresses/FeatureServer/0) | [Download, 8/26](https://www.countyofmonterey.gov/government/departments-a-h/elections/candidates/voter-data-and-gis-shape-files/) |
| [Plumas](counties/PLUMAS.md) 19K | Request, 12/26 | [Download, 7/26](https://plumascounty.us/DocumentCenter/View/8506) | Request, 2/26 |
| [San Benito](counties/SAN_BENITO.md) 70K | [Layer, LIVE](https://services2.arcgis.com/NjMFCzThTMQy3AJa/arcgis/rest/services/ArcOnline_Addresses/FeatureServer/0) | [Layer, LIVE](https://services2.arcgis.com/NjMFCzThTMQy3AJa/arcgis/rest/services/ArcOnline_Addresses/FeatureServer/0) | [Layer, LIVE](https://services2.arcgis.com/NjMFCzThTMQy3AJa/arcgis/rest/services/San_Benito_County_Base_Precincts_2026/FeatureServer/2) |
| [San Francisco](counties/SAN_FRANCISCO.md) 826K | [Download, 10/26](https://sfelections.org/tools/election_data/datasets.php) | [Download, daily](https://data.sfgov.org/Geographic-Locations-and-Boundaries/San-Francisco-Addresses-with-Units-Enterprise-Addr/ramy-di5m) | [Download, 12/25](https://sfelections.org/tools/election_data/datasets.php) |
| [San Mateo](counties/SAN_MATEO.md) 744K | Request, 11/26 | [Layer, LIVE](https://gis.smcgov.org/maps25/rest/services/PLANNING/PLN_LAYERS_DMZ/MapServer/33) | [Layer, LIVE](https://gis.smcgov.org/maps25/rest/services/ACRE/ACRE_GIS/MapServer/0) |
| [Santa Cruz](counties/SANTA_CRUZ.md) 259K | Request, 12/26 | [Layer, LIVE](https://services1.arcgis.com/jJfZghspGKh8J9Jm/arcgis/rest/services/Address_Point/FeatureServer/1) | [Layer, LIVE](https://services1.arcgis.com/jJfZghspGKh8J9Jm/arcgis/rest/services/Precincts/FeatureServer/4) |
| [Siskiyou](counties/SISKIYOU.md) 42K | Request, 12/26 | [Layer, LIVE](https://services3.arcgis.com/JmPiYilyU1x5zuxM/arcgis/rest/services/Siskiyou_County_Public_Address_Points/FeatureServer/0) | [Layer, LIVE](https://services3.arcgis.com/JmPiYilyU1x5zuxM/arcgis/rest/services/ElectionPrecincts2022/FeatureServer/108)\* |
| [Tehama](counties/TEHAMA.md) 65K | [Layer, 9/25](https://services2.arcgis.com/3iNbxbY9zhyxPvde/arcgis/rest/services/Tehama_Voter_Registration_Precincts_2025_UMWjJf/FeatureServer/0) | [Download, 2026](https://services2.arcgis.com/3iNbxbY9zhyxPvde/arcgis/rest/services/Tehama_County_Parcels_Public_2025_11_04/FeatureServer/0) | [Layer, 2025](https://services2.arcgis.com/3iNbxbY9zhyxPvde/arcgis/rest/services/Precinct_Blocks_2025_By_Registered_Voters/FeatureServer/0) |

## Address points

Each address with its location, placed on a precinct map. The county publishes the address points and its precinct
map; otherwise a (possibly out-of-date) SWDB map is used. This is very accurate.

| County | Addresses | Precincts |
| --- | --- | --- |
| [Alameda](counties/ALAMEDA.md) 1.6M | [Layer, LIVE](https://services5.arcgis.com/ROBnTHSNjoZ2Wm1P/ArcGIS/rest/services/Address_Points/FeatureServer/0) | [Layer, LIVE](https://services5.arcgis.com/ROBnTHSNjoZ2Wm1P/ArcGIS/rest/services/Voter_Precincts/FeatureServer/0) |
| [Amador](counties/AMADOR.md) 42K | [Layer, LIVE](https://services9.arcgis.com/Z65sx307Hunxj6eq/arcgis/rest/services/Address_Points/FeatureServer/0) | [Layer, LIVE](https://services9.arcgis.com/Z65sx307Hunxj6eq/arcgis/rest/services/Elections/FeatureServer/3) |
| [Butte](counties/BUTTE.md) 209K | [Layer, 2024](https://gisportal.buttecounty.net/arcgis/rest/services/Addresses_with_Supervisor/FeatureServer/0) | [Layer, LIVE](https://services.arcgis.com/3t3QfTXFRFX44zo8/arcgis/rest/services/Election_Precincts_BCD/FeatureServer/0) |
| [Calaveras](counties/CALAVERAS.md) 47K | [Layer, LIVE](https://gisportal.calaverascounty.gov/server/rest/services/Hosted/ADDRESSING_POINTS_PUBLIC/FeatureServer/0) | [Layer, LIVE](https://gisportal.calaverascounty.gov/server/rest/services/Hosted/ELECTIONS_PRECINCTS_PUBLIC/FeatureServer/2) |
| [Contra Costa](counties/CONTRA_COSTA.md) 1.2M | [Download, 10/25](https://gis.cccounty.us/Downloads/General%20County%20Data/CCC_DOIT_AddressData.zip) | [Layer, LIVE](https://services3.arcgis.com/42Dx6OWonqK9LoEE/arcgis/rest/services/Precinct_Boundary/FeatureServer/0) |
| [Fresno](counties/FRESNO.md) 1.0M | [Layer, LIVE](https://services3.arcgis.com/ibgDyuD2DLBge82s/arcgis/rest/services/REGIONAL_ADDRESS_VW/FeatureServer/1) | [Layer, LIVE](https://services3.arcgis.com/ibgDyuD2DLBge82s/arcgis/rest/services/ELECTIONS_PRECINCT_VW/FeatureServer/15) |
| [Kern](counties/KERN.md) 927K | [Layer, LIVE](https://gis.bakersfieldcity.us/webmaps/rest/services/General/Addresses/MapServer/0)\* | [Layer, LIVE](https://services5.arcgis.com/Y8jwjGUWbRjuqpG5/arcgis/rest/services/Precinct_Boundaries_gdb/FeatureServer/0) |
| [Kings](counties/KINGS.md) 154K | [Layer, LIVE](https://services3.arcgis.com/24gLq1DBBzDfd0cZ/arcgis/rest/services/Elections_Address/FeatureServer/0) | Request, 12/26 |
| [Los Angeles](counties/LOS_ANGELES.md) 9.7M | [Layer, LIVE](https://services.arcgis.com/RmCCgQtiZLDCtblq/ArcGIS/rest/services/eGIS_Addressing_ADDRESS_POINTSv2/FeatureServer/0) | [Layer, LIVE](https://services.arcgis.com/RmCCgQtiZLDCtblq/ArcGIS/rest/services/Registrar_Recorder_Precincts/FeatureServer/0) |
| [Madera](counties/MADERA.md) 168K | [Layer, LIVE](https://gis.maderacounty.com/server/rest/services/Election_Information/Election/FeatureServer/0)† | [Layer, LIVE](https://gis.maderacounty.com/server/rest/services/Election_Information/Election/FeatureServer/6)† |
| [Marin](counties/MARIN.md) 254K | [Layer, LIVE](https://services6.arcgis.com/T8eS7sop5hLmgRRH/arcgis/rest/services/SITUS_ADDRESS_POINT/FeatureServer/0) | [Layer, LIVE](https://services6.arcgis.com/T8eS7sop5hLmgRRH/arcgis/rest/services/Subprecincts/FeatureServer/7) |
| [Mariposa](counties/MARIPOSA.md) 17K | [Layer, LIVE](https://services2.arcgis.com/wEula7SYiezXcdRv/arcgis/rest/services/Mariposa_County_Current_Site_Addresses_and_Entrance_Points_view/FeatureServer/0) | [Layer, LIVE](https://services2.arcgis.com/wEula7SYiezXcdRv/arcgis/rest/services/Voting_Precincts_2021_public_view/FeatureServer/15) |
| [Mendocino](counties/MENDOCINO.md) 88K | Request, 11/26 | [Layer, LIVE](https://services5.arcgis.com/8y4r60VTvWj2wnDH/arcgis/rest/services/Voter_Precincts_2026_view/FeatureServer/0) |
| [Merced](counties/MERCED.md) 297K | [Layer, LIVE](https://gis.countyofmerced.com/server/rest/services/Site_Address_Points/FeatureServer/0) | [Layer, LIVE](https://gis.countyofmerced.com/server/rest/services/Hosted/Precincts_2026/FeatureServer/0) |
| [Mono](counties/MONO.md) 13K | [Layer, LIVE](https://gis.mono.ca.gov/webgis/rest/services/OpenData/e911/MapServer/2) | [Layer, LIVE](https://gis.mono.ca.gov/webgis/rest/services/OpenData/Districts/MapServer/22) |
| [Napa](counties/NAPA.md) 133K | [Layer, LIVE](https://services1.arcgis.com/Ko5rxt00spOfjMqj/arcgis/rest/services/Addresses_Public/FeatureServer/0) | [Layer, LIVE](https://gis.napacounty.gov/arcgis/rest/services/Hosted/Precincts_2022/FeatureServer/8) |
| [Orange](counties/ORANGE.md) 3.1M | [Layer, LIVE](https://services7.arcgis.com/vhU7TaevMOAtV9Qd/arcgis/rest/services/OC_Addresses_20260811/FeatureServer/0) | [Download, 8/26](https://ocvote.gov/maps) |
| [Placer](counties/PLACER.md) 442K | [Layer, LIVE](https://services3.arcgis.com/KkgpUIloCxkczPwY/arcgis/rest/services/Placer_County_Address_Points/FeatureServer/0) | Request, 9/26 |
| [Riverside](counties/RIVERSIDE.md) 2.5M | [Layer, LIVE](https://gis.countyofriverside.us/arcgis_mapping/rest/services/OpenData/General/MapServer/10) | [Layer, 6/26](https://services1.arcgis.com/pWmBUdSlVpXStHU6/arcgis/rest/services/Regular_Precincts_from_Feb_2/FeatureServer/0) |
| [Sacramento](counties/SACRAMENTO.md) 1.6M | [Layer, LIVE](https://services1.arcgis.com/5NARefyPVtAeuJPU/ArcGIS/rest/services/Address/FeatureServer/0) | [Layer, LIVE](https://services1.arcgis.com/5NARefyPVtAeuJPU/ArcGIS/rest/services/VoterRegistrationPrecincts/FeatureServer/2) |
| [San Bernardino](counties/SAN_BERNARDINO.md) 2.2M | [Layer, LIVE](https://maps.sbcounty.gov/gis/rest/services/AddressDataManagement/SBC_Site_Addresses/FeatureServer/0) | [Layer, LIVE](https://services.arcgis.com/aA3snZwJfFkVyDuP/ArcGIS/rest/services/ROV_Precincts/FeatureServer/0) |
| [San Diego](counties/SAN_DIEGO.md) 3.3M | [Layer, LIVE](https://geo.sandag.org/server/rest/services/Hosted/Address_Points/FeatureServer/0) | [Layer, LIVE](https://geo.sandag.org/server/rest/services/Hosted/Voter_Home_Precinct_2026_08_03/FeatureServer/0) |
| [San Joaquin](counties/SAN_JOAQUIN.md) 824K | [Download, 11/26](https://www.arcgis.com/home/item.html?id=03f97b03d2614a6b8505dd16962a0922)\* | [Layer, LIVE](https://services2.arcgis.com/GQhSReJEO6f7tsvy/arcgis/rest/services/Precincts_24G_JV/FeatureServer/16) |
| [San Luis Obispo](counties/SAN_LUIS_OBISPO.md) 282K | [Layer, LIVE](https://gis.slocounty.ca.gov/arcgis/rest/services/Public/opendata/MapServer/0)† | [Layer, LIVE](https://gis.slocounty.ca.gov/arcgis/rest/services/Public/opendata/MapServer/94)† |
| [Santa Barbara](counties/SANTA_BARBARA.md) 442K | [Layer, LIVE](https://services.arcgis.com/KkJhFbLnXVqahKz2/arcgis/rest/services/Address_Points/FeatureServer/0) | [Download, 10/26](https://www.countyofsb.org/acr-elections-maps) |
| [Santa Clara](counties/SANTA_CLARA.md) 1.9M | [Layer, 2020](https://maps.santaclaracounty.gov/server/rest/services/opendata/SCCGISHUB/MapServer/8)†\* | Request, 11/26 |
| [Shasta](counties/SHASTA.md) 182K | [Layer, LIVE](https://gis.shastacounty.gov/arcgis/rest/services/OpenData/Address_Points/FeatureServer/1) | [Layer, LIVE](https://gis.shastacounty.gov/arcgis/rest/services/Internet/November_2026_General_Election/FeatureServer/8) |
| [Sierra](counties/SIERRA.md) 3.1K | Request, 11/26 | Request, 1/22 |
| [Solano](counties/SOLANO.md) 455K | [Layer, LIVE](https://services2.arcgis.com/SCn6czzcqKAFwdGU/arcgis/rest/services/Address_Points/FeatureServer/0) | [Layer, LIVE](https://services8.arcgis.com/yZMpWjUY470LlO5I/arcgis/rest/services/current_election_precincts/FeatureServer/0) |
| [Sonoma](counties/SONOMA.md) 486K | [Layer, LIVE](https://socogis.sonomacounty.ca.gov/map/rest/services/BASEPublic/Addresses_Public/MapServer/0) | [Layer, LIVE](https://socogis.sonomacounty.ca.gov/map/rest/services/rovpublic/Precincts/FeatureServer/0) |
| [Stanislaus](counties/STANISLAUS.md) 558K | [Layer, LIVE](https://services.arcgis.com/EeYBJFxLdUojipYa/arcgis/rest/services/Addresses_AGOL/FeatureServer/0) | Request, 7/26 |
| [Sutter](counties/SUTTER.md) 99K | [Layer, LIVE](https://services6.arcgis.com/rHMUPKWdiOvdGXkw/arcgis/rest/services/Address_Points/FeatureServer/0) | [Layer, LIVE](https://services6.arcgis.com/rHMUPKWdiOvdGXkw/arcgis/rest/services/Elections_Precincts/FeatureServer/0) |
| [Trinity](counties/TRINITY.md) 16K | [Layer, LIVE](https://services2.arcgis.com/32siQkg0O6da8zFF/arcgis/rest/services/Address_Locations/FeatureServer/0) | Request, 10/24 |
| [Tulare](counties/TULARE.md) 485K | [Layer, LIVE](https://services2.arcgis.com/bYBANhmQGwSSLC0l/ArcGIS/rest/services/SiteStructureAddressPoints/FeatureServer/0) | Request, 10/26 |
| [Ventura](counties/VENTURA.md) 831K | [Layer, LIVE](https://maps.ventura.org/arcgis/rest/services/DataDownloads/Address/FeatureServer/0) | [Layer, LIVE](https://maps.ventura.org/arcgis/rest/services/DataDownloads/Political/MapServer/1) |
| [Yolo](counties/YOLO.md) 224K | [Layer, LIVE](https://gis.yolocounty.gov/ext/rest/services/Public/Addresses/FeatureServer/0) | [Layer, LIVE](https://gis.yolocounty.gov/ext/rest/services/Public/Elections___Public/FeatureServer/3) |
| [Yuba](counties/YUBA.md) 89K | [Layer, LIVE](https://gis.yuba.org/arcgis/rest/services/Addressing/Addressing_public/FeatureServer/0) | Request, 8/26 |

## Parcels

Each parcel with a site address, its middle placed on a precinct map. The county publishes the parcels and its
precinct map; otherwise a (possibly out-of-date) SWDB map is used. A parcel has one address however many homes it
holds, and on a large lot its middle can sit in another precinct. This is mostly accurate. Until a
county's site addresses are available, Census TIGER's ranges of possible house numbers stand in, which is less
reliable, especially in rural areas.

| County | Parcels | Precincts |
| --- | --- | --- |
| [Alpine](counties/ALPINE.md) 1.0K | [Layer, 2025](https://services1.arcgis.com/9z9tEfqo0TExR9C8/arcgis/rest/services/AlpineCountyParcels_Viewer/FeatureServer/0) | [SWDB, 6/26](https://statewidedatabase.org/pub/data/P26/c003/?P=mprec*) |
| [Colusa](counties/COLUSA.md) 22K | [Layer, 2026](https://services5.arcgis.com/RHVBVx0fVmUtvfJV/arcgis/rest/services/Colusa_County_Tax_Parcels/FeatureServer/0) | Request, 12/22 |
| [Del Norte](counties/DEL_NORTE.md) 26K | [Layer, 2026](https://services3.arcgis.com/IkUDY1vRIUWiVvcz/arcgis/rest/services/Parcels_20241125/FeatureServer/0) | [Layer, LIVE](https://services3.arcgis.com/IkUDY1vRIUWiVvcz/arcgis/rest/services/Precincts2021/FeatureServer/0) |
| [Glenn](counties/GLENN.md) 28K | [Layer, 2023](https://services3.arcgis.com/GUHJKBhKMcD5JjTe/arcgis/rest/services/Zoning_Finder/FeatureServer/0) | [Layer, LIVE](https://services3.arcgis.com/GUHJKBhKMcD5JjTe/arcgis/rest/services/Precincts_2_19_26/FeatureServer/0) |
| [Humboldt](counties/HUMBOLDT.md) 132K | [Download, 10/26](https://humboldtgov.org/276/GIS-Data-Download) | [Layer, LIVE](https://cty-gis-web.co.humboldt.ca.us/server/rest/services/Web/Jurisdiction_Boundaries_Public/MapServer/18)\* |
| [Imperial](counties/IMPERIAL.md) 181K | [Layer, 2023](https://services7.arcgis.com/RomaVqqozKczDNgd/arcgis/rest/services/Parcels_Oct_2023/FeatureServer/0) | [Layer, LIVE](https://services7.arcgis.com/RomaVqqozKczDNgd/arcgis/rest/services/ElectionGeography_public_15dd531d79d148a29be12ba72c150cc2/FeatureServer/1) |
| [Lake](counties/LAKE.md) 68K | [Layer, 2026](https://gis.lakecountyca.gov/server/rest/services/Parcels/MapServer/0) | [Layer, LIVE](https://gis.lakecountyca.gov/server/rest/services/Districts/Districts/MapServer/1) |
| [Lassen](counties/LASSEN.md) 28K | [Census TIGER, 2026](https://www2.census.gov/geo/tiger/TIGER2026/ADDRFEAT/?P=*_06035_*) | [SWDB, 6/26](https://statewidedatabase.org/pub/data/P26/c035/?P=mprec*) |
| [Modoc](counties/MODOC.md) 8.4K | Request, 2010 | [Layer, LIVE](https://services6.arcgis.com/MIuDOWgDqUpHjCEg/arcgis/rest/services/Voting_Precincts___10_14_25_WFL1/FeatureServer/13) |
| [Nevada](counties/NEVADA.md) 102K | [Layer, 2026](https://maps.nevadacountyca.gov/arcgis/rest/services/web_public/Open_Data_Layers_Nevada_County/FeatureServer/100) | [Layer, LIVE](https://services1.arcgis.com/UvqJJ6GFv4u5BZQj/arcgis/rest/services/Voter_Precincts_PUBLIC/FeatureServer/0) |
| [Tuolumne](counties/TUOLUMNE.md) 53K | [Layer, 2026](https://services3.arcgis.com/afQpMaliVrwHS7Ud/arcgis/rest/services/Parcels_WithSiteAddress/FeatureServer/2) | [Download, 9/22](https://www.tuolumnecounty.ca.gov/526/File-Access-List) |

\* Several sources were used; the county's page has the details.\
† Public GIS layer may reject web browsers.
