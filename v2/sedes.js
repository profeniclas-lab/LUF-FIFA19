// ID FIFA → [aforo, estadio del juego, edición del estadio, DT, edición del DT].
// El prefijo _ marca los estadios genéricos de la base. Se omiten las filas vacías de relleno.
const sedesLUF={
 1:[60260,"Emirates Stadium",26,"Mikel Arteta",26],
 2:[42682,"Villa Park",26,"Unai Emery",26],
 3:[31154,"_Ivy Lane",26,null,null],
 4:[28723,"_Sanderson Park",26,null,null],
 5:[40853,"Stamford Bridge",26,"Mauricio Pochettino",26],
 7:[39221,"Goodison Park",26,"Sean Dyche",26],
 8:[37890,"Elland Road",26,null,null],
 9:[53394,"Anfield",26,"Jürgen Klopp",26],
 10:[55017,"Etihad Stadium",26,"Pep Guardiola",26],
 11:[74879,"Old Trafford",26,"Erik ten Hag",26],
 12:[33931,"Riverside Stadium",26,null,null],
 13:[52305,"St. James' Park",26,"Eddie Howe",26],
 14:[30445,"The City Ground",26,"Nuno Espírito Santo",26],
 15:[18439,"Loftus Road",26,null,null],
 17:[32384,"St. Mary's Stadium",26,"Mark Hughes",19],
 18:[62850,"Tottenham Hotspur Stadium",26,"Ange Postecoglou",26],
 19:[60000,"London Stadium",26,"David Moyes",26],
 21:[75000,"_Sanderson Park",26,"Thomas Tuchel",26],
 22:[81365,"Signal Iduna Park",26,"Edin Terzić",26],
 23:[54042,"BORUSSIA-PARK",26,null,null],
 25:[34700,"Europa-Park Stadion",26,null,null],
 27:[29000,"_Stade Municipal",26,"Pavel Dotchev",19],
 28:[57000,"Volksparkstadion",26,null,null],
 29:[49850,"_Stadion Europa",26,"Michael Frontzeck",19],
 31:[50000,"RheinEnergieStadion",26,null,null],
 32:[30210,"BayArena",26,"Xabi Alonso",26],
 33:[15000,"_Town Park",26,"Frank Schmöller",26],
 34:[62271,"VELTINS-Arena",26,null,null],
 36:[60449,"Mercedes-Benz Arena (Stuttgart)",26,null,null],
 38:[42100,"wohninvest Weserstadion",26,null,null],
 39:[24276,"_Stadio Classico",19,"Gian Piero Gasperini",19],
 44:[75923,"San Siro",26,"Simone Inzaghi",26],
 45:[41507,"Allianz Stadium",26,"Massimiliano Allegri",26],
 46:[70634,"Stadio Olimpico",19,"Simone Inzaghi",19],
 47:[75923,"San Siro",26,"Stefano Pioli",26],
 48:[60240,"_Stadion Olympik",19,null,null],
 50:[22352,"_Arena d'Oro",26,"Fabio Pecchia",26],
 52:[70634,"Stadio Olimpico",19,null,null],
 54:[27958,"_Sanderson Park",26,"Ivan Jurić",26],
 55:[25144,"_Stadion Neder",26,"Gabriele Cioffi",26],
 57:[18541,"_Forest Park Stadium (Square Ground)",26,null,null],
 59:[42115,"_Waldstadion (Fussballstadion)",26,null,null],
 62:[18462,"_Court Lane",26,null,null],
 64:[38223,"_Ivy Lane",26,null,null],
 65:[50186,"_Sanderson Park",26,null,null],
 66:[59186,"Groupama Stadium",26,null,null],
 68:[24985,"_Forest Park Stadium (Square Ground)",26,null,null],
 69:[18523,"_Union Park (Euro Arena)",26,null,null],
 70:[22000,"_Forest Park Stadium (Square Ground)",26,null,null],
 71:[35322,"_Estadio de las Artes",26,null,null],
 72:[35596,"_Waldstadion (Fussballstadion)",26,null,null],
 73:[47929,"Parc des Princes",26,"Luis Enrique",26],
 74:[29164,"_Stade Municipal",26,null,null],
 76:[26109,"_Stade Municipal",26,null,null],
 77:[20866,"_Ivy Lane",26,"Barry Robson",26],
 78:[60411,"_Eastpoint Arena (Football Ground)",26,"Brendan Rodgers",26],
 80:[20099,"_Ivy Lane",26,"Steven Naismith",26],
 81:[20421,"_Ivy Lane",26,"Nick Montgomery",26],
 82:[18128,"_Ivy Lane",26,"Derek McInnes",26],
 83:[13677,"_Ivy Lane",26,"Stuart Kettlewell",26],
 86:[50817,"_Eastpoint Arena (Football Ground)",26,"Philippe Clement",26],
 88:[29409,"_Ivy Lane",26,null,null],
 89:[27111,"_Forest Park Stadium (Square Ground)",26,null,null],
 91:[33597,"_Molton Road (Sheldon Stadium)",26,null,null],
 92:[9052,"_Town Park",26,null,null],
 94:[29673,"_Ivy Lane",26,null,null],
 95:[32261,"King Power Stadium",26,"Claude Puel",19],
 97:[20146,"_Ivy Lane",26,null,null],
 106:[48707,"Stadium of Light",26,null,null],
 109:[26850,"The Hawthorns",26,null,null],
 110:[32050,"Molineux Stadium",26,"Gary O'Neil",26],
 121:[10153,"_Court Lane",26,null,null],
 127:[9875,"_Court Lane",26,null,null],
 142:[15231,"_Molton Road (Sheldon Stadium)",26,null,null],
 143:[8219,"_Town Park",26,null,null],
 144:[25700,"Craven Cottage",26,"Marco Silva",26],
 149:[10120,"_Crown Lane",26,null,null],
 159:[26515,"SchücoArena",26,"Michél Kniat",26],
 160:[27599,"_Stadion Neder",26,null,null],
 162:[22528,"_Court Lane",19,"Claus-Dieter Wollitz",19],
 165:[18000,"_Court Lane",26,null,null],
 166:[74475,"Olympiastadion",26,null,null],
 167:[31500,"_Waldstadion (Fussballstadion)",19,"Stefan Krämer",19],
 169:[33305,"MEWA ARENA",26,null,null],
 171:[50000,"Max-Morlock-Stadion",26,null,null],
 172:[15053,"_Town Park",19,"Claus Schromm",19],
 175:[30000,"Volkswagen Arena",26,null,null],
 180:[11506,"_Court Lane",19,"Neil McCann",19],
 184:[5510,"_Town Park",19,"Martin Canning",19],
 189:[36462,"_Union Park (Euro Arena)",26,"Thiago Motta",26],
 190:[16743,"_Stadio Classico",26,null,null],
 191:[30188,"_Waldstadion (Fussballstadion)",26,"Gerhard Struber",26],
 192:[31045,"_O Dromo",19,"Lorenzo D'Anna",19],
 199:[23625,"_Stadio Classico",26,null,null],
 200:[20486,"_Stadion 23. Maj",19,null,null],
 205:[7389,"_Town Park",26,"Paolo Vanoli",26],
 206:[31045,"_Sanderson Park",26,"Marco Baroni",26],
 209:[16364,"_Stadion Neder",26,"Christian Ilzer",26],
 210:[20300,"_Stade Municipal",26,null,null],
 211:[35423,"_Union Park (Euro Arena)",26,"Sergej Jakirović",26],
 212:[17000,"_Court Lane",19,null,null],
 217:[14340,"_Molton Road (Sheldon Stadium)",26,null,null],
 219:[67394,"Orange Vélodrome",26,null,null],
 224:[18482,"_Town Park",26,null,null],
 226:[20005,"_Stadion Neder",26,null,null],
 229:[21500,"_Stade Municipal",26,"Brian Riemer",26],
 230:[15402,"_Forest Park Stadium (Square Ground)",26,"Mark van Bommel",26],
 231:[29062,"_Waldstadion (Fussballstadion)",26,"Ronny Deila",26],
 232:[27670,"_Waldstadion (Fussballstadion)",26,"Carl Hoefkens",26],
 234:[64642,"Estádio do SL Benfica",26,"Roger Schmidt",26],
 236:[50033,"Estádio do Dragão",26,"Sérgio Conceição",26],
 237:[50095,"_Waldstadion (Fussballstadion)",26,"Rúben Amorim",26],
 240:[68456,"Cívitas METROPOLITANO",26,"Diego Simeone",26],
 241:[99354,"_El Libertador (La Bombastico)",26,"Xavi",26],
 242:[32660,"Estadio ABANCA-Riazor",19,"Natxo González",19],
 243:[81044,"Estadio Santiago Bernabéu",26,"Carlo Ancelotti",26],
 244:[33608,"_El Libertador (La Bombastico)",26,"Julio Velázquez",26],
 245:[55865,"Johan Cruijff ArenA",26,null,null],
 246:[51117,"_Eastpoint Arena (Football Ground)",26,null,null],
 247:[35000,"Philips Stadion",26,null,null],
 252:[19080,"_Stadion Neder",26,"Thomas Sageder",26],
 254:[28600,"_Stadion Europa",26,"Robert Klauß",26],
 256:[17500,"_Stade Municipal",26,"Michael Wimmer",26],
 260:[23000,"_Estadio Presidente G.Lopes",26,"Asier Garitano",26],
 266:[19084,"_Stade Municipal",26,"Jindřich Trpišovský",26],
 267:[19416,"_Waldstadion (Fussballstadion)",26,"Brian Priske",26],
 269:[28000,"_Waldstadion (Fussballstadion)",26,"Jesper Sørensen",26],
 271:[19433,"_Union Park (Euro Arena)",26,"Uwe Rösler",26],
 272:[15790,"_Court Lane",26,"Søren Krogh",26],
 278:[32500,"_Waldstadion (Fussballstadion)",26,"Matías Almeyda",26],
 280:[33110,"_Stadion Neder",19,"Pedro Martins",19],
 294:[20136,"_Stadion Neder",26,null,null],
 298:[21423,"_Forest Park Stadium (Square Ground)",26,"Svein Maalen",26],
 299:[11500,"_Crown Lane",26,"Eirik Bakke",26],
 305:[4227,"_Town Park",26,"Declan Devine",26],
 306:[8000,"_Town Park",26,"Stephen Bradley",26],
 315:[30457,"_Stadion Europa",19,"Viktor Gancharenko",19],
 319:[18100,"_Stadion Neder",26,"Jens Berthel Askou",26],
 320:[22500,"_Stade Municipal",26,"Henrik Rydström",26],
 322:[26104,"_Union Park (Euro Arena)",26,"Bruno Berner",26],
 325:[52600,"_Sanderson Park",26,"Okan Buruk",26],
 326:[50509,"_Waldstadion (Fussballstadion)",26,"Ismail Kartal",26],
 327:[41903,"_Waldstadion (Fussballstadion)",26,"Rıza Çalımbay",26],
 346:[9565,"_Town Park",19,null,null],
 347:[29122,"_Stadio Classico",26,"Roberto D'Aversa",26],
 357:[6476,"_Town Park",26,null,null],
 361:[7800,"_Town Park",26,null,null],
 378:[15097,"_Crown Lane",26,null,null],
 379:[21127,"_Stade Municipal",26,null,null],
 393:[29000,"_Stadio Classico",26,"Răzvan Lucescu",26],
 417:[11249,"_Stadion Neder",26,"Erling Moe",26],
 418:[6691,"_Town Park",26,"Gaute Ugelstad Helstrup",26],
 420:[24563,"_Waldstadion (Fussballstadion)",26,"Jan Urban",26],
 422:[6900,"_Town Park",19,"John Caulfield",19],
 423:[5340,"_Town Park",26,"Jon Daly",26],
 433:[50000,"_Waldstadion (Fussballstadion)",26,"Henning Berg",26],
 435:[12500,"_Molton Road (Sheldon Stadium)",19,"Michel Decastel",19],
 436:[41461,"_Sanderson Park",26,"Abdullah Avcı",26],
 445:[7700,"_Town Park",26,"Ruaidhrí Higgins",26],
 448:[53331,"Estadio San Mamés",26,"Ernesto Valverde",26],
 449:[60721,"Estadio Benito Villamarín",26,"Manuel Pellegrini",26],
 450:[29000,"Estadio ABANCA-Balaídos",26,"Rafa Benítez",26],
 452:[40500,"RCDE Stadium",26,"Ramis",26],
 453:[23142,"Visit Mallorca Estadi",26,"Javier Aguirre",26],
 457:[40000,"Reale Arena",26,"Imanol Alguacil",26],
 459:[30000,"_Stade Municipal",26,"Ramírez",26],
 461:[55000,"Estadio Mestalla",26,"Rubén Baraja",26],
 462:[27618,"Estadio José Zorrilla",26,"Paulo Pezzolano",26],
 463:[19840,"Estadio de Mendizorroza",26,"Luis García",26],
 467:[8164,"Municipal de Ipurua",26,"Etxeberria",26],
 468:[33722,"_El Libertador (La Bombastico)",26,"Sebastián Beccacece",26],
 469:[11580,"_Town Park",19,"Juan Sabas",19],
 472:[32400,"Estadio de Gran Canaria",26,"García Pimienta",26],
 477:[9025,"_Stadion Neder",19,"López Garai",19],
 479:[23576,"Estadio El Sadar",26,"Jagoba Arrasate",26],
 480:[14708,"Estadio de Vallecas",26,"Francisco",26],
 481:[43883,"Ramón Sánchez-Pizjuán",26,"Diego Alonso",26],
 483:[23500,"Estadio de la Cerámica",26,"Marcelino",26],
 485:[49200,"Heinz von Heiden-Arena",26,null,null],
 487:[16667,"_Court Lane",26,"Daniel Thioune",19],
 492:[15295,"_Stadion Neder",26,"Rüdiger Rehm",19],
 503:[32249,"_Stadion Neder",26,"Markus Anfang",26],
 506:[16485,"_Stadion Neder",26,"Pavel Dotchev",26],
 517:[44661,"_O Dromo",26,null,null],
 518:[12000,"_Euro Park",26,"Moreno",26],
 531:[14300,"_Euro Park",19,"Marco Antwerpen",19],
 543:[15210,"_Molton Road (Sheldon Stadium)",26,"Joe Enochs",26],
 550:[14500,"_Town Park",19,"Argirios Giannikis",19],
 561:[5147,"_Town Park",26,null,null],
 563:[4000,"_Town Park",26,"John Russell",26],
 567:[78838,"_O Dromo",26,null,null],
 568:[61846,"_O Dromo",19,null,null],
 573:[30044,"Estadio La Rosaleda",26,"Muñiz",19],
 576:[15034,"_Crown Lane",26,null,null],
 605:[68752,"King Fahd Stadium",26,"Jorge Jesus",26],
 607:[62345,"King Abdullah Sports City",26,"Marcelo Gallardo",26],
 614:[10446,"_Crown Lane",26,null,null],
 621:[9512,"_Molton Road (Sheldon Stadium)",26,"David Martindale",26],
 634:[12511,"_Molton Road (Sheldon Stadium)",26,null,null],
 635:[12600,"_Molton Road (Sheldon Stadium)",19,null,null],
 650:[15000,"_Molton Road (Sheldon Stadium)",19,null,null],
 665:[15497,"_Arena d'Oro",19,"Lito Vidigal",19],
 666:[8560,"_Euro Park",19,"José Mota",19],
 670:[15000,"_Ivy Lane",26,"Felice Mazzu",26],
 673:[24956,"_Waldstadion (Fussballstadion)",26,"Wouter Vrancken",26],
 674:[20000,"_Stadion Neder",26,"Hein Vanhaezebrouck",26],
 680:[14600,"_Forest Park Stadium (Square Ground)",26,"Thorsten Fink",26],
 682:[8400,"_Court Lane",26,"Gert Verheyen",19],
 687:[20000,"_Stadion Neder",26,null,null],
 688:[20000,"_Crown Lane",26,null,null],
 689:[25000,"Red Bull Arena (New Jersey)",26,null,null],
 691:[65878,"_Stadion Hanguk",26,null,null],
 693:[61500,"_El Grandioso (El Monumento)",26,null,null],
 694:[18061,"_Union Park (Euro Arena)",26,null,null],
 695:[20500,"_Crown Lane",26,null,null],
 696:[18467,"_Stadion Neder",26,null,null],
 697:[27000,"Dignity Health Sports Park",26,null,null],
 698:[22039,"_Stadion Neder",26,null,null],
 700:[16200,"_Stade Municipal",26,"Jimmy Thelin",26],
 702:[16000,"_Molton Road (Sheldon Stadium)",26,"Glen Riddersholm",26],
 703:[10000,"_Court Lane",19,"Patrick Winqvist",19],
 705:[12650,"_Crown Lane",19,"Axel Kjäll",19],
 708:[30000,"_Sanderson Park",26,"Ábel Lőrincz",26],
 710:[30000,"_Sanderson Park",26,"Kim Bergstrand",26],
 711:[6316,"_Molton Road (Sheldon Stadium)",26,"Per-Mathias Høgmo",26],
 741:[32539,"_Stadion Olympik",26,"Nuri Şahin",26],
 742:[43331,"_Stadio Classico",19,"Samet Aybaba",19],
 744:[9065,"_Stadion 23. Maj",26,"Luís Freire",26],
 749:[23700,"_Stadion Neder",19,"Mehmet Altıparmak",19],
 753:[5500,"_Euro Park",19,"Alan Reynolds",19],
 819:[38065,"_Eastpoint Arena (Football Ground)",26,"Jacob Neestrup",26],
 820:[13100,"_Court Lane",26,"Morten Wieghorst",19],
 822:[10418,"_Molton Road (Sheldon Stadium)",19,"Adolfo Sormani",19],
 837:[4500,"_Town Park",26,"Stephen O'Donnell",26],
 838:[3185,"_Town Park",19,"Gary Cronin",19],
 873:[42837,"_Sanderson Park",26,"John van den Brom",26],
 894:[26104,"_Union Park (Euro Arena)",26,"Bo Henriksen",26],
 896:[38512,"_Waldstadion (Fussballstadion)",26,"Fabio Celestini",26],
 897:[16490,"_Molton Road (Sheldon Stadium)",26,"Mario Frick",26],
 898:[19568,"_Stadion Neder",26,"Peter Zeidler",26],
 900:[31120,"_Waldstadion (Fussballstadion)",26,"Raphael Wicky",26],
 917:[4938,"_Stadion Neder",19,"Henning Berg",19],
 918:[4616,"_Town Park",26,"Kjetil Knutsen",26],
 919:[17686,"_Forest Park Stadium (Square Ground)",19,"Lars Arne Nilsen",19],
 920:[16556,"_Ivy Lane",26,"Geir Bakke",26],
 922:[8935,"_Crown Lane",26,"Jørgen Isnes",26],
 982:[66704,"_Sanderson Park",26,"Kim Jin Kyu",26],
 983:[44031,"_Estadio de las Artes",26,"Yeom Ki Hun",26],
 1013:[47964,"_El Libertador (La Bombastico)",26,"Rubén Darío Insúa",26],
 1028:[34794,"_Estadio Presidente G.Lopes",19,"Roberto Hernández",19],
 1032:[53500,"_Sanderson Park (FIFA 13 NEW generic)",19,"Diego Alonso",19],
 1035:[61846,"_O Dromo",26,null,null],
 1039:[42370,"_Stade Municipal",26,null,null],
 1048:[50128,"_O Dromo",26,null,null],
 1053:[16068,"_Arena del Centenario (Estadio del Pueblo)",26,null,null],
 1438:[12500,"_Euro Park",26,"João Henriques",19],
 1439:[12000,"_Molton Road (Sheldon Stadium)",26,"Henrik Jensen",26],
 1445:[16942,"_Stadion Neder",19,"John Lammers",19],
 1446:[10400,"_Molton Road (Sheldon Stadium)",26,"Bo Henriksen",19],
 1447:[10000,"_Town Park",19,"Claus Nørgaard",19],
 1456:[11767,"_Ivy Lane",26,"Pål Arne Johansen",26],
 1463:[8754,"_Town Park",26,"Jostein Grindhaug",26],
 1473:[43554,"_Waldstadion (Fussballstadion)",26,"Hong Myung Bo",26],
 1474:[17443,"_Stadion Hanguk",26,"Kim Ki Dong",26],
 1475:[13496,"_Stadion Hanguk",19,null,null],
 1477:[42477,"_Ivy Lane",26,"Dan Petrescu",26],
 1478:[29791,"_Estadio de las Artes",26,"Kim Hak Bum",26],
 1480:[17949,"_Crown Lane",26,null,null],
 1516:[11800,"_Stadion Neder",26,"Thomas Thomasberg",26],
 1524:[14448,"_Stadion Neder",19,"Kjetil-André Rekdal",19],
 1530:[15679,"_Forest Park Stadium (Square Ground)",26,null,null],
 1569:[10978,"_Stadion Neder",26,"Dariusz Dźwigała",19],
 1596:[8000,"_Town Park",26,"Joel Cedergren",19],
 1598:[47907,"_Estadio de las Artes (Generic Stadium NG)",19,null,null],
 1629:[55662,"_O Dromo",19,null,null],
 1715:[10000,"_Stadion Neder",19,"Marc Schneider",19],
 1719:[30618,"_Arena del Centenario (Estadio del Pueblo)",19,null,null],
 1738:[25178,"_Waldstadion (Fussballstadion)",26,null,null],
 1746:[16284,"_Union Park (Euro Arena)",26,"Aurelio Andreazzoli",26],
 1750:[29062,"_Waldstadion (Fussballstadion)",26,"Miron Muslic",26],
 1757:[6582,"_Town Park",26,"Hans Erik Ødegaard",26],
 1785:[15100,"_Town Park",19,"Gerald Baumgartner",19],
 1786:[10300,"_Court Lane",26,"Rasmus Bertelsen",26],
 1788:[10300,"_Stadion Neder",26,"Johannes Hoff Thorup",26],
 1790:[19669,"Fratton Park",26,null,null],
 1792:[27244,"Carrow Road",26,null,null],
 1793:[24161,"_Molton Road (Sheldon Stadium)",26,null,null],
 1794:[32050,"Bramall Lane",26,"Chris Wilder",26],
 1795:[22200,"Vicarage Road",26,"Javi Gracia",19],
 1796:[21994,"Turf Moor",26,"Vincent Kompany",26],
 1797:[12021,"_Molton Road (Sheldon Stadium)",26,null,null],
 1798:[30500,"_Molton Road (Sheldon Stadium)",26,null,null],
 1799:[25486,"Selhurst Park",26,"Roy Hodgson",26],
 1800:[32609,"_Molton Road (Sheldon Stadium)",26,null,null],
 1801:[23404,"_Molton Road (Sheldon Stadium)",26,null,null],
 1802:[10500,"_Court Lane",26,null,null],
 1803:[11300,"_Court Lane",26,null,null],
 1804:[25136,"_Ivy Lane",26,null,null],
 1805:[20068,"_Stadion Neder",26,null,null],
 1806:[30089,"Stoke City FC Stadium",26,null,null],
 1807:[39732,"_Ivy Lane",26,null,null],
 1808:[30666,"The Amex Stadium",26,"Roberto De Zerbi",26],
 1809:[33150,"_Stadion Europa",26,null,null],
 1813:[11352,"_Euro Park",26,null,null],
 1815:[13000,"_Euro Park",26,null,null],
 1816:[12707,"_Stadion Neder",26,null,null],
 1819:[41965,"_Ivy Lane",26,null,null],
 1823:[20087,"_Stade Municipal",19,null,null],
 1824:[51500,"Deutsche Bank Park",26,null,null],
 1825:[31500,"_Waldstadion (Fussballstadion)",26,"Boris Schommers",26],
 1831:[22012,"Stadion An der Alten Försterei",26,null,null],
 1832:[15330,"_Union Park (Euro Arena)",26,"Alois Schwartz",19],
 1837:[36599,"_Stadion Europa",26,"Andrea Pirlo",26],
 1842:[16223,"_Estadio Presidente G.Lopes",26,"Claudio Ranieri",26],
 1843:[36349,"_Stadio Classico",26,"Eugenio Corini",26],
 1844:[19238,"_Stadion 23. Maj",19,null,null],
 1847:[20853,"_Arena d'Oro",26,"Fabrizio Castori",26],
 1853:[25354,"Estadio Ciutat de València",26,"Javier Calleja",26],
 1854:[17524,"_Estadio El Medio",26,"Rubén Albés",26],
 1860:[17000,"Coliseum Alfonso Pérez",26,"José Bordalás",26],
 1861:[15200,"_Arena d'Oro",26,"Gaizka Garitano",26],
 1867:[20989,"_Stade Municipal",19,"Sandoval",19],
 1871:[31103,"_Waldstadion (Fussballstadion)",26,"Kosta Runjaić",26],
 1873:[33326,"_Stade Municipal",19,"Maciej Stolarczyk",19],
 1876:[70074,"_El Grandioso (El Monumento)",26,"Martín Demichelis",26],
 1877:[54000,"La Bombonera",26,"Guillermo Barros Schelotto",19],
 1878:[87523,"Estadio Azteca",19,"Pedro Caixinha",19],
 1879:[87523,"Estadio Azteca",19,"Miguel Herrera",19],
 1880:[46232,"_Stadion Olympik",19,"José Saturnino Cardozo",19],
 1881:[52000,"_El Grandioso (El Monumento)",19,"David Patiño",19],
 1882:[30000,"_Stadion Europa",19,"Hernán Cristante",19],
 1884:[16003,"_Stadio Classico",26,"Ivan Jovanović",26],
 1887:[30008,"_Stade Municipal",26,"Álvaro Pacheco",26],
 1889:[32830,"_Union Park (Euro Arena)",19,"Silas",19],
 1891:[5200,"_Crown Lane",19,null,null],
 1893:[10600,"_Stadion Neder",26,"Cláudio Braga",19],
 1896:[30154,"_Forest Park Stadium (Square Ground)",26,"Artur Jorge",26],
 1898:[30000,"_Stade Municipal",26,"Petit",26],
 1900:[6153,"_Court Lane",19,"Ivo Vieira",19],
 1903:[23750,"_Ivy Lane",26,null,null],
 1904:[19000,"_Stadion Neder",19,null,null],
 1906:[19478,"_Stadion Neder",26,null,null],
 1907:[14500,"_Stadion Neder",19,null,null],
 1909:[21248,"_Stade Municipal",26,null,null],
 1913:[27224,"_Waldstadion (Fussballstadion)",26,null,null],
 1914:[13250,"_Crown Lane",19,null,null],
 1915:[22550,"_Waldstadion (Fussballstadion)",26,null,null],
 1917:[25138,"_Ivy Lane",26,null,null],
 1919:[27000,"_Stade Municipal",26,null,null],
 1920:[13512,"_Court Lane",19,null,null],
 1923:[10356,"_Court Lane",26,"Rob Edwards",26],
 1925:[17250,"Gtech Community Stadium",26,"Thomas Frank",26],
 1926:[17338,"_Molton Road (Sheldon Stadium)",26,null,null],
 1928:[19052,"_Court Lane",26,null,null],
 1929:[18200,"_Molton Road (Sheldon Stadium)",26,null,null],
 1930:[7798,"_Court Lane",26,null,null],
 1932:[23287,"_Forest Park Stadium (Square Ground)",26,null,null],
 1933:[9617,"_Court Lane",26,null,null],
 1934:[15547,"_Court Lane",26,null,null],
 1935:[10105,"_Court Lane",26,null,null],
 1936:[7066,"_Court Lane",26,null,null],
 1937:[19841,"_Ivy Lane",19,null,null],
 1938:[15314,"_Court Lane",26,null,null],
 1939:[24329,"Kirklees Stadium",26,"David Wagner",19],
 1940:[9186,"_Court Lane",26,null,null],
 1943:[11329,"Vitality Stadium",26,"Iraola",26],
 1944:[8127,"_Town Park",26,null,null],
 1945:[11840,"_Court Lane",19,null,null],
 1949:[9088,"_Court Lane",19,null,null],
 1951:[12500,"_Court Lane",26,null,null],
 1952:[25586,"MKM Stadium",26,null,null],
 1954:[12392,"_Court Lane",19,null,null],
 1955:[10249,"_Crown Lane",26,null,null],
 1959:[5908,"_Town Park",19,null,null],
 1960:[21088,"Swansea.com Stadium",26,null,null],
 1961:[33280,"Cardiff City Stadium",26,"Neil Warnock",19],
 1962:[12296,"_Court Lane",26,null,null],
 1968:[20724,"Nuevo Mirandilla",26,"Sergio González",26],
 1970:[41650,"_El Libertador (La Bombastico)",19,"Tuca Ferretti",19],
 1971:[4500,"_Court Lane",26,null,null],
 2007:[12136,"_Court Lane",19,"Peter Maes",19],
 2013:[8363,"_Court Lane",26,"Florian Kohfeldt",26],
 2017:[5024,"_Euro Park",26,"Markus Schopp",26],
 2045:[16008,"_Molton Road (Sheldon Stadium)",19,"Karl Daxbacher",19],
 2055:[25000,"_Estadio de las Artes",26,null,null],
 2056:[12415,"_Stadion Neder",26,"Choi Won Kwon",26],
 10019:[6600,"_Town Park",19,"Nuno Manta",19],
 10029:[30150,"PreZero Arena",26,null,null],
 10030:[15000,"Home Deluxe Arena",26,null,null],
 10031:[9544,"_Arena del Centenario (Estadio del Pueblo)",26,"Paulo Sérgio",26],
 10032:[6390,"_Euro Park",26,"Mattia Croci-Torti",26],
 15005:[12414,"_Ivy Lane",26,"Francky Dury",19],
 15009:[8500,"_Molton Road (Sheldon Stadium)",26,"Joachim Standfest",26],
 15015:[6912,"_Town Park",26,null,null],
 15019:[14591,"_Stadio Classico",19,"Gordillo",19],
 15029:[48665,"_El Grandioso (El Monumento)",19,"Frank Kudelka",19],
 15048:[15573,"_Ivy Lane",26,null,null],
 100081:[9399,"_Court Lane",26,"Joseph Akpala",26],
 100325:[10770,"_Court Lane",26,"Toni Korkeakunnas",26],
 100409:[30660,"WWK Arena",26,null,null],
 100628:[8301,"_Court Lane",26,null,null],
 100634:[13500,"_Stadion Neder",19,null,null],
 100651:[8000,"_Court Lane",19,null,null],
 100765:[28500,"_Waldstadion (Fussballstadion)",19,"Yuriy Semin",19],
 100767:[45000,"Otkritie Arena (Spartak)",19,"Massimo Carrera",19],
 100804:[10696,"_Court Lane",26,"Craig Levein",26],
 100805:[8023,"_Town Park",26,"Stephen Robinson",26],
 100831:[5100,"_Town Park",19,"Cristóbal Parralo",19],
 100888:[12454,"Municipal de Butarque",26,"Borja Jiménez",26],
 101007:[22000,"_Molton Road (Sheldon Stadium)",26,"Emre Belözoğlu",26],
 101014:[17300,"_Stadion Neder",26,"Çağdaş Atan",26],
 101020:[32864,"_Sanderson Park",26,"Recep Uçar",26],
 101026:[6041,"_Forest Park Stadium (Square Ground)",19,"Bayram Bektaş",19],
 101033:[41981,"_Stadion Europa",26,"Hakan Keleş",26],
 101037:[15558,"_Stadion Neder",19,"İbrahim Üzülmez",19],
 101041:[27532,"_Stadion Europa",26,"Servet Çetin",26],
 101047:[70050,"_Stadion Olympik",26,"Oleksandr Shovkovskyi",26],
 101059:[52667,"Donbass Arena",26,null,null],
 101083:[30018,"_Stadio Classico",26,"Eduardo Domínguez",26],
 101084:[21500,"_Arena del Centenario (Estadio del Pueblo)",26,"Leonardo Madelón",26],
 101085:[42500,"Estadio Presidente Perón",26,"Eduardo Coudet",19],
 101088:[49540,"_Estadio El Medio",26,"Sebastián Méndez",26],
 101097:[12000,"_Stadion Neder",26,"Juan Jose Ribera",19],
 101099:[36000,"_O Dromo",19,"Pedro Felício Santos",19],
 101100:[44739,"_El Libertador (La Bombastico)",26,"Jorge Almirón",19],
 101101:[46692,"_O Dromo",26,"Julio Comesaña",19],
 101102:[42000,"_Estadio de las Artes (Generic Stadium NG)",19,"Gerardo Pelusso",19],
 101103:[44739,"_El Libertador (La Bombastico)",26,"Octavio Zambrano",19],
 101104:[36343,"_Stadio Classico",26,"Guillermo Sanguinetti",19],
 101105:[36343,"_O Dromo",26,"Miguel Ángel Russo",19],
 101106:[36553,"_O Dromo",19,"Hubert Bodhert",19],
 101112:[22120,"BC Place",26,null,null],
 101114:[54500,"_O Dromo",19,"Gerardo Espinoza",19],
 101121:[23851,"_Waldstadion (Fussballstadion)",19,"Ignacio Ambriz",19],
 101144:[15165,"_Crown Lane",19,null,null],
 101145:[15109,"_Stadion 23. Maj",19,null,null],
 101146:[28483,"_Sanderson Park (FIFA 13 NEW generic)",19,null,null],
 101147:[38014,"_Estadio de las Artes (Generic Stadium NG)",19,null,null],
 101148:[47816,"_Stadion Hanguk",19,null,null],
 101149:[20339,"_Forest Park Stadium (Square Ground)",19,null,null],
 101150:[49000,"_Stadion Olympik",19,null,null],
 101151:[72081,"_Stadion Olympik",19,null,null],
 110062:[11286,"Estadio de Montilivi",26,"Míchel",26],
 110066:[3376,"_Town Park",19,"Antonio Iriondo",19],
 110093:[42069,"Estadio Libertadores de América",26,"Carlos Tévez",26],
 110144:[29327,"_Estadio El Medio",19,"Salvador Reyes",19],
 110145:[28703,"_Stadio Classico",19,"Guillermo Vázquez",19],
 110147:[27512,"_Stade Municipal",19,"Pako Ayestarán",19],
 110150:[34045,"_Stadio Classico",19,"Luis Fernando Tena",19],
 110152:[50754,"_Stadion Olympik",19,"Enrique Meza",19],
 110169:[11748,"_Euro Park",19,"Uwe Koschinat",19],
 110178:[15414,"_Court Lane",26,"Jens Keller",26],
 110197:[13090,"_Stadion 23. Maj",19,"Michael Schiele",19],
 110313:[5057,"_Town Park",26,null,null],
 110316:[8000,"_Euro Park",19,null,null],
 110329:[29546,"_Ivy Lane",26,null,null],
 110373:[31300,"_Stadio Classico",26,"Filippo Inzaghi",26],
 110374:[43147,"_Stadio Classico",26,"Vincenzo Italiano",26],
 110395:[47027,"_Estadio Presidente G.Lopes",26,"Ricardo Zielinski",26],
 110396:[42000,"_Estadio El Medio",26,"Gabriel Heinze",26],
 110404:[34901,"_Estadio El Medio",26,"Julio César Falcioni",26],
 110406:[32210,"_Stadio Classico",26,"Israel Damonte",26],
 110456:[24926,"_Waldstadion (Fussballstadion)",26,null,null],
 110468:[11700,"_Court Lane",26,"Miroslav Koubek",26],
 110482:[15057,"_Stadion Neder",26,"Sreto Ristic",26],
 110500:[23325,"_Union Park (Euro Arena)",26,"Henrik Pedersen",19],
 110502:[17400,"_Forest Park Stadium (Square Ground)",26,null,null],
 110556:[36599,"_Stadion Europa",26,"Alberto Gilardino",26],
 110569:[15459,"_Court Lane",26,null,null],
 110580:[39657,"_Estadio Presidente G.Lopes",26,"Miguel Ángel Russo",26],
 110581:[23500,"_Arena del Centenario (Estadio del Pueblo)",26,"Juan Pablo Pumpido",19],
 110588:[22000,"_Stadion Neder",26,null,null],
 110591:[12990,"_Stadion 23. Maj",19,"Mark Zimmermann",19],
 110592:[10134,"_Court Lane",26,"Joe Enochs",19],
 110597:[13815,"_Town Park",26,"Christian Neidhart",19],
 110636:[54600,"Düsseldorf-Arena",26,null,null],
 110700:[10059,"_Town Park",19,"Matthias Maucksch",19],
 110734:[16640,"_Crown Lane",19,"Giovanni Stroppa",19],
 110741:[10336,"_Town Park",19,null,null],
 110745:[22372,"_Waldstadion (Fussballstadion)",26,"Adrian Siemieniec",26],
 110746:[20500,"_Stadion Neder",26,"Jens Gustafsson",26],
 110747:[15016,"_Stade Municipal",26,"Jacek Zieliński",26],
 110749:[16086,"_Molton Road (Sheldon Stadium)",26,"Waldemar Fornalik",26],
 110765:[20300,"_Estadio de las Artes",26,"Jo Sung Hwan",26],
 110770:[14283,"_Court Lane",26,"Maurizio Jacobacci",19],
 110781:[31297,"_Stadio Classico",19,"Gustavo Díaz",19],
 110827:[30800,"_Stadion Europa",26,"Luis Carrión",26],
 110831:[6890,"_Court Lane",26,"Javi López",19],
 110832:[19436,"Estadio Nuevo Los Cármenes",26,"Alexander Medina",26],
 110839:[9100,"El Alcoraz",26,"Antonio Hidalgo",26],
 110854:[4700,"_Town Park",19,"Xavi Bartolo",19],
 110890:[6134,"_Town Park",26,null,null],
 110911:[14530,"_Stadio Classico",19,null,null],
 110912:[19736,"_Union Park (Euro Arena)",19,null,null],
 110913:[8190,"_Court Lane",19,"Yannick Ferrera",19],
 110929:[94736,"_Sanderson Park",26,"Giovanni Solinas",19],
 110930:[37139,"_Waldstadion (Fussballstadion)",26,"Milutin Sredojević",19],
 110955:[33060,"_Stadion Olympik",26,null,null],
 110975:[14118,"_Stadio Classico",26,"Beñat San José",19],
 110977:[19000,"_Estadio El Medio",19,"Martín Palermo",19],
 110980:[47347,"_Estadio El Medio",26,"Héctor Tapia",19],
 111019:[25110,"_Arena del Centenario (Estadio del Pueblo)",26,"Pablo Guede",26],
 111022:[30000,"_O Dromo",19,"Lucas Bernardi",19],
 111035:[19283,"_Union Park (Euro Arena)",19,"Francisco Palencia",19],
 111048:[20083,"_Arena d'Oro",19,null,null],
 111057:[32983,"_Estadio Presidente G.Lopes",19,null,null],
 111059:[20062,"_O Dromo",19,null,null],
 111065:[20213,"_Crown Lane",26,null,null],
 111082:[15139,"_Stadion Neder",19,"Zbigniew Smółka",19],
 111083:[15500,"_Stadion Neder",26,"Kamil Kuzera",26],
 111086:[9913,"_Molton Road (Sheldon Stadium)",26,"Aleksandar Vuković",26],
 111089:[7500,"_Euro Park",19,"Dariusz Dudek",19],
 111091:[41620,"_Sanderson Park",26,"Piotr Stokowiec",19],
 111092:[42877,"_Waldstadion (Fussballstadion)",26,"Jacek Magiera",26],
 111138:[19400,"_Stadion Hanguk",26,null,null],
 111139:[20801,"_Molton Road (Sheldon Stadium)",26,null,null],
 111140:[25218,"Providence Park",26,null,null],
 111144:[37722,"Lumen Field",26,null,null],
 111235:[15000,"_Molton Road (Sheldon Stadium)",26,null,null],
 111239:[15800,"_Stadion Neder",26,"Michael Köllner",26],
 111273:[10178,"_Stadion 23. Maj",19,null,null],
 111285:[5000,"_Town Park",19,"Tommy Barrett",19],
 111327:[10500,"_Court Lane",19,"Nicolás Larcamón",19],
 111328:[8000,"_Arena d'Oro",26,"Sebastián Méndez",19],
 111339:[14234,"_Stadio Classico",26,"Sami Uğurlu",26],
 111340:[16597,"_Stadion Neder",19,"Safet Sušić",19],
 111379:[10001,"_Court Lane",19,"Sascha Hildmann",19],
 111393:[16500,"_Arena del Centenario (Estadio del Pueblo)",26,"Carl Veart",26],
 111395:[11500,"_Court Lane",26,"Ross Aloisi",26],
 111396:[20059,"_Crown Lane",26,"Mark Jackson",26],
 111397:[30050,"_Stade Municipal",26,"Tony Popovic",26],
 111398:[33000,"_Forest Park Stadium (Square Ground)",26,"Rob Stanton",26],
 111399:[20500,"_Forest Park Stadium (Square Ground)",26,"Alen Stajcic",26],
 111400:[20500,"_Sanderson Park",26,"Ufuk Talay",26],
 111434:[16003,"_Stadio Classico",26,"Giovanni Stroppa",26],
 111560:[10800,"_Court Lane",19,"Frank Defays",19],
 111575:[62010,"_Stadion Hanguk",19,null,null],
 111588:[15116,"_Estadio de las Artes (Generic Stadium NG)",19,null,null],
 111651:[30000,"_Crown Lane",26,null,null],
 111657:[16227,"_Stadion Neder",26,"Eusebio Di Francesco",26],
 111660:[5000,"_Town Park",19,"Jens Berthel Askou",19],
 111674:[22500,"_Al Jayeed Stadium (Stade Kokoto)",26,"Juan Ignacio Brown",26],
 111678:[27333,"_Estadio El Medio",19,"Diego Cocca",19],
 111705:[5000,"_Euro Park",19,"Luis Pimenta",19],
 111706:[42000,"_El Libertador (La Bombastico)",26,"Daniel Oldrá",26],
 111707:[35180,"_Stadio Classico",26,"Gustavo Álvarez",19],
 111708:[30000,"_Estadio El Medio",26,"Favio Orsi",26],
 111710:[10070,"_Arena del Centenario (Estadio del Pueblo)",26,"Julio Vaccari",26],
 111711:[48314,"_El Libertador (La Bombastico)",26,"Diego Hernán Martínez",26],
 111713:[24000,"_Arena del Centenario (Estadio del Pueblo)",19,"Walter Gastón Coyette",19],
 111714:[20250,"_Arena del Centenario (Estadio del Pueblo)",19,"Rubén Forestello",19],
 111715:[26282,"_Crown Lane",26,"Lucas Pusineri",26],
 111716:[26489,"_Estadio El Medio",26,"Kily González",26],
 111722:[30000,"_Arena d'Oro",26,"Alberto Gamero",19],
 111723:[20665,"_Stadio Classico",19,"Hernán Lisi",19],
 111724:[56808,"_Stadion Hanguk",26,null,null],
 111730:[26827,"_Union Park (Euro Arena)",19,null,null],
 111766:[34500,"_O Dromo",26,"Giancarlo Italiano",26],
 111768:[65094,"_Stadion Hanguk",26,null,null],
 111769:[23400,"_Union Park (Euro Arena)",26,null,null],
 111774:[54696,"_Stadion Olympik",26,null,null],
 111779:[29000,"_Stadion Olympik",26,null,null],
 111817:[18528,"_Union Park (Euro Arena)",26,null,null],
 111821:[12000,"_Stadion 23. Maj",19,"Ernst Baumeister",19],
 111822:[8100,"_Euro Park",26,"Manfred Schmid",26],
 111839:[54856,"_Stadion Hanguk",26,null,null],
 111928:[18000,"_Crown Lane",26,null,null],
 111974:[21525,"_Forest Park Stadium (Square Ground)",26,"Alessio Dionisi",26],
 111993:[7623,"_Aloha Park",26,"Edoardo Gorini",26],
 112001:[23018,"_Estadio El Medio",26,null,null],
 112019:[20630,"_Estadio El Medio",19,"Jhon Jaime Gómez",19],
 112026:[16867,"_Estadio Presidente G.Lopes",26,"Cristian Bucchi",19],
 112075:[8000,"_Stadion Neder",19,"Dietmar Kühbauer",19],
 112092:[20223,"_Stadion 23. Maj",19,null,null],
 112093:[39694,"Panasonic Stadium Suita",19,null,null],
 112096:[21701,"_Al Jayeed Stadium (Stade Kokoto)",26,"Steven Gerrard",26],
 112115:[22333,"_Union Park (Euro Arena)",26,"Yoon Jong Hwan",26],
 112116:[15600,"_Arena d'Oro",19,"Mauricio Larriera",19],
 112134:[18500,"_Forest Park Stadium (Square Ground)",26,null,null],
 112139:[25000,"_Stade Municipal",26,"Luís Castro",26],
 112162:[61443,"_Stadion Hanguk",19,null,null],
 112165:[58680,"_Stadion Olympik",19,null,null],
 112168:[24209,"_Union Park (Euro Arena)",26,"Fabio Caserta",26],
 112172:[47069,"Red Bull Arena (Leipzig)",26,null,null],
 112199:[8022,"_Court Lane",26,"Stefan Billborn",26],
 112200:[3000,"_Town Park",19,"Svein Maalen",19],
 112224:[30050,"_Stade Municipal",26,"Aurelio Vidmar",26],
 112254:[7850,"_Town Park",26,null,null],
 112259:[9300,"_Molton Road (Sheldon Stadium)",26,null,null],
 112260:[5327,"_Crown Lane",26,null,null],
 112276:[6833,"_Union Park (Euro Arena)",19,null,null],
 112378:[61000,"_Stadion Olympik",26,null,null],
 112387:[62241,"King Abdullah Sports City",19,"Pablo Guede",19],
 112389:[5200,"_Al Jayeed Stadium (Stade Kokoto)",19,"Mircea Rednic",19],
 112390:[19950,"_Al Jayeed Stadium (Stade Kokoto)",26,"Slaven Bilić",26],
 112391:[11000,"_Al Jayeed Stadium (Stade Kokoto)",19,"Aleksandar Stanojević",19],
 112392:[25000,"_Al Jayeed Stadium (Stade Kokoto)",26,"Igor Jovićević",26],
 112393:[25000,"_Al Jayeed Stadium (Stade Kokoto)",26,"Péricles",26],
 112408:[33195,"_Al Jayeed Stadium (Stade Kokoto)",26,"Giorgos Donis",26],
 112409:[4164,"_Town Park",19,null,null],
 112425:[10700,"_Town Park",19,"Allan Kuhn",19],
 112427:[30000,"_Waldstadion (Fussballstadion)",26,"Mark Rudan",26],
 112429:[18000,"_Union Park (Euro Arena)",26,null,null],
 112444:[41484,"_Sanderson Park (FIFA 13 NEW generic)",19,null,null],
 112448:[20246,"_Stadion Olympik",19,null,null],
 112476:[15765,"_Arena del Centenario (Estadio del Pueblo)",19,null,null],
 112505:[6156,"_Town Park",26,"Dominik Nowak",19],
 112516:[7500,"_Euro Park",19,"Pepa",19],
 112523:[8000,"_Arena del Centenario (Estadio del Pueblo)",19,"Luis Fernando Suárez",19],
 112526:[12000,"_Arena d'Oro",19,"Rubén Bedoya",19],
 112527:[20630,"_Estadio El Medio",19,"Diego Corredor",19],
 112528:[22000,"_Arena d'Oro",19,"Néstor Craviotto",19],
 112531:[12000,"_Arena d'Oro",19,"Miguel Riffo",19],
 112533:[21170,"_Arena d'Oro",19,"Gerardo Ameli",19],
 112534:[30448,"_O Dromo",19,"Francisco Bozán",19],
 112535:[10000,"_Arena d'Oro",19,"Victor Rivero",19],
 112537:[31043,"_Stadion 23. Maj",19,null,null],
 112540:[56842,"_Stadion Olympik",26,null,null],
 112578:[14000,"_Arena del Centenario (Estadio del Pueblo)",26,"Jorge Luis Bernal",19],
 112579:[10400,"_Aloha Park",19,"Juan Cruz Real",19],
 112584:[22360,"_Estadio Presidente G.Lopes",19,"Javier Torrente",19],
 112606:[25500,"_Ivy Lane",26,null,null],
 112655:[8000,"_Arena del Centenario (Estadio del Pueblo)",19,"Jaime Vera",19],
 112668:[7703,"_Molton Road (Sheldon Stadium)",19,"Diego Osella",19],
 112670:[57000,"_O Dromo",26,"Juan Pablo Vojvoda",19],
 112709:[18526,"_Estadio Presidente G.Lopes",19,"Miguel Ponce",19],
 112791:[16134,"_Court Lane",26,"Leonardo Semplici",19],
 112828:[47309,"_Stadion Europa",26,null,null],
 112836:[19694,"_Stadion Neder",19,null,null],
 112885:[42500,"Mercedes-Benz Stadium (Atlanta)",26,null,null],
 112903:[12000,"_Aloha Park",19,"José Manuel Rodríguez",19],
 112970:[12000,"_Arena d'Oro",19,"Juan Carlos Álvarez",19],
 112977:[18000,"_Stadion Hanguk",19,null,null],
 112978:[30040,"_Union Park (Euro Arena)",26,null,null],
 112983:[22320,"_Stadion Europa",19,null,null],
 112990:[6000,"_Al Jayeed Stadium (Stade Kokoto)",26,"Frank Vercauteren",19],
 112992:[28000,"_Union Park (Euro Arena)",19,"Carlos Mario Hoyos",19],
 112996:[22000,"BMO Stadium",26,null,null],
 113057:[7000,"_Al Jayeed Stadium (Stade Kokoto)",26,"Vuk Rašović",26],
 113142:[10842,"_Stadion Neder",26,"Fatih Tekke",26],
 113157:[36906,"_Stadion Hanguk",19,null,null],
 113160:[24130,"_Forest Park Stadium (Square Ground)",19,null,null],
 113161:[15200,"_Euro Park",19,null,null],
 113173:[8466,"_Town Park",19,"Ian Burchnall",19],
 113219:[24000,"_Al Jayeed Stadium (Stade Kokoto)",19,"Francisco Arce",19],
 113222:[3000,"_Al Jayeed Stadium (Stade Kokoto)",19,"Daniel Isăilă",19],
 113259:[27044,"_Molton Road (Sheldon Stadium)",19,"Erol Bulut",19],
 113458:[10250,"_Town Park",26,"Christer Mattiasson",26],
 113459:[4444,"_Town Park",26,"Christian Michelsen",19],
 113876:[6500,"_Town Park",19,"Johan Sandahl",19],
 113948:[18555,"_Estadio de las Artes (Generic Stadium NG)",19,null,null],
}

