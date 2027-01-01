// LUF 2.0. Los índices históricos siguen vinculados al mismo ID FIFA.
const seedOrder=ids.slice().sort((a,b)=>catalogo[a][4]-catalogo[b][4])
for(const i of ids){
 const [name,o,b,country,k,fid]=catalogo[i]
 if(teams[i][3]!==fid)throw Error('ID de club incorrecto')
 teams[i][0]=name;teams[i][1]=o;teams[i][4]=country
}
pages.push('Planteles','Central de mercado','Finanzas','Jugadores','Informes técnicos','Estadísticas de jugadores','Objetivos y comparador','Entrenadores','Liberados')
pages[40]='Rendimiento de clubes';pages[41]='Buscar intercambios';pages[42]='Sincronización FIFA 19'
let rebuilding=false
const pro=()=>state.pro,P=()=>pro().players,C=i=>pro().clubs[i],squad=i=>C(i).ids.map(j=>P()[j])
// Delta derivado de FIFA19_FC26_Fase2.1.zip (SHA-256 409e0eda2cfad0404a97ba4442325afcc7367e63fc1bbdd935dc0ae08e4fe2f3).
// No contiene datos de partidas. Sustituciones: [índice, ID anterior, ID FIFA definitivo, nombre].
const replacements212=[
[2319,230384,230384,"Luciano"],
[2320,230347,230347,"Luciano Juba"],
[2321,230225,230225,"Fabrício Bruno"],
[2322,230184,230184,"Lucas Piton"],
[2323,230197,279027,"Javi Rodríguez"],
[2324,230349,279015,"Victor Froholdt"],
[2325,230280,265726,"César Tárrega"],
[2326,230453,243256,"Oleksandr Pikhalyonok"],
[2327,230463,219908,"Bruno Nazario"],
[2328,230524,251156,"Adriano Bertaccini"],
[2330,230230,233814,"Jhohan Romaña"],
[2331,230175,247866,"Cezary Miszta"],
[2332,236142,263468,"Yassine Kechta"],
[2333,230329,217338,"Jari Vandeputte"],
[2334,230283,76416,"Christian Kofane"],
[2335,230181,256776,"Isaac Schmidt"],
[2336,230176,202089,"Luis Mejía"],
[2337,236113,275238,"Niko Sigur"],
[2338,230459,273459,"Chris Rigg"],
[2339,230233,246137,"Kayne Ramsay"],
[3369,230313,230313,"Robert Arboleda"],
[3370,230216,230216,"Paulo Henrique"],
[3371,230312,230312,"Rafael"],
[3372,230212,230212,"Jemmes"],
[3373,230183,230183,"Renê"],
[3374,230431,73374,"Christantus Uche"],
[3375,230437,241004,"Felipe Carballo"],
[3376,230354,276493,"Santiago Mouriño"],
[3377,236075,277252,"Samuel Dahl"],
[3378,230408,79948,"Tomáš Ladra"],
[3379,230276,74835,"Santiago Lencina"],
[3380,230277,214968,"Federico Mancuello"],
[3381,230495,243047,"Alejandro Marqués"],
[3382,230362,269153,"Anton Gaaei"],
[3383,230398,263393,"Pablo Tomeo"],
[3384,230513,266585,"Daniel Mosquera"],
[3385,233999,269795,"Martin Delavallée"],
[3386,236145,270109,"Martim Neto"],
[3387,236164,277901,"Luka Stojković"],
[3388,230288,254507,"Manu Nieto"],
[3389,234016,72611,"Aimé Omgba"],
[3518,230271,230271,"Raphael Veiga"],
[3519,230234,230234,"Marlon Freitas"],
[3520,230337,72745,"Lautaro Rivero"],
[3521,230323,255266,"Obed Nkambadio"],
[3522,230381,248278,"Justin de Haas"],
[3523,230507,227527,"Fábio Abreu"],
[3524,230199,271266,"Givairo Read"],
[3525,230218,246817,"Javier Méndez"],
[3526,230466,264452,"Ringo Meerveld"],
[3527,230530,268395,"Vladyslav Kochergin"],
[3528,230278,274226,"Mert Kömür"],
[3530,230335,278262,"Lucas Mincarelli"],
[3531,230332,269301,"Nicolas Kristof"],
[3532,230273,261993,"Álex Cardero"],
[3533,230372,278430,"Lautaro Vargas"],
[3534,230247,70694,"Thomas Claes"],
[3535,230221,254265,"Florent Poulolo"],
[3536,230287,269475,"Zac Sapsford"],
[3537,230268,271548,"Oleg Ocheretko"],
[3538,236196,72973,"Facundo Kruger"],
[3557,230481,230481,"Giorgian De Arrascaeta"],
[3558,230379,230379,"Vitão"],
[3559,230388,271032,"Matte Smets"],
[3560,230208,72093,"Martim Fernandes"],
[3561,230328,269511,"Martin Jedlička"],
[3562,230324,256407,"Franco Petroli"],
[3563,230239,264095,"Hugo Sotelo"],
[3564,230417,76469,"Martín Río"],
[3565,230468,272612,"Brajan Gruda"],
[3566,230422,70971,"Sorriso"],
[3567,236190,255558,"Emin Bayram"],
[3568,230397,214659,"Nicolás Freire"],
[3569,230259,242081,"Agustín Almendra"],
[3570,230503,251961,"Rayan Philippe"],
[3571,230516,267593,"Daniel Fila"],
[3572,230485,257768,"Nicola Mosti"],
[3573,230399,256047,"Christopher Lungoyi"],
[3574,230220,270034,"Fabian Wilfinger"],
[3576,230303,80375,"Hamid Ahadad"],
[3577,236168,81462,"Axel Kouame"],
[3578,236143,79478,"Mawuli Mensah"],
[3802,230375,230375,"Léo Ortiz"],
[3803,230317,257635,"Ricardo Velho"],
[3804,230295,215054,"Víctor Cuesta"],
[3805,230401,277025,"Sampson Dweh"],
[3806,230355,272894,"Kévin Danois"],
[3807,230195,270821,"Mike Penders"],
[3808,230529,263711,"Rodrigo Huescas"],
[3809,230274,81231,"Matěj Šín"],
[3810,230497,73449,"Hamza Igamane"],
[3811,230333,262135,"David Møller Wolfe"],
[3812,230435,254982,"Michel Ndary Adopo"],
[3813,230358,279026,"Hugo Rincón"],
[3814,233982,269302,"Maurice Neubauer"],
[3815,230267,78423,"Jeppe Erenbjerg"],
[3816,230266,272911,"Franco Watson"],
[3817,230531,269725,"Louis Mouton"],
[3818,230506,256799,"Max Fenger"],
[3819,230490,251841,"Juan Manuel Zapata"],
[3820,230467,78469,"Dimitrios Kaloskamis"],
[3821,230192,279548,"César Olmedo"],
[3822,236192,279711,"Johannes Hummelvoll-Nuñez"],
[4549,230498,230498,"Eduardo Sasha"],
[4551,230475,275545,"Alan"],
[4552,230341,71305,"Joaquin Seys"],
[4553,230423,275976,"Mohammed Abu Fani"],
[4554,230339,262666,"Philipp Treu"],
[4555,230446,262525,"Luke McCowan"],
[4556,230424,242279,"Oriol Rey"],
[4557,230366,247368,"Juan Barinaga"],
[4558,230188,261262,"Sasha Marcich"],
[4559,230464,261261,"Justo Giani"],
[4560,230461,259522,"Bence Dárdai"],
[4561,230315,266803,"Răzvan Sava"],
[4562,230407,264284,"Rayyan Baniya"],
[4563,230299,271108,"Tani Oluwaseyi"],
[4564,230203,273835,"Lilian Raolisoa"],
[4565,230196,70582,"Jeremy Petris"],
[4566,236191,70810,"Luís Asué"],
[4567,230178,255817,"Eddy Mejía"],
[4568,234004,72137,"Ryad Hachem"],
[4569,234007,70022,"Rayan Lutin"],
[4570,230166,279565,"Diogo Pinto"],
[4571,236174,253833,"Agustín González"],
[4572,230214,73086,"Loni Laurent"],
[4573,230505,79378,"Uche Obiogumu"],
[5046,230250,263824,"Musab Al Juwair"],
[5047,230224,73466,"Yazan Al Arab"],
[5049,230198,266071,"Seiya Maikuma"],
[5050,230320,255981,"Zion Suzuki"],
[5051,230477,230665,"Gustavo Sauer"],
[5052,230374,240280,"Matheus Oliveira"],
[5053,236071,265993,"Welington"],
[5054,230420,246960,"Mohamed Ihattaren"],
[5055,230289,221955,"Jonatan Torres"],
[5056,233974,269694,"Radek Vitek"],
[5057,230263,269809,"Joaquín Vergés"],
[5058,230193,271451,"Dinis Pinto"],
[5060,230387,272690,"Gonzalo Mottes"],
[5061,230526,247040,"Orest Lebedenko"],
[5064,230474,268286,"Rodrigo Henrique"],
[5068,230447,243828,"Matty Longstaff"],
[5070,230523,81560,"Bachir Gueye"],
[5072,230403,71781,"Ibrahima Ba"],
[5184,230318,266282,"Kristijan Kahlina"],
[5185,230189,277283,"Jack Hinshelwood"],
[5186,230502,74896,"Franjo Ivanović"],
[5187,230202,264174,"Juanlu Sánchez"],
[5188,230252,269230,"Noah Sadiki"],
[5189,230465,271057,"Gustavo Sá"],
[5190,230209,79629,"Jair Cunha"],
[5191,236076,78784,"Mateo Chávez"],
[5192,234015,73288,"Dejan Zukić"],
[5193,230421,229459,"Nicolas Schiavi"],
[5194,233986,270926,"Niccolò Pierozzi"],
[5195,230382,271438,"Marco Moreno"],
[5196,230522,276602,"Assan Ouédraogo"],
[5199,236165,273577,"Joaquín Valiente"],
[5200,230200,256544,"Melayro Bogarde"],
[5201,236169,72267,"João Rego"],
[5204,230504,245501,"Isaac Olaofe"],
[5209,230236,71910,"Gustavo Albarracín"],
[5212,233976,263763,"Szymon Weirauch"],
[5214,230290,251848,"Robert Moldoveanu"],
[5554,230170,193359,"Rafael Romo"],
[5555,230344,262968,"Archie Brown"],
[5558,230215,74295,"Arseniy Batagov"],
[5561,230350,262668,"Jordy Makengo"],
[5564,230519,252386,"Kevin Carlos"],
[5567,230510,74566,"Samuel Mbangula"],
[5568,230389,247248,"Moustapha Mbow"],
[5569,234025,80871,"Rajmund Molnár"],
[8452,230488,70786,"Josh King"],
[8453,230237,260813,"Giorgi Kochorashvili"],
[8454,230361,74207,"Kosta Nedeljković"],
[8455,230390,253809,"Emanuel Gularte"],
[8456,230478,271246,"Muhammed Damar"],
[8457,230441,257353,"Warren Bondo"],
[8458,230298,235416,"Maximilian Entrup"],
[8459,230400,272723,"Lautaro Di Lollo"],
[8460,230489,275691,"Ibrahim Olawoyin"],
[8461,230342,270863,"Andrei Borza"],
[8462,236072,279109,"Víctor Parada"],
[8463,236167,275209,"Lucas Assadi"],
[8464,234029,255105,"Ilya Shkurin"],
[8465,230261,254680,"Yassin Oukili"],
[8466,230177,269251,"Frankarlos Benítez"],
[8467,230223,73200,"Stefano Cella"],
[8468,234021,72163,"Sanel Šaljić"],
[8469,230517,77010,"Gabriel Obredor"],
[9632,230469,71532,"Kees Smit"],
[9633,230301,75148,"Abdulai Juma Bah"],
[9634,230525,239772,"Jakub Stolarczyk"],
[9635,230393,258517,"Axel Norén"],
[9636,230484,73895,"Justin Devenny"],
[9637,230235,261108,"Antoni Kozubal"],
[9638,230231,262027,"Tarik Muharemović"],
[9639,236111,274722,"Giorgi Gocholeishvili"],
[9640,230472,250764,"Alexis Antunes"],
[9641,230210,254094,"Federico Bonini"],
[9642,230167,257752,"Federico Del Frate"],
[9643,230300,279542,"Max Moerstedt"],
[9644,230238,279169,"Tobías Leiva"],
[9645,230476,271974,"Bobby Clark"],
[9646,236198,269691,"Joe Taylor"],
[9647,230338,270111,"Benno Dietze"],
[9648,230418,247748,"Lee Hee Kyun"],
[9649,230512,72457,"Michael Cheek"],
[9650,234024,72365,"Bennit Bröger"],
[9651,230391,71729,"Bleon Kurtulus"],
[9652,230174,80313,"Gonçalo Sobral"],
[9653,230416,263628,"Fernando Álvarez"],
[9654,230438,76964,"Zétény Jánó"],
[9677,230207,74871,"Arthur Chaves"],
[9678,230487,232490,"Ryotaro Ito"],
[9679,230483,277840,"Omri Gandelman"],
[9680,230434,238132,"Nicklas Røjkjær"],
[9681,230448,260877,"Villares"],
[9682,230383,262568,"Tristan Crama"],
[9683,230296,269643,"Alex Forés"],
[9684,234002,247844,"Lee Jae Won"],
[9685,233988,247881,"Juan Escobar"],
[9686,236074,279115,"Berkay Yilmaz"],
[9687,233998,256229,"Jan Reichert"],
[9688,236178,275225,"Alin Roman"],
[9689,234022,259797,"Adalid Terrazas"],
[9690,230262,278557,"Jamie Donley"],
[9691,236173,73151,"Daniel dos Santos"],
[9692,230264,269256,"Walid Ould-Chikh"],
[9693,230511,73333,"Lorenzo Sgarbi"],
[9694,230171,260156,"Nicholas Bilokapić"],
[11203,230257,272602,"Valentín Carboni"],
[11206,230281,275638,"Matthias Seidl"],
[11207,230291,261115,"Lee Ho Jae"],
[11208,230314,251995,"João Gonçalves"],
[11210,234014,78793,"Mark Grosse"],
[11211,236194,257438,"Isaak Davies"],
[11213,234006,270073,"Abu Bekir Ömer El Zein"],
[11216,230404,73238,"Jeyland Mitchell"],
[11217,230279,263558,"Tristan Degreef"],
[11218,230499,71257,"Logan Farrington"],
[11770,230452,267973,"Enzo Bardeli"],
[11771,230243,269632,"Fran Álvarez"],
[11778,230228,255256,"Franco Paredes"],
[11779,230363,256119,"Emanuele Zuelli"],
[11781,234005,279918,"José Varela"],
[11786,230515,264092,"Alan Godoy"],
[11787,236171,71258,"Mike Themsen"],
[12318,236193,264273,"Henrik Skogvold"],
[18317,230182,230182,"Cássio Ramos"],
[18319,230256,230256,"Juninho Capixaba"],
[18323,230294,230294,"Pedro"],
[18325,230430,230430,"Yuri Alberto"],
[18327,230258,230258,"Martinelli"],
[18331,230204,230204,"Weverton"],
[18333,230201,230201,"Lucas Ramon"],
[18350,230251,230251,"Caio Alexandre"],
[18351,230168,230168,"Hugo Souza"],
[18356,230385,230385,"Erick Pulga"],
[18359,230426,230426,"Breno Bidon"],
[18361,230440,230440,"Rony"],
[18362,230406,230406,"Marinho"],
[18365,230442,230442,"Isidro Pitta"],
[18366,230460,230460,"Breno Lopes"],
[18372,230285,230285,"Sabino"],
[18377,230206,230206,"Samuel Xavier"],
[18386,230269,70415,"Estéban Lepaul"],
[18391,230241,274915,"El Hadji Malick Diouf"],
[18396,230346,262745,"Neil El Aynaoui"],
[18403,230402,264492,"Yeremay"],
[18409,230371,253510,"Jake O'Brien"],
[18410,230331,257400,"Yasin Ayari"],
[18449,236108,272785,"Christian Mawissa"],
[18502,236112,276745,"Álvaro Núñez"],
[18504,230255,71114,"Djaoui Cissé"],
[18518,236109,252551,"Svetozar Marković"],
[19035,230521,269264,"Martijn Kaars"],
[19253,236147,271289,"Joel Silva"],
[19525,230473,251677,"Benny"],
[20598,230351,255637,"Alfred Canales"],
[20677,233981,244131,"Nias Hefti"],
[21504,230458,270931,"Noé Lebreton"]
]
// Altas: ficha LUF seguida de potencial FIFA. Todos libres.
const additions212=[
[69957,"Juan Manuel Elordi",69,-1,"LI",30,"Argentina",1820000,"libre",69],
[69997,"Arthur Avom Ebong",72,-1,"MC",20,"Camerún",5850000,"libre",81],
[70004,"Senny Mayulu",76,-1,"MC",19,"Francia",12490000,"libre",86],
[70005,"Anthony Bermont",68,-1,"MI",20,"Francia",2900000,"libre",78],
[70007,"Silas Andersen",70,-1,"MC",21,"Dinamarca",3820000,"libre",77],
[70011,"Yaya Fofana",68,-1,"MC",21,"Côte d’Ivoire",2990000,"libre",79],
[70012,"Nhoa Sangui",68,-1,"LI",19,"Francia",2990000,"libre",79],
[70020,"Mathis Amougou",72,-1,"MC",19,"Francia",6020000,"libre",82],
[70118,"Jonathan Fischer",69,-1,"POR",23,"Dinamarca",2470000,"libre",75],
[70129,"Gustav Lundgren",71,-1,"MD",30,"Suecia",2620000,"libre",71],
[70160,"Terry Yegbe",69,-1,"DFC",24,"Ghana",3290000,"libre",77],
[70195,"Anzor Mekvabishvili",69,-1,"MC",24,"Georgia",2990000,"libre",74],
[70252,"Saba Goglichidze",69,-1,"DFC",21,"Georgia",3480000,"libre",79],
[70253,"Arda Ünyay",64,-1,"DFC",18,"Turquía",1600000,"libre",81],
[70333,"Gonzalo Petit",69,-1,"DC",18,"Uruguay",3680000,"libre",81],
[70334,"Jeremía Recoba",71,-1,"MI",21,"Uruguay",5160000,"libre",82],
[70344,"Adama Boiro",73,-1,"LI",23,"Senegal",7020000,"libre",82],
[70427,"Franck Surdez",69,-1,"MI",23,"Suiza",3090000,"libre",75],
[70477,"Dehmaine Tabibou",68,-1,"MC",20,"Francia",3150000,"libre",81],
[70482,"Mihajlo Ilić",68,-1,"DFC",21,"Serbia",3070000,"libre",80],
[70497,"Konstantinos Karetsas",70,-1,"MCO",17,"Grecia",4780000,"libre",86],
[70555,"Tiago Gabriel",69,-1,"DFC",20,"Portugal",3290000,"libre",77],
[70569,"Marcus Linday",68,-1,"MC",22,"Suecia",2900000,"libre",78],
[70628,"Dávid Ďuriš",70,-1,"MD",26,"Eslovaquia",2990000,"libre",71],
[70650,"Tommaso Fumagalli",69,-1,"DC",25,"Italia",2490000,"libre",74],
[70651,"Kaio César",73,-1,"MD",21,"Brasil",7230000,"libre",83],
[70671,"Chissumba",70,-1,"LI",20,"Portugal",4180000,"libre",80],
[70679,"Tobías Ramírez",69,-1,"DFC",18,"Argentina",3980000,"libre",85],
[70688,"Jeremías Lucco",60,-1,"MCO",19,"Argentina",770000,"libre",75],
[70693,"Tomáš Nemčík",70,-1,"DFC",24,"Eslovaquia",3940000,"libre",78],
[70701,"Tobias Ostchega",68,-1,"LI",26,"Argentina",2070000,"libre",69],
[70703,"Matías Reali",70,-1,"MI",28,"Argentina",2720000,"libre",70],
[70725,"Sami Ouaissa",69,-1,"MD",20,"Países Bajos",3480000,"libre",79],
[70730,"Munashe Garananga",69,-1,"DFC",24,"Zimbabue",2990000,"libre",74],
[70768,"Rabby Nzingoula",69,-1,"MC",19,"Francia",3290000,"libre",77],
[70801,"Sondre Ørjasæter",68,-1,"MI",21,"Noruega",2990000,"libre",79],
[70822,"Gabriel Pec",75,-1,"MD",24,"Brasil",9220000,"libre",81],
[70824,"Giovanni Leoni",69,-1,"DFC",18,"Italia",3780000,"libre",82],
[70832,"Matheus Jussa",71,-1,"MC",29,"Brasil",2940000,"libre",71],
[70841,"Malick Yalcouyé",71,-1,"MC",19,"Mali",5020000,"libre",81],
[70845,"Marlon Gomes",71,-1,"MC",21,"Brasil",5310000,"libre",83],
[70887,"Gavriel Kanichowsky",71,-1,"MC",27,"Israel",3590000,"libre",71],
[70888,"Anan Khalaili",75,-1,"MD",20,"Israel",10710000,"libre",86],
[70893,"Stanis Idumbo",68,-1,"MI",20,"Bélgica",3070000,"libre",80],
[70902,"Abdoulie Manneh",73,-1,"MI",20,"Gambia",6610000,"libre",80],
[70903,"Alex Tóth",71,-1,"MC",19,"Hungría",5450000,"libre",84],
[70937,"Maestro",69,-1,"MC",21,"Angola",3390000,"libre",78],
[70967,"Carlos Espí",68,-1,"DC",19,"España",3240000,"libre",82],
[70994,"Lewis Koumas",69,-1,"MD",19,"Gales",3880000,"libre",83],
[71013,"Lucas Cepeda",72,-1,"MI",22,"Chile",5850000,"libre",81],
[71106,"Yang Min Hyeok",70,-1,"MD",19,"Corea del Sur",4660000,"libre",84],
[71110,"Sindre Walle Egeli",68,-1,"MD",19,"Noruega",3240000,"libre",82],
[71174,"Thomas Jørgensen",69,-1,"MC",19,"Dinamarca",3880000,"libre",83],
[71178,"Said El Mala",71,-1,"MI",18,"Alemania",5740000,"libre",86],
[71230,"Felipe Loyola",70,-1,"MC",24,"Chile",3580000,"libre",75],
[71259,"Lukáš Červ",74,-1,"MC",24,"Chequia",7190000,"libre",78],
[71261,"Tim Drexler",69,-1,"DFC",20,"Alemania",3580000,"libre",80],
[71330,"Taras Mykhavko",70,-1,"DFC",20,"Ucrania",4540000,"libre",83],
[71351,"Jorthy Mokio",69,-1,"MC",17,"Bélgica",3980000,"libre",88],
[71400,"Román Gómez",69,-1,"LD",20,"Argentina",3190000,"libre",76],
[71418,"Bazoumana Touré",72,-1,"MI",19,"Côte d’Ivoire",6710000,"libre",86],
[71451,"Ondřej Zmrzlý",69,-1,"MI",26,"Chequia",2490000,"libre",69],
[71641,"Leo Kokubo",71,-1,"POR",24,"Japón",3670000,"libre",78],
[71651,"Josh Acheampong",71,-1,"DFC",19,"Inglaterra",5590000,"libre",85],
[71672,"Keita Kosugi",70,-1,"LI",19,"Japón",4180000,"libre",80],
[71681,"Gerónimo Heredia",64,-1,"LD",20,"Argentina",1480000,"libre",76],
[71727,"Hampus Skoglund",69,-1,"LD",21,"Suecia",3390000,"libre",78],
[71811,"Matías Daniele",54,-1,"POR",21,"Argentina",190000,"libre",65],
[71998,"Tyrique George",71,-1,"MI",19,"Inglaterra",5450000,"libre",84],
[72006,"Milton Delgado",68,-1,"MC",20,"Argentina",3070000,"libre",80],
[72022,"Ewen Jaouen",68,-1,"POR",19,"Francia",2590000,"libre",82],
[72054,"Wendel Silva",69,-1,"DC",24,"Brasil",2990000,"libre",74],
[72100,"Arsène Kouassi",69,-1,"LI",20,"Burkina Faso",3580000,"libre",80],
[72138,"Merwan Ifnaoui",69,-1,"MD",26,"Francia",2490000,"libre",69],
[72159,"Mikey Moore",72,-1,"MI",17,"Inglaterra",6710000,"libre",86],
[72179,"Lorenzo Torriani",61,-1,"POR",20,"Italia",740000,"libre",76],
[72337,"Gustavo Varela",68,-1,"DC",20,"Portugal",2990000,"libre",79],
[72354,"Amine Hemia",71,-1,"DC",27,"Francia",3590000,"libre",72],
[72360,"Samed Baždar",69,-1,"DC",21,"Bosnia y Herzegovina",3580000,"libre",80],
[72374,"Yanis Zouaoui",70,-1,"LI",27,"Francia",2990000,"libre",71],
[72382,"Juan Martín Velázquez",63,-1,"MI",20,"Argentina",1130000,"libre",72],
[72425,"Yoel Lago",71,-1,"DFC",21,"España",4590000,"libre",78],
[72426,"Javi Rueda",71,-1,"LD",23,"España",4450000,"libre",77],
[72557,"Tomáš Rigo",70,-1,"MC",23,"Eslovaquia",3580000,"libre",75],
[72586,"Ivan Zhelizko",69,-1,"MC",24,"Ucrania",2990000,"libre",74],
[72620,"Dmytro Pospelov",69,-1,"DFC",33,"Ucrania",1150000,"libre",69],
[72656,"John Mercado",70,-1,"MI",23,"Ecuador",4060000,"libre",79],
[72704,"Thiago Espinosa",68,-1,"LI",20,"Uruguay",2990000,"libre",79],
[72721,"Simão Rocha",69,-1,"LI",24,"Portugal",2790000,"libre",72],
[72754,"Luis Guilherme",71,-1,"MD",19,"Brasil",5450000,"libre",84],
[72755,"Elias Bethke",69,-1,"POR",22,"Alemania",2790000,"libre",79],
[72817,"Carlos Mora",69,-1,"LD",24,"Costa Rica",2990000,"libre",74],
[72825,"Prince Ampem",70,-1,"MI",27,"Ghana",2990000,"libre",70],
[72831,"Marco Bellich",69,-1,"DFC",26,"Italia",2490000,"libre",72],
[72834,"Giuseppe Leone",70,-1,"MC",24,"Italia",3470000,"libre",74],
[72852,"Cristian Shpendi",70,-1,"DC",22,"Albania",4060000,"libre",79],
[72863,"Andreas Ntoi",71,-1,"DFC",22,"Grecia",4590000,"libre",78],
[72866,"Leandro Andrade",72,-1,"MD",25,"Cabo Verde",4300000,"libre",72],
[72868,"Toral Bayramov",69,-1,"LI",24,"Azerbaiyán",3090000,"libre",75],
[72870,"Nariman Akhundzada",69,-1,"MD",21,"Azerbaiyán",3580000,"libre",80],
[72887,"Héliton",69,-1,"DFC",29,"Brasil",2040000,"libre",69],
[72888,"Anthony Dennis",70,-1,"MC",21,"Nigeria",3940000,"libre",78],
[72905,"Raul Gustavo",70,-1,"DFC",26,"Brasil",2990000,"libre",73],
[72916,"Simone Zanon",71,-1,"MD",23,"Italia",4160000,"libre",75],
[72917,"Kiril Fesiun",69,-1,"POR",22,"Ucrania",2550000,"libre",76],
[72936,"Christophe Kabongo",68,-1,"DC",21,"Chequia",2900000,"libre",78],
[73016,"Filippo Mane",62,-1,"DFC",20,"Italia",1110000,"libre",79],
[73044,"Ulisses Wilson",69,-1,"DFC",25,"Brasil",2490000,"libre",72],
[73049,"Pedro Lima",68,-1,"LD",18,"Brasil",3320000,"libre",83],
[73057,"Cole Campbell",67,-1,"MD",19,"Estados Unidos",2770000,"libre",82],
[73070,"Promise David",76,-1,"DC",23,"Canadá",10710000,"libre",81],
[73085,"Antoine Mille",69,-1,"MCO",27,"Francia",2490000,"libre",69],
[73128,"Zé Vitor",71,-1,"DFC",24,"Brasil",4450000,"libre",77],
[73135,"Luca Sirch",71,-1,"DFC",26,"Alemania",3590000,"libre",76],
[73163,"João Goulart",70,-1,"DFC",25,"Portugal",2990000,"libre",74],
[73192,"Abdelhamid Ait Boudlal",69,-1,"DFC",19,"Marruecos",3680000,"libre",81],
[73286,"David Odogu",65,-1,"DFC",19,"Alemania",1920000,"libre",83],
[73319,"Kevin Chamorro",69,-1,"POR",25,"Costa Rica",1990000,"libre",75],
[73348,"Yacine Titraoui",69,-1,"MC",21,"Argelia",3480000,"libre",79],
[73349,"Sidney Lima",71,-1,"DFC",28,"Brasil",3260000,"libre",73],
[73355,"Başar Önal",69,-1,"MI",20,"Turquía",3480000,"libre",79],
[73373,"Jiří Letáček",69,-1,"POR",26,"Chequia",1990000,"libre",74],
[73406,"Meriton Korenica",70,-1,"MI",28,"Kosovo",2720000,"libre",70],
[73408,"Casas",71,-1,"DC",25,"España",3590000,"libre",74],
[73413,"Carracedo",72,-1,"MD",29,"España",3530000,"libre",72],
[73453,"Gustavo Garcia",72,-1,"LD",23,"Brasil",5510000,"libre",79],
[73456,"Štěpán Chaloupek",70,-1,"DFC",22,"Chequia",3700000,"libre",76],
[73502,"Rahim Alhassane",71,-1,"LI",23,"Níger",4450000,"libre",77],
[73505,"Álex Calatrava",71,-1,"MD",25,"España",3590000,"libre",74],
[73580,"Antonín Kinský",75,-1,"POR",22,"Chequia",7380000,"libre",81],
[73638,"Caleb Yirenkyi",68,-1,"MC",19,"Ghana",3240000,"libre",82],
[73645,"Ousmane Diao",72,-1,"DFC",21,"Senegal",5680000,"libre",80],
[73731,"Noahkai Banks",68,-1,"DFC",18,"Estados Unidos",2900000,"libre",78],
[73853,"Dailon Livramento",70,-1,"DC",24,"Cabo Verde",3580000,"libre",75],
[73864,"Juan",69,-1,"DC",23,"Brasil",3390000,"libre",78],
[73884,"Christos Mouzakitis",71,-1,"MC",18,"Grecia",5740000,"libre",86],
[73885,"Charalampos Kostoulas",72,-1,"DC",18,"Grecia",6540000,"libre",85],
[73887,"Luciano Giménez",69,-1,"DC",25,"Argentina",2490000,"libre",72],
[73989,"Marco Ruggero",69,-1,"DFC",25,"Italia",2490000,"libre",73],
[74020,"Nicola Pietrangeli",69,-1,"DFC",24,"Italia",3190000,"libre",76],
[74049,"Zakaria Ariss",69,-1,"LI",21,"Francia",3390000,"libre",78],
[74091,"Gorrotxa",73,-1,"MC",22,"España",6820000,"libre",81],
[74133,"Jaydee Canvot",70,-1,"DFC",18,"Francia",4420000,"libre",82],
[74142,"Diego León",64,-1,"LI",18,"Paraguay",1600000,"libre",85],
[74209,"Antoñito Cordero",69,-1,"MI",18,"España",3980000,"libre",85],
[74233,"Robert",69,-1,"MI",20,"Brasil",3580000,"libre",80],
[74310,"Nicolò Savona",71,-1,"LD",22,"Italia",4880000,"libre",80],
[74317,"Izeta",71,-1,"DC",25,"España",3590000,"libre",74],
[74324,"Abdullah Iqbal",70,-1,"DFC",22,"Pakistán",3820000,"libre",77],
[74328,"Alaeddine Ajaraie",70,-1,"DC",32,"Marruecos",1640000,"libre",70],
[74329,"Jonas Rouhi",66,-1,"LI",21,"Suecia",2070000,"libre",77],
[74344,"Marvin Young",69,-1,"DFC",19,"Países Bajos",3880000,"libre",83],
[74403,"Coba da Costa",71,-1,"MI",22,"España",4880000,"libre",80],
[74413,"Harrison Armstrong",69,-1,"MC",18,"Inglaterra",3980000,"libre",84],
[74431,"Cyriaque Irié",70,-1,"MD",20,"Burkina Faso",4420000,"libre",82],
[74436,"Mohammed Abu Al Shamat",69,-1,"LD",22,"Arabia Saudí",3390000,"libre",78],
[74449,"Ibrahim Mbaye",70,-1,"MD",17,"Francia",4660000,"libre",84],
[74462,"Gerard Martín",74,-1,"LI",23,"España",8180000,"libre",82],
[74463,"Marc Bernal",74,-1,"MC",18,"España",9170000,"libre",86],
[74473,"Louis Leroux",71,-1,"MC",19,"Francia",5310000,"libre",83],
[74475,"Bahereba Guirassy",68,-1,"MI",18,"Francia",3070000,"libre",80],
[74483,"Honest Ahanor",68,-1,"LI",17,"Italia",3150000,"libre",81],
[74554,"Chupete",68,-1,"DC",20,"España",3070000,"libre",80],
[74649,"Gustavo Silva",71,-1,"MI",26,"Brasil",3590000,"libre",72],
[74753,"Prince Kwabena Adu",71,-1,"DC",21,"Ghana",4160000,"libre",75],
[74772,"Ramiro Hernandes",58,-1,"MCO",20,"Argentina",540000,"libre",73],
[74774,"Ugo Raghouber",69,-1,"MC",21,"Francia",3480000,"libre",79],
[74788,"Bojan Kovačević",68,-1,"DFC",21,"Serbia",3320000,"libre",83],
[74797,"Gonzalo Zelarayán",52,-1,"MCO",21,"Argentina",170000,"libre",66],
[74800,"Lucas Bernabéu",57,-1,"DFC",21,"Argentina",370000,"libre",65],
[74857,"Jano Gordon",70,-1,"LD",21,"Argentina",3820000,"libre",77],
[74865,"Mihailo Ivanović",70,-1,"DC",20,"Serbia",3940000,"libre",78],
[74875,"Plamen Andreev",69,-1,"POR",20,"Bulgaria",2790000,"libre",79],
[74963,"Ousseynou Niang",73,-1,"MI",23,"Senegal",6200000,"libre",78],
[74978,"Eduardo Guerrero",69,-1,"DC",25,"Panamá",2490000,"libre",72],
[74980,"Nikolaus Wurmbrand",70,-1,"MD",19,"Austria",4660000,"libre",84],
[74981,"Chibuike Nwaiwu",70,-1,"DFC",21,"Nigeria",4180000,"libre",80],
[74992,"Soumaïla Diabaté",68,-1,"MC",20,"Mali",2990000,"libre",79],
[75068,"Guille Fernández",60,-1,"MC",17,"España",770000,"libre",80],
[75074,"Santino Andino",68,-1,"MI",19,"Argentina",3320000,"libre",83],
[75085,"Vasilije Adžić",65,-1,"MCO",19,"Montenegro",1870000,"libre",79],
[75087,"Ayden Heaven",69,-1,"DFC",18,"Inglaterra",3980000,"libre",84],
[75150,"João Simões",69,-1,"MC",18,"Portugal",3780000,"libre",82],
[75156,"Toni Fernández",64,-1,"MD",16,"España",1600000,"libre",83],
[75295,"Idan Toklomati",68,-1,"DC",20,"Israel",3240000,"libre",82],
[75318,"Abdoul Ouattara",70,-1,"MD",19,"Côte d’Ivoire",4060000,"libre",79],
[75343,"Joaquín Tobio Burgos",72,-1,"MI",20,"Argentina",5510000,"libre",79],
[75409,"Luis Ramos",69,-1,"DC",25,"Perú",2490000,"libre",74],
[75437,"Minsu",68,-1,"MI",19,"Corea del Sur",3150000,"libre",81],
[75519,"Ro-Zangelo Daal",70,-1,"MI",21,"Países Bajos",4300000,"libre",81],
[75572,"Fortea",60,-1,"LD",18,"España",770000,"libre",76],
[75577,"Jahmai Simpson-Pusey",68,-1,"DFC",19,"Inglaterra",2990000,"libre",79],
[75598,"Mohamed Kader Meïté",71,-1,"DC",17,"Francia",5310000,"libre",83],
[75628,"Fer López",73,-1,"MD",21,"España",7020000,"libre",82],
[75747,"Diego Aguado",59,-1,"DFC",18,"España",640000,"libre",75],
[76042,"Víctor Muñoz",72,-1,"MI",21,"España",6200000,"libre",83],
[76097,"Emmanuel Uchenna",71,-1,"DFC",21,"Nigeria",4450000,"libre",77],
[76098,"David Moses",70,-1,"MC",21,"Nigeria",3580000,"libre",75],
[76106,"David Zec",71,-1,"DFC",25,"Eslovenia",3590000,"libre",76],
[76227,"Niko Galešić",70,-1,"DFC",24,"Croacia",3470000,"libre",74],
[76337,"Leon Klanac",56,-1,"POR",18,"Alemania",300000,"libre",75],
[76410,"Robinio Vaz",68,-1,"DC",18,"Francia",3320000,"libre",84],
[76449,"Hiroki Sekine",71,-1,"LD",22,"Japón",4590000,"libre",78],
[76461,"Michele Šego",70,-1,"MI",24,"Croacia",3350000,"libre",73],
[76509,"Dermane Karim",69,-1,"MCO",21,"Togo",3580000,"libre",80],
[76602,"Amar Memić",73,-1,"MD",24,"Bosnia y Herzegovina",5580000,"libre",75],
[76624,"Vitor Reis",70,-1,"DFC",19,"Brasil",4660000,"libre",84],
[76704,"Ignacio Guerrico",71,-1,"LI",26,"Argentina",3590000,"libre",71],
[76705,"Elías Torres",70,-1,"DC",24,"Argentina",3580000,"libre",75],
[76740,"Ángel Ortiz",69,-1,"LD",20,"España",3780000,"libre",82],
[76744,"Guilherme Madruga",69,-1,"MC",24,"Brasil",2890000,"libre",73],
[76751,"Mauricio Vera",69,-1,"MC",27,"Argentina",2490000,"libre",70],
[76945,"Maroan",73,-1,"DC",24,"Marruecos",6610000,"libre",80],
[76991,"Tomas Nasif",69,-1,"DC",21,"Argentina",3290000,"libre",77],
[76997,"Santiago López García",69,-1,"LD",27,"Argentina",2490000,"libre",69],
[76999,"Julian Mavilla",60,-1,"MCO",25,"Argentina",480000,"libre",64],
[77033,"William Gomes",74,-1,"MI",19,"Brasil",8920000,"libre",85],
[77126,"Wisdom Mike",61,-1,"MI",16,"Alemania",930000,"libre",85],
[77146,"Maxloren Castro",68,-1,"MI",17,"Perú",3150000,"libre",81],
[77354,"Chido Obi",65,-1,"DC",17,"Dinamarca",1920000,"libre",84],
[77423,"Azarias Londoño",69,-1,"MD",24,"Panamá",2790000,"libre",72],
[77633,"Rayan Fofana",69,-1,"DC",19,"Francia",3480000,"libre",79],
[77760,"Kauã Elias",71,-1,"DC",19,"Brasil",5310000,"libre",83],
[78012,"Yan Diomande",71,-1,"MI",18,"Côte d’Ivoire",5590000,"libre",85],
[78063,"Lennart Karl",67,-1,"MCO",17,"Alemania",2770000,"libre",86],
[78216,"Noham Kamara",64,-1,"DFC",18,"Francia",1600000,"libre",80],
[78342,"Jordi Liongola",69,-1,"MD",25,"Burundi",2490000,"libre",70],
[78426,"Joseph Opoku",70,-1,"MI",19,"Ghana",4060000,"libre",79],
[78549,"Quentin Ndjantou",68,-1,"MI",17,"Francia",3320000,"libre",83],
[78550,"Rego",67,-1,"MC",22,"España",2420000,"libre",77],
[78971,"Ageu",69,-1,"MC",23,"Brasil",2990000,"libre",74],
[79012,"Mattia Bortolussi",69,-1,"DC",29,"Italia",2040000,"libre",69],
[79027,"Ronald Koeman Jr.",69,-1,"POR",30,"Países Bajos",1450000,"libre",69],
[79091,"Bence Ötvös",70,-1,"MC",27,"Hungría",2990000,"libre",73],
[79093,"Matteo Dagasso",68,-1,"MC",21,"Italia",2900000,"libre",78],
[79107,"Andrija Maksimović",71,-1,"MD",18,"Serbia",5020000,"libre",81],
[79129,"Andrea Franzoni",69,-1,"MC",28,"Italia",2270000,"libre",69],
[79217,"Ahmed Kendouci",71,-1,"MC",26,"Argelia",3590000,"libre",74],
[79253,"Tamar Svetlin",69,-1,"MCO",23,"Eslovenia",2890000,"libre",73],
[79274,"Cláudio Braga",69,-1,"DC",25,"Portugal",2490000,"libre",72],
[79317,"David Santos Daiber",59,-1,"MC",18,"Portugal",640000,"libre",79],
[79334,"Raul Florucz",72,-1,"MD",24,"Austria",4990000,"libre",76],
[79338,"Gaoussou Diarra",72,-1,"MI",22,"Mali",6200000,"libre",83],
[79363,"Nikolaos Athanasiou",69,-1,"LI",24,"Grecia",3090000,"libre",75],
[79390,"Mario Sauer",68,-1,"MC",21,"Eslovaquia",2900000,"libre",78],
[79427,"Oleksandr Romanchuk",69,-1,"DFC",25,"Ucrania",2490000,"libre",72],
[79505,"Bernardo Schappo",70,-1,"DFC",27,"Brasil",2990000,"libre",72],
[79582,"Mikel Santos",63,-1,"POR",20,"España",990000,"libre",75],
[79607,"Rafael Luís",68,-1,"MC",20,"Portugal",3070000,"libre",80],
[79782,"Rodrigo Auzmendi",69,-1,"DC",24,"Argentina",3090000,"libre",75],
[79824,"Ivan Mandić",69,-1,"POR",22,"Croacia",2630000,"libre",77],
[79922,"Ármin Pécsi",64,-1,"POR",20,"Hungría",1280000,"libre",79],
[79980,"Moris Valinčić",70,-1,"LD",22,"Croacia",3940000,"libre",78],
[79981,"Mateo Lisica",70,-1,"MD",21,"Croacia",3940000,"libre",78],
[79991,"Karel Spáčil",71,-1,"DFC",22,"Chequia",4590000,"libre",78],
[80021,"Naves",68,-1,"DFC",23,"Brasil",2900000,"libre",78],
[80067,"Khalis Merah",70,-1,"MCO",18,"Francia",4180000,"libre",80],
[80376,"Rio Ngumoha",68,-1,"MI",16,"Inglaterra",3320000,"libre",88],
[80467,"Martin Ndzie",68,-1,"MC",22,"Camerún",2900000,"libre",78],
[80570,"Tylel Tati",69,-1,"DFC",17,"Francia",3980000,"libre",84],
[80574,"Igor Nikic",70,-1,"POR",24,"Montenegro",2960000,"libre",76],
[80593,"Georgios Liavas",69,-1,"MC",24,"Grecia",3090000,"libre",75],
[80601,"Rhaldney",70,-1,"MC",26,"Brasil",2990000,"libre",73],
[80663,"Jofre Torrents",61,-1,"LI",18,"España",930000,"libre",79],
[80666,"Manu Fernández",70,-1,"DFC",24,"España",3580000,"libre",75],
[80673,"Salvi Esquivel",61,-1,"POR",19,"España",740000,"libre",77],
[80674,"Dro",62,-1,"MCO",17,"España",1110000,"libre",79],
[80690,"Mathys De Carvalho",68,-1,"MC",20,"Portugal",2990000,"libre",79],
[80807,"Thiago Pitarch",60,-1,"MC",17,"España",770000,"libre",81],
[80816,"Bradley Burrowes",65,-1,"MD",17,"Inglaterra",1920000,"libre",82],
[80911,"Patati",73,-1,"MD",21,"Brasil",7440000,"libre",84],
[80915,"Jan Virgili",71,-1,"MI",18,"España",5590000,"libre",85],
[81240,"Jannis Bärtl",58,-1,"POR",19,"Alemania",430000,"libre",73],
[81252,"Cheveyo Balentien",62,-1,"MD",18,"Países Bajos",1080000,"libre",76],
[81319,"Veljko Milosavljević",70,-1,"DFC",18,"Serbia",4660000,"libre",84],
[81327,"Figueiredo",69,-1,"MI",23,"Brasil",2890000,"libre",73],
[81381,"Erik Prekop",69,-1,"DC",27,"Eslovaquia",2490000,"libre",69],
[81406,"Thalys",68,-1,"DC",20,"Brasil",3320000,"libre",83],
[81526,"Mathias Ferrante",53,-1,"POR",18,"Italia",170000,"libre",68],
[81659,"Mathis Jangeal",63,-1,"MCO",17,"Francia",1330000,"libre",79],
[189021,"Joël Mall",70,-1,"POR",34,"Chipre",880000,"libre",70],
[189153,"Mauro Díaz",69,-1,"MCO",34,"Argentina",920000,"libre",69],
[194209,"Youssef El Arabi",73,-1,"DC",38,"Marruecos",520000,"libre",73],
[198635,"Wellington Silva",70,-1,"MI",32,"Brasil",1640000,"libre",70],
[202558,"Pablo Ceppelini",69,-1,"MCO",33,"Uruguay",1150000,"libre",69],
[202617,"Václav Hladký",69,-1,"POR",34,"Chequia",740000,"libre",69],
[207715,"Nicolas López",76,-1,"DC",31,"Uruguay",5710000,"libre",76],
[208157,"Juanto Ortuño",69,-1,"DC",33,"España",1150000,"libre",69],
[208573,"Mathias Dyngeland",70,-1,"POR",29,"Noruega",1960000,"libre",71],
[211262,"Manuel Vicentini",63,-1,"POR",34,"Argentina",250000,"libre",63],
[212934,"Abdellah Zoubir",71,-1,"MI",33,"Francia",1650000,"libre",71],
[214520,"Fabry Castro",70,-1,"MC",33,"Colombia",1370000,"libre",70],
[215643,"Ramiro",70,-1,"MC",32,"Brasil",1640000,"libre",70],
[216755,"Felipe Abner",69,-1,"LI",29,"Brasil",2040000,"libre",69],
[216800,"Juri Cisotti",70,-1,"MC",32,"Italia",1640000,"libre",70],
[219865,"Jesper Gustavsson",69,-1,"MC",30,"Suecia",1820000,"libre",69],
[219941,"Gabriel Castellón",71,-1,"POR",31,"Chile",1840000,"libre",71],
[222373,"Luciano Cabral",70,-1,"MCO",30,"Chile",2180000,"libre",70],
[223134,"Zeki Yavru",71,-1,"LD",33,"Turquía",1650000,"libre",71],
[224518,"Tolcay Ciğerci",69,-1,"MCO",30,"Turquía",1820000,"libre",69],
[224854,"Lucas Passerini",71,-1,"DC",30,"Argentina",2620000,"libre",71],
[226151,"Iago Maidana",70,-1,"DFC",29,"Brasil",2450000,"libre",70],
[226958,"Ronivaldo",70,-1,"DC",36,"Brasil",570000,"libre",70],
[227560,"Jorge Soto",70,-1,"POR",31,"Colombia",1530000,"libre",70],
[227632,"Jeon Min Gwang",70,-1,"DFC",32,"Corea del Sur",1640000,"libre",70],
[227882,"Samuel Leach Holm",69,-1,"MC",27,"Suecia",2490000,"libre",70],
[228136,"Joan Castro",70,-1,"LD",28,"Colombia",2720000,"libre",70],
[228859,"Isac Lidberg",73,-1,"DC",26,"Suecia",5160000,"libre",74],
[229200,"Florian Le Joncour",69,-1,"DFC",30,"Francia",1820000,"libre",69],
[230638,"Jhon Vásquez",69,-1,"MD",30,"Colombia",1820000,"libre",69],
[231555,"Johannes Reichert",69,-1,"DFC",33,"Alemania",1150000,"libre",69],
[232123,"Luka Gugeshashvili",69,-1,"POR",26,"Georgia",1990000,"libre",71],
[232549,"Marcos Peano",69,-1,"POR",26,"Argentina",1990000,"libre",71],
[232765,"Tomás Molina",73,-1,"DC",30,"Argentina",3770000,"libre",73],
[233023,"Faber Gil",69,-1,"DC",30,"Colombia",1820000,"libre",69],
[233379,"Niklas Castro",69,-1,"MI",29,"Chile",2040000,"libre",69],
[233465,"Melih Kabasakal",69,-1,"MC",29,"Turquía",2040000,"libre",69],
[233710,"Lucas Di Yorio",71,-1,"DC",28,"Argentina",3260000,"libre",71],
[233777,"Pedro Silva Torrejón",71,-1,"LI",28,"Argentina",3260000,"libre",71],
[234724,"John Victor",71,-1,"POR",29,"Brasil",2350000,"libre",71],
[234970,"David Terans",71,-1,"MCO",30,"Uruguay",2620000,"libre",71],
[234992,"Luís Rocha",69,-1,"DFC",38,"Portugal",250000,"libre",69],
[235817,"Aldair Gutiérrez",69,-1,"LD",27,"Colombia",2490000,"libre",70],
[236363,"Bartosz Wolski",69,-1,"MC",28,"Polonia",2270000,"libre",69],
[236413,"Sandro Kulenović",70,-1,"DC",25,"Croacia",2990000,"libre",73],
[236420,"Kady",71,-1,"MCO",29,"Brasil",2940000,"libre",71],
[236608,"Lucas Bruera",69,-1,"POR",27,"Argentina",1990000,"libre",72],
[237268,"Francis de Vries",69,-1,"LI",30,"Nueva Zelanda",1820000,"libre",69],
[237612,"Filippo Delli Carri",69,-1,"DFC",26,"Italia",2490000,"libre",72],
[237613,"Marco Pompetti",69,-1,"MC",25,"Italia",2490000,"libre",72],
[237979,"Matías Marín",69,-1,"MCO",25,"Chile",2490000,"libre",74],
[238704,"Mateus Vital",71,-1,"MCO",27,"Brasil",3590000,"libre",72],
[239011,"Josué Homawoo",69,-1,"DFC",27,"Togo",2490000,"libre",70],
[239271,"Giannis Anestis",69,-1,"POR",34,"Grecia",740000,"libre",69],
[239612,"Stefan Dražić",69,-1,"DC",32,"Serbia",1370000,"libre",69],
[239898,"Nicolas Schmid",72,-1,"POR",28,"Austria",3130000,"libre",75],
[240043,"Filip Manojlović",69,-1,"POR",29,"Serbia",1630000,"libre",71],
[240211,"Gaspar Gentile",70,-1,"MI",30,"Argentina",2180000,"libre",70],
[240226,"Magomed-Shapi Suleymanov",69,-1,"MD",25,"Rusia",2490000,"libre",72],
[240475,"Leonardo Candellone",69,-1,"DC",27,"Italia",2490000,"libre",69],
[240652,"Fabrizio Brignani",69,-1,"DFC",27,"Italia",2490000,"libre",71],
[240834,"Lazar Carević",71,-1,"POR",26,"Montenegro",2870000,"libre",74],
[241055,"Diego Pampín",69,-1,"LI",25,"España",2490000,"libre",73],
[241601,"Cristian Barrios",72,-1,"MI",27,"Colombia",4300000,"libre",72],
[243568,"Stephen Eze",69,-1,"DFC",31,"Nigeria",1590000,"libre",69],
[243572,"Maximiliano Villa",69,-1,"LD",28,"Uruguay",2270000,"libre",69],
[243587,"Fran Vieites",71,-1,"POR",26,"España",2870000,"libre",74],
[243640,"Ethan Galbraith",71,-1,"MC",24,"Irlanda del Norte",4450000,"libre",77],
[243870,"Oskar Repka",69,-1,"MC",26,"Polonia",2490000,"libre",71],
[244224,"Fredrik Hammar",70,-1,"MC",24,"Suecia",3820000,"libre",77],
[244471,"Oliver Olsen",69,-1,"LD",24,"Dinamarca",2890000,"libre",73],
[245319,"Liziero",70,-1,"MC",27,"Brasil",2990000,"libre",71],
[245563,"Theo Bair",71,-1,"DC",25,"Canadá",3590000,"libre",74],
[245716,"Samuel Essende",73,-1,"DC",27,"República Democrática del Congo",5160000,"libre",73],
[245766,"Yuki Ohashi",69,-1,"DC",28,"Japón",2270000,"libre",69],
[245848,"Caio Marcelo",71,-1,"DFC",27,"Brasil",3590000,"libre",74],
[245908,"Mateo García",70,-1,"MC",26,"Colombia",2990000,"libre",71],
[245977,"Kiril Despodov",76,-1,"MD",28,"Bulgaria",8120000,"libre",76],
[246007,"Ryan Teague",69,-1,"MC",23,"Australia",3390000,"libre",78],
[246108,"Alexander Díaz",69,-1,"DC",25,"Argentina",2490000,"libre",73],
[246112,"Näis Djouahra",69,-1,"MI",25,"Francia",2490000,"libre",72],
[246289,"César Huerta",73,-1,"MI",24,"México",5990000,"libre",77],
[246423,"Luca Orellano",73,-1,"MI",25,"Argentina",5160000,"libre",76],
[246469,"Agustín Urzi",72,-1,"MI",25,"Argentina",4300000,"libre",75],
[246550,"Giovanni Haag",72,-1,"MC",25,"Francia",4300000,"libre",77],
[246610,"Juan Pablo Cozzani",70,-1,"POR",26,"Argentina",2390000,"libre",74],
[246708,"Georgios Masouras",73,-1,"DC",31,"Grecia",3300000,"libre",73],
[246809,"Marc Aguado",71,-1,"MC",25,"España",3590000,"libre",78],
[246827,"Mohammed Kamara",69,-1,"MI",27,"Liberia",2490000,"libre",69],
[246849,"Griffin Dorsey",70,-1,"LD",26,"Estados Unidos",2990000,"libre",72],
[247258,"Lawrence Ofori",71,-1,"MC",27,"Ghana",3590000,"libre",74],
[247335,"Wilson Isidor",74,-1,"DC",24,"Francia",6940000,"libre",77],
[247601,"Rhys Williams",61,-1,"DFC",24,"Inglaterra",720000,"libre",67],
[247874,"Griffin Yow",69,-1,"MD",22,"Estados Unidos",3390000,"libre",78],
[247887,"Davide Merola",69,-1,"MD",25,"Italia",2490000,"libre",69],
[247955,"Ianis Stoica",70,-1,"MI",22,"Rumanía",3940000,"libre",78],
[248169,"Tomáš Vlček",73,-1,"DFC",24,"Chequia",5780000,"libre",76],
[248342,"Torbjørn Heggem",73,-1,"DFC",26,"Noruega",5160000,"libre",76],
[248710,"Paulino",70,-1,"MD",28,"España",2720000,"libre",70],
[248784,"Timothé Nkada",70,-1,"DC",25,"Francia",2990000,"libre",73],
[248855,"Japhet Sery Larsen",69,-1,"DFC",25,"Dinamarca",2490000,"libre",76],
[248857,"Mattia Felici",72,-1,"MI",24,"Italia",4990000,"libre",76],
[250842,"Joel Graterol",70,-1,"POR",28,"Venezuela",2170000,"libre",73],
[250853,"Pelle Mattsson",71,-1,"MC",23,"Dinamarca",4880000,"libre",80],
[250913,"Brian De Keersmaecker",71,-1,"MC",25,"Bélgica",3590000,"libre",76],
[250932,"Jan Grzesik",69,-1,"MD",30,"Polonia",1820000,"libre",69],
[251161,"Choi Jun",69,-1,"LD",26,"Corea del Sur",2490000,"libre",70],
[251167,"Serge-Philippe Raux-Yao",73,-1,"DFC",26,"Francia",5160000,"libre",78],
[251187,"Pierre Dwomoh",68,-1,"MC",21,"Bélgica",2900000,"libre",78],
[251335,"Woyo Coulibaly",72,-1,"LD",26,"Francia",4300000,"libre",75],
[251411,"Karol Struski",69,-1,"MC",24,"Polonia",2890000,"libre",73],
[251519,"Jean Hugonet",71,-1,"DFC",25,"Francia",3590000,"libre",74],
[251905,"Maxwell Woledzi",69,-1,"DFC",23,"Ghana",3390000,"libre",78],
[251922,"Soberón",71,-1,"DC",28,"España",3260000,"libre",71],
[251951,"Manuel Cicconi",70,-1,"MI",28,"Italia",2720000,"libre",70],
[252164,"Jesús Ramírez",70,-1,"DC",27,"Venezuela",2990000,"libre",71],
[252179,"Jakub Markovič",72,-1,"POR",23,"Chequia",3990000,"libre",76],
[252239,"Lucas González",71,-1,"MC",25,"Argentina",3590000,"libre",76],
[252333,"Robert Mejía",70,-1,"MC",24,"Colombia",3470000,"libre",74],
[252487,"Victor Olatunji",73,-1,"DC",25,"Nigeria",5160000,"libre",76],
[252544,"Levent Mercan",71,-1,"LI",24,"Turquía",4160000,"libre",75],
[252577,"João Ferreira",72,-1,"LD",24,"Portugal",5510000,"libre",79],
[252599,"Sam Sanna",69,-1,"MC",26,"Francia",2490000,"libre",72],
[252675,"Joyskim Dawa",70,-1,"DFC",29,"Camerún",2450000,"libre",70],
[252706,"Elías López",68,-1,"LD",24,"Argentina",2240000,"libre",70],
[252753,"Arda Kızıldağ",69,-1,"DFC",26,"Turquía",2490000,"libre",72],
[252917,"Yalçın Kayan",69,-1,"MC",26,"Turquía",2490000,"libre",72],
[253146,"Kaique Rocha",69,-1,"DFC",24,"Brasil",3390000,"libre",78],
[253211,"Gonzalo Crettaz",70,-1,"POR",25,"Argentina",2390000,"libre",76],
[253220,"Eli Dasa",69,-1,"LD",32,"Israel",1370000,"libre",69],
[253250,"Rodney Redes",70,-1,"MD",25,"Paraguay",2990000,"libre",71],
[253275,"Jesús Trindade",70,-1,"MC",31,"Uruguay",1910000,"libre",70],
[253287,"Gabriel Neves",75,-1,"MC",27,"Uruguay",7440000,"libre",75],
[253350,"Leonardo Realpe",69,-1,"DFC",24,"Ecuador",3290000,"libre",77],
[253385,"Federico Viñas",72,-1,"DC",27,"Uruguay",4300000,"libre",73],
[253428,"Vítězslav Jaroš",72,-1,"POR",23,"Chequia",4410000,"libre",79],
[253822,"Sebastián Assís",69,-1,"MC",32,"Uruguay",1370000,"libre",69],
[253861,"Martín Ferreira",69,-1,"LI",33,"Uruguay",1150000,"libre",69],
[254003,"Arambarri",69,-1,"DFC",27,"España",2490000,"libre",71],
[254048,"Facundo Waller",72,-1,"MI",28,"Uruguay",3920000,"libre",72],
[254099,"Carlos Marín",70,-1,"POR",28,"España",2170000,"libre",73],
[254333,"Ajdin Hasić",70,-1,"MD",23,"Bosnia y Herzegovina",3350000,"libre",73],
[254449,"Byron Palacios",70,-1,"DC",30,"Ecuador",2180000,"libre",70],
[254585,"Julián Palacios",70,-1,"MD",26,"Argentina",2990000,"libre",70],
[254703,"Néstor Giménez",69,-1,"DFC",27,"Paraguay",2490000,"libre",70],
[254752,"Sontje Hansen",69,-1,"MI",23,"Curazao",3190000,"libre",76],
[254819,"Kacper Urbański",68,-1,"MC",20,"Polonia",2990000,"libre",79],
[254913,"Cubero",69,-1,"LD",25,"España",2490000,"libre",72],
[255098,"José Carabalí",70,-1,"LI",28,"Ecuador",2720000,"libre",70],
[255217,"Florián Monzón",71,-1,"DC",24,"Argentina",4020000,"libre",74],
[255343,"Patrik Hellebrand",70,-1,"MC",26,"Chequia",2990000,"libre",72],
[255361,"Camilo Mena",69,-1,"MD",22,"Colombia",2990000,"libre",74],
[255368,"Nawaf Al Aqidi",72,-1,"POR",25,"Arabia Saudí",3440000,"libre",78],
[255406,"Javi Castro",70,-1,"DFC",24,"España",3820000,"libre",77],
[255436,"Lucas Sanabria",70,-1,"MCO",25,"Paraguay",2990000,"libre",73],
[255579,"Youssef El Kachati",70,-1,"DC",25,"Marruecos",2990000,"libre",75],
[255855,"Ryoya Morishita",70,-1,"MC",28,"Japón",2720000,"libre",70],
[255879,"Martín Fernández",69,-1,"MC",24,"Uruguay",3190000,"libre",76],
[255900,"Noel Törnqvist",72,-1,"POR",23,"Suecia",4680000,"libre",81],
[255925,"Santiago Montiel",74,-1,"MI",24,"Argentina",7680000,"libre",80],
[256033,"Emirhan Topçu",73,-1,"DFC",24,"Turquía",6400000,"libre",79],
[256044,"Pedro Amador",69,-1,"LI",26,"Portugal",2490000,"libre",72],
[256145,"Felipe Zenobio",69,-1,"POR",25,"Argentina",1990000,"libre",72],
[256156,"Rodrigo Morínigo",71,-1,"POR",26,"Paraguay",2870000,"libre",75],
[256526,"Facundo Agustín Cáseres",69,-1,"MC",24,"Argentina",3190000,"libre",76],
[256602,"Sebastián Navarro",69,-1,"MCO",24,"Colombia",2990000,"libre",74],
[256735,"Fabio Fehr",69,-1,"LI",25,"Suiza",2490000,"libre",74],
[256778,"Alexander Lind",72,-1,"DC",23,"Dinamarca",5330000,"libre",78],
[257027,"Jesús Ruiz",71,-1,"POR",28,"España",2610000,"libre",73],
[257164,"Andrea Ghion",69,-1,"MC",25,"Italia",2490000,"libre",72],
[257194,"Telmo Arcanjo",71,-1,"MD",24,"Cabo Verde",4300000,"libre",76],
[257265,"Matheus Silva",69,-1,"LD",27,"Brasil",2490000,"libre",69],
[257306,"Cheick Souaré",71,-1,"MI",22,"Francia",4300000,"libre",76],
[257406,"Fodé Doucouré",69,-1,"LD",24,"Mali",2890000,"libre",73],
[257407,"Raúl Alberto Lozano",69,-1,"LD",27,"Argentina",2490000,"libre",69],
[257497,"Nikolas Polster",70,-1,"POR",22,"Austria",2870000,"libre",75],
[257956,"Juergen Elitim",69,-1,"MC",26,"Colombia",2490000,"libre",69],
[257957,"Marco Rente",69,-1,"LD",28,"Alemania",2270000,"libre",69],
[257970,"Warren Kamanzi",72,-1,"LD",24,"Noruega",5330000,"libre",78],
[258125,"Agustín Baldi",65,-1,"DFC",23,"Argentina",1630000,"libre",74],
[258196,"Yassine Benhattab",69,-1,"MD",22,"Francia",3480000,"libre",79],
[258239,"Mateusz Kochalski",70,-1,"POR",24,"Polonia",2680000,"libre",73],
[258311,"Kacper Trelowski",71,-1,"POR",21,"Polonia",3670000,"libre",78],
[258328,"Kewin",73,-1,"POR",30,"Brasil",3020000,"libre",73],
[258456,"Lautaro Giaccone",71,-1,"MD",24,"Argentina",4300000,"libre",76],
[258457,"Kévin Boma",69,-1,"DFC",22,"Togo",3190000,"libre",76],
[258494,"Larrubia",69,-1,"MD",23,"España",3390000,"libre",78],
[258500,"Filip Krastev",69,-1,"MI",23,"Bulgaria",3090000,"libre",75],
[258526,"Simon Elisor",69,-1,"DC",25,"Francia",2490000,"libre",72],
[258536,"Cedric Teguia",69,-1,"MD",23,"España",3090000,"libre",75],
[258574,"Nahuel Banegas",69,-1,"LI",28,"Argentina",2270000,"libre",69],
[258596,"Gonçalo Franco",72,-1,"MC",24,"Portugal",5330000,"libre",78],
[258708,"Botond Balogh",70,-1,"DFC",23,"Hungría",4060000,"libre",79],
[258730,"Miguel Rodríguez",73,-1,"MD",22,"España",7230000,"libre",83],
[258771,"Aleksandar Ćirković",69,-1,"MI",23,"Serbia",2690000,"libre",71],
[258805,"Harrison Ashby",64,-1,"LD",23,"Escocia",1280000,"libre",71],
[258817,"Juan Manuel Gutiérrez",69,-1,"MI",23,"Uruguay",3190000,"libre",76],
[258880,"Keigo Tsunemoto",71,-1,"LD",26,"Japón",3590000,"libre",72],
[258890,"Fisayo Dele-Bashiru",73,-1,"MCO",24,"Nigeria",5990000,"libre",77],
[258892,"Ole Didrik Blomberg",69,-1,"MD",25,"Noruega",2490000,"libre",72],
[258932,"Louie Barry",70,-1,"MI",22,"Inglaterra",3820000,"libre",77],
[259027,"Jhoanner Chávez",71,-1,"LI",23,"Ecuador",4450000,"libre",77],
[259054,"Tiago Morais",69,-1,"MI",21,"Portugal",3390000,"libre",78],
[259070,"Pau Víctor",70,-1,"DC",23,"España",4060000,"libre",79],
[259107,"Andrea Adorante",71,-1,"DC",25,"Italia",3590000,"libre",74],
[259131,"Jacob Trenskow",70,-1,"MD",24,"Dinamarca",3580000,"libre",75],
[259150,"Abdoulaye Ndiaye",74,-1,"DFC",23,"Senegal",7680000,"libre",80],
[259331,"Manolo Portanova",69,-1,"MC",25,"Italia",2490000,"libre",74],
[259362,"Magunagoitia",71,-1,"POR",24,"España",3330000,"libre",75],
[259410,"Álvaro Campuzano",71,-1,"MC",30,"Paraguay",2620000,"libre",71],
[259427,"Patrick de Paula",71,-1,"MC",25,"Brasil",3590000,"libre",76],
[259442,"Rav van den Berg",70,-1,"DFC",20,"Países Bajos",4300000,"libre",81],
[259478,"Mathias Kjølø",71,-1,"MC",24,"Noruega",4300000,"libre",76],
[259543,"Kenji Cabrera",71,-1,"MCO",22,"Perú",4730000,"libre",79],
[259581,"Sergio Barcia",70,-1,"DFC",24,"España",3940000,"libre",78],
[259582,"Isma Ruiz",70,-1,"MC",24,"España",3470000,"libre",74],
[259588,"Juan David Cuesta",69,-1,"LD",27,"Colombia",2490000,"libre",70],
[259747,"Ibrahim Diabate",70,-1,"DC",25,"Côte d’Ivoire",2990000,"libre",74],
[259802,"Josué Estrada",70,-1,"LD",28,"Perú",2720000,"libre",70],
[259843,"Byeon Jun Soo",69,-1,"DFC",23,"Corea del Sur",2890000,"libre",73],
[259904,"Gonzalo Valle",73,-1,"POR",29,"Ecuador",3390000,"libre",75],
[260083,"John Donald",69,-1,"DFC",24,"España",3190000,"libre",76],
[260098,"Daijiro Chirino",69,-1,"DFC",23,"Curazao",3480000,"libre",79],
[260236,"Nene Dorgeles",73,-1,"MD",22,"Mali",6610000,"libre",80],
[260272,"Alvyn Sanches",73,-1,"MCO",22,"Suiza",7440000,"libre",84],
[260282,"Takahiro Akimoto",69,-1,"LI",27,"Japón",2490000,"libre",69],
[260432,"Atsuki Ito",70,-1,"MC",26,"Japón",2990000,"libre",72],
[260463,"Mario Soriano",73,-1,"MCO",23,"España",6400000,"libre",79],
[260464,"Joel Chima Fujita",69,-1,"MC",23,"Japón",3190000,"libre",76],
[260474,"Kim Bong Soo",71,-1,"MC",25,"Corea del Sur",3590000,"libre",75],
[260492,"Eom Ji Sung",71,-1,"MI",23,"Corea del Sur",4730000,"libre",79],
[260561,"Kevin Lomónaco",71,-1,"DFC",23,"Argentina",5020000,"libre",81],
[260570,"Jarne Steuckers",76,-1,"MD",23,"Bélgica",11420000,"libre",83],
[260645,"Albion Ademi",69,-1,"MI",26,"Albania",2490000,"libre",70],
[260896,"German Onugkha",69,-1,"DC",28,"Rusia",2270000,"libre",69],
[260931,"Zeno Van Den Bosch",74,-1,"DFC",21,"Bélgica",8680000,"libre",84],
[260943,"Josué Casimir",71,-1,"MD",23,"Francia",4300000,"libre",76],
[260978,"Johannes Schenk",71,-1,"POR",22,"Alemania",3900000,"libre",80],
[260982,"Chris Brady",69,-1,"POR",21,"Estados Unidos",2870000,"libre",80],
[261014,"Andrés Desábato",70,-1,"POR",35,"Argentina",670000,"libre",70],
[261015,"Tiago Palacios",75,-1,"MD",24,"Uruguay",8330000,"libre",78],
[261028,"Herman Johansson",71,-1,"LD",27,"Suecia",3590000,"libre",71],
[261035,"Zeidane Inoussa",71,-1,"MI",23,"Suecia",4880000,"libre",80],
[261063,"Lee Tae Seok",69,-1,"LI",22,"Corea del Sur",3090000,"libre",75],
[261128,"Lee Gi Hyeok",69,-1,"DFC",24,"Corea del Sur",3190000,"libre",76],
[261766,"Andréas Hountondji",69,-1,"DC",22,"Benín",3390000,"libre",78],
[262023,"Agustín Amado",70,-1,"MC",24,"Uruguay",3580000,"libre",75],
[262025,"Alonzo Engwanda",70,-1,"MC",22,"Bélgica",4060000,"libre",79],
[262062,"Metinho",69,-1,"MC",22,"Brasil",3580000,"libre",80],
[262082,"Lamine Cissé",68,-1,"DC",22,"Francia",2900000,"libre",78],
[262105,"Julien Duranville",72,-1,"MD",19,"Bélgica",6880000,"libre",87],
[262109,"Alexios Kalogeropoulos",68,-1,"DFC",20,"Grecia",3240000,"libre",82],
[262142,"Nicolás Romero",69,-1,"DFC",21,"Argentina",3190000,"libre",76],
[262265,"Matthieu Epolo",73,-1,"POR",20,"Bélgica",6110000,"libre",85],
[262284,"Vicente Poggi",70,-1,"MC",22,"Uruguay",4060000,"libre",79],
[262300,"Ilyas Chaira",72,-1,"MI",24,"Marruecos",5160000,"libre",77],
[262398,"Zakaria Eddahchouri",69,-1,"DC",25,"Países Bajos",2490000,"libre",74],
[262404,"Felix Bacher",69,-1,"DFC",25,"Austria",2490000,"libre",73],
[262480,"Rareș Ilie",69,-1,"MI",22,"Rumanía",3390000,"libre",78],
[262501,"Aldasoro",70,-1,"MC",26,"España",2990000,"libre",75],
[262580,"Darko Nejašmić",70,-1,"MC",26,"Croacia",2990000,"libre",72],
[262586,"Ivan Brnić",69,-1,"MI",23,"Croacia",3090000,"libre",75],
[262588,"Alexander Busch",69,-1,"DFC",21,"Dinamarca",3480000,"libre",79],
[262591,"Lukas Pinckert",70,-1,"DFC",25,"Alemania",2990000,"libre",72],
[262597,"Adilson Malanda",70,-1,"DFC",23,"Francia",4060000,"libre",79],
[262644,"Cebrail Makreckis",72,-1,"LD",25,"Letonia",4300000,"libre",74],
[262657,"Lucas Stassin",75,-1,"DC",20,"Bélgica",9820000,"libre",83],
[262740,"Marco Pašalić",72,-1,"MD",24,"Croacia",4820000,"libre",75],
[262862,"Pascal Loretz",72,-1,"POR",22,"Suiza",4820000,"libre",82],
[262865,"Facundo Sanguinetti",70,-1,"POR",24,"Argentina",2960000,"libre",76],
[262889,"Anselmo García MacNulty",68,-1,"DFC",22,"Irlanda",2990000,"libre",79],
[262902,"Vinko Šapina",69,-1,"MC",30,"Alemania",1820000,"libre",69],
[262931,"Tjark Ernst",70,-1,"POR",22,"Alemania",3250000,"libre",79],
[262946,"Phil Harres",69,-1,"DC",23,"Alemania",2990000,"libre",74],
[263022,"Max Rosenfelder",74,-1,"DFC",22,"Alemania",8180000,"libre",82],
[263107,"Nordine Kandil",69,-1,"MI",23,"Marruecos",3090000,"libre",75],
[263112,"Marvin Senaya",70,-1,"LD",24,"Francia",3580000,"libre",75],
[263133,"Antoniu Roca",73,-1,"MD",22,"España",6610000,"libre",80],
[263157,"Nasser Djiga",70,-1,"DFC",22,"Burkina Faso",3940000,"libre",78],
[263178,"Oier Luengo",69,-1,"DFC",27,"España",2490000,"libre",72],
[263204,"Matías Mansilla",72,-1,"POR",29,"Argentina",2820000,"libre",72],
[263255,"Godfried Frimpong",70,-1,"LI",26,"Países Bajos",2990000,"libre",71],
[263273,"Marcel Beifus",69,-1,"DFC",22,"Alemania",3290000,"libre",77],
[263364,"Leo Walta",71,-1,"MC",22,"Finlandia",4730000,"libre",79],
[263397,"Alan Minda",70,-1,"MD",22,"Ecuador",4180000,"libre",80],
[263437,"Ignacio Sosa",71,-1,"MC",21,"Uruguay",4450000,"libre",77],
[263561,"Dane Murray",68,-1,"DFC",22,"Escocia",2900000,"libre",78],
[263602,"Bilal Nadir",73,-1,"MC",21,"Marruecos",6610000,"libre",80],
[263773,"Thomas Beelen",74,-1,"DFC",24,"Países Bajos",7930000,"libre",81],
[263887,"Jonas Urbig",74,-1,"POR",21,"Alemania",6940000,"libre",84],
[263941,"Chapela",69,-1,"MI",26,"España",2490000,"libre",70],
[264001,"Oğuz Aydın",76,-1,"MI",24,"Turquía",10000000,"libre",79],
[264039,"Lewis Dobbin",70,-1,"MI",22,"Inglaterra",4060000,"libre",79],
[264159,"Iker Benito",70,-1,"MD",22,"España",4060000,"libre",79],
[264188,"Taichi Fukui",70,-1,"MC",20,"Japón",4300000,"libre",81],
[264219,"Ernest Poku",72,-1,"MD",21,"Países Bajos",6020000,"libre",82],
[264263,"Isak Jensen",70,-1,"MI",21,"Dinamarca",4540000,"libre",83],
[264299,"Owen Beck",70,-1,"LI",22,"Gales",4060000,"libre",79],
[264365,"Ignacio Vázquez",72,-1,"DFC",28,"Argentina",3920000,"libre",74],
[264418,"Jean Baptiste Gorby",72,-1,"MC",22,"Francia",5680000,"libre",80],
[264438,"Gabri Martínez",73,-1,"MI",22,"España",6610000,"libre",80],
[264480,"Simone Canestrelli",70,-1,"DFC",24,"Italia",3580000,"libre",75],
[264507,"Facundo Altamira",69,-1,"MD",23,"Argentina",3090000,"libre",75],
[264579,"Freddie Potts",70,-1,"MC",21,"Inglaterra",4180000,"libre",80],
[264692,"David Strelec",70,-1,"DC",24,"Eslovaquia",3580000,"libre",75],
[264701,"Arsen Zakharyan",74,-1,"MD",22,"Rusia",8430000,"libre",83],
[264702,"Kota Takai",72,-1,"DFC",20,"Japón",5510000,"libre",79],
[264736,"Loïc Williams",70,-1,"DFC",23,"España",3820000,"libre",77],
[264763,"Fabio Chiarodia",68,-1,"DFC",20,"Italia",2990000,"libre",79],
[264820,"Facundo Batista",72,-1,"DC",26,"Uruguay",4300000,"libre",75],
[264828,"Kortajarena",69,-1,"MC",24,"España",2990000,"libre",74],
[264838,"Nacho Martín",69,-1,"MC",23,"España",3390000,"libre",78],
[264842,"Calebe",69,-1,"MCO",25,"Brasil",2490000,"libre",74],
[264880,"Loum Tchaouna",71,-1,"MD",21,"Francia",4730000,"libre",79],
[265518,"Oscar Luigi Fraulo",69,-1,"MC",21,"Dinamarca",3580000,"libre",80],
[265520,"Unai Marrero",69,-1,"POR",23,"España",2630000,"libre",77],
[265556,"Orlando Barreto",69,-1,"DFC",27,"Paraguay",2490000,"libre",71],
[265577,"Fisnik Asllani",75,-1,"DC",22,"Kosovo",9520000,"libre",82],
[265675,"Jesús Camargo",70,-1,"POR",27,"Venezuela",2390000,"libre",74],
[265696,"Otto Rosengren",71,-1,"MC",22,"Suecia",4730000,"libre",79],
[265732,"Àlex Sala",72,-1,"MC",24,"España",4990000,"libre",76],
[265749,"Keke Topp",68,-1,"DC",21,"Alemania",3070000,"libre",80],
[266041,"Luca Koleosho",72,-1,"MI",20,"Italia",6020000,"libre",82],
[266061,"Sota Kawasaki",71,-1,"MC",23,"Japón",4300000,"libre",76],
[266099,"Pablo Pagis",69,-1,"MI",22,"Francia",3580000,"libre",80],
[266170,"Dawhan",69,-1,"MC",29,"Brasil",2040000,"libre",69],
[266260,"Junnosuke Suzuki",68,-1,"DFC",21,"Japón",2900000,"libre",78],
[266331,"Hugo Álvarez",76,-1,"MI",21,"España",11070000,"libre",82],
[266337,"Victor Eriksson",73,-1,"DFC",24,"Suecia",5990000,"libre",77],
[266374,"Matěj Ryneš",73,-1,"MI",24,"Chequia",6200000,"libre",78],
[266605,"Caleb Wiley",68,-1,"LI",20,"Estados Unidos",3150000,"libre",81],
[266648,"Gonzalo Carneiro",70,-1,"DC",29,"Uruguay",2450000,"libre",70],
[266681,"Mathias Delorge",73,-1,"MC",20,"Bélgica",7230000,"libre",83],
[266685,"Luca Jaquez",71,-1,"DFC",22,"Suiza",4730000,"libre",79],
[266728,"Daniel Bîrligea",73,-1,"DC",25,"Rumanía",5160000,"libre",76],
[266751,"Hoyeon Jung",69,-1,"MC",24,"Corea del Sur",2990000,"libre",74],
[266774,"Bae Jun Ho",71,-1,"MI",21,"Corea del Sur",4880000,"libre",80],
[266906,"Silas Ostrzinski",63,-1,"POR",21,"Alemania",1040000,"libre",77],
[267406,"Maximiliano Silvera",72,-1,"DC",27,"Uruguay",4300000,"libre",72],
[267602,"Gastón Benedetti",72,-1,"LI",24,"Argentina",4820000,"libre",75],
[267633,"Luís Esteves",71,-1,"MC",27,"Portugal",3590000,"libre",72],
[267720,"Martin Suchomel",69,-1,"LD",22,"Chequia",3090000,"libre",75],
[267778,"Leonardo Buta",69,-1,"LI",23,"Portugal",2990000,"libre",74],
[267888,"Carlos Sosa",70,-1,"MCO",29,"Venezuela",2450000,"libre",70],
[267905,"Bertuğ Yıldırım",69,-1,"DC",22,"Turquía",3290000,"libre",77],
[267974,"Mexx Meerdink",73,-1,"DC",21,"Países Bajos",7230000,"libre",83],
[267994,"Sławomir Abramowicz",69,-1,"POR",21,"Polonia",2630000,"libre",77],
[268067,"Christiaan Ravych",70,-1,"DFC",22,"Bélgica",4060000,"libre",79],
[268300,"Kevin Kelsy",68,-1,"DC",20,"Venezuela",3150000,"libre",81],
[268330,"Agustín Ojeda",69,-1,"MI",21,"Argentina",3290000,"libre",77],
[268375,"Fredrik Sjøvold",69,-1,"LD",21,"Noruega",3190000,"libre",76],
[268414,"Willy Kambwala",72,-1,"DFC",20,"Francia",6200000,"libre",83],
[268428,"Mio Backhaus",69,-1,"POR",21,"Alemania",2950000,"libre",81],
[268439,"Toby Collyer",70,-1,"MC",21,"Inglaterra",3940000,"libre",78],
[268468,"Adrian Barišić",72,-1,"DFC",24,"Bosnia y Herzegovina",5160000,"libre",77],
[268581,"Santiago Toloza",69,-1,"MCO",22,"Argentina",3290000,"libre",77],
[268619,"Leandro Brey",69,-1,"POR",22,"Argentina",2790000,"libre",79],
[268704,"Davis Mensah",69,-1,"DC",33,"Italia",1150000,"libre",69],
[268715,"Alonso Martínez",72,-1,"DC",26,"Costa Rica",4300000,"libre",73],
[268737,"Sverre Nypan",70,-1,"MC",18,"Noruega",4780000,"libre",86],
[268760,"Francesco Galuppini",69,-1,"MD",31,"Italia",1590000,"libre",69],
[268787,"Kazeem Olaigbe",69,-1,"MI",22,"Bélgica",3480000,"libre",79],
[268837,"Rodrigo Ribeiro",68,-1,"DC",20,"Portugal",2990000,"libre",79],
[268895,"Kang Sang Yoon",70,-1,"MC",21,"Corea del Sur",4540000,"libre",83],
[268903,"Romaine Mundle",71,-1,"MI",22,"Inglaterra",4730000,"libre",79],
[268913,"Alessandro Circati",71,-1,"DFC",21,"Australia",4880000,"libre",80],
[268916,"Maurice Krattenmacher",69,-1,"MCO",19,"Alemania",3880000,"libre",83],
[269084,"Umut Tohumcu",70,-1,"MCO",20,"Alemania",4420000,"libre",82],
[269096,"Max Weiß",68,-1,"POR",21,"Alemania",2460000,"libre",80],
[269164,"Mohamed Abdelmonem",74,-1,"DFC",26,"Egipto",6200000,"libre",79],
[269182,"Antonio Raimondo",68,-1,"DC",21,"Italia",3150000,"libre",81],
[269186,"Orri Óskarsson",74,-1,"DC",20,"Islandia",8430000,"libre",83],
[269224,"Iván Gil",71,-1,"MC",25,"España",3590000,"libre",76],
[269233,"Tyler Fredricson",65,-1,"DFC",20,"Inglaterra",1820000,"libre",78],
[269247,"Dean James",70,-1,"LI",25,"Indonesia",2990000,"libre",74],
[269250,"Yago Santiago",68,-1,"MI",22,"España",3070000,"libre",80],
[269262,"Maxi Oyedele",69,-1,"MC",20,"Polonia",3390000,"libre",78],
[269269,"Jakob Golz",69,-1,"POR",26,"Alemania",1990000,"libre",73],
[269306,"Israel Suero",69,-1,"DC",31,"España",1590000,"libre",69],
[269307,"Semih Sahin",71,-1,"MC",25,"Alemania",3590000,"libre",75],
[269397,"Lucas Hey",69,-1,"DFC",22,"Dinamarca",3680000,"libre",81],
[269616,"Juljan Shehu",70,-1,"MC",26,"Albania",2990000,"libre",71],
[269719,"Santiago Hidalgo",69,-1,"MD",20,"Argentina",3580000,"libre",80],
[269729,"Yassin Belkhdim",71,-1,"MC",23,"Francia",4730000,"libre",79],
[269796,"Julio Soler",68,-1,"LI",20,"Argentina",2990000,"libre",79],
[269823,"Esmir Bajraktarević",69,-1,"MD",20,"Bosnia y Herzegovina",3980000,"libre",84],
[269842,"Shin Yamada",69,-1,"DC",25,"Japón",2490000,"libre",74],
[269913,"Kerwin Vargas",69,-1,"MD",23,"Colombia",3290000,"libre",77],
[269964,"Léo Scienza",73,-1,"MI",26,"Brasil",5160000,"libre",73],
[269971,"Albert Posiadała",68,-1,"POR",22,"Polonia",2390000,"libre",79],
[270012,"Henri Koudossou",69,-1,"LD",25,"Alemania",2490000,"libre",72],
[270013,"Aaron Zehnter",73,-1,"MI",20,"Alemania",6610000,"libre",80],
[270054,"Patrick Gilmar Sequeira",71,-1,"POR",26,"Costa Rica",2870000,"libre",76],
[270068,"Cadu",74,-1,"MI",27,"Brasil",6200000,"libre",74],
[270208,"Archie Gray",75,-1,"MC",19,"Inglaterra",10710000,"libre",86],
[270301,"Peque",73,-1,"MCO",22,"España",7020000,"libre",82],
[270357,"Max Thompson",58,-1,"POR",20,"Inglaterra",370000,"libre",68],
[270617,"Alex Murphy",64,-1,"LI",21,"Irlanda",1560000,"libre",78],
[270636,"Etienne Camara",69,-1,"MC",22,"Francia",3480000,"libre",79],
[270637,"Brodie Spencer",68,-1,"DFC",21,"Irlanda del Norte",2900000,"libre",78],
[270658,"Samuele Angori",69,-1,"MI",21,"Italia",3390000,"libre",78],
[270756,"Simone Ghidotti",69,-1,"POR",25,"Italia",1990000,"libre",75],
[270865,"Diego Calai",68,-1,"POR",20,"Brasil",2520000,"libre",81],
[270919,"Besfort Zeneli",72,-1,"MC",22,"Suecia",5510000,"libre",79],
[270995,"Nikolas Sattlberger",70,-1,"MC",21,"Austria",4420000,"libre",82],
[271019,"Giovanni Fabbian",73,-1,"MC",22,"Italia",7020000,"libre",82],
[271119,"Lukas Ullrich",74,-1,"LI",21,"Alemania",8180000,"libre",82],
[271198,"Medon Berisha",68,-1,"MC",21,"Albania",2900000,"libre",78],
[271248,"Eliezer Mayenda",72,-1,"DC",20,"España",6020000,"libre",82],
[271300,"Dominik Prpić",71,-1,"DFC",21,"Croacia",5020000,"libre",81],
[271306,"Khalil Fayad",70,-1,"MC",21,"Marruecos",4060000,"libre",79],
[271362,"Yasin Özcan",69,-1,"DFC",19,"Turquía",3880000,"libre",83],
[271368,"Metehan Baltacı",66,-1,"DFC",22,"Turquía",1960000,"libre",75],
[271414,"Karl Edouard Etta Eyong",72,-1,"DC",21,"Camerún",6020000,"libre",82],
[271417,"Yaimar Medina",70,-1,"LI",20,"Ecuador",4660000,"libre",84],
[271477,"Alessandro Bianco",71,-1,"MC",22,"Italia",4880000,"libre",80],
[271512,"Brian Aguirre",72,-1,"MI",22,"Argentina",6020000,"libre",82],
[271522,"Anthony Carter",70,-1,"DC",30,"Australia",2180000,"libre",70],
[271525,"Deabeas Owusu-Sekyere",69,-1,"MD",25,"Países Bajos",2490000,"libre",70],
[271532,"Pablo Campos",69,-1,"POR",23,"España",2630000,"libre",77],
[271539,"Danilo Veiga",69,-1,"LD",22,"Portugal",3390000,"libre",78],
[271544,"Oleksandr Yatsyk",69,-1,"MC",22,"Ucrania",3290000,"libre",77],
[271562,"Matheus Araújo",72,-1,"LI",24,"Brasil",5510000,"libre",79],
[271632,"Juan Arias",68,-1,"DFC",21,"Colombia",2990000,"libre",79],
[271659,"Aljoscha Kemlein",70,-1,"MC",20,"Alemania",3940000,"libre",78],
[271689,"Pathé Mboup",69,-1,"MI",21,"Senegal",3480000,"libre",79],
[271691,"Junior Diaz",71,-1,"DFC",21,"Côte d’Ivoire",5020000,"libre",81],
[271716,"Djeidi Gassama",71,-1,"MI",21,"Francia",4880000,"libre",80],
[271721,"Pape Demba Diop",69,-1,"MC",21,"Senegal",3390000,"libre",78],
[271807,"Ethan Nwaneri",76,-1,"MD",18,"Inglaterra",12850000,"libre",87],
[271816,"Andre Brooks",69,-1,"MD",21,"Inglaterra",3480000,"libre",79],
[271933,"Gonzalo Morales",69,-1,"DC",22,"Argentina",3390000,"libre",78],
[271940,"Martial Godo",68,-1,"MD",22,"Côte d’Ivoire",2900000,"libre",78],
[271949,"Nediljko Labrović",73,-1,"POR",25,"Croacia",4130000,"libre",76],
[271969,"Nicolás Paz",69,-1,"DFC",22,"Argentina",3190000,"libre",76],
[272328,"Miguel Ángel Pernía",69,-1,"LI",24,"Venezuela",2990000,"libre",74],
[272329,"Gustavo González",69,-1,"MC",29,"Venezuela",2040000,"libre",69],
[272346,"Rokas Pukštas",70,-1,"MC",20,"Estados Unidos",4300000,"libre",81],
[272430,"Ale García",69,-1,"DC",22,"España",3480000,"libre",79],
[272433,"Herrando",74,-1,"DFC",24,"España",7930000,"libre",81],
[272453,"Pablo Durán",74,-1,"DC",24,"España",7190000,"libre",78],
[272455,"Pablo Marín",73,-1,"MC",21,"España",7440000,"libre",84],
[272497,"Joshua Quarshie",69,-1,"DFC",20,"Alemania",3480000,"libre",79],
[272503,"Sergio Mestre",60,-1,"POR",20,"España",620000,"libre",77],
[272566,"Áron Csongvai",69,-1,"MC",24,"Hungría",2990000,"libre",74],
[272604,"Ali Ahmed",69,-1,"MC",24,"Canadá",2990000,"libre",74],
[272687,"Benjamin Cremaschi",68,-1,"MC",20,"Estados Unidos",3070000,"libre",80],
[272712,"Elliot Stroud",73,-1,"MI",23,"Suecia",6400000,"libre",79],
[272718,"Joel Roca",70,-1,"DC",20,"España",4420000,"libre",82],
[272725,"Matteo Prati",72,-1,"MC",21,"Italia",5850000,"libre",81],
[272726,"Giuseppe Ambrosino",67,-1,"DC",21,"Italia",2420000,"libre",77],
[272783,"Arthur Atta",71,-1,"MC",22,"Francia",4590000,"libre",78],
[272835,"Hugo Picard",71,-1,"MI",22,"Francia",4730000,"libre",79],
[272931,"Hugo Bolin",70,-1,"MI",21,"Suecia",3700000,"libre",76],
[272946,"Rodrigo Insua",70,-1,"LI",27,"Argentina",2990000,"libre",71],
[272958,"Rome-Jayden Owusu-Oduro",71,-1,"POR",20,"Países Bajos",4360000,"libre",84],
[272990,"Braian Oyola",69,-1,"MI",29,"Argentina",2040000,"libre",69],
[272992,"Bruno Mota",72,-1,"DC",29,"Brasil",3530000,"libre",72],
[273028,"Mateo Del Blanco",72,-1,"LI",21,"Argentina",6200000,"libre",83],
[273123,"Nathan Zézé",73,-1,"DFC",20,"Francia",6820000,"libre",81],
[273128,"Rafiu Durosinmi",75,-1,"DC",22,"Nigeria",9220000,"libre",81],
[273546,"George Ilenikhena",72,-1,"DC",18,"Nigeria",6020000,"libre",82],
[273599,"Harry Amass",68,-1,"LI",18,"Inglaterra",3320000,"libre",83],
[273603,"Mateo Antoni",68,-1,"DFC",22,"Uruguay",2990000,"libre",79],
[273666,"Amine Sbaï",69,-1,"MI",24,"Marruecos",2790000,"libre",72],
[273693,"David Ozoh",68,-1,"MC",20,"Inglaterra",2990000,"libre",79],
[273764,"Ulises Sánchez",72,-1,"MD",27,"Argentina",4300000,"libre",72],
[273767,"Nicolas Meriano",69,-1,"DFC",24,"Argentina",2790000,"libre",72],
[273768,"Santiago Longo",70,-1,"MC",27,"Argentina",2990000,"libre",73],
[273827,"Gustavo Puerta",68,-1,"MC",21,"Colombia",2990000,"libre",79],
[273933,"Kassoum Ouattara",72,-1,"LI",20,"Francia",5680000,"libre",80],
[273948,"Kojo Peprah Oppong",69,-1,"DFC",21,"Ghana",3480000,"libre",79],
[274000,"Elias Saad",72,-1,"MI",25,"Túnez",4300000,"libre",74],
[274078,"Vasco Sousa",69,-1,"MCO",22,"Portugal",3480000,"libre",79],
[274089,"Niklas Pyyhtiä",70,-1,"MC",21,"Finlandia",3820000,"libre",77],
[274102,"Oliver Scarles",70,-1,"LI",19,"Inglaterra",4180000,"libre",80],
[274105,"Manu Silva",72,-1,"MC",24,"Portugal",5850000,"libre",81],
[274208,"Ilias Kostis",68,-1,"DFC",22,"Grecia",2900000,"libre",78],
[274212,"Pau Sans",70,-1,"MD",20,"España",4660000,"libre",84],
[274246,"Lewis Miley",73,-1,"MC",19,"Inglaterra",7850000,"libre",86],
[274355,"Iker Muñoz",71,-1,"MC",22,"España",4880000,"libre",80],
[274358,"Lalo Aguilar",71,-1,"DFC",23,"España",4160000,"libre",75],
[274397,"Mihnea Rădulescu",68,-1,"MD",19,"Rumanía",2900000,"libre",78],
[274442,"Antoine Joujou",69,-1,"MI",22,"Francia",3090000,"libre",75],
[274465,"João Marques",70,-1,"MI",23,"Portugal",3700000,"libre",76],
[274516,"Ibrahim Osman",72,-1,"MI",20,"Ghana",6370000,"libre",84],
[274521,"Santiago Quirós",69,-1,"DFC",22,"Argentina",3090000,"libre",75],
[274535,"Max Arfsten",69,-1,"MI",24,"Estados Unidos",2990000,"libre",74],
[274536,"Moïse Bombito",76,-1,"DFC",25,"Canadá",8920000,"libre",83],
[274555,"Mario Martín",71,-1,"MC",21,"España",4880000,"libre",80],
[274559,"Kendry Páez",73,-1,"MCO",18,"Ecuador",7440000,"libre",84],
[274616,"Semih Kılıçsoy",70,-1,"DC",19,"Turquía",4300000,"libre",81],
[274692,"Rémy Labeau Lascary",72,-1,"DC",22,"Francia",5510000,"libre",79],
[274699,"Stefanos Tzimas",72,-1,"DC",19,"Grecia",5850000,"libre",81],
[274724,"Vladyslav Kabaiev",70,-1,"MI",29,"Ucrania",2450000,"libre",70],
[274726,"Nazar Voloshyn",70,-1,"MI",22,"Ucrania",4180000,"libre",80],
[274732,"Dmytro Kryskiv",72,-1,"MC",24,"Ucrania",4470000,"libre",73],
[274735,"Pascal Klemens",68,-1,"MC",20,"Alemania",2990000,"libre",79],
[274834,"Mats Rots",69,-1,"LI",19,"Países Bajos",3580000,"libre",80],
[274845,"Mathys Tourraine",69,-1,"LD",24,"Marruecos",2990000,"libre",74],
[274906,"Mojmír Chytil",74,-1,"DC",26,"Chequia",6200000,"libre",75],
[274913,"Christopher Bonsu Baah",73,-1,"MI",20,"Ghana",7230000,"libre",83],
[274949,"Nahuel Herrera",69,-1,"DFC",20,"Uruguay",3390000,"libre",78],
[274952,"Oscar Højlund",72,-1,"MC",20,"Dinamarca",6200000,"libre",83],
[274970,"Emeka Eneli",70,-1,"MC",25,"Estados Unidos",2990000,"libre",75],
[275027,"Gora Diouf",68,-1,"DFC",21,"Senegal",2990000,"libre",79],
[275046,"Bruno Damiani",70,-1,"DC",23,"Uruguay",4060000,"libre",79],
[275050,"Kyriani Sabbe",72,-1,"LD",20,"Bélgica",6540000,"libre",85],
[275051,"Romeo Vermant",72,-1,"DC",21,"Bélgica",6540000,"libre",85],
[275054,"Edier Ocampo",68,-1,"LD",21,"Colombia",2900000,"libre",78],
[275102,"Soungoutou Magassa",73,-1,"MC",21,"Francia",6610000,"libre",80],
[275192,"Luka Vušković",72,-1,"DFC",18,"Croacia",6880000,"libre",87],
[275207,"Fedde Leysen",72,-1,"DFC",21,"Bélgica",5510000,"libre",79],
[275233,"Mateusz Kowalczyk",68,-1,"MC",21,"Polonia",2900000,"libre",78],
[275241,"Patrik Vydra",71,-1,"MC",22,"Chequia",4450000,"libre",77],
[275244,"Ishé Samuels-Smith",68,-1,"LI",19,"Inglaterra",3070000,"libre",80],
[275246,"Tom Watson",68,-1,"MI",19,"Inglaterra",3240000,"libre",82],
[275290,"Markus Karlsson",69,-1,"MC",21,"Suecia",3190000,"libre",76],
[275291,"Niccolò Pisilli",72,-1,"MC",20,"Italia",6370000,"libre",84],
[275325,"Tommaso Martinelli",68,-1,"POR",19,"Italia",2390000,"libre",79],
[275336,"Tomás O'Connor",69,-1,"MC",21,"Argentina",3480000,"libre",79],
[275360,"Vinícius Lopes",73,-1,"MD",26,"Brasil",5160000,"libre",74],
[275371,"Alan Saldivia",71,-1,"DFC",23,"Uruguay",4300000,"libre",76],
[275372,"Papa Amadou Diallo",68,-1,"MI",21,"Senegal",3240000,"libre",82],
[275401,"Matija Frigan",73,-1,"DC",22,"Croacia",7230000,"libre",83],
[275418,"Younes Taha",68,-1,"MD",22,"Marruecos",2900000,"libre",78],
[275468,"Andrés García",73,-1,"LD",22,"España",7020000,"libre",82],
[275507,"Mamadou Sarr",76,-1,"DFC",19,"Francia",11780000,"libre",84],
[275515,"Ender Echenique",68,-1,"MD",21,"Venezuela",2900000,"libre",78],
[275522,"Lennon Miller",71,-1,"MC",18,"Escocia",5590000,"libre",85],
[275592,"Ruben van Bommel",74,-1,"MI",20,"Países Bajos",8680000,"libre",84],
[275644,"Gábor Szalai",69,-1,"DFC",25,"Hungría",2490000,"libre",71],
[275754,"Lasse Rosenboom",69,-1,"LD",23,"Alemania",2890000,"libre",73],
[275783,"Kialonda Gaspar",73,-1,"DFC",27,"Angola",5160000,"libre",75],
[275785,"Ronald",71,-1,"MD",24,"Brasil",4450000,"libre",77],
[275867,"Stije Resink",71,-1,"MC",22,"Países Bajos",5160000,"libre",82],
[275878,"Emmanuel Biumla",70,-1,"DFC",20,"Francia",4180000,"libre",80],
[275918,"Nenad Cvetković",71,-1,"DFC",29,"Serbia",2940000,"libre",72],
[275978,"Petar Ratkov",68,-1,"DC",21,"Serbia",2900000,"libre",78],
[275985,"Alberto Reina",73,-1,"MC",27,"España",5160000,"libre",73],
[275986,"Álex Sancris",73,-1,"MD",28,"España",4700000,"libre",73],
[275988,"Kellen Fisher",69,-1,"LD",21,"Inglaterra",3290000,"libre",77],
[276007,"Panos Katseris",70,-1,"MD",23,"Grecia",3580000,"libre",75],
[276022,"Amine Boutrah",71,-1,"MI",24,"Francia",4020000,"libre",74],
[276048,"Fernandez-Pardo",75,-1,"MI",20,"España",10110000,"libre",84],
[276066,"Dominik Marczuk",70,-1,"MD",21,"Polonia",4060000,"libre",79],
[276076,"Isnik Alimi",69,-1,"MC",31,"Macedonia del Norte",1590000,"libre",69],
[276085,"Sergio Ortuño",69,-1,"MC",26,"España",2490000,"libre",72],
[276119,"Nicolai Remberg",72,-1,"MC",25,"Alemania",4300000,"libre",77],
[276140,"Marko Tući",69,-1,"DFC",26,"Montenegro",2490000,"libre",72],
[276159,"Tamás Nikitscher",69,-1,"MC",25,"Hungría",2490000,"libre",73],
[276173,"Finn van Breemen",69,-1,"DFC",22,"Países Bajos",3580000,"libre",80],
[276207,"Hamzat Ojediran",70,-1,"MC",21,"Nigeria",3820000,"libre",77],
[276211,"Alexandros Kyziridis",72,-1,"MI",24,"Grecia",4820000,"libre",75],
[276216,"Ezechiel Banzuzi",70,-1,"MC",20,"Países Bajos",4660000,"libre",84],
[276256,"Mamadou Diakhon",68,-1,"MD",19,"Francia",3070000,"libre",80],
[276258,"Thérence Koudou",69,-1,"LD",20,"Francia",3480000,"libre",79],
[276278,"Petar Sučić",76,-1,"MC",21,"Croacia",11420000,"libre",83],
[276302,"Mirko Topić",70,-1,"MC",24,"Serbia",3580000,"libre",75],
[276305,"Rein Van Helden",69,-1,"DFC",22,"Bélgica",3390000,"libre",78],
[276309,"Antoine Larose",69,-1,"MD",32,"Francia",1370000,"libre",69],
[276311,"Santiago Castañeda",69,-1,"MC",20,"Estados Unidos",3480000,"libre",79],
[276315,"Arthur Piedfort",68,-1,"MC",20,"Bélgica",2900000,"libre",78],
[276372,"Ilyas Ansah",70,-1,"DC",20,"Alemania",4300000,"libre",81],
[276377,"Lucas Høgsberg",72,-1,"DFC",19,"Dinamarca",6020000,"libre",82],
[276398,"Adama Camara",71,-1,"MC",28,"Francia",3260000,"libre",71],
[276443,"Davide Veroli",68,-1,"DFC",22,"Italia",2990000,"libre",79],
[276583,"Livan Burcu",70,-1,"MI",20,"Turquía",3940000,"libre",78],
[276594,"Noah Cadiou",70,-1,"MC",26,"Francia",2990000,"libre",73],
[276600,"Lee Hyun Ju",69,-1,"MCO",22,"Corea del Sur",3190000,"libre",76],
[276610,"Louis Oppie",69,-1,"LI",23,"Alemania",3090000,"libre",75],
[276619,"Rafael Navarro",69,-1,"DC",25,"Brasil",2490000,"libre",74],
[276633,"Nobel Mendy",70,-1,"DFC",20,"Senegal",4180000,"libre",80],
[276634,"Jonas Adjetey",70,-1,"DFC",21,"Ghana",4420000,"libre",82],
[276646,"Robin Hranáč",72,-1,"DFC",25,"Chequia",4300000,"libre",75],
[276660,"Noel Futkeu",71,-1,"DC",22,"Alemania",4590000,"libre",78],
[276680,"Jan Ziółkowski",68,-1,"DFC",20,"Polonia",2990000,"libre",79],
[276682,"Cher Ndour",70,-1,"MC",20,"Italia",4540000,"libre",83],
[276694,"Johan Manzambi",69,-1,"MCO",19,"Suiza",3980000,"libre",85],
[276695,"Shea Charles",72,-1,"MC",21,"Irlanda del Norte",6020000,"libre",82],
[276706,"Antonio Vergara",65,-1,"MD",22,"Italia",1630000,"libre",74],
[276712,"Camiel Neghli",69,-1,"MD",23,"Argelia",2990000,"libre",74],
[276716,"Žan Vipotnik",71,-1,"DC",23,"Eslovenia",4450000,"libre",77],
[276761,"Mamadou Diop",69,-1,"POR",25,"Mauritania",1990000,"libre",75],
[276819,"Tobías Rubio",68,-1,"LD",20,"Argentina",3070000,"libre",80],
[276820,"Matías Moreno",68,-1,"DFC",21,"Argentina",2900000,"libre",78],
[276839,"Sebastiano Desplanches",71,-1,"POR",22,"Italia",4020000,"libre",81],
[276901,"Afonso Moreira",70,-1,"MI",20,"Portugal",4060000,"libre",79],
[276909,"Wagner Pina",72,-1,"LD",22,"Cabo Verde",5850000,"libre",81],
[276946,"Tim Jabol-Folcarelli",69,-1,"MC",25,"Francia",2490000,"libre",74],
[276969,"Leon Avdullahu",70,-1,"MC",21,"Kosovo",4060000,"libre",79],
[277022,"Jan-Carlo Simić",70,-1,"DFC",20,"Serbia",4780000,"libre",85],
[277068,"Lucas Pires",74,-1,"LI",24,"Brasil",7190000,"libre",78],
[277069,"Luismi Cruz",72,-1,"MD",24,"España",5330000,"libre",78],
[277072,"Bilal Bafdili",69,-1,"MCO",20,"Bélgica",3480000,"libre",79],
[277178,"Oumar Diakité",72,-1,"DC",21,"Côte d’Ivoire",6020000,"libre",82],
[277194,"Newerton",70,-1,"MI",20,"Brasil",4420000,"libre",82],
[277206,"Ibrahima Sory Bangoura",70,-1,"MC",21,"Guinea",4660000,"libre",84],
[277211,"Franculino",73,-1,"DC",21,"Guinea-Bisáu",7020000,"libre",82],
[277216,"Mohamed Bamba",70,-1,"DC",23,"Côte d’Ivoire",3580000,"libre",75],
[277217,"Taha Şahin",71,-1,"LD",24,"Turquía",4160000,"libre",75],
[277225,"Jon Martín",70,-1,"DFC",19,"España",4780000,"libre",85],
[277244,"Rafa Marín",74,-1,"DFC",23,"España",8430000,"libre",83],
[277269,"Adrián Liso",70,-1,"MI",20,"España",4780000,"libre",85],
[277295,"Oscar Bobb",76,-1,"MD",21,"Noruega",11780000,"libre",84],
[277305,"Sondre Langås",71,-1,"DFC",24,"Noruega",4450000,"libre",77],
[277322,"Rodrigo Pinheiro",70,-1,"LD",22,"Portugal",4060000,"libre",79],
[277327,"Francesco Pio Esposito",74,-1,"DC",20,"Italia",8680000,"libre",84],
[277376,"Claudio Cassano",68,-1,"MCO",21,"Italia",2990000,"libre",79],
[277426,"Carlos Forbs",72,-1,"MD",21,"Portugal",6020000,"libre",82],
[277432,"Patrick Dorgu",75,-1,"LI",20,"Dinamarca",10110000,"libre",84],
[277439,"Volodymyr Brazhko",75,-1,"MC",23,"Ucrania",9820000,"libre",83],
[277448,"Eguinaldo",70,-1,"MI",20,"Brasil",4420000,"libre",82],
[277456,"Oleksiy Kashchuk",69,-1,"MD",25,"Ucrania",2490000,"libre",70],
[277482,"Leo Sauer",73,-1,"MI",19,"Eslovaquia",7850000,"libre",86],
[277483,"Gjivai Zechiël",69,-1,"MC",21,"Países Bajos",3680000,"libre",81],
[277485,"Sidiki Chérif",68,-1,"MI",18,"Francia",3070000,"libre",80],
[277503,"Clément Akpa",74,-1,"DFC",23,"Côte d’Ivoire",7680000,"libre",80],
[277519,"Juan Gutiérrez",71,-1,"DFC",25,"España",3590000,"libre",75],
[277552,"Tyler Bindon",69,-1,"DFC",20,"Nueva Zelanda",3580000,"libre",80],
[277561,"Samuel Amo-Ameyaw",69,-1,"MCO",18,"Inglaterra",3480000,"libre",79],
[277565,"Albion Rrahmani",74,-1,"DC",24,"Kosovo",7440000,"libre",79],
[277594,"Óscar Aranda",74,-1,"MI",23,"España",8430000,"libre",83],
[277598,"Djibril Soumaré",69,-1,"MC",22,"Senegal",3190000,"libre",76],
[277659,"Mory Gbane",70,-1,"MC",24,"Côte d’Ivoire",3580000,"libre",75],
[277663,"Mohamed Belloumi",72,-1,"MD",23,"Argelia",5330000,"libre",78],
[277668,"Frans Krätzig",70,-1,"LI",22,"Alemania",3820000,"libre",77],
[277689,"Conrad Harder",74,-1,"DC",20,"Dinamarca",8920000,"libre",85],
[277695,"Daniele Ghilardi",72,-1,"DFC",22,"Italia",5680000,"libre",80],
[277708,"Unai Gómez",73,-1,"MCO",22,"España",7020000,"libre",82],
[277755,"Josimar Alcócer",69,-1,"MI",20,"Costa Rica",3880000,"libre",83],
[277794,"Alexis Manyoma",71,-1,"MD",22,"Colombia",4730000,"libre",79],
[277799,"Andrej Ilić",72,-1,"DC",25,"Serbia",4300000,"libre",75],
[277809,"Kodai Sano",74,-1,"MC",21,"Japón",8180000,"libre",82],
[277811,"Mathias de Amorim",69,-1,"MC",20,"Portugal",3580000,"libre",80],
[277823,"Daniel Peretz",73,-1,"POR",24,"Israel",5120000,"libre",79],
[277835,"Bosun Lawal",69,-1,"DFC",22,"Irlanda",3390000,"libre",78],
[277839,"Nikola Krstović",75,-1,"DC",25,"Montenegro",7440000,"libre",80],
[277871,"Demir Ege Tıknaz",72,-1,"MC",20,"Turquía",6020000,"libre",82],
[277878,"Santi García",69,-1,"MC",23,"España",3190000,"libre",76],
[277887,"Max Finkgräfe",69,-1,"LI",21,"Alemania",3580000,"libre",80],
[277902,"Logi Tómasson",69,-1,"LI",24,"Islandia",2790000,"libre",72],
[277908,"Diego Kochen",61,-1,"POR",19,"Estados Unidos",740000,"libre",80],
[277909,"Eli Junior Kroupi",74,-1,"DC",19,"Francia",8920000,"libre",85],
[277929,"Kauã Santos",71,-1,"POR",22,"Brasil",4130000,"libre",82],
[277969,"Abdoulaye Faye",68,-1,"DFC",20,"Senegal",3320000,"libre",83],
[277975,"Parfait Guiagon",72,-1,"MI",24,"Côte d’Ivoire",5160000,"libre",77],
[278003,"Yusi",68,-1,"LI",19,"Marruecos",3320000,"libre",84],
[278012,"Darío Osorio",73,-1,"MD",21,"Chile",7230000,"libre",83],
[278013,"Saba Sazonov",73,-1,"DFC",23,"Georgia",6200000,"libre",78],
[278025,"André Luiz",70,-1,"MD",23,"Brasil",4060000,"libre",79],
[278032,"Christos Mandas",74,-1,"POR",23,"Grecia",6150000,"libre",80],
[278035,"Mella",71,-1,"MD",20,"España",5160000,"libre",82],
[278061,"Tidiam Gomis",68,-1,"MI",18,"Francia",3320000,"libre",85],
[278065,"Sadibou Sané",70,-1,"DFC",21,"Senegal",4300000,"libre",81],
[278069,"Luis Palma",71,-1,"MI",25,"Honduras",3590000,"libre",74],
[278075,"Irakli Azarov",70,-1,"LI",23,"Georgia",4060000,"libre",79],
[278087,"Matei Ilie",69,-1,"DFC",22,"Rumanía",3390000,"libre",78],
[278096,"Lorenzo Amatucci",69,-1,"MC",21,"Italia",3780000,"libre",82],
[278107,"Ilay Camara",69,-1,"LI",22,"Senegal",3580000,"libre",80],
[278145,"Shahruddin Magomedaliyev",70,-1,"POR",31,"Azerbaiyán",1530000,"libre",70],
[278159,"Ramzi Safuri",70,-1,"MCO",29,"Israel",2450000,"libre",70],
[278172,"Ethan Mbappé",70,-1,"MD",18,"Francia",4180000,"libre",80],
[278187,"Tom Louchet",72,-1,"MD",22,"Francia",5850000,"libre",81],
[278228,"Elias Baum",72,-1,"LD",19,"Alemania",6370000,"libre",84],
[278237,"Davide Bartesaghi",65,-1,"LI",19,"Italia",1820000,"libre",78],
[278286,"Alfie Gilchrist",71,-1,"LD",21,"Inglaterra",4880000,"libre",80],
[278292,"James McConnell",68,-1,"MC",20,"Inglaterra",2990000,"libre",79],
[278319,"Luca Marianucci",68,-1,"DFC",20,"Italia",2990000,"libre",79],
[278339,"Marco Palestra",68,-1,"MD",20,"Italia",3070000,"libre",80],
[278340,"Pietro Comuzzo",74,-1,"DFC",20,"Italia",9170000,"libre",86],
[278359,"Clement Bischoff",68,-1,"MI",19,"Dinamarca",3150000,"libre",81],
[278394,"Fran González",64,-1,"POR",20,"España",1280000,"libre",81],
[278399,"Gonzalo",69,-1,"DC",21,"España",3780000,"libre",82],
[278400,"Iñaki González",68,-1,"MC",20,"España",3150000,"libre",81],
[278403,"Herzog",71,-1,"DFC",21,"España",5020000,"libre",81],
[278408,"Egiluz",70,-1,"DFC",23,"España",3580000,"libre",75],
[278455,"Aaron Anselmino",70,-1,"DFC",20,"Argentina",4420000,"libre",82],
[278523,"Rodri Mendoza",71,-1,"MC",20,"España",5590000,"libre",85],
[278567,"João Costa",71,-1,"MD",20,"Brasil",5740000,"libre",86],
[278587,"Deniz Gül",68,-1,"DC",20,"Turquía",3070000,"libre",80],
[278659,"Pau Navarro",69,-1,"LD",20,"España",3980000,"libre",84],
[278660,"Zine",72,-1,"DC",22,"Angola",5680000,"libre",80],
[278661,"Yarek",74,-1,"DFC",20,"España",8920000,"libre",85],
[278664,"Bamidele Yusuf",69,-1,"MI",24,"Nigeria",3090000,"libre",75],
[278780,"Finn Jeltsch",72,-1,"DFC",18,"Alemania",6880000,"libre",87],
[278782,"Marcos Mina",69,-1,"LI",26,"Colombia",2490000,"libre",72],
[278789,"Mahamadou Diawara",69,-1,"MC",20,"Francia",3290000,"libre",77],
[278813,"Marc Guiu",71,-1,"DC",19,"España",5450000,"libre",84],
[278854,"Almugera Kabar",64,-1,"LI",19,"Alemania",1600000,"libre",81],
[278884,"Oleksandr Svatok",70,-1,"DFC",30,"Ucrania",2180000,"libre",70],
[278902,"Amadou Koné",70,-1,"MC",20,"Côte d’Ivoire",4300000,"libre",81],
[278903,"Jérémy Jacquet",75,-1,"DFC",19,"Francia",10110000,"libre",84],
[278923,"Héctor Fort",68,-1,"LD",18,"España",3240000,"libre",82],
[278928,"Álex Jiménez",71,-1,"LD",20,"España",4880000,"libre",80],
[279044,"Geovany Quenda",76,-1,"MD",18,"Portugal",13210000,"libre",88],
[279064,"Stavros Pilios",70,-1,"LI",24,"Grecia",3580000,"libre",75],
[279076,"César Inga",69,-1,"LI",23,"Perú",3090000,"libre",75],
[279112,"Damián Rodríguez",73,-1,"MC",22,"España",6400000,"libre",79],
[279128,"Trey Nyoni",64,-1,"MC",18,"Inglaterra",1600000,"libre",84],
[279165,"Agustín Ruberto",68,-1,"DC",19,"Argentina",3150000,"libre",81],
[279188,"Šimun Hrgović",70,-1,"LI",21,"Croacia",4420000,"libre",82],
[279497,"Tyler Dibling",74,-1,"MD",19,"Inglaterra",8920000,"libre",85],
[279572,"Sydie Peck",70,-1,"MC",20,"Inglaterra",4420000,"libre",82],
[279702,"Samir El Mourabet",69,-1,"MC",19,"Marruecos",3580000,"libre",80],
[279768,"Chico Lamba",70,-1,"DFC",22,"Portugal",4180000,"libre",80],
[279769,"Diogo Travassos",70,-1,"LD",21,"Portugal",4420000,"libre",82],
[279777,"Javier Ruiz",69,-1,"MD",20,"Argentina",3780000,"libre",82],
[279782,"Zachary Athekame",65,-1,"LD",20,"Suiza",1820000,"libre",78],
[279786,"Marino Hinestroza",72,-1,"MD",22,"Colombia",5850000,"libre",81],
[279841,"Maher Carrizo",74,-1,"MD",19,"Argentina",8920000,"libre",85],
[279857,"Richard Kone",70,-1,"DC",21,"Côte d’Ivoire",4180000,"libre",80],
[279880,"Renato Marin",64,-1,"POR",18,"Italia",1280000,"libre",79],
[279882,"Gökdeniz Gürpüz",60,-1,"MC",19,"Turquía",770000,"libre",79],
[279920,"Guillermo Cotugno",69,-1,"DFC",30,"Uruguay",1820000,"libre",69],
[279934,"Ian Subiabre",69,-1,"MI",18,"Argentina",3880000,"libre",83]
]

