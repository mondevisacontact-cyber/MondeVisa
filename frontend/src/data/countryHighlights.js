// Landmark summaries are concise orientation, not official travel advice.
// The source field links to an official tourism, attraction or UNESCO source.
const content = {
DE: [
['Brandenburg Gate','Neoclassical landmark','Berlin’s former city gate stands at Pariser Platz and is now a familiar symbol of the German capital.','https://www.visitberlin.de/en/brandenburg-gate'],
['Neuschwanstein Castle','Castle','Set in the Bavarian Alps near Füssen, Neuschwanstein is known for its hilltop setting and distinctive castle silhouette.','https://www.neuschwanstein.de/englisch/tourist/'],
['Cologne Cathedral','Gothic cathedral','The twin-spired cathedral beside Cologne’s central station is a defining feature of the city skyline.','https://www.koelner-dom.de/en'],
['Berlin Museum Island','Museum complex','This UNESCO-listed island in the Spree brings together five museum buildings in Berlin’s historic centre.','https://whc.unesco.org/en/list/896/'],
],
FR: [
['Eiffel Tower','Landmark','The iron tower rises above the Champ de Mars and offers an unmistakable view across Paris.','https://www.toureiffel.paris/en'],
['Louvre Museum','Art museum','The Louvre occupies a former royal palace in central Paris and houses collections spanning many periods and regions.','https://www.louvre.fr/en'],
['Palace of Versailles','Palace and gardens','The palace and its formal gardens form a large historic estate west of Paris.','https://en.chateauversailles.fr/'],
['Mont Saint-Michel','Tidal island and abbey','This island commune in Normandy is crowned by an abbey and connected to the mainland by a causeway.','https://www.ot-montsaintmichel.com/en/'],
],
IT: [
['Colosseum','Ancient amphitheatre','Rome’s ancient amphitheatre sits within the archaeological area that also includes the Forum and Palatine Hill.','https://colosseo.it/en/area/the-colosseum/'],
['Venice Grand Canal','Canal and cityscape','The Grand Canal curves through Venice, with palaces and historic buildings lining its main waterway.','https://www.italia.it/en/veneto/venice/guide-history-facts'],
['Leaning Tower of Pisa','Historic bell tower','The freestanding bell tower is part of Piazza del Duomo, alongside Pisa’s cathedral and baptistery.','https://www.opapisa.it/en/'],
['Florence Cathedral','Cathedral','Florence Cathedral is recognised by its large tiled dome, which dominates views across the historic centre.','https://duomo.firenze.it/en/40/dome'],
],
ES: [
['Sagrada Família','Basilica','Antoni Gaudí’s still-in-progress basilica is known for its sculpted façades and highly detailed interior.','https://sagradafamilia.org/en/'],
['Alhambra','Palace and fortress complex','Granada’s Alhambra combines palaces, courtyards and defensive structures on a hill above the city.','https://www.alhambra-patronato.es/en/'],
['Park Güell','Park and architectural site','Gaudí’s hilltop park in Barcelona brings together landscaped paths, architectural features and city viewpoints.','https://parkguell.barcelona/en'],
['Plaza de España','Civic square','Seville’s semicircular plaza sits beside María Luisa Park and is crossed by a canal with bridges.','https://www.spain.info/en/destination/seville/'],
],
NL: [
['Amsterdam Canal Belt','Historic canal district','The concentric canals and canal houses form a distinctive part of Amsterdam’s historic centre.','https://whc.unesco.org/en/list/1349/'],
['Rijksmuseum','Art museum','Amsterdam’s national museum presents Dutch art and history in a purpose-built building on Museumplein.','https://www.rijksmuseum.nl/en'],
['Keukenhof Gardens','Garden','This landscaped garden near Lisse is known for seasonal displays of flowers, including spring bulbs.','https://keukenhof.nl/en/'],
['Kinderdijk Windmills','Water-management landscape','The windmills and pumping works at Kinderdijk illustrate how water was managed in the low-lying Alblasserwaard.','https://www.kinderdijk.com/'],
],
PT: [
['Belém Tower','Fortification','The riverside tower in Lisbon was built as part of the city’s historic defensive system at the Tagus estuary.','https://www.visitportugal.com/en/content/world-heritage'],
['Pena Palace','Romantic palace','Set above Sintra, Pena Palace stands out for its coloured façades and hilltop position.','https://www.parquesdesintra.pt/en/parks-monuments/park-and-national-palace-of-pena/'],
['Douro Valley','River and wine landscape','Terraced slopes follow the Douro River through a region associated with vineyards and wine production.','https://www.visitportugal.com/en/content/world-heritage'],
['Benagil Sea Cave','Coastal cave','The sea cave near Carvoeiro is recognised by its opening in the roof and is approached from the water.','https://www.visitportugal.com/en/content/praia-de-benagil'],
],
CH: [
['The Matterhorn','Mountain','The sharply pointed Matterhorn rises above Zermatt on the Swiss-Italian border.','https://www.myswitzerland.com/en/destinations/the-matterhorn/'],
['Lake Geneva','Lake','Lake Geneva stretches between Switzerland and France, with waterfront towns and the Alps around its shores.','https://www.myswitzerland.com/en/destinations/lake-geneva/'],
['Jungfraujoch','Alpine mountain pass','Jungfraujoch is a high-altitude saddle in the Bernese Alps reached by rail from the Jungfrau region.','https://www.myswitzerland.com/en-in/destinations/jungfraujoch/'],
['Chapel Bridge','Covered bridge','Lucerne’s wooden covered bridge crosses the Reuss River and is associated with an adjoining water tower.','https://www.luzern.com/en/'],
],
PL: [
['Wawel Castle','Castle and museum','The castle complex stands on Wawel Hill beside Kraków’s Old Town and the Vistula River.','https://wawel.krakow.pl/en'],
['Wieliczka Salt Mine','Historic mine','The underground mine near Kraków contains excavated chambers, salt sculptures and a subterranean chapel.','https://www.wieliczka-saltmine.com/'],
['Warsaw Old Town','Historic district','Warsaw’s Old Town centres on the Market Square and has been rebuilt following extensive wartime damage.','https://whc.unesco.org/en/list/30/'],
['Auschwitz-Birkenau Memorial','Memorial and museum','The former German Nazi concentration and extermination camp is preserved as a memorial and museum.','https://www.auschwitz.org/en/'],
],
SE: [
['Gamla Stan','Historic district','Stockholm’s Old Town occupies the central island and is characterised by narrow streets and historic squares.','https://www.visitstockholm.com/see-do/attractions/gamla-stan/'],
['Vasa Museum','Museum','The museum in Stockholm is built around the preserved 17th-century warship Vasa.','https://www.vasamuseet.se/en'],
['Northern Lights in Abisko','Natural phenomenon','Abisko in Swedish Lapland is a place visitors seek out to observe aurora displays when conditions allow.','https://www.swedishtouristassociation.com/facilities/stf-abisko-turiststation/'],
['Drottningholm Palace','Royal residence','The palace and landscaped grounds on Lovön form a royal residence and UNESCO World Heritage property.','https://www.kungligaslotten.se/english/royal-palaces-and-sites/drottningholm-palace.html'],
],
NO: [
['Geirangerfjord','Fjord','This branch of the Storfjord is known for steep mountain sides, waterfalls and small settlements along the water.','https://www.fjordnorway.com/en/attractions/geirangerfjord'],
['Bryggen Wharf','Historic waterfront','Bryggen’s closely packed wooden buildings face Bergen’s harbour and recall the city’s trading history.','https://whc.unesco.org/en/list/59/'],
['Lofoten Islands','Archipelago','Lofoten is an Arctic archipelago of fishing villages, mountain peaks and sheltered coastal waters.','https://www.visitnorway.com/places-to-go/northern-norway/the-lofoten-islands/'],
['Preikestolen','Cliff viewpoint','The flat-topped cliff above Lysefjord is reached by a marked hiking route.','https://www.visitnorway.com/places-to-go/fjord-norway/ryfylke/listings-ryfylke/preikestolen/'],
],
FI: [
['Helsinki Cathedral','Cathedral','The white neoclassical cathedral overlooks Senate Square in central Helsinki.','https://www.myhelsinki.fi/see-and-do/sights/helsinki-cathedral/'],
['Suomenlinna','Sea fortress','Built across several islands off Helsinki, Suomenlinna is a historic sea fortress and inhabited district.','https://whc.unesco.org/en/list/583/'],
['Santa Claus Village','Visitor attraction','The village in Rovaniemi is a visitor site associated with Santa Claus and the Arctic Circle.','https://santaclausvillage.info/'],
['Northern Lights in Lapland','Natural phenomenon','Finland’s northern Lapland is among the regions where aurora may be seen under suitable dark skies and weather.','https://www.visitfinland.com/en/articles/northern-lights-in-finland/'],
],
AT: [
['Schönbrunn Palace','Palace and gardens','The former Habsburg summer residence in Vienna includes a palace, formal gardens and parkland.','https://www.schoenbrunn.at/en/'],
['Hallstatt','Lakeside village','Hallstatt sits between the Hallstätter See and steep mountain slopes in Austria’s Salzkammergut region.','https://whc.unesco.org/en/list/806/'],
['St. Stephen’s Cathedral','Cathedral','Vienna’s cathedral stands in the city centre and is recognised by its patterned roof and south tower.','https://www.stephanskirche.at/'],
['Hohensalzburg Fortress','Fortress','The fortress occupies a hill above Salzburg’s old town and overlooks the city and surrounding mountains.','https://www.salzburg-burgen.at/en/hohensalzburg-castle/'],
],
JP: [
['Fushimi Inari Shrine','Shinto shrine','The Kyoto shrine is known for its pathways lined with vermilion torii gates on Mount Inari.','https://inari.jp/en/'],
['Mount Fuji','Volcano','Japan’s highest mountain is a volcanic peak visible from several surrounding lakes and towns when weather permits.','https://www.japan.travel/en/fuji-guide/'],
['Tokyo’s Sensō-ji Temple','Buddhist temple','Sensō-ji in Asakusa is approached through the Kaminarimon gate and a traditional shopping street.','https://www.senso-ji.jp/english/'],
['Arashiyama Bamboo Grove','Bamboo pathway','The walking path through tall bamboo is in Kyoto’s Arashiyama district near the Ōi River.','https://kyoto.travel/en/see-and-do/arashiyama.html'],
],
KR: [
['Gyeongbokgung Palace','Royal palace','The main palace of Seoul’s Joseon-era royal complex sits north of the city centre.','https://www.royalpalace.go.kr/ENG/'],
['N Seoul Tower','Observation tower','The tower on Namsan is a Seoul landmark with elevated views over the surrounding city.','https://www.nseoultower.co.kr/eng/'],
['Jeju Island','Volcanic island','Jeju is a volcanic island with lava formations, coastal scenery and the Hallasan mountain area.','https://whc.unesco.org/en/list/1264/'],
['Bukchon Hanok Village','Historic neighbourhood','Bukchon is a Seoul neighbourhood where traditional Korean houses sit among modern city streets.','https://english.visitseoul.net/attractions/Bukchon-Hanok-Village_/36'],
],
SG: [
['Gardens by the Bay','Urban garden','The waterfront garden features conservatories, landscaped areas and the illuminated Supertree structures.','https://www.gardensbythebay.com.sg/'],
['Marina Bay Sands','Hotel and entertainment complex','The Marina Bay development is recognisable by three towers joined by a rooftop structure.','https://www.visitsingapore.com/see-do-singapore/architecture/modern/marina-bay-sands/'],
['Sentosa Island','Leisure island','Sentosa is a resort island linked to Singapore’s main island by road, cable car and pedestrian routes.','https://www.sentosa.com.sg/en/'],
['Singapore Botanic Gardens','Botanic garden','The UNESCO-listed garden includes historic landscaped grounds and the National Orchid Garden.','https://whc.unesco.org/en/list/1483/'],
],
MY: [
['Petronas Twin Towers','Landmark towers','The twin towers rise above Kuala Lumpur’s city centre and are connected by a skybridge.','https://www.petronastwintowers.com.my/'],
['Batu Caves','Cave and temple complex','The limestone caves north of Kuala Lumpur are reached by a long staircase leading to the main cave entrance.','https://www.malaysia.travel/explore/batu-caves'],
['George Town, Penang','Historic city','George Town’s historic centre reflects a mix of architecture and communities shaped by its port-city past.','https://whc.unesco.org/en/list/1223/'],
['Mount Kinabalu','Mountain','Mount Kinabalu is the high point of Sabah and is protected within Kinabalu Park.','https://whc.unesco.org/en/list/1012/'],
],
TH: [
['Wat Arun','Buddhist temple','Wat Arun stands on the Chao Phraya River in Bangkok and is recognised by its decorated central prang.','https://www.tourismthailand.org/Attraction/wat-arun'],
['Grand Palace, Bangkok','Palace complex','The Grand Palace complex in Bangkok includes royal buildings and the Temple of the Emerald Buddha.','https://www.royalgrandpalace.th/en/home'],
['Phi Phi Islands','Island group','The Phi Phi islands in Krabi province are known for limestone cliffs and bays in the Andaman Sea.','https://www.tourismthailand.org/Destinations/Provinces/Krabi/351'],
['Chiang Mai Old City','Historic district','The old city is enclosed by remnants of walls and moat, with temples and markets within its historic grid.','https://www.tourismthailand.org/Destinations/Provinces/Chiang-Mai/101'],
],
AE: [
['Burj Khalifa','Skyscraper','The tower dominates Downtown Dubai and has public observation areas above the city.','https://www.burjkhalifa.ae/en/'],
['Sheikh Zayed Grand Mosque','Mosque','The Abu Dhabi mosque is a large religious complex known for its white stone exterior and extensive prayer hall.','https://www.szgmc.gov.ae/en/'],
['Dubai Creek','Historic waterway','The creek divides historic Bur Dubai and Deira and remains a central feature of the city’s older districts.','https://www.visitdubai.com/en/places-to-visit/dubai-creek'],
['Louvre Abu Dhabi','Art museum','The museum on Saadiyat Island presents works and exhibitions beneath a large geometric dome.','https://www.louvreabudhabi.ae/'],
],
SA: [
['AlUla','Historic and natural region','AlUla combines desert landscapes, oasis settlements and archaeological places in north-western Saudi Arabia.','https://www.experiencealula.com/en'],
['Hegra','Archaeological site','Hegra contains Nabataean tombs cut into sandstone outcrops and is Saudi Arabia’s first UNESCO World Heritage Site.','https://whc.unesco.org/en/list/1293/'],
['Edge of the World','Cliff escarpment','The name refers to a high escarpment near Riyadh where the plateau drops toward a broad desert plain.','https://www.visitsaudi.com/en/see-do/destinations/riyadh/edge-of-the-world'],
['Historic Jeddah','Historic district','Historic Jeddah’s old town is known for coral-stone houses and carved wooden rawashin balconies.','https://whc.unesco.org/en/list/1361/'],
],
US: [
['Statue of Liberty','Monument','The statue stands on Liberty Island in New York Harbor and is reached by ferry.','https://www.nps.gov/stli/index.htm'],
['Grand Canyon','National park landscape','The Colorado River runs through the canyon, whose exposed rock layers form its distinctive cliffs and plateaus.','https://www.nps.gov/grca/index.htm'],
['Golden Gate Bridge','Suspension bridge','The bridge spans the Golden Gate strait between San Francisco and Marin County.','https://www.goldengate.org/'],
['Yellowstone National Park','National park','Yellowstone protects a large geothermal area with geysers, hot springs, forests and wildlife habitat.','https://www.nps.gov/yell/index.htm'],
],
CA: [
['Lake Louise','Glacial lake','The turquoise lake in Banff National Park sits beneath the surrounding Rocky Mountain peaks.','https://parks.canada.ca/pn-np/ab/banff/activ/experiences/louise'],
['Banff National Park','National park','Canada’s oldest national park protects mountain landscapes, glaciers, forests and alpine lakes in Alberta.','https://parks.canada.ca/pn-np/ab/banff'],
['CN Tower','Observation tower','Toronto’s communications and observation tower is a prominent feature of the city skyline.','https://www.cntower.ca/'],
['Old Québec','Historic district','Québec City’s historic district includes fortified walls and upper and lower town streets.','https://whc.unesco.org/en/list/300/'],
],
MX: [
['Chichén Itzá','Maya archaeological site','The archaeological zone includes El Castillo pyramid and other structures of the ancient Maya city.','https://www.inah.gob.mx/zonas/146-zona-arqueologica-de-chichen-itza'],
['Tulum Ruins','Maya archaeological site','The walled Maya settlement sits on a coastal bluff overlooking the Caribbean Sea.','https://www.inah.gob.mx/zonas/99-zona-arqueologica-de-tulum'],
['Palacio de Bellas Artes','Arts and performance venue','The Mexico City landmark combines a performance hall with murals and art exhibition spaces.','https://inba.gob.mx/recinto/49'],
['Copper Canyon','Canyon region','Barrancas del Cobre is a network of canyons in Chihuahua, traversed by the Chihuahua–Pacific railway.','https://www.visitmexico.com/en/chihuahua/copper-canyon'],
],
GB: [
['Tower Bridge','Bascule bridge','The bridge crosses the Thames near the Tower of London and has two distinctive towers.','https://www.towerbridge.org.uk/'],
['Stonehenge','Prehistoric monument','The stone circle on Salisbury Plain forms part of a wider prehistoric landscape in Wiltshire.','https://www.english-heritage.org.uk/visit/places/stonehenge/'],
['Edinburgh Castle','Castle','The castle occupies an elevated volcanic rock above Edinburgh’s Old Town.','https://www.edinburghcastle.scot/'],
['Lake District','National park','The park in north-west England includes lakes, valleys and mountain fells.','https://www.lakedistrict.gov.uk/'],
],
AU: [
['Sydney Opera House','Performing arts venue','The building stands on Bennelong Point in Sydney Harbour and is recognised by its sail-like roof forms.','https://www.sydneyoperahouse.com/'],
['Great Barrier Reef','Coral reef system','The reef system off Queensland comprises coral reefs, islands and marine habitats.','https://www2.gbrmpa.gov.au/'],
['Uluru','Sandstone monolith','Uluru rises from the surrounding arid landscape within Uluṟu-Kata Tjuṯa National Park.','https://parksaustralia.gov.au/uluru/'],
['Great Ocean Road','Coastal route','The road follows Victoria’s south-west coast past cliffs, beaches and the limestone formations known as the Twelve Apostles.','https://visitgreatoceanroad.org.au/'],
],
NZ: [
['Milford Sound','Fjord','This fiord in Fiordland National Park is bordered by steep peaks and waterfalls.','https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/milford-sound/'],
['Hobbiton Movie Set','Film set attraction','The set near Matamata preserves outdoor locations created for The Lord of the Rings and The Hobbit films.','https://www.hobbitontours.com/'],
['Aoraki / Mount Cook','Mountain and national park','Aoraki / Mount Cook is New Zealand’s highest mountain, within a national park of glaciers and alpine terrain.','https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/'],
['Wai-O-Tapu','Geothermal area','The geothermal park near Rotorua features colourful mineral pools, steaming ground and volcanic formations.','https://www.waiotapu.co.nz/'],
],
ZA: [
['Table Mountain','Mountain','The flat-topped mountain rises above Cape Town and forms part of a protected national park.','https://www.sanparks.org/parks/table-mountain'],
['Kruger National Park','National park','Kruger protects extensive savanna and woodland habitats in north-eastern South Africa.','https://www.sanparks.org/parks/kruger'],
['Robben Island','Historic island','The island near Cape Town is a museum and memorial site associated with South Africa’s political history.','https://www.robben-island.org.za/'],
['Boulders Beach','Coastal reserve','The beach near Simon’s Town is part of a protected area where African penguins can be observed from designated boardwalks.','https://www.sanparks.org/parks/table-mountain/what-to-do/attractions/boulders'],
],
TR: [
['Hagia Sophia','Historic monument','The Istanbul monument has served as a church, mosque and museum in different periods and is currently a mosque.','https://ayasofyaikebircamii.gov.tr/'],
['Cappadocia','Rock landscape','The region is known for volcanic rock formations, cave dwellings and historic settlements in central Türkiye.','https://goturkiye.com/cappadocia'],
['Blue Mosque','Mosque','The Sultan Ahmed Mosque faces Hagia Sophia across a historic square in Istanbul.','https://muze.gen.tr/muze-detay/sultanahmet'],
['Ephesus','Archaeological site','The ancient city includes a theatre, streets and monumental remains near Selçuk in western Türkiye.','https://muze.gov.tr/muze-detay?SectionId=EFY01&DistId=EFY'],
],
IN: [
['Taj Mahal','Mausoleum','The marble mausoleum stands beside the Yamuna River in Agra and is part of a UNESCO World Heritage property.','https://whc.unesco.org/en/list/252/'],
['Jaipur City Palace','Palace complex','The City Palace occupies part of Jaipur’s historic centre and includes courtyards, galleries and royal collections.','https://citypalace.org/'],
['Varanasi Ghats','Riverfront steps','The ghats are stepped riverfronts along the Ganges used for public, religious and everyday activity.','https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi'],
['Kerala Backwaters','Waterway landscape','The backwaters form a connected network of lakes, canals and lagoons along Kerala’s coast.','https://www.keralatourism.org/destination/backwater/'],
],
IE: [
['Cliffs of Moher','Coastal cliffs','The cliffs rise above the Atlantic on County Clare’s west coast and form part of the Burren and Cliffs of Moher UNESCO Global Geopark.','https://www.cliffsofmoher.ie/'],
['Trinity College Dublin','University and historic campus','The central Dublin campus includes historic courtyards and the Old Library, home to the Book of Kells exhibition.','https://www.tcd.ie/visitors/'],
['Rock of Cashel','Medieval ecclesiastical site','This limestone outcrop in County Tipperary holds a group of medieval church buildings and a round tower.','https://www.discoverireland.ie/tipperary/rock-of-cashel'],
['Killarney National Park','National park','The park in County Kerry includes lakes, woodland and mountain scenery near Killarney town.','https://www.nationalparks.ie/killarney/'],
],
GR: [
['Acropolis of Athens','Archaeological site','The rocky citadel above Athens contains the Parthenon and other major ancient monuments.','https://whc.unesco.org/en/list/404/'],
['Santorini Caldera','Volcanic landscape','The crescent-shaped island rim looks across the Aegean to the water-filled volcanic caldera.','https://www.visitgreece.gr/islands/cyclades/santorini/'],
['Meteora Monasteries','Monasteries and rock formations','Monasteries stand on tall sandstone pillars in the Thessaly region of central Greece.','https://whc.unesco.org/en/list/455/'],
['Delphi Archaeological Site','Archaeological site','The sanctuary on Mount Parnassus includes the Temple of Apollo and remains of the ancient religious centre.','https://whc.unesco.org/en/list/393/'],
],
IS: [
['Blue Lagoon','Geothermal spa','The bathing lagoon is a geothermal facility set among lava fields on Iceland’s Reykjanes Peninsula.','https://www.bluelagoon.com/'],
['Golden Circle','Sightseeing route','The popular route links Þingvellir National Park, the Geysir geothermal area and Gullfoss waterfall.','https://www.visiticeland.com/article/the-golden-circle'],
['Reynisfjara Black Sand Beach','Coastal landscape','The south-coast beach is known for its dark volcanic sand and basalt formations; visitors should heed local safety guidance.','https://www.visiticeland.com/article/reynisfjara-black-sand-beach'],
['Jökulsárlón Glacier Lagoon','Glacial lagoon','Icebergs drift across the lagoon beside Vatnajökull National Park on Iceland’s south-east coast.','https://www.vatnajokulsthjodgardur.is/en/areas/jokulsarlon'],
],
DK: [
['Nyhavn Harbour','Harbour district','The historic Copenhagen harbour is lined with colourful townhouses, cafés and boats.','https://www.visitcopenhagen.com/copenhagen/planning/nyhavn-gdk474735'],
['Tivoli Gardens','Amusement garden','The central Copenhagen attraction combines gardens, rides, restaurants and performance spaces.','https://www.tivoli.dk/en'],
['Kronborg Castle','Renaissance castle','The castle stands at Helsingør beside the Øresund strait and is associated with Shakespeare’s Hamlet.','https://whc.unesco.org/en/list/696/'],
['The Little Mermaid','Public sculpture','The bronze sculpture sits on a rock by Copenhagen’s harbour promenade at Langelinie.','https://www.visitcopenhagen.com/copenhagen/planning/little-mermaid-gdk586951'],
],
BE: [
['Grand Place, Brussels','Historic square','Brussels’ central square is bordered by ornate guild houses and the city’s Gothic town hall.','https://whc.unesco.org/en/list/857/'],
['Bruges Canals','Canal network','The canals wind through Bruges’ historic centre, reflecting its development as a medieval trading city.','https://www.visitbruges.be/en'],
['Atomium','Monument and exhibition venue','Built for Expo 58, the structure represents an enlarged iron-crystal form and contains exhibition spaces.','https://atomium.be/home/Index?lang=en'],
['Ghent’s Gravensteen','Castle','The medieval castle stands in central Ghent and contains a visitor exhibition about its history.','https://historischehuizen.stad.gent/en/castle-counts'],
],
ID: [
['Borobudur Temple','Buddhist temple','The temple in Central Java is arranged in terraces and decorated with relief panels and Buddha images.','https://whc.unesco.org/en/list/592/'],
['Bali’s Uluwatu Temple','Hindu temple','Pura Luhur Uluwatu stands on a steep coastal cliff on Bali’s south-western peninsula.','https://www.indonesia.travel/gb/en/destinations/bali-nusa-tenggara/bali/uluwatu-temple'],
['Komodo National Park','National park','The protected island group is known for Komodo dragons and marine habitats in East Nusa Tenggara.','https://whc.unesco.org/en/list/609/'],
['Mount Bromo','Volcano','Mount Bromo is an active volcano within the Bromo Tengger Semeru National Park in East Java.','https://www.indonesia.travel/gb/en/destinations/java/east-java/bromo-tengger-semeru-national-park'],
],
PH: [
['Palawan’s El Nido','Coastal destination','El Nido is a municipality in northern Palawan with limestone islands, lagoons and coastal scenery.','https://www.tourism.gov.ph/destination/mimaropa/palawan/'],
['Chocolate Hills','Geological landscape','The Bohol landscape contains many grass-covered conical hills that turn brown in the dry season.','https://philippines.travel/destinations/bohol'],
['Banaue Rice Terraces','Terraced landscape','The terraces in Ifugao are part of a wider cultural landscape shaped for wet-rice cultivation.','https://whc.unesco.org/en/list/722/'],
['Intramuros, Manila','Walled historic district','Intramuros is Manila’s historic walled district, with Spanish-era churches, streets and fortifications.','https://intramuros.gov.ph/'],
],
BR: [
['Christ the Redeemer','Monument','The statue of Christ stands atop Corcovado Mountain overlooking Rio de Janeiro.','https://www.tremdocorcovado.rio/'],
['Iguazu Falls','Waterfalls','The falls span the Brazil–Argentina border within protected national park landscapes.','https://whc.unesco.org/en/list/355/'],
['Copacabana Beach','Urban beach','The broad beach and curved promenade line Rio de Janeiro’s Copacabana neighbourhood.','https://visit.rio/en/que_fazer/copacabana/'],
['Amazon Rainforest','Rainforest region','The Amazon is an immense tropical forest and river basin shared by several South American countries.','https://www.gov.br/turismo/pt-br/assuntos/noticias/conheca-a-amazonia-brasileira'],
],
EG: [
['Pyramids of Giza','Ancient monuments','The pyramid complex on the Giza plateau includes the pyramids of Khufu, Khafre and Menkaure.','https://whc.unesco.org/en/list/86/'],
['Karnak Temple','Temple complex','Karnak is a vast complex of temples and monuments on the east bank of the Nile at Luxor.','https://egymonuments.gov.eg/monuments/karnak-temple/'],
['Abu Simbel','Rock-cut temples','The two temples at Abu Simbel were cut into a mountainside in southern Egypt near Lake Nasser.','https://egymonuments.gov.eg/monuments/abu-simbel-temples/'],
['Valley of the Kings','Ancient burial ground','The valley near Luxor contains royal tombs cut into the Theban hills.','https://egymonuments.gov.eg/monuments/valley-of-the-kings/'],
],
VN: [
['Hạ Long Bay','Bay and seascape','The bay in northern Vietnam is dotted with limestone islands and islets rising from the sea.','https://whc.unesco.org/en/list/672/'],
['Hội An Ancient Town','Historic town','Hội An’s preserved riverside streets and buildings reflect its history as a trading port.','https://whc.unesco.org/en/list/948/'],
['Golden Bridge, Đà Nẵng','Pedestrian bridge','The curved pedestrian bridge in the Bà Nà Hills resort is supported by large sculpted hands.','https://danangfantasticity.com/en/'],
['Phong Nha Caves','Cave system','Phong Nha–Kẻ Bàng National Park protects extensive limestone karst and cave systems.','https://whc.unesco.org/en/list/951/'],
],
AR: [
['Perito Moreno Glacier','Glacier','The glacier in Los Glaciares National Park advances into the waters of Lago Argentino.','https://www.argentina.travel/en/attractions/perito-moreno-glacier'],
['Iguazú Falls','Waterfalls','The falls on the Argentina–Brazil border form a broad system of cascades within national parks.','https://whc.unesco.org/en/list/303/'],
['La Boca, Buenos Aires','Neighbourhood','La Boca is a riverside Buenos Aires neighbourhood known for its colourful Caminito street and football culture.','https://turismo.buenosaires.gob.ar/en/atractivo/la-boca'],
['Mount Aconcagua','Mountain','Aconcagua in the Andes is the highest peak in the Americas and lies within a provincial park.','https://www.mendoza.tur.ar/destino/aconcagua/'],
],
};

const kindFor = text => text;
export function getCountryHighlight(country) {
  const entries = content[country.countryCode] || [];
  return entries.map(([name, kind, description, source]) => ({
    name,
    kind: kindFor(kind),
    description,
    source,
  }));
}

export const countryHighlightCount = Object.values(content).reduce((sum, items) => sum + items.length, 0);