// Denominaciones históricas independientes de aforo, obras y ediciones manuales.
const nombresSedes26={
 241:"Camp Nou", // FC Barcelona
 21:"Allianz Arena", // FC Bayern München
 48:"Stadio San Paolo", // Napoli
 69:"Stade Louis II", // AS Monaco
 237:"Estádio José Alvalade", // Sporting CP
 39:"Stadio Atleti Azzurri d'Italia", // Atalanta
 54:"Stadio Olimpico Grande Torino", // Torino
 327:"Vodafone Park", // Beşiktaş JK
 100765:"RZD Arena", // FC Lokomotiv
 1819:"Stade Geoffroy-Guichard", // AS Saint-Étienne
 110374:"Stadio Artemio Franchi", // Fiorentina
 1837:"Stadio Luigi Ferraris", // Sampdoria
 65:"Stade Pierre-Mauroy", // Lille OSC
 325:"Türk Telekom Stadium", // Galatasaray SK
 326:"Şükrü Saracoğlu Stadium", // Fenerbahçe SK
 1876:"Monumental Antonio Vespucio Liberti", // River Plate
 1896:"Estádio Municipal de Braga", // Sporting Clube de Braga
 101014:"Başakşehir Fatih Terim Stadyumu", // Medipol Başakşehir FK
 1032:"Estadio BBVA", // Monterrey
 280:"Georgios Karaiskakis", // Olympiacos FC
 1842:"Sardegna Arena", // Cagliari
 55:"Stadio Friuli", // Udinese
 70:"Stade de la Mosson", // Montpellier HSC
 71:"Stade de la Beaujoire", // FC Nantes
 72:"Allianz Riviera", // OGC Nice
 74:"Roazhon Park", // Stade Rennais FC
 1629:"Arena do Grêmio", // Grêmio
 111974:"Mapei Stadium – Città del Tricolore", // Sassuolo
 393:"Toumba", // PAOK
 1970:"Estadio Universitario", // Tigres UANL
 101047:"NSC Olimpiyskiy", // Dynamo Kyiv
 189:"Stadio Renato Dall'Ara", // Bologna
 231:"Jan Breydel Stadium", // Club Brugge KV
 1035:"Mineirão", // Atlético Mineiro
 1048:"Beira-Rio", // Internacional
 59:"Matmut Atlantique", // FC Girondins de Bordeaux
 315:"VEB Arena", // PFC CSKA
 76:"Stade de la Meinau", // RC Strasbourg Alsace
 78:"Celtic Park", // Celtic
 1887:"Estádio D. Afonso Henriques", // Vitória SC
 379:"Stade Auguste Delaune", // Stade de Reims
 112791:"Stadio Paolo Mazza", // SPAL
 673:"Luminus Arena", // KRC Genk
 191:"Red Bull Arena", // FC Red Bull Salzburg
 110556:"Stadio Luigi Ferraris", // Genoa
 246:"De Kuip", // Feyenoord
 1530:"Stade Raymond Kopa", // Angers SCO
 266:"Eden Arena", // SK Slavia Praha
 1809:"Stadium Municipal", // Toulouse FC
 278:"Estadio Olímpico de Atenas", // AEK Athens
 1816:"Stade de la Licorne", // Amiens SC
 50:"Stadio Ennio Tardini", // Parma
 567:"Maracanã", // Fluminense
 568:"Mineirão", // Cruzeiro
 62:"Stade du Roudourou", // En Avant Guingamp
 86:"Ibrox Stadium", // Rangers FC
 896:"St. Jakob-Park", // FC Basel 1893
 192:"Stadio Marc'Antonio Bentegodi", // AC ChievoVerona
 224:"Stade des Costières", // Nîmes Olympique
 232:"Stade Maurice Dufrasne", // Standard de Liège
 517:"Estádio Nilton Santos", // Botafogo
 112139:"King Fahd International Stadium", // Al Nassr
 111657:"Stadio Benito Stirpe", // Frosinone
 110144:"Estadio Corona", // Santos Laguna
 110147:"Estadio Hidalgo", // Pachuca
 110406:"Brigadier General Estanislao López", // Colón
 1882:"Nemesio Díez", // Toluca
 111710:"Norberto \"Tito\" Tomaghello", // Defensa y Justicia
 1900:"Parque de Jogos Comendador Joaquim de Almeida Freitas", // Moreirense FC
 1903:"Stadion Galgenwaard", // FC Utrecht
 1906:"AFAS Stadion", // AZ Alkmaar
 110468:"Doosan Arena", // Viktoria Plzeň
 674:"Ghelamco Arena", // KAA Gent
 101026:"Bornova Stadium", // Göztepe SK
 436:"Şenol Güneş Sports Complex", // Trabzonspor
 459:"El Molinón – Enrique Castro Quini", // Real Sporting de Gijón
 210:"Stade Michel d’Ornano", // Stade Malherbe Caen
 1746:"Stadio Carlo Castellani", // Empoli
 211:"Stadion Maksimir", // Dinamo Zagreb
 229:"Constant Vanden Stock Stadium", // RSC Anderlecht
 230:"Bosuilstadion", // Royal Antwerp FC
 110569:"Stade Gaston Gérard", // Dijon FCO
 1013:"Pedro Bidegain", // San Lorenzo de Almagro
 113142:"Bahçeşehir Okulları Stadium", // Alanyaspor
 267:"Stadion Letná", // Sparta Praha
 1807:"Hillsborough Stadium", // Sheffield Wednesday
 1053:"Vila Belmiro", // Santos
 111651:"BMO Field", // Toronto FC
 819:"Parken", // FC København
 1843:"Stadio Renzo Barbera", // Palermo FC
 110395:"Ciudad de Lanús - Néstor Díaz Pérez", // Lanús
 1598:"Arena Fonte Nova", // Bahia
 1854:"Carlos Belmonte", // Albacete Balompié
 68:"Stade Saint-Symphorien", // FC Metz
 1880:"Estadio Akron", // Guadalajara
 91:"Pride Park Stadium", // Derby County
 1884:"Apostolos Nikolaidis", // Panathinaikos FC
 112476:"Arena Condá", // Chapecoense
 111711:"Tomás Adolfo Ducó", // Huracán
 1889:"Estádio Nacional do Jamor", // B-SAD
 1898:"Estádio do Bessa", // Boavista FC
 1909:"GelreDome", // Vitesse
 110975:"San Carlos de Apoquindo", // Universidad Católica
 112001:"Independência", // América Mineiro
 900:"Stade de Suisse", // BSC Young Boys
 110980:"Monumental David Arellano", // Colo-Colo
 112026:"Stadio Ciro Vigorito", // Benevento
 101020:"Kadir Has Stadium", // Kayserispor
 101033:"Konya Büyükşehir Stadium", // Konyaspor
 101037:"Yeni Rize Şehir Stadı", // Çaykur Rizespor
 687:"Mapfre Stadium", // Columbus Crew
 688:"Audi Field", // DC United
 1719:"Barradão", // Vitória
 696:"Children’s Mercy Park", // Sporting Kansas City
 110781:"Estadio León", // León
 206:"Stadio Marc'Antonio Bentegodi", // Hellas Verona FC
 111839:"Tianhe Stadium", // Guangzhou FC
 101088:"José Amalfitani", // Vélez Sarsfield
 742:"Büyüksehir Belediyesi Stadium", // Bursaspor
 744:"Estádio dos Arcos", // Rio Ave FC
 110827:"Carlos Tartiere", // Real Oviedo
 111339:"Recep Tayyip Erdoğan Stadium", // Kasımpaşa SK
 101100:"Atanasio Girardot", // Atlético Nacional
 101101:"Metropolitano Roberto Meléndez", // Junior FC
 1793:"Madejski Stadium", // Reading FC
 260:"Heliodoro Rodríguez López", // CD Tenerife
 518:"Estádio Municipal Eng. Manuel Branco Teixeira", // GD Chaves
 112134:"Talen Energy Stadium", // Philadelphia Union
 1801:"Deepdale", // Preston North End
 1039:"Arena da Baixada", // Club Athletico Paranaense
 101146:"Noevir Stadium Kobe", // Vissel Kobe
 111138:"Allianz Field", // Minnesota United FC
 111139:"Stade Saputo", // CF Montréal
 298:"Lerkendal Stadion", // Rosenborg BK
 111678:"Estadio Caliente", // Tijuana
 320:"Stadion", // Malmö FF
 110150:"La Corregidora", // Querétaro
 110152:"Estadio Cuauhtémoc", // Puebla FC
 88:"St Andrew's", // Birmingham City
 1881:"Olímpico Universitario", // Pumas UNAM
 111708:"Monumental José Fierro", // Atlético Tucumán
 111715:"José Dellagiovanna", // Tigre
 1893:"Estádio do Marítimo", // Marítimo
 113259:"Malatya Stadium", // Yeni Malatyaspor
 111730:"Todoroki Athletics Stadium", // Kawasaki Frontale
 1919:"Ashton Gate", // Bristol City
 111239:"Audi Sportpark", // FC Ingolstadt 04
 101007:"Eryaman Stadium", // MKE Ankaragücü
 15005:"Regenboogstadion", // SV Zulte Waregem
 670:"Stade du Pays de Charleroi", // Royal Charleroi Sporting Club
 1438:"Estádio de São Miguel", // Santa Clara
 160:"Ruhrstadion", // VfL Bochum 1848
 110502:"Merck-Stadion am Böllenfalltor", // SV Darmstadt 98
 680:"Stayen", // Sint-Truidense VV
 101041:"4 Eylül Stadium", // Sivasspor
 693:"Toyota Park", // Chicago Fire
 112828:"Yankee Stadium", // New York City FC
 190:"Stadio Mario Rigamonti", // Brescia
 199:"Stadio Renato Curi", // Perugia
 111048:"Vila Capanema", // Paraná
 111057:"Ilha do Retiro", // Sport Club do Recife
 100831:"Santo Domingo", // AD Alcorcón
 1516:"MCH Arena", // FC Midtjylland
 111340:"Akhisar Stadyumu", // Akhisar Belediyespor
 110831:"Anxo Carro", // CD Lugo
 244:"La Romareda", // Real Zaragoza
 110580:"Dr. Lisandro de la Torre", // Rosario Central
 110329:"Millerntor-Stadion", // FC St. Pauli
 1028:"Estadio Morelos", // Atlético Morelia
 112670:"Mario Alberto Kempes", // Talleres
 110373:"Stadio Arechi", // US Salernitana 1919
 112168:"Stadio San Vito-Gigi Marulla", // Cosenza
 10031:"Estádio Municipal de Portimão", // Portimonense SC
 111928:"Avaya Stadium", // San Jose Earthquakes
 111674:"King Fahd International Stadium", // Al Shabab
 110396:"Marcelo Bielsa", // Newell's Old Boys
 576:"Holstein-Stadion", // Holstein Kiel
 110404:"Florencio Sola", // CA Banfield
 111434:"Stadio Giovanni Zini", // Cremonese
 1871:"Stadion Wojska Polskiego", // Legia Warszawa
 110929:"FNB Stadium", // Kaizer Chiefs
 111706:"Malvinas Argentinas", // Godoy Cruz
 97:"The Den", // Millwall FC
 110178:"BWT-Stadion am Hardtwald", // SV Sandhausen
 1891:"Estádio da Madeira", // CD Nacional
 111716:"15 de Abril", // Club Atlético Unión
 111722:"Manuel Murillo Toro", // Deportes Tolima
 378:"Stade Francis-Le Blé", // Stade Brestois 29
 1915:"Noordlease Stadion", // FC Groningen
 1917:"DW Stadium", // Wigan Athletic
 111235:"Voith-Arena", // 1. FC Heidenheim 1846
 112516:"Estádio João Cardoso", // CD Tondela
 650:"Cars Jeans Stadion", // ADO Den Haag
 110734:"Stadio Ezio Scida", // Crotone
 111768:"Workers’ Stadium", // Beijing Guoan
 665:"Estádio do Bonfim", // Vitória FC
 666:"Estádio do Clube Desportivo das Aves", // CD Aves
 112540:"Shanghai Stadium", // Shanghai Port
 417:"Aker Stadion", // Molde FK
 682:"Versluys Arena", // KV Oostende
 111019:"Diego Armando Maradona", // Argentinos Juniors
 433:"Friends Arena", // AIK
 691:"Gillette Stadium", // New England Revolution
 15029:"Nacional Julio Martínez Prádanos", // Universidad de Chile
 695:"Toyota Stadium", // FC Dallas
 1473:"Ulsan Munsu Football Stadium", // Ulsan HD FC
 1477:"Jeonju World Cup Stadium", // Jeonbuk Hyundai Motors
 200:"Stadio Adriatico-Giovanni Cornacchia", // Pescara
 111575:"Saitama Stadium 2002", // Urawa Red Diamonds
 111065:"Rio Tinto Stadium", // Real Salt Lake
 101083:"Jorge Luis Hirschi", // Estudiantes de La Plata
 101084:"Juan Carmelo Zerillo", // Gimnasia y Esgrima La Plata
 477:"Los Pajaritos", // CD Numancia
 112606:"Orlando City Stadium", // Orlando City SC
 741:"Antalya Stadium", // Antalyaspor
 101102:"Estadio Deportivo Cali", // Deportivo Cali
 101103:"Atanasio Girardot", // Independiente Medellín
 101104:"El Campín", // Independiente Santa Fe
 100081:"Guldensporen Stadion", // KV Kortrijk
 101105:"El Campín", // Millonarios FC
 101114:"Estadio Jalisco", // Atlas FC
 254:"Allianz Stadion", // SK Rapid
 101121:"Estadio Victoria", // Necaxa
 3:"Ewood Park", // Blackburn Rovers
 4:"University of Bolton Stadium", // Bolton Wanderers
 269:"Brøndby Stadium", // Brøndby IF
 100634:"Polman Stadion", // Heracles Almelo
 101147:"Kashima Soccer Stadium", // Kashima Antlers
 101148:"Yanmar Stadium Nagai", // Cerezo Osaka
 101150:"Ajinomoto Stadium", // FC Tokyo
 543:"Continental Arena", // SSV Jahn Regensburg
 1825:"MSV-Arena", // MSV Duisburg
 10019:"Estádio Marcolino de Castro", // CD Feirense
 294:"Stade de l'Aube", // ESTAC Troyes
 1847:"Stadio Cino e Lillo Del Duca", // Ascoli
 57:"Stade de l'Abbé-Deschamps", // AJ Auxerre
 110911:"Stadio Pino Zaccheria", // Foggia
 64:"Stade Bollaert-Delelis", // RC Lens
 110912:"Stadio Euganeo", // Padova
 1861:"Estadio de los Juegos Mediterráneos", // UD Almería
 77:"Pittodrie Stadium", // Aberdeen
 82:"Rugby Park", // Kilmarnock
 110930:"Orlando Stadium", // Orlando Pirates
 347:"Stadio Via del Mare", // Lecce
 111707:"José María Minella", // CA Aldosivi
 94:"Portman Road", // Ipswich Town
 873:"Stadion Lecha", // Lech Poznań
 111724:"Jinan Olympic Sports Center", // Shandong Taishan
 1913:"Abe Lenstra Stadion", // SC Heerenveen
 111993:"Stadio Pier Cesare Tombolato", // Cittadella
 634:"Fortuna Sittard Stadion", // Fortuna Sittard
 1914:"MAC³PARK Stadion", // PEC Zwolle
 110741:"Stadio Alberto Picco", // Spezia
 112535:"Nicolás Chahuán Nazar", // Unión La Calera
 15019:"Nou Estadi de Tarragona", // Gimnàstic de Tarragona
 111022:"Julio César Villagra", // Belgrano de Córdoba
 110770:"Stade Tourbillon", // FC Sion
 694:"Dick’s Sporting Goods Park", // Colorado Rapids
 698:"BBVA Compass Stadium", // Houston Dynamo
 112578:"Alberto Grisales", // Águilas Doradas
 708:"Tele2 Arena", // Hammarby Fotboll
 111817:"Stade Charléty", // Paris FC
 111059:"Arena Castelão", // Ceará Sporting Club
 468:"Manuel Martínez Valero", // Elche CF
 469:"Francisco de la Hera", // Extremadura UD
 1750:"Jan Breydel Stadium", // Cercle Brugge KSV
 2007:"Daknamstadion", // KSC Lokeren Oost-Vlaanderen
 217:"Stade du Moustoir", // FC Lorient
 112092:"Toyota Stadium", // Nagoya Grampus
 2013:"Kehrweg Stadion", // AS Eupen
 101099:"Pascual Guerrero", // América de Cali
 749:"Kazım Karabekir Stadyumu", // Erzurumspor FK
 110066:"Cerro del Espino", // Rayo Majadahonda
 111091:"Stadion Energa Gdańsk", // Lechia Gdańsk
 110581:"Presbítero Bartolomé Grella", // Patronato
 503:"Rudolf-Harbig-Stadion", // Dynamo Dresden
 506:"Erzgebirgsstadion", // FC Erzgebirge Aue
 252:"Waldstadion Pasching", // LASK Linz
 110588:"MDCC-Arena", // 1. FC Magdeburg
 256:"Generali Arena", // FK Austria Wien
 1797:"New York Stadium", // Rotherham United
 113157:"Edion Stadium Hiroshima", // Sanfrecce Hiroshima
 112393:"King Abdullah Sport City Stadium", // Al Taawoun FC
 272:"Nature Energy Park", // Odense Boldklub
 1815:"Stade Gabriel Montpied", // Clermont Foot 63
 112408:"King Abdulaziz Sports City", // Al Wahda
 112409:"Stadio Sandro Cabassi", // Carpi
 1823:"Stade Marcel Picot", // AS Nancy Lorraine
 101151:"Nissan Stadium", // Yokohama F. Marinos
 111400:"Sydney Football Stadium", // Sydney FC
 100651:"Seacon Stadion – De Koel", // VVV-Venlo
 112429:"Yuexiushan Stadium", // Guangzhou City
 1844:"Stadio Armando Picchi", // Livorno
 112444:"Sapporo Dome", // Consadole Sapporo
 110145:"Luis Pirata Fuente", // CD Veracruz
 110913:"Freethiel Stadion", // Waasland-Beveren
 1867:"Nuevo Arcángel", // Córdoba CF
 80:"Tynecastle Park", // Hearts
 81:"Easter Road", // Hibernian
 112978:"Langfang Stadium", // Hebei FC
 89:"The Valley", // Charlton Athletic
 112992:"Alfonso López", // Atlético Bucaramanga
 111713:"Ingeniero Hilario Sánchez", // Club Atlético San Martín
 614:"Stade François Coty", // AC Ajaccio
 110955:"Hongkou Football Stadium", // Shanghai Shenhua
 111723:"Departamental Libertad", // Deportivo Pasto
 1904:"Rat Verlegh Stadion", // NAC Breda
 1907:"Koning Willem II Stadion", // Willem II
 110456:"Stade du Hainaut", // Valenciennes FC
 894:"Letzigrund", // FC Zürich
 1923:"Kenilworth Road", // Luton Town
 112523:"Metropolitano de Techo", // La Equidad
 1932:"Oakwell", // Barnsley
 112527:"La Independencia", // Patriotas Boyacá
 112533:"Regional Calvo y Bascuñán", // CD Antofagasta
 112534:"Ester Roa Rebolledo", // CD Universidad de Concepción
 919:"Brann Stadion", // SK Brann
 920:"Intility Arena", // Vålerenga Fotball
 110745:"Stadion Jagiellonii", // Jagiellonia Białystok
 165:"Sportpark Ronhof Thomas Sommer", // SpVgg Greuther Fürth
 1971:"Van Donge & De Roo Stadion", // Excelsior
 111035:"Estadio Universitario BUAP", // Lobos BUAP
 702:"Nya Parken", // IFK Norrköping
 710:"Tele2 Arena", // Djurgårdens IF
 111560:"Stade Le Canonnier", // Royal Excel Mouscron
 1738:"Stade Océane", // Le Havre AC
 205:"Stadio Pier Luigi Penzo", // Venezia
 209:"Merkur-Arena", // SK Sturm Graz
 982:"Seoul World Cup Stadium", // FC Seoul
 983:"Suwon World Cup Stadium", // Suwon Samsung Bluewings
 111327:"Estadio CAP", // CD Huachipato
 112096:"Prince Mohamed bin Fahd Stadium", // Al Ettifaq
 226:"Stade Auguste Bonal", // FC Sochaux-Montbéliard
 101106:"Palogrande", // Once Caldas
 112378:"Dalian Sports Center", // Dalian Professional
 112389:"King Salman Sport City Stadium", // Al Faisaly
 112391:"Prince Saud bin Jalawi Stadium", // Al Qadsiah FC
 112392:"King Abdullah Sport City Stadium", // Al Raed
 113160:"Best Amenity Stadium", // Sagan Tosu
 1805:"Stade des Alpes", // Grenoble Foot 38
 100628:"De Oude Meerdijk", // FC Emmen
 1813:"Stade René Gaillard", // Chamois Niortais FC
 101144:"Yamaha Stadium", // Júbilo Iwata
 101149:"IAI Stadium Nihondaira", // Shimizu S-Pulse
 112162:"Nanjing Olympic Sports Center", // Jiangsu FC
 111399:"Perth Oval", // Perth Glory
 1832:"Wildparkstadion", // Karlsruher SC
 10032:"Stadio Cornaredo", // FC Lugano
 820:"Aalborg Portland Park", // Aalborg Boldspilklub
 319:"Gamla Ullevi", // IFK Göteborg
 322:"Letzigrund", // Grasshopper Club Zürich
 112199:"Sarpsborg Stadion", // Sarpsborg 08 FF
 83:"Fir Park", // Motherwell FC
 111714:"La Ciudadela", // San Martín de Tucumán
 635:"De Vijverberg", // De Graafschap
 897:"Swissporarena", // FC Luzern
 110977:"Santa Laura – Universidad SEK", // Unión Española
 112531:"Tierra de Campeones", // Deportes Iquique
 110746:"Stadion im. Floriana Krygiera", // Pogoń Szczecin
 1949:"Glanford Park", // Scunthorpe United
 1951:"Kassam Stadium", // Oxford United
 113057:"King Salman Sport City Stadium", // Al Fayha
 167:"MSV-Arena", // KFC Uerdingen 05
 700:"Borås Arena", // IF Elfsborg
 1474:"Pohang Steel Yard", // Pohang Steelers
 1475:"Gwangyang Football Stadium", // Jeonnam Dragons
 112579:"Daniel Villa Zapata", // Alianza FC
 1478:"Jeju World Cup Stadium", // Jeju United FC
 711:"Bravida Arena", // BK Häcken
 111328:"Municipal de La Cisterna", // CD Palestino
 487:"Stadion an der Bremer Brücke", // VfL Osnabrück
 101097:"Bicentenario de La Florida", // Audax Italiano
 492:"BRITA-Arena", // SV Wehen Wiesbaden
 110316:"Stade Ange Casanova", // GFC Ajaccio
 111086:"Arena Gliwice", // Piast Gliwice
 112115:"Chuncheon Songam Sports Town", // Gangwon FC
 112116:"El Teniente", // CD O'Higgins
 1788:"Right to Dream Park", // FC Nordsjælland
 110597:"Hänsch-Arena", // SV Meppen
 1798:"Stadium MK", // Milton Keynes Dons
 112390:"Prince Abdullah bin Jalawi Stadium", // Al Fateh
 2055:"Gimcheon Stadium", // Gimcheon Sangmu FC
 2056:"DGB Daegu Bank Park", // Daegu FC
 1804:"Valley Parade", // Bradford City
 271:"Ceres Park", // Aarhus Gymnastikforening
 112655:"La Granja", // Curicó Unido
 27:"Ostseestadion", // FC Hansa Rostock
 113948:"Stade de la Méditerranée", // AS Béziers
 29:"Fritz-Walter-Stadion", // 1. FC Kaiserslautern
 1569:"Stadion im. Kazimierza Górskiego", // Wisła Płock
 111393:"Hindmarsh Stadium", // Adelaide United
 111397:"AAMI Park", // Melbourne Victory
 550:"Ostalb Arena", // VfR Aalen
 112427:"Western Sydney Stadium", // Western Sydney Wanderers
 113458:"Studenternas IP", // IK Sirius
 1596:"Idrottsparken", // GIF Sundsvall
 113219:"Prince Mohammed bin Abdulaziz Stadium", // Ohod Club
 113222:"Al-Hazem Club Stadium", // Al Hazem FC
 1873:"Stadion im. Henryka Reymana", // Wisła Kraków
 112983:"Haihe Education Park Stadium", // Tianjin Tianhai FC
 112224:"AAMI Park", // Melbourne City FC
 110197:"Flyeralarm Arena", // FC Würzburger Kickers
 112505:"Stadion im. Orła Białego", // Miedź Legnica
 127:"New Meadow", // Shrewsbury Town
 898:"kybunpark", // FC St.Gallen 1879
 112260:"Highbury Stadium", // Fleetwood Town
 1929:"Home Park", // Plymouth Argyle
 142:"Keepmoat Stadium", // Doncaster Rovers
 1938:"ABAX Stadium", // Peterborough United
 1940:"Field Mill", // Mansfield Town
 112276:"Stade de la Source", // US Orléans Loiret Football
 149:"Sincil Bank", // Lincoln City
 111766:"Westpac Stadium", // Wellington Phoenix
 110747:"Stadion im. Józefa Piłsudskiego", // Cracovia
 110749:"Stadion Zagłębia", // Zagłębie Lubin
 111774:"Tianjin Olympic Center Stadium", // Tianjin Jinmen Tiger
 15009:"Stadion Schnabelholz", // SC Rheindorf Altach
 1954:"Roots Hall", // Southend United
 420:"Stadion im. Ernesta Pohla", // Górnik Zabrze
 110500:"Eintracht-Stadion", // Eintracht Braunschweig
 172:"Sportpark Unterhaching", // SpVgg Unterhaching
 110765:"Incheon Football Stadium", // Incheon United FC
 1456:"Skagerak Arena", // Odds Ballklubb
 100804:"McDiarmid Park", // St Johnstone FC
 112836:"Yurtec Stadium Sendai", // Vegalta Sendai
 112584:"Sausalito", // CD Everton de Viña del Mar
 111821:"BSFZ-Arena", // Admira Wacker
 111822:"Lavanttal-Arena", // Wolfsberger AC
 212:"Stade Gaston Petit", // La Berrichonne de Châteauroux
 111588:"Changwon Football Center", // Gyeongnam FC
 111082:"Stadion GOSiR", // Arka Gdynia
 111092:"Stadion Wrocław", // Śląsk Wrocław
 1785:"Pappelstadion", // SV Mattersburg
 2045:"Tivoli-Neu", // FC Wacker Innsbruck
 110592:"Stadion Zwickau", // FSV Zwickau
 112903:"Jaraguay", // Jaguares de Córdoba
 1800:"Ricoh Arena", // Coventry City
 113161:"Shonan BMW Stadium Hiratsuka", // Shonan Bellmare
 1802:"Priestfield Stadium", // Gillingham
 1803:"Bescot Stadium", // Walsall
 531:"Preußenstadion", // SC Preußen Münster
 113173:"Jämtkraft Arena", // Östersunds FK
 101145:"Sankyo Frontier Kashiwa Stadium", // Kashiwa Reysol
 33:"Grünwalder Stadion", // TSV 1860 München
 111395:"Suncorp Stadium", // Brisbane Roar
 112165:"Chongqing Olympic Sports Center", // Chongqing Dangdai Lifan
 111398:"McDonald Jones Stadium", // Newcastle Jets
 299:"Åråsen Stadion", // Lillestrøm SK
 111660:"Nord Energi Arena", // Vendsyssel FF
 113459:"Kristiansund Stadion", // Kristiansund BK
 822:"Vejle Stadium", // Vejle Boldklub
 837:"Oriel Park", // Dundalk
 112709:"Germán Becker", // Deportes Temuco
 110169:"Südstadion", // SC Fortuna Köln
 112990:"Al-Batin Club Stadium", // Al Batin
 110700:"Sportpark am Lotter Kreuz", // Sportfreunde Lotte
 621:"Almondvale Stadium", // Livingston FC
 1926:"Bloomfield Road", // Blackpool FC
 1933:"Adams Park", // Wycombe Wanderers
 112526:"Polideportivo Sur", // Envigado
 1935:"Colchester Community Stadium", // Colchester United
 112528:"Guillermo Plazas Alcid", // Atlético Huila
 110482:"Erdgas Sportpark", // Hallescher FC
 917:"Nadderud Stadion", // Stabæk Fotball
 918:"Aspmyra Stadion", // FK Bodø/Glimt
 1945:"Gigg Lane", // Bury
 922:"Marienlyst Stadion", // Strømsgodset IF
 1439:"Guldfågeln Arena", // Kalmar FF
 418:"Alfheim Stadion", // Tromsø IL
 1955:"Spotland Stadium", // Rochdale
 111779:"Zhengzhou Hanghai Stadium", // Henan FC
 1445:"Blue Water Arena", // Esbjerg fB
 1447:"Sydbank Park", // Sønderjyske Fodbold
 15015:"Pirelli Stadium", // Burton Albion
 111273:"Stade Pierre Brisson", // Red Star FC
 1962:"Memorial Stadium", // Bristol Rovers
 435:"Stade de la Maladière", // Neuchâtel Xamax
 1715:"Stockhorn Arena", // FC Thun
 1463:"Haugesund Stadion", // FK Haugesund
 705:"Behrn Arena", // Örebro SK
 112075:"NV Arena", // SKN St. Pölten
 111083:"Suzuki Arena", // Korona Kielce
 1786:"BioNutria Park Randers", // Randers FC
 111379:"Mechatronik Arena", // SG Sonnenhof Großaspach
 111396:"Central Coast Stadium", // Central Coast Mariners
 112425:"DS Arena", // Hobro
 561:"The New Lawn", // Forest Green Rovers
 306:"Tallaght Stadium", // Shamrock Rovers
 112977:"Guiyang Olympic Sports Center", // Guizhou FC
 1920:"Boundary Park", // Oldham Athletic
 112259:"Plough Lane", // AFC Wimbledon
 143:"St James Park", // Exeter City
 1937:"Meadow Lane", // Notts County
 112537:"Beijing Fengtai Stadium", // Beijing Renhe
 162:"Stadion der Freundschaft", // FC Energie Cottbus
 1446:"CASA Arena Horsens", // AC Horsens
 180:"Dens Park", // Dundee FC
 1480:"Brunton Park", // Carlisle United
 15048:"Prenton Park", // Tranmere Rovers
 1757:"Komplett Arena", // Sandefjord Fotball
 2017:"Stadion Hartberg", // TSV Hartberg
 100325:"Telia 5G -areena", // HJK Helsinki
 110313:"Crown Ground", // Accrington Stanley
 111089:"Stadion Ludowy", // Zagłębie Sosnowiec
 110591:"Ernst-Abbe-Sportfeld", // FC Carl Zeiss Jena
 110890:"Broadfield Stadium", // Crawley Town
 112448:"Transcosmos Stadium Nagasaki", // V-Varen Nagasaki
 112200:"EXTRA Arena", // Ranheim Fotball
 92:"Blundell Park", // Grimsby Town
 112254:"Rodney Parade", // Newport County
 1928:"Vale Park", // Port Vale
 1930:"Sixfields Stadium", // Northampton Town
 1934:"County Ground", // Swindon Town
 1936:"Whaddon Road", // Cheltenham Town
 112019:"La Independencia", // Boyacá Chicó FC
 184:"New Douglas Park", // Hamilton Academical FC
 100805:"St Mirren Park", // St. Mirren
 1524:"Sør Arena", // IK Start
 110854:"Estadi Municipal de Reus", // CF Reus Deportiu
 346:"Huish Park", // Yeovil Town
 361:"Broadhall Way", // Stevenage
 111769:"Changchun Stadium", // Changchun Yatai
 422:"Turners Cross", // Cork City
 423:"Richmond Park", // St Patrick's Athletic FC
 1959:"Moss Rose", // Macclesfield Town
 703:"Vångavallen", // Trelleborgs FF
 112668:"Lucio Fariña Fernández", // San Luis de Quillota
 305:"Dalymount Park", // Bohemian FC
 112970:"Metropolitano Ciudad de Itagüí", // Leones FC
 111705:"Grimsta IP", // IF Brommapojkarna
 357:"Globe Arena", // Morecambe
 121:"Gresty Road", // Crewe Alexandra
 1944:"Abbey Stadium", // Cambridge United
 113876:"Gavlevallen", // Dalkurd FF
 563:"The Showgrounds", // Sligo Rovers
 445:"The Brandywell", // Derry City
 753:"RSC", // Waterford FC
 111285:"Markets Field", // Limerick FC
 838:"Carlisle Grounds", // Bray Wanderers
}