// Las partidas 2.8+ tienen 24.338 índices activos. Las anteriores pueden
// conservar 1.170 fichas incompatibles al final, con referencias históricas.
// Nunca se renumeran fichas de una partida: las altas se anexan en ambos formatos.
const oldActive212=24338,oldFull212=25508
const legacySuffix212=fichas.slice(oldActive212)
if(fichas.length!==oldFull212||legacySuffix212.some(f=>['club','libre'].includes(f[8])))throw Error('Catálogo histórico incompatible')
for(const [k,oldId,id,name] of replacements212){
 const f=fichas[k]
 if(k>=oldActive212||!f||f[0]!==oldId)throw Error('Identidad FIFA histórica incompatible: '+oldId)
 f[0]=id;f[1]=name // Ningún otro dato, ni siquiera la nacionalidad, se sustituye.
}
const activeCount28=oldActive212+additions212.length
let layout212=null
function catalog212(layout){
 if(layout!=='compact'&&layout!=='legacy')throw Error('Formato de migración FIFA inválido')
 if(layout===layout212)return
 const tail=layout==='legacy'?[...legacySuffix212,...additions212]:[...additions212,...legacySuffix212]
 fichas.splice(oldActive212,fichas.length-oldActive212,...tail)
 if(new Set(fichas.map(f=>f[0])).size!==fichas.length)throw Error('ID FIFA duplicado en catálogo migrado')
 layout212=layout
}
catalog212('compact')
const fifaCompatible28=k=>['club','libre'].includes(fichas[k]?.[8])
const eligiblePlayers28=()=>P().filter(p=>fifaCompatible28(p.k))
const newFifa212=k=>fichas[k]?.length===10
const playerCount212=layout=>activeCount28+(layout==='legacy'?legacySuffix212.length:0)
function newPlayer212(k,modern,v26){
 const [, ,o,,role,age,,v,,cap]=fichas[k]
 const p={k,i:-1,o,pos:modern?normal24(role):role,age,v,cap,extra:[],learn:{},years:0,m:50,energy:100,hurt:0,ban:{},yellow:{},last:[],peak:0,idle:0,change:0,period:[0,0,0,0],...emptySeason()}
 if(v26){p.startO26=o;p.valuePeriod26=p.period.slice()}
 return p
}
function migratePlayers212(u){
 if(!u||!Array.isArray(u.players))throw Error('Registro de jugadores inválido')
 if(u.catalog212!=null){
  catalog212(u.catalog212)
  if(u.players.length!==playerCount212(u.catalog212))throw Error('Cantidad de jugadores migrados inválida')
  return
 }
 const n=u.players.length,layout=n===oldActive212?'compact':n===oldFull212?'legacy':null
 if(!layout)throw Error('Base de jugadores anterior incompatible')
 // Validar el anexo antes de modificar nada. La nacionalidad deportiva ya
 // asignada y todas las referencias anteriores se mantienen byte por byte.
 catalog212(layout)
 const l=u.lun24
 if(l&&(!Array.isArray(l.pais)||l.pais.length!==n))throw Error('Nacionalidades históricas inválidas')
 const players=[],countries=[]
 for(let k=n;k<playerCount212(layout);k++){
  const p=newPlayer212(k,!!u.v24,!!u.v26)
  players.push(p)
  if(l){
   const origin=fichas[k][6],aliases={'Côte d’Ivoire':'Costa de Marfil','Territorios Palestinos':'Palestina','RAE de Hong Kong (China)':'Hong Kong'}
   const nation=paises24.findIndex(a=>a[0]===(aliases[origin]||origin))
   if(nation<0)throw Error('Nacionalidad nueva desconocida: '+origin)
   countries.push(nation)
  }
 }
 u.players.push(...players)
 if(l)l.pais.push(...countries)
 u.catalog212=layout
}

// El seguimiento manual permanece independiente de la pertenencia al plantel.
const autoTrack27=(p,other=-1)=>!!pro().mis24?.some(i=>i===p.i||i===other)
const tracked27=(p,other=-1)=>autoTrack27(p,other)||pro().tracked.includes(p.k)
const randomInt=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[randomInt(0,a.length-1)]
const sum=a=>a.reduce((t,x)=>t+x,0),avg=a=>sum(a)/(a.length||1),dec=x=>cents22(x)
const basePay=d=>Math.round(200000/.9**(13-d)),cupPay=c=>200000*(c+1)
const opening=j=>[30,60,90].includes(j),windowOpen=()=>!!pro()&&(pro().closing22||special()||pro().j>=30&&pro().j<=93&&pro().j%30<4),marketDay=()=>special()?pro().j-pro().grace22+4+(pro().v24?1:0):pro().j%30+1
const positions=['POR','LD','LI','DFC','DFC','MC','MC','MCO','MD','MI','DC']
const options20={POR:['POR'],LD:['LD','LI','DFC','MCD MC'],LI:['LI','LD','DFC','MCD MC'],DFC:['DFC','MC','LD LI'],MC:['MC MCD','MCO','MD MI','DFC'],MCO:['MCO','MC','DC','MD MI','ED EI'],MD:['MD ED MCO','MI EI','MC','DC'],MI:['MI EI MCO','MD ED','MC','DC'],DC:['DC','EI ED','MCO']}
const attack={POR:0,DFC:.05,LD:.25,LI:.25,MCD:.2,MC:.5,MCO:.8,ED:.85,MD:.85,MI:.85,EI:.85,DC:.95}
const natural=(p,r)=>pro()?.v24?p.pos===r||p.extra.includes(r):options20[r][0].split(' ').includes(p.pos)||p.extra.includes(r)
function emptySeason(){return {min:0,g:0,a:0,apps:0,y:0,r:0,marks:0,giant:0,cs:0,splits:{}}}
function initializePro(legacy=false){
 catalog212(legacy?'legacy':'compact')
 const clubs=ids.map(i=>({ids:[],cash:catalogo[i][2],ledger:[],base:teams[i][1],buy:0,swaps28:0,sell:0,games:0,gf:0,ga:0,big:0,stage:0,auto:true,accept:true}))
 const players=fichas.slice(0,playerCount212(layout212)).map(([id,n,o,i,pos,age,nat,v],k)=>{
  if(newFifa212(k))return newPlayer212(k,false,false)
  if(i>=0)clubs[i].ids.push(k)
  const cap=o<65?randomInt(73,79)+(age<=23?5:0):Math.min(99,o+randomInt(10,20))
  return {k,i,o,pos,age,v,cap,extra:[],learn:{},years:i<0?0:randomInt(1,3),m:50,energy:100,hurt:0,ban:{},yellow:{},last:[],peak:0,idle:0,change:0,period:[0,0,0,0],...emptySeason()}
 })
 state.pro={format:2,catalog212:layout212,j:0,statCoverage:{prior:0,mixed:false},players,clubs,mis24:[],details:{},frozen:{},adjust:{},news:[],deals:[],tracked:[],offers:[],logs:[],archives:[]}
 ensureVenues(pro())
 upgradeRecord()
 init22(true)
}
function validatePro(p){
 ensureVenues(p)
 if(!Array.isArray(p.offers)||p.offers.some(o=>!["Pendiente","Vencida","Rechazada","Aceptada"].includes(o.status))||!p.details||!p.frozen||!p.adjust)throw Error("Guardado incompleto")
 if(p.format!==2||p.catalog212!==layout212||p.players.length!==playerCount212(layout212)||p.clubs.length!==651||!Number.isInteger(p.j)||p.j<0||p.j>102)throw Error('Base incompatible')
 const seen=new Set()
 p.clubs.forEach((c,i)=>{
  validateInvestment(c,p.stadiums[teams[i][3]])
  if(c.ids.length<18||c.ids.length>(p.v24?35:c.ids.includes(c.extraKeeper22)?34:33)||!Number.isFinite(c.cash))throw Error('Plantel')
  for(const k of c.ids){if(seen.has(k)||p.players[k].i!==i)throw Error('Vínculo');seen.add(k)}
 })
 p.players.forEach((x,k)=>{
  if([x.ideal,x.idealWindow,x.idealPremium,x.lastWindow].some(n=>n!=null&&(!Number.isSafeInteger(n)||n<0))||
     x.priceIndex!=null&&(!Number.isFinite(x.priceIndex)||x.priceIndex<=0)||
     x.honours!=null&&(!Array.isArray(x.honours)||x.honours.some(row=>!Array.isArray(row)||!Number.isInteger(row[0])||!/^(L([1-9]|1[0-3])|F|C|A|K)-[0-9]+$/.test(row[1])||!teams[row[2]])))throw Error('Historial individual inválido')
  if(x.k!==k||x.pos!==(p.v24?normal24(fichas[k][4]):fichas[k][4])||x.i!==-1&&!seen.has(k)||!Number.isFinite(x.o)||x.o<1||x.o>99||x.extra.some(r=>!positions.includes(r)))throw Error('Jugador')})
}
function note20(s){pro().news.unshift('T'+season()+' · J'+pro().j+' · '+s);pro().news.length=Math.min(150,pro().news.length)}
function money(i,amount,label,j=pro().j,type="otros",gate=null){
 if(!amount)return
 const c=C(i);amount=Math.sign(amount)*Math.round(Math.abs(amount));c.cash+=amount;c.ledger.push(state.year23?[season(),j,label,amount,c.cash,type,gate,null,state.year23.day]:[season(),j,label,amount,c.cash,type,...(gate?[gate]:[])])
}
const fitEnergy23=p=>state.year23&&!closing23&&state.year23.phase!==3?Math.min(100,p.energy+(pro().v24&&!yr().ready&&plan23[yr().day]?.kind!=='N'?12:recharge23(p))):p.energy
const fitScore=p=>p.o*.45+25*(p.last.length?avg(p.last):6.5)/10+.15*p.m+.05*fitEnergy23(p)
function lineup(i,t,ideal=false){
 if(ideal)return bestEleven22(i,false)
 const list=squad(i).filter(p=>ideal||(!p.hurt&&!p.ban[t]))
 if(pro().v24)return asignar24(list,false,C(i).pins22||{},t,prioridad24(i,t))
 const slots=Array(11).fill(null)
 for(const [n,k] of Object.entries(C(i).pins22||{})){
  const j=list.findIndex(p=>p.k===k&&fitEnergy23(p)>=55)
  if(j>=0)slots[n]=list.splice(j,1)[0].k
 }
 // Cubrir primero puestos naturales, después recurrir a los suplentes.
 for(let step=0;step<=5;step++)for(const n of [0,1,2,3,4,5,6,10,7,8,9]){
  if(slots[n]!==null)continue
  let best=-1,value=-Infinity,r=positions[n]
  for(let z=0;z<list.length;z++){
   let p=list[z]
   if((p.pos==='POR')!==(n===0)&&!(n===0&&step===5))continue
   if(step===0?!natural(p,r):step<5&&!options20[r][step]?.split(' ').includes(p.pos))continue
   let score=fitScore(p)-Math.max(0,70-fitEnergy23(p))*.40
   if(score>value){best=z;value=score}
  }
  if(best>=0)slots[n]=list.splice(best,1)[0].k
 }
 return slots
}
const penalty=(p,r)=>pro().v24?p.o-posicion24(p,r):natural(p,r)?0:[6,4,2][Math.min(2,Math.floor((p.learn[r]?.[0]||0)/270))]
function fitness(i,kind,c){
 const t=kind==='L'&&c>=0?'K':kind
 if(pro().v24)return fitness24(i,t)+(pro().v283?cohesionBoost283(cohesion283(i)):0)
 return clamp(sum(lineup(i,t).map((k,n)=>{
  if(k===null)return -15
  const p=P()[k]
  return (p.m-50)*.06-(100-fitEnergy23(p))*.04-penalty(p,positions[n])+(p.last.length?avg(p.last)-6.5:0)
 }))/11,-6,4)
}
function teamValue(i){return sum(squad(i).map(p=>p.v))}
function teamStrength(i){
 const xi=lineup(i,'L',true),rest=squad(i).filter(p=>!xi.includes(p.k)).map(p=>p.o).sort((a,b)=>b-a)
 const bench=avg(rest.slice(0,7))
 return .75*avg(xi.map((k,n)=>k!=null&&pro().v24?posicion24(P()[k],positions[n]):P()[k]?.o||0))+.2*bench+.05*(avg(rest.slice(7))||bench)
}
function roundBegin(kind,d,games,scores){
 const cup=kind==='L'?dates[d].c:-1,t=cup>=0?'K':kind
 advance22(t,d,games)
 const batches=beginSelections(t,d,games,scores)
 const ranks=Array.from({length:13},(_,i)=>rank(i+1)),book=valueSnapshot()
 games.forEach(([x,y],k)=>{
  const key=kind+'-'+d+'-'+k,r=scores[k]
  if(lateKey&&lateKey!==key)return
  if(!r){pro().frozen[key]=[{},{}];return}
  const gate=gateFor(x,y,t,d,ranks)
  const frozen=pro().frozen[key],detail=r[2]?pro().details[key]:null
  for(const [n,i,j] of [[0,x,y],[1,y,x]]){
   const f=r[n],a=r[1-n],diff=gap22(i,j),c=C(i)
   const win=f>a||f===a&&r[3]===i
   const date=t==='L'&&!lateKey?dates[d].j:pro().j
   if(pro().v24){
    if(pro().v26)debtStart26(i,n,f,a,diff,date)
    else{c.ayuda24=Math.max(c.ayuda24||0,ayuda24(f,a,diff,n));c.base25=(c.base25||0)+contract(i,book).expense+Math.round(coachValue22(c.dt.k)*.005)}
    sorpresa25(i,j,t,f,a,win)
   }
   payMatch(i,n,j,t,d,date,book,gate,frozen?.[0]?.charged)
   if(t==='K'){
    if(win){money(i,cupPay(cup),labels[cup]+' · Copa',date,'premio');cupSponsor(i,cup,book.world,date);c.stage=cup+1}
   }else{
    const base=basePay(div(i))*(t==='F'||t==='A'||t==='C'?.5:1)
    const factor=f>a?(n?1.4:1)+(ranks[div(j)-1].indexOf(j)<4?.75:0)+(diff>=12?2:diff>=8?1:diff>=4?.5:0)+(f-a>=4?.3:0)+(level(i,j,state.days.length)?.5:0):f===a&&n?.4:0
    money(i,base*factor,({L:'Liga',C:'Campeones',F:'Favoritos',A:'Alternativa'})[t]+' · '+nameOf(j)+' '+f+'–'+a,date,'premio')
   }
   if(state.year23)challengeGame23(i,t,f,a,diff,win)
    if(t==='L'){c.games++;c.gf+=f;c.ga+=a}
   if(diff>=4&&f>=a)c.big+=f>a?1:.5
   surprise22(i,j,diff,f,a,date,contract(i,book).expense)
   money(i,-Math.round(coachValue22(c.dt.k)*.005),'DT · '+coachName22(c.dt.k),date,'tecnicos')
   if(pro().v283){
    if(t==='L')c.lastLeagueDT283=c.dt.k
    if(t==='C')c.lastCrownDT283=c.dt.k
    if(t==='K'&&cup===9)coachAward283(i,win?3:1.5,win?'Campeón Copa Universal':'Subcampeón Copa Universal')
    if(t==='F'&&d>=cupFav.length&&games.length===1)coachAward283(i,win?1:.5,win?'Campeón Favoritos':'Subcampeón Favoritos')
   }
   coachGame22(i,j,f-a,diff,state.days.length,t)
   const rows=playTeam(i,t,f,a,diff,null,detail?.[n],key,n,!r[2])
   registerSide(i,j,key,n,r,rows)
   recordPerformance(batches.get(dayKey(t,d,i)),t,i,j,rows,a,diff)
   if(pro().v26){
    for(const [k,min,mark,g,ass,y,r,hurt,slot] of rows)awardRow26(eventScope(t,i),k,slot,min,mark,diff,t==='K'?2+cup/9:level(i,j,state.days.length)?2:1,win?1:f===a?.5:0,i)
    debtEnd26(i)
   }
  }
  delete pro().frozen[key]
  if(pro().v26){delete pro().v26.original[key]}
 })
 finishSelections(batches,t,d)
}
// Fase 2.2: una sola escala de evaluación para clubes y selecciones.
const resultRating2722=(f,a)=>f-a>=4?1:f>a?.5:a-f>=4?-1:a>f?-.5:0
const meritThresholds2722=[7,10,20,30,40]
const meritRating2722=(f,a,diff)=>{
 const tier=meritThresholds2722.findLastIndex(x=>Math.abs(diff)>=x)
 if(tier<0)return 0
 if(diff>0)return f>a?[.5,1,1.5,2,2.5][tier]:f===a?[.25,.5,1.25,1.75,2.25][tier]:a-f<=3?[.1,.25,1,1.25,1.5][tier]:0
 return f>a?0:f===a?[-.25,-.5,-.75,-1,-1.25][tier]:[-.5,-.75,-1,-1.5,-2][tier]
}
const collectiveRating2722=(f,a,pos)=>{
 const w=attack[pos]
 return (1-w)*(a===0?1:-.32*a)+w*(f===0?-.65:.16*f)
}
const floorRating2722=(f,a,diff,min)=>min<45?0:f-a>=4?7:f>a?6.7:diff>=20?(f===a?7:a-f<=3?6.7:0):0
function rating2722({f,a,diff,min,pos,lost=0,g=0,ass=0,y=0,r=0,duels=0,saves=0},noise=Math.random()*.8-.4){
 const collective=6.6+Math.min(1,min/60)*(resultRating2722(f,a)+meritRating2722(f,a,diff)+collectiveRating2722(f,a,pos))+noise
 const positive=g*1.5+ass*.75+Math.min(3,(duels+saves)*.75)
 // El piso corrige el subtotal colectivo, no borra los actos individuales.
 const floor=floorRating2722(f,a,diff,min)
 const total=(floor?Math.max(collective,floor):collective)+positive-y*.22-r*1.5-Math.max(0,lost)/30
 return clamp(Math.round(total*10)/10,1,10)
}
// Acciones destacadas (no el total de intervenciones): tres oportunidades
// independientes, ponderadas por minutos, puesto y presión del rival.
function highlights2722(pos,min,f,a,diff,manual,simulate=true){
 if(manual)return manual.slice()
 if(!simulate||min<=0||pos==='DC')return [0,0]
 const pressure=clamp(1+diff/60+(a-f)*.04,.65,1.55)
 const rate=pos==='POR'?.24:attack[pos]<=.25?.16:attack[pos]<=.5?.10:.055
 let n=0
 for(let j=0;j<3;j++)if(Math.random()<rate*pressure*Math.min(1,min/90))n++
 return pos==='POR'?[0,n]:[n,0]
}
function ratingRules2722(){
 return '<details><summary>Evaluación individual · Fase 2.2</summary><p>Nota inicial 6,6. Goles +1,50; asistencias +0,75; amarillas −0,22; rojas −1,50; pérdida de global por puesto −0,10 por cada 3 puntos. Azar de −0,40 a +0,40. Intervenciones defensivas y paradas destacadas +0,75 cada una (máximo conjunto +3,00). La nota no incluye directamente el ánimo.</p>'+
 '<p>Resultado: +1 por ganar por 4 o más; +0,50 por otra victoria; 0 por empate (incluidos penales); −0,50 por derrota por hasta 3; −1 por goleada en contra. Se ponderan resultado, mérito y rendimiento ofensivo/defensivo por minutos, al 100 % desde los 60.</p>'+
 table('Rival superior|Victoria|Empate|Derrota hasta 3|Derrota por 4 o más',[[7,.5,.25,.1,0],[10,1,.5,.25,0],[20,1.5,1.25,1,0],[30,2,1.75,1.25,0],[40,2.5,2.25,1.5,0]].map(row=>row20(...row)).join(''))+
 table('Rival inferior|Victoria|Empate|Derrota',[[7,0,-.25,-.5],[10,0,-.5,-.75],[20,0,-.75,-1],[30,0,-1,-1.5],[40,0,-1.25,-2]].map(row=>row20(...row)).join(''))+
 '<p>Las filas indican la diferencia mínima de global permanente. Desde 45 minutos, piso colectivo 6,7 en victoria normal, 7,0 en goleada, 7,0 en empate ante rival al menos 20 puntos superior y 6,7 al perder por hasta 3 ante ese rival. Después se suman y restan los actos individuales. Nota final entre 1 y 10, con un decimal. Las actas anteriores conservan sus notas.</p></details>'
}
function playTeam(i,t,f,a,diff,frozen,manual,key,side,simulateHighlights=!manual){
 const pool=squad(i),xi=manual?.xi||lineup(i,t)
 const available=pool.filter(p=>!p.hurt&&!p.ban[t])
 const events=manual?.events||[],minutes=new Map(),role=new Map()
 for(const p of pool){
  if(p.hurt&&!state.year23)p.hurt--
  if(p.ban[t])p.ban[t]--
  if(xi.includes(p.k))p.m=dec(50+(p.m-50)*.9)
 }
 xi.forEach((k,n)=>{if(k!==null){minutes.set(k,90);role.set(k,positions[n])}})
 let changes=0
 const entered=new Map()
 const leave=(k,m)=>minutes.set(k,m-(entered.get(k)??0))
 const replace=(out,k,m)=>{
  leave(out,m);entered.set(k,m);minutes.set(k,90-m)
  role.set(k,role.get(out));changes++
 }
 for(const [type,k,m,other] of events)if(type==='sub')replace(k,other,m)
 const touched=new Set(events.flatMap(e=>[e[1],e[3]]))
 for(const k of xi.slice().sort((a,b)=>(P()[a]?.energy||0)-(P()[b]?.energy||0))){
  if(k===null||changes>=7||minutes.get(k)!==90||touched.has(k)||manual?.fixed)continue
  const p=P()[k],r=role.get(k)
  if(Math.random()>(p.pos==='POR'?(avg(p.last)<5&&p.last.length?.12:.007):.45+(100-p.energy)/140))continue
  const bench=available.filter(b=>!minutes.has(b.k)&&natural(b,r)).sort((a,b)=>b.energy-a.energy||b.o-a.o)
  if(bench.length)replace(k,bench[0].k,randomInt(50,84))
 }
 for(const p of available){
  if(pro().v26)p.available26=(p.available26||0)+1
  if(minutes.has(p.k)){p.idleGames22=0;if(!xi.includes(p.k))p.m=dec(50+(p.m-50)*.9)}
  else{
   p.idleGames22=(p.idleGames22||0)+1
   const drop=(p.idleGames22>=3?2:1)*(p.pos==='POR'?.2:1)*(pro().v24?[.1,.3,.45,.7,1,1.25][p.rol24??3]:1)
   if(p.m>30)p.m=dec(Math.max(30,p.m-drop))
  }
 }
 const rows=[...minutes.keys()].map(k=>({p:P()[k],k,g:0,a:0,y:0,r:0,h:0}))
 const get=k=>rows.find(b=>b.k===k)
 for(const [type,k,m,other] of events){
  let b=get(k);if(!b)continue
  if(type==='gol'||type==='penal'){b.g++;if(other!=null&&get(other))get(other).a++}
  if(type==='amarilla'&&++b.y===2){b.r=1;leave(k,m)}
  if(type==='roja'){b.r=1;leave(k,m)}
  if(type==='lesión'&&b.p.pos!=='POR')b.h=randomInt(1,20)
 }
 const draw=exclude=>{
  let list=rows.filter(b=>b!==exclude&&minutes.get(b.k)>0)
  let weights=list.map(b=>(attack[b.p.pos]+.005)**2*minutes.get(b.k)),n=Math.random()*sum(weights)
  return list.find((b,z)=>(n-=weights[z])<=0)
 }
 for(let g=sum(rows.map(b=>b.g))+(manual?.own||0);g<f;g++){
  const b=draw();if(!b)break;b.g++
  if(Math.random()<.7){const other=draw(b);if(other)other.a++}
 }
 let results=[]
 for(const b of rows){
  const {p,k}=b,r=role.get(k),played=minutes.get(k)
  if(!manual?.fixed&&!touched.has(k)){
   if(Math.random()<.083)b.y++
   if(Math.random()<.003&&p.pos!=='POR'){b.r=1;minutes.set(k,randomInt(1,Math.max(1,played)))}
   if(p.pos!=='POR'&&Math.random()<(pro().v24?riesgo24(p):.004+(100-p.energy)*.00012+Math.max(0,p.age-32)*.0002))b.h=randomInt(1,Math.random()<.9?5:20)
  }
  const min=minutes.get(k)
  // Un suplente puede entrar y marcar en el 90 sin completar un minuto.
  if(!min&&!entered.has(k))continue
  if(b.h){if(pro().v26)p.injury26=(p.injury26||0)+b.h;delete p.treated23;if(pro().v26)headline26(p,"Lesiones","se lesionó en "+nameOf(i)+" · "+b.h+" días",b.h);else if(pro().v24&&p.o>80)titular25(playerName(k)+" · "+nameOf(i)+" · lesión de "+b.h+" días")}
  p.hurt=Math.max(p.hurt,b.h)
  p.yellow[t]=(p.yellow[t]||0)+b.y
  if(p.yellow[t]>=5){p.ban[t]=(p.ban[t]||0)+1;p.yellow[t]-=5}
  if(b.r)p.ban[t]=(p.ban[t]||0)+(b.y>=2?1:randomInt(2,3))
  const impact=collectiveRating2722(f,a,p.pos)
  const modern=!!pro().v26
  const [duels,saves]=modern?highlights2722(r,min,f,a,diff,manual?.metrics26?.[k],simulateHighlights):[0,0]
  const mark=modern?rating2722({f,a,diff,min,pos:p.pos,lost:penalty(p,r),g:b.g,ass:b.a,y:b.y,r:b.r,duels,saves}):
   clamp(Math.round((6.2+Math.sign(f-a)*.35+impact+b.g*.85+b.a*.5-b.r*1.8-b.y*.22+clamp(diff/24,-.4,.7)+(p.m-50)/130-penalty(p,r)*.1+Math.random()*1.6-.8)*10)/10,1,10)
  p.last.push(mark);if(p.last.length>5)p.last.shift()
  p.g+=b.g;p.a+=b.a;p.y+=b.y;p.r+=b.r;p.apps++;p.min+=min;p.marks+=mark
  const clean=Number(r==='POR'&&min>=60&&a===0)
  p.cs+=clean
  // Mantener la división del partido, aun si el jugador se transfiere.
  const line=p.splits[t==='L'?'L'+div(i):t]??=[0,0,0,0,0,0,0,0]
  line[0]++;line[1]+=min;line[2]+=b.g;line[3]+=b.a;line[4]+=Math.round(mark*10)
  line[5]+=b.y;line[6]+=b.r;line[7]+=clean
  p.m=dec(clamp(p.m+(brave22(f,a,diff)??Math.sign(f-a))*3+impact*6+(mark-6.5)*1.5,0,100))
  credit22(p,f,a,diff,min,mark,r)
  if(state.year23)p.played23=pro().clock22
  p.energy=clamp(p.energy-(pro().v24?gasto24(r,min):Math.round(min*(r==='POR'?.09:.20))),0,100)
  const q=p.period;q[0]+=min;q[1]+=mark*min;q[2]++
  if(pro().v26){const v=p.valuePeriod26??=[0,0,0,0];v[0]+=min;v[1]+=mark*min;v[2]++}
  if(mark>=7.5&&diff>=4){q[3]+=diff>=20?2:diff>=12?1.75:diff>=8?1.5:1.25;p.giant++}
  if(!natural(p,r)){
   const l=p.learn[r]??=[0,0];l[0]+=min;l[1]+=min*mark
   if(l[0]>=900&&l[1]>=l[0]*6.5){p.extra.push(r);note20(fichas[k][1]+' aprendió a jugar de '+r+' en '+nameOf(i))}
  }
  if(pro().v26&&(mark>=9||b.g>=3||b.a>=3||tracked27(p)&&(mark>=8||b.g>=1||b.a>=1)))headline26(p,"Rendimiento","destacó con "+nameOf(i)+" · "+b.g+" goles, "+b.a+" asistencias · nota "+mark.toFixed(1),Math.max(0,diff)+b.g*3+b.a*2)
  results.push([k,min,mark,b.g,b.a,b.y,b.r,b.h,positions.indexOf(r),...(modern?[duels,saves]:[])])
 }
 if(pro().v283)matchPeople283(i,available,minutes,xi)
 return results
}

// Las actas recientes son parciales. Solo se puede separar el historial previo
// si todos los partidos fueron de liga y no hubo movimientos de plantel.
function upgradeSplits(){
 const u=pro()
 if(u.statCoverage){
  if(!Number.isInteger(u.statCoverage.prior)||u.statCoverage.prior<0||typeof u.statCoverage.mixed!=='boolean')throw Error('Cobertura de estadísticas inválida')
  for(const p of P()){
   if(!Number.isInteger(p.cs)||p.cs<0||p.cs>p.apps||!p.splits||typeof p.splits!=='object'||Array.isArray(p.splits))throw Error('Estadísticas inválidas')
   for(const [key,line] of Object.entries(p.splits)){
    if(!/^(L([1-9]|1[0-3])|K|F|C|A)$/.test(key)||!Array.isArray(line)||line.length!==8||line.some(x=>!Number.isSafeInteger(x)||x<0)||line[7]>line[0])throw Error('Desglose inválido')
   }
  }
  return
 }
 const mixed=log13.some(e=>e.type!=='league')||u.deals.some(d=>d[0]===season())
 u.statCoverage={prior:log13.length,mixed}
 for(const p of P()){
  p.splits={}
  p.cs=0
  if(!mixed&&p.apps&&p.i>=0)p.splits['L'+div(p.i)]=[p.apps,p.min,p.g,p.a,Math.round(p.marks*10),p.y,p.r,0]
 }
}
