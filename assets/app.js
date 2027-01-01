"use strict";
/* Peak catalog: [nameZh, nameEn, heightM, lat, lon, districtZh, districtEn, parkZh, parkEn]
   230 peaks reused from the Hong Kong hiking app catalog (names/heights from the
   Chinese Wikipedia 香港山峰 list, summit coordinates verified against
   OpenStreetMap/Wikidata, 2026-12-18), plus 15 famous peaks covered by its
   curated routes. 2026-12-25 data completion: English names filled from
   OpenStreetMap name:en at the exact summit node (95 peaks; 13 peaks have no
   verifiable English name and stay Chinese-only), and 太平山/馬鞍山/慈雲山
   （Temple Hill)/蚺蛇尖 summit coordinates replaced with the verified OSM
   natural=peak nodes. */
const PEAKS = [["大帽山","Tai Mo Shan",957,22.410118,114.124595,"荃灣區","Tsuen Wan District","大帽山","Tai Mo Shan"],["鳳凰山","Lantau Peak",934,22.249297,113.919939,"離島區","Islands District","南大嶼","Lantau South"],["鳳凰山（凰峰）","Lantau Subpeak",918,22.250303,113.919236,"離島區","Islands District","南大嶼","Lantau South"],["大東山","Sunset Peak",869,22.257326,113.952727,"離島區","Islands District","南大嶼","Lantau South"],["四方山","Sze Fong Shan",785,22.417495,114.136755,"大埔區","Tai Po District","大帽山","Tai Mo Shan"],["禾秧山","Wo Yang Shan",771,22.402508,114.130031,"荃灣區","Tsuen Wan District","大帽山","Tai Mo Shan"],["蓮花山（大東山脈）","Lin Fa Shan",766,22.266035,113.970649,"離島區","Islands District","北大嶼","Lantau North"],["妙高台","Miu Ko Toi",765,22.403924,114.120902,"荃灣區","Tsuen Wan District","大帽山","Tai Mo Shan"],["彌勒山","Nei Lak Shan",751,22.263257,113.911129,"離島區","Islands District","北大嶼","Lantau North"],["二東山","Yi Tung Shan",747,22.258699,113.963965,"離島區","Islands District","北大嶼","Lantau North"],["三山台","Sam Shan Toi",721,22.270643,113.970047,"離島區","Islands District","北大嶼","Lantau North"],["鴨腳瀝","Ap Kuk Lek",721,22.274305,113.969077,"離島區","Islands District","北大嶼","Lantau North"],["禾塘崗","Wo Tong Kong",702,22.41182,114.11701,"元朗區","Yuen Long District","大帽山","Tai Mo Shan"],["馬鞍山","Ma On Shan",702,22.4090596,114.252388,"沙田區","Sha Tin District","馬鞍山","Ma On Shan"],["燕岩頂","Yin Ngam Peak",679,22.417439,114.147154,"沙田區","Sha Tin District","大帽山","Tai Mo Shan"],["牛押山","The Hunch Backs",677,22.414546,114.248527,"沙田區","Sha Tin District","馬鞍山","Ma On Shan"],["草山","Grassy Hill",647,22.411696,114.165895,"沙田區","Sha Tin District","大帽山","Tai Mo Shan"],["黃嶺","Wong Leng",639,22.489236,114.207749,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["水牛山","Buffalo Hill",606,22.374588,114.234363,"沙田區","Sha Tin District","馬鞍山","Ma On Shan"],["黃牛山","West Buffalo Hill",604,22.372952,114.232075,"沙田區","Sha Tin District","馬鞍山","Ma On Shan"],["飛鵝山","Kowloon Peak",602,22.34064,114.223335,"黃大仙區","Wong Tai Sin District","馬鞍山","Ma On Shan"],["彎曲山","Wan Kuk Shan",592,22.402804,114.254354,"沙田區","Sha Tin District","馬鞍山","Ma On Shan"],["純陽峰","Shun Yeung Fung",590,22.486619,114.223782,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["吊手岩","Tiu Shau Ngam",588,22.413829,114.244656,"沙田區","Sha Tin District","馬鞍山","Ma On Shan"],["走馬崗","Chau Ma Kong",588,22.426932,114.141699,"大埔區","Tai Po District","大帽山","Tai Mo Shan"],["象山","Middle Hill",585,22.346808,114.222164,"沙田區","Sha Tin District","馬鞍山","Ma On Shan"],["羅天頂（雞公嶺）","Kai Kung Leng",585,22.464898,114.085568,"元朗區","Yuen Long District","林村","Lam Tsuen"],["蓮花山（彌勒山脈）","Lin Fa Shan",585,22.271529,113.906844,"離島區","Islands District","北大嶼","Lantau North"],["青山","Castle Peak",583,22.388282,113.953311,"屯門區","Tuen Mun District","",""],["蓮心頂（蓮花山）","Lin Fa Shan",579,22.398086,114.089372,"荃灣區","Tsuen Wan District","大欖","Tai Lam"],["大老山","Tate's Cairn",577,22.357722,114.217859,"黃大仙區","Wong Tai Sin District","馬鞍山","Ma On Shan"],["大羅天（雞公嶺）","Kai Kung Leng",572,22.463841,114.084029,"元朗區","Yuen Long District","林村","Lam Tsuen"],["大刀屻","Tai To Yan",566,22.451096,114.118218,"大埔區","Tai Po District","林村","Lam Tsuen"],["鱷魚朝天","鱷魚朝天",559,22.40238,114.089058,"荃灣區","Tsuen Wan District","大欖","Tai Lam"],["太平山","Victoria Peak",552,22.2760386,114.1454573,"中西區","Central and Western District","太平山","Victoria Peak"],["犁壁山","Lai Pek Shan",550,22.489913,114.215177,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["龍潭山","Lung Tam Shan",550,22.465977,114.089236,"元朗區","Yuen Long District","林村","Lam Tsuen"],["狗牙嶺","Kau Nga Ling",548,22.237901,113.91815,"離島區","Islands District","大嶼山","Lantau"],["觀音山（大帽山脈）","Kwun Yam Shan",546,22.426434,114.11912,"元朗區","Yuen Long District","大帽山","Tai Mo Shan"],["東山","Tung Shan",544,22.352611,114.221717,"西貢區","Sai Kung District","馬鞍山","Ma On Shan"],["果老峰","Kao Lao Fung",543,22.48614,114.226954,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["石芽山","Shek Nga Shan",540,22.381694,114.235484,"沙田區","Sha Tin District","馬鞍山","Ma On Shan"],["狗牙嶺","Kau Nga Ling",539,22.237901,113.91815,"離島區","Islands District","南大嶼","Lantau South"],["大金鐘","Pyramid Hill",536,22.396764,114.252831,"沙田區","Sha Tin District","馬鞍山","Ma On Shan"],["東洋山","Tung Yeung Shan",533,22.358621,114.224293,"沙田區","Sha Tin District","",""],["針山","Needle Hill",532,22.386895,114.160628,"沙田區","Sha Tin District","城門","Shing Mun"],["柏架山","Mount Parker",532,22.265973,114.219879,"東區","Eastern District","大潭和大潭（鰂魚涌擴建部份）","Tai Tam"],["薄刀屻","Pok To Yan",529,22.2813,113.9557,"離島區","Islands District","南大嶼","Lantau South"],["鍾離峰","Chung Li Fung",529,22.486629,114.225307,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["拐李峰","Kuai Li Fung",522,22.486105,114.228614,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["芙蓉別","Fu Yung Pit",514,22.373333,114.239296,"西貢區","Sai Kung District","馬鞍山","Ma On Shan"],["湘子峰","Sheung Tsz Fung",513,22.485119,114.232494,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["仙姑峰","Hsien Ku Fung",511,22.484978,114.234024,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["曹舅峰","Tsao Kau Fung",508,22.485878,114.229732,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["九逕山（1665山）","Kau Keng Shan",507,22.388555,113.994942,"屯門區","Tuen Mun District","大欖","Tai Lam"],["轆牛嶺（大嶺峒）","轆牛嶺（大嶺峒）",503,22.411216,114.098315,"荃灣區","Tsuen Wan District","大欖","Tai Lam"],["奇力山","Mount Kellett",501,22.261687,114.148603,"中西區","Central and Western District","香港仔和薄扶林","Aberdeen & Pok Fu Lam"],["屏風山","Pingfeng Mountain",500,22.493212,114.194007,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["獅子山","Lion Rock",495,22.353006,114.187166,"沙田區","Sha Tin District","獅子山","Lion Rock"],["西高山","High West",494,22.27217,114.136294,"中西區","Central and Western District","薄扶林","Pok Fu Lam"],["獅子頭山","Sze Tsz Tau Shan",493,22.251307,113.901829,"離島區","Islands District","南大嶼","Lantau South"],["紅花嶺","Robin's Nest",492,22.541359,114.190099,"北區","North District","",""],["靈會山","Ling Wui Shan",490,22.221456,113.867553,"離島區","Islands District","南大嶼","Lantau South"],["紅花寨","Hung Fa Chai",489,22.543009,114.194405,"北區","North District","",""],["采和峰","Choi Wo Fung",489,22.485356,114.231306,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["慈雲山","Temple Hill",488,22.3559718,114.2061484,"黃大仙區","Wong Tai Sin District","馬鞍山","Ma On Shan"],["龜頭嶺","Kwai Tau Leng",486,22.506264,114.193978,"北區","North District","八仙嶺","Pat Sin Leng"],["婆髻山","Por Kai Shan",482,22.285782,113.960569,"離島區","Islands District","北大嶼","Lantau North"],["石屋山","Shek Uk Shan",481,22.43603,114.306436,"大埔區","Tai Po District","西貢西","Sai Kung West"],["北大刀屻","Pak Tai To Yan",480,22.466706,114.128009,"大埔區","Tai Po District","林村","Lam Tsuen"],["木魚山","Muk Yue Shan",479,22.251054,113.907584,"離島區","Islands District","南大嶼","Lantau South"],["歌賦山","Mount Gough",479,22.268636,114.159655,"中西區","Central and Western District","香港仔","Aberdeen"],["石龍拱","Shek Lung Kung",474,22.38146,114.087406,"荃灣區","Tsuen Wan District","大欖","Tai Lam"],["蚺蛇尖","Sharp Peak",468,22.4306276,114.3762332,"西貢區","Sai Kung District","西貢東","Sai Kung East"],["大磡森","Tai Hom Sham",466,22.222414,113.857236,"離島區","Islands District","南大嶼","Lantau South"],["老虎頭","Lo Fu Tau",465,22.299577,114.000148,"離島區","Islands District","北大嶼","Lantau North"],["田夫仔山","Tin Fu Tsai Shan",461,22.396825,114.06813,"荃灣區","Tsuen Wan District","大欖","Tai Lam"],["羗山","Keung Shan",459,22.23198,113.881291,"離島區","Islands District","南大嶼","Lantau South"],["筆架山（煙墩山）","Beacon Hill",457,22.349754,114.17039,"九龍城區","Kowloon City District","獅子山","Lion Rock"],["筆架山","Beacon Hill",457,22.349754,114.17039,"深水埗區","Sham Shui Po District","獅子山","Lion Rock"],["岩頭山","Ngam Tau Shan",452,22.425274,114.31915,"西貢區","Sai Kung District","西貢西","Sai Kung West"],["象山","Cheung Shan",449,22.260106,113.880338,"離島區","Islands District","北大嶼","Lantau North"],["九龍坑山","Cloudy Hill",440,22.475892,114.170518,"大埔區","Tai Po District","八仙嶺","Pat Sin Leng"],["金馬倫山","Mount Cameron",439,22.262407,114.17511,"灣仔區","Wan Chai District","香港仔","Aberdeen"],["雞胸山","Unicorn Ridge",437,22.356593,114.194397,"沙田區","Sha Tin District","獅子山","Lion Rock"],["畢拿山","Mount Butler",436,22.267665,114.21112,"東區","Eastern District","大潭和大潭（鰂魚涌擴建部份）","Tai Tam"],["觀音山","Kwun Yam Shan",434,22.241476,113.889424,"離島區","Islands District","南大嶼","Lantau South"],["渣甸山","Jardine's Lookout",433,22.266356,114.198333,"灣仔區","Wan Chai District","大潭","Tai Tam"],["紫羅蘭山","Violet Hill",433,22.248968,114.2,"南區","Southern District","大潭","Tai Tam"],["鷓鴣山","Razor Hill",432,22.338978,114.251986,"西貢區","Sai Kung District","",""],["聶高信山","Mount Nicholson",430,22.25961,114.185698,"灣仔區","Wan Chai District","香港仔","Aberdeen"],["小馬山","Siu Ma Shan",424,22.270515,114.207584,"東區","Eastern District","大潭和大潭（鰂魚涌擴建部份）","Tai Tam"],["吊燈籠","Tiu Tang Lung",416,22.511321,114.258974,"北區","North District","船灣","Plover Cove"],["枕田山","Cham Tin Shan",411,22.350776,114.226326,"西貢區","Sai Kung District","馬鞍山","Ma On Shan"],["鹿山","Luk Shan",410,22.426972,114.188224,"大埔區","Tai Po District","",""],["雞公山","Kai Kung Shan",399,22.41599,114.29025,"大埔區","Tai Po District","西貢西","Sai Kung West"],["狗肚山","Kau To Shan",399,22.409122,114.191755,"沙田區","Sha Tin District","",""],["女婆山","Nui Po Shan",399,22.391292,114.224238,"沙田區","Sha Tin District","",""],["大上托","Tai Sheung Tok",399,22.325103,114.238994,"西貢區","Sai Kung District","",""],["乾山","Kin Shan",394,22.415338,113.957451,"屯門區","Tuen Mun District","",""],["畫眉山","Wa Mei Shan",391,22.42456,114.306004,"西貢區","Sai Kung District","西貢西","Sai Kung West"],["孖崗山","The Twins",386,22.230672,114.205469,"南區","Southern District","大潭","Tai Tam"],["雷打石","Lui Ta Shek",379,22.413669,114.304427,"西貢區","Sai Kung District","西貢西","Sai Kung West"],["榴花峒","Lau Fa Tung",378,22.30373,114.001291,"離島區","Islands District","北大嶼","Lantau North"],["圓頭山","Yuen Tau Shan",375,22.43276,113.973755,"元朗區","Yuen Long District","",""],["牙鷹山","Nga Ying Shan",373,22.237181,113.860761,"離島區","Islands District","南大嶼","Lantau South"],["大蚊山","Tai Mun Shan",370,22.415579,114.364869,"西貢區","Sai Kung District","西貢東","Sai Kung East"],["金山","Golden Hill",369,22.364947,114.14702,"沙田區","Sha Tin District","金山","Kam Shan"],["担柴山","Mount Hallowes",361,22.457885,114.314599,"大埔區","Tai Po District","西貢西","Sai Kung West"],["龍山","Lung Shan",360,22.490898,114.160087,"大埔區","Tai Po District","",""],["山地塘","Mount Stenhouse",353,22.191754,114.127689,"離島區","Islands District","",""],["歌連臣山","Mount Collinson",348,22.25109,114.23607,"南區","Southern District","石澳","Shek O"],["尖風山","Hebe Hill",346,22.34188,114.241634,"西貢區","Sai Kung District","馬鞍山","Ma On Shan"],["桃坑峒","To Hang Tung",344,22.371591,114.034444,"屯門區","Tuen Mun District","大欖","Tai Lam"],["釣魚翁","High Junk Peak",344,22.295638,114.285927,"西貢區","Sai Kung District","清水灣","Clear Water Bay"],["尖峰山","Tsim Fung Shan",339,22.241582,113.86501,"離島區","Islands District","北大嶼","Lantau North"],["石獅山","Shek Sze Shan",338,22.265293,113.944306,"離島區","Islands District","北大嶼","Lantau North"],["孖指徑","Smuggler's Ridge",337,22.373417,114.146112,"沙田區","Sha Tin District","金山","Kam Shan"],["牛潭山","Ngau Tam Shan",337,22.480988,114.089565,"元朗區","Yuen Long District","",""],["三支香","Tsing Yi Peak",334,22.33725,114.100169,"葵青區","Kwai Tsing District","",""],["廟仔墩","Miu Tsai Tun",330,22.299233,114.282689,"西貢區","Sai Kung District","清水灣","Clear Water Bay"],["鶴咀山","D'Aguilar Peak",325,22.216807,114.24891,"南區","Southern District","",""],["禾寮墩","Wo Liu Tun",324,22.269737,113.942459,"離島區","Islands District","北大嶼","Lantau North"],["獅山","Sze Shan",322,22.252582,113.874643,"離島區","Islands District","北大嶼","Lantau North"],["寶雲山","Bowen Hill",320,22.269947,114.1679,"灣仔區","Wan Chai District","",""],["太墩","Tai Tun",317,22.398919,114.311603,"西貢區","Sai Kung District","西貢西","Sai Kung West"],["西灣山","Sai Wan Shan",314,22.387239,114.377687,"西貢區","Sai Kung District","西貢東","Sai Kung East"],["下花山","Ha Fa Shan",314,22.379509,114.098035,"荃灣區","Tsuen Wan District","",""],["芙蓉山","Fu Yung Shan",314,22.384512,114.118513,"荃灣區","Tsuen Wan District","",""],["葵坳山","Lower Hebe Hill",312,22.344666,114.240785,"西貢區","Sai Kung District","馬鞍山","Ma On Shan"],["砵甸乍山","Pottinger Peak",312,22.255471,114.246593,"東區","Eastern District","石澳","Shek O"],["雞仔峒","Kai Tsai Tung",311,22.493368,114.259236,"北區","North District","船灣","Plover Cove"],["尖山","Eagle's Nest",305,22.347302,114.156567,"沙田區","Sha Tin District","獅子山","Lion Rock"],["五桂山","Black Hill",304,22.309712,114.244641,"西貢區","Sai Kung District","",""],["老人山","Lo Yan Shan",303,22.227615,113.990052,"離島區","Islands District","南大嶼","Lantau South"],["東灣山","Tung Wan Shan",298,22.424707,114.389679,"西貢區","Sai Kung District","西貢東","Sai Kung East"],["公庵山","Kung Um Shan",297,22.420485,114.007565,"屯門區","Tuen Mun District","",""],["馬頭峰","Ma Tau Fung",295,22.496735,114.247587,"北區","North District","船灣","Plover Cove"],["跌死狗","Tit Sei Kau",295,22.49147,114.297627,"北區","North District","船灣","Plover Cove"],["大嶺峒","Tai Leng Tung",291,22.29769,114.303373,"西貢區","Sai Kung District","清水灣","Clear Water Bay"],["南朗山","Nam Long Shan",284,22.241833,114.173384,"南區","Southern District","",""],["打爛埕頂山","Shek O Peak",284,22.235754,114.24378,"南區","Southern District","石澳","Shek O"],["禾塘頭","Wo Tong Tau",281,22.410563,113.92688,"屯門區","Tuen Mun District","",""],["蓮花宮山","Lin Fa Kung Hill",280,22.278541,114.198795,"東區","Eastern District","大潭（鰂魚涌擴建部份）","Tai Tam (Quarry Bay Extension)"],["大蛇頂","Tai She Teng",278,22.364459,114.344839,"西貢區","Sai Kung District","西貢東","Sai Kung East"],["大牛湖頂","Tai Ngau Wu Teng",275,22.249599,113.989394,"離島區","Islands District","南大嶼","Lantau South"],["田下山","Tin Ha Shan",273,22.276754,114.284818,"西貢區","Sai Kung District","清水灣","Clear Water Bay"],["摩星嶺","Mount Davis",269,22.276952,114.124856,"中西區","Central and Western District","",""],["雲枕山","Wan Cham Shan",266,22.242949,114.240909,"南區","Southern District","石澳","Shek O"],["牛湖墩","Ngau Wu Tun",263,22.421461,114.338788,"大埔區","Tai Po District","西貢東","Sai Kung East"],["箕勒仔","Kei Lak Tsai",257,22.48231,114.130507,"北區","North District","",""],["龍虎山","Lung Fu Shan",253,22.279826,114.135098,"中西區","Central and Western District","龍虎山","Lung Fu Shan"],["田灣山","Tin Wan Shan",252,22.257381,114.157721,"南區","Southern District","香港仔","Aberdeen"],["菱角山","Ling Kok Shan",250,22.203984,114.136794,"離島區","Islands District","",""],["照鏡環山","Chiu Keng Wan Shan",247,22.299988,114.246028,"西貢區","Sai Kung District","",""],["小菴山","Siu Om Shan",245,22.43775,114.137851,"大埔區","Tai Po District","",""],["茅湖山","Mau Wu Shan",233,22.312875,114.251407,"西貢區","Sai Kung District","",""],["橫頭墩","Wang Tau Tun",232,22.386985,114.350697,"西貢區","Sai Kung District","西貢東","Sai Kung East"],["南堂頂","Nam Tong Teng",232,22.249034,114.290211,"西貢區","Sai Kung District","",""],["紅香爐峰","Hung Heung Lo Fung",230,22.282249,114.196988,"東區","Eastern District","大潭（鰂魚涌擴建部份）","Tai Tam (Quarry Bay Extension)"],["風門山","Fung Mun Shan",226,22.375009,114.06065,"荃灣區","Tsuen Wan District","",""],["琵琶山","Piper's Hill",223,22.345658,114.152549,"沙田區","Sha Tin District","獅子山","Lion Rock"],["麒麟山","Ki Lun Shan",222,22.49728,114.089155,"北區","North District","",""],["魔鬼山","Devil's Peak",222,22.293773,114.243888,"西貢區","Sai Kung District","",""],["寮肚山","Liu To Shan North Peak",218,22.355507,114.088287,"葵青區","Kwai Tsing District","",""],["神仙井山","San Sin Tseng Shan",217,22.351781,114.309713,"西貢區","Sai Kung District","",""],["吊鐘大山","Tiu Chung Tai Shan",216,22.335746,114.323213,"西貢區","Sai Kung District","",""],["班納山","Bennet's Hill",214,22.253007,114.166465,"南區","Southern District","香港仔","Aberdeen"],["花山","Fa Shan",209,22.358436,114.370945,"西貢區","Sai Kung District","西貢東","Sai Kung East"],["擺頭墩","Pai Tau Tun",204,22.386538,114.332592,"西貢區","Sai Kung District","西貢東","Sai Kung East"],["寶馬山","Braemar Hill",200,22.286418,114.206442,"東區","Eastern District","大潭（鰂魚涌擴建部份）","Tai Tam (Quarry Bay Extension)"],["西灣山","Sai Wan Shan",197,22.272397,114.235398,"東區","Eastern District","",""],["玉桂山","Yuk Kwai Shan",196,22.238052,114.156753,"南區","Southern District","",""],["社山","She Shan",195,22.445572,114.146781,"大埔區","Tai Po District","",""],["鴉巢山","Crow's Nest",194,22.343071,114.161448,"黃大仙區","Wong Tai Sin District","",""],["大石磨","Crest Hill",183,22.52212,114.10664,"北區","North District","",""],["平山","Flat Hill",180,22.330748,114.218815,"觀塘區","Kwun Tong District","",""],["沈雲山","Shun Wun Shan",177,22.324223,114.223135,"觀塘區","Kwun Tong District","",""],["細山","Sai Shan",169,22.3464,114.103135,"葵青區","Kwai Tsing District","",""],["沙田嶺","Sha Tin Heights",160,22.367305,114.167026,"沙田區","Sha Tin District","",""],["大嶺","Tai Leng",152,22.507205,114.332275,"北區","North District","船灣","Plover Cove"],["小欖山","Siu Lam Hill",141,22.368668,114.018865,"屯門區","Tuen Mun District","",""],["壽臣山","Shouson Hill",140,22.24763,114.181982,"南區","Southern District","",""],["斧山","Hammer Hill",140,22.339038,114.210477,"黃大仙區","Wong Tai Sin District","",""],["崇基山","Chung Chi Shan",140,22.420739,114.208633,"沙田區","Sha Tin District","",""],["飛機峒","Fei Kei Tung",135,22.406571,113.905893,"屯門區","Tuen Mun District","",""],["道風山","Tao Fung Shan",130,22.383751,114.183231,"沙田區","Sha Tin District","",""],["長牌墩","Cheung Pai Tun",125,22.469723,114.264776,"大埔區","Tai Po District","船灣","Plover Cove"],["雞公嶺","Kai Kung Leng",125,22.547794,114.302257,"北區","North District","船灣（擴建部份）","Plover Cove (Extension)"],["髻山","Kai Shan",121,22.458538,114.016085,"元朗區","Yuen Long District","",""],["菠蘿山","Por Lo Shan",120,22.400367,113.96305,"屯門區","Tuen Mun District","",""],["紅燈山","紅燈山",108,22.315775,114.184042,"九龍城區","Kowloon City District","",""],["採石山","Quarry Hill, Hong Kong",107,22.315775,114.184042,"九龍城區","Kowloon City District","",""],["格仔山","Checkerboard Hill",98,22.335691,114.184279,"九龍城區","Kowloon City District","",""],["白虎山","Pak Fu Shan",98,22.557864,114.161057,"北區","North District","",""],["鱷魚山","Crocodile Hill",96,22.318851,114.220101,"觀塘區","Kwun Tong District","",""],["手指山","Finger Hill",95,22.283801,114.044076,"離島區","Islands District","",""],["黃麻地","Wong Shek",90,22.432328,114.335444,"大埔區","Tai Po District","西貢東","Sai Kung East"],["喃嘸山","Garden Hill",90,22.335808,114.163862,"深水埗區","Sham Shui Po District","",""],["老龍坑山","Lo Lung Hang Hill",88,22.310513,114.180596,"九龍城區","Kowloon City District","",""],["十二號山","No. 12 Hill",84,22.310513,114.180596,"九龍城區","Kowloon City District","",""],["白泥山","白泥山",81,22.304741,114.232146,"觀塘區","Kwun Tong District","",""],["鑽石山","Diamond Hill",80,22.342654,114.205892,"黃大仙區","Wong Tai Sin District","",""],["窩仔山","Woh Chai Shan",79,22.329933,114.168693,"深水埗區","Sham Shui Po District","",""],["觀景山","Scenic Hill",77,22.294249,113.935475,"離島區","Islands District","",""],["白鶴山","Pak Hok Shan",77,22.333661,114.188986,"黃大仙區","Wong Tai Sin District","",""],["茘枝角山","茘枝角山",76,22.338103,114.143035,"深水埗區","Sham Shui Po District","",""],["衙前山","Nga Tsin Shan",76,22.454267,114.015602,"元朗區","Yuen Long District","",""],["虎山","Fu Shan",75,22.258334,113.855786,"離島區","Islands District","",""],["老鼠嶺","Lo Shue Ling",75,22.537065,114.139364,"北區","North District","",""],["圓洲角","Yuen Chau Kok",71,22.3833,114.199,"沙田區","Sha Tin District","",""],["茶果嶺","Cha Kwo Ling",70,22.303062,114.228666,"觀塘區","Kwun Tong District","",""],["昂船洲頂","Ngong Shuen Chau Teng",68,22.319762,114.132238,"深水埗區","Sham Shui Po District","",""],["信旗山","Danger Flag Hill",65,22.311991,114.172853,"油尖旺區","Yau Tsim Mong District","",""],["山貝嶺","Shan Pui Leng",64,22.45,114.036215,"元朗區","Yuen Long District","",""],["大井山","大井山",62,22.466978,114.023128,"元朗區","Yuen Long District","",""],["禮頓山","Leighton Hill",60,22.276001,114.18438,"灣仔區","Wan Chai District","",""],["亞公岩山","A Kung Ngam Shan",54,22.282584,114.235227,"東區","Eastern District","",""],["豬黃嶺","Chu Wong Ling",52,22.456734,114.02672,"元朗區","Yuen Long District","",""],["青洲頂","Tsing Chau Teng",51,22.350292,114.116914,"葵青區","Kwai Tsing District","",""],["鶴岩頂","Hok Ngam Teng",48,22.538521,114.438457,"大埔區","Tai Po District","",""],["加多利山","Kadoorie Hill",47,22.321752,114.175416,"九龍城區","Kowloon City District","",""],["京士柏山","King's Park Hill",40,22.309447,114.177213,"油尖旺區","Yau Tsim Mong District","",""],["何文田山","Ho Man Tin Hill",40,22.315702,114.176079,"九龍城區","Kowloon City District","",""],["嚤囉山","Mo Lor Shan",38,22.389522,113.970141,"屯門區","Tuen Mun District","",""],["歐公山","Au Kung Shan",37,22.547717,114.428343,"大埔區","Tai Po District","",""],["訊號山","Blackhead Point",35,22.296249,114.174922,"油尖旺區","Yau Tsim Mong District","",""],["天文台山","Observatory Hill, Hong Kong",33,22.301974,114.174313,"油尖旺區","Yau Tsim Mong District","",""],["白花嶺","Pak Fa Leng",31,22.446033,114.014536,"元朗區","Yuen Long District","",""],["流浮山","Lau Fau Shan",30,22.469728,113.984362,"元朗區","Yuen Long District","",""],["槍會山","Gun Club Hill",21,22.304317,114.176759,"油尖旺區","Yau Tsim Mong District","",""],["童軍山","Scout Hill",20,22.265076,114.23811,"東區","Eastern District","",""],["天平山","天平山",19,22.50844,114.13315,"北區","North District","",""],["牛角山","Horn Hill",16,22.522516,114.089007,"元朗區","Yuen Long District","",""],["元洲仔頂","Yuen Chau Tsai Teng",16,22.445785,114.178453,"大埔區","Tai Po District","",""],["大環山","Tai Wan Shan",15,22.307588,114.19081,"九龍城區","Kowloon City District","",""],["老鼠洲山","老鼠洲山",13,22.383033,113.975588,"屯門區","Tuen Mun District","",""],["圓崗","圓崗",11,22.433047,114.272455,"大埔區","Tai Po District","",""],["癩痢仔頂","Lak Lei Tsai Teng",10,22.303804,114.316799,"西貢區","Sai Kung District","",""],["洲尾墽","洲尾墽",10,22.432202,114.271624,"大埔區","Tai Po District","",""],["烏石崗","Wu Shek Kong",10,22.371178,114.121099,"荃灣區","Tsuen Wan District","",""],["石山","Shek Shan",9,22.499495,114.040651,"元朗區","Yuen Long District","",""],["孖崗","孖崗",9,22.43286,114.272131,"大埔區","Tai Po District","",""],["白角","白角",5,22.372591,113.960419,"屯門區","Tuen Mun District","",""],["細崗","細崗",3,22.432308,114.271724,"大埔區","Tai Po District","",""]];
const PRESETS = [
  {zh:"尖沙咀海濱",en:"Tsim Sha Tsui waterfront",lat:22.2930,lon:114.1690,alt:5,heading:225},
  {zh:"太平山頂（山頂廣場）",en:"The Peak (Peak Tower)",lat:22.2711,lon:114.1501,alt:396,heading:45},
  {zh:"獅子山頂",en:"Lion Rock summit",lat:22.3530,lon:114.1872,alt:495,heading:180},
  {zh:"大帽山頂",en:"Tai Mo Shan summit",lat:22.4101,lon:114.1246,alt:957,heading:135},
  {zh:"西貢海濱",en:"Sai Kung waterfront",lat:22.3820,lon:114.2710,alt:5,heading:90},
  {zh:"東涌",en:"Tung Chung",lat:22.2890,lon:113.9410,alt:10,heading:200},
];
/* Well-known peaks for the declutter filter. */
const FAMOUS = new Set(["大帽山","鳳凰山","大東山","四方山","禾秧山","彌勒山","二東山","馬鞍山",
"牛押山","草山","黃嶺","水牛山","黃牛山","飛鵝山","彎曲山","純陽峰","吊手岩","象山","羅天頂（雞公嶺）",
"青山","大老山","大刀屻","太平山","狗牙嶺","東洋山","針山","柏架山","薄刀屻","婆髻山","石屋山",
"奇力山","獅子山","西高山","紅花嶺","慈雲山","蚺蛇尖","老虎頭","羗山","筆架山","岩頭山","九龍坑山",
"金馬倫山","雞胸山","畢拿山","渣甸山","紫羅蘭山","鷓鴣山","聶高信山","小馬山","吊燈籠","雞公山",
"大上托","孖崗山","雷打石","釣魚翁","三支香","鶴咀山","太墩","西灣山","砵甸乍山","五桂山","老人山",
"南朗山","打爛埕頂山","摩星嶺","雲枕山","龍虎山","照鏡環山","紅香爐峰","魔鬼山","寶馬山","玉桂山",
"金山","孖指徑","尖山","琵琶山","大金鐘","歌賦山","歌連臣山","茅湖山","大蛇頂"]);
const $ = id => document.getElementById(id);
const T = {
  zh: {
    help:"使用說明", idleBig:"影住座山，即刻知佢叫咩名",
    idleSub:"撳「開始辨認」，允許相機、定位同指南針，之後將手機對住座山就得。",
    start:"▶ 開始辨認（相機＋定位＋指南針）", manual:"手動模式（唔使權限）",
    photo:"揀相片辨認", snapshot:"📷 影低呢個畫面",
    freeze:"❄ 凍結畫面", unfreeze:"▶ 返去即時畫面", frozenBadge:"已凍結 — 標籤照撳得",
    permCamera:"相機", permLocation:"定位", permCompass:"指南針",
    permWait:"未要求", permAsking:"要求緊…", permOk:"已允許", permDenied:"被拒絕",
    permUnavailable:"唔支援", permNoData:"未有數據", retry:"再試",
    candidateTitle:"畫面中央最接近嘅山峰",
    likely:"好可能係呢座", possible:"可能係呢座", nearestDir:"呢個方向最近嘅山峰",
    noCandidate:"呢個方向暫時搵唔到範圍內嘅山峰，試下轉方向或者加大範圍。",
    height:"高", dist:"距離", bearing:"方位", metres:"米",
    preset:"觀景點（手動模式）", useLoc:"用我嘅定位",
    heading:"方向", range:"搜尋範圍", fov:"相機視角（水平）",
    zoom:"鏡頭變焦", zoomUnsupported:"呢部機／瀏覽器冇俾變焦控制，變焦用唔到；可以用視角滑桿代替（只改標籤投影）。",
    zoomWait:"開咗相機之後，如果鏡頭支援變焦，呢度會可以拉。",
    offset:"方向校正", offsetReset:"重設",
    offsetNote:"一鍵校準：將畫面中央十字對正一座你肯定嘅山頂，撳下面張卡嘅「一鍵校準」，或者撳嗰座山嘅標籤再撳「用呢座校準」。亦可以手動 −1°／＋1° 微調。",
    calibrateHere:function(n){return "中央對正咗「"+n+"」？一鍵校準";},
    calibrateDone:function(n,v){return "已用「"+n+"」校準，方向校正而家係 "+v+"°。";},
    calibrateTooFar:"偏差太大（超過 45°），唔似指南針誤差，冇校準。請確認中央真係對正嗰座山。",
    detailCalibrate:"中央對正呢座，一鍵校準",
    searchTitle:"搜尋山峰導向", searchPlaceholder:"打山名（中文或英文），例如：獅子山 / Lion",
    searchNote:"揀一座山，畫面會出箭嘴話你知向左／向右轉幾多度先對正佢。",
    searchNone:"搵唔到符合嘅山峰。",
    guideLeft:function(n,d){return "向左轉 "+d+"° → "+n;},
    guideRight:function(n,d){return "向右轉 "+d+"° → "+n;},
    guideCentred:function(n){return "已對正「"+n+"」";},
    guideClear:"清除", detailGuide:"導向去呢座",
    filter:"標籤篩選", famousOnly:"只顯示名山", minHeight:"最低高度",
    minHeightAll:"全部", filterNote:"標籤太多嗰陣用：只顯示名山，或者只顯示夠高嘅山。搜尋導向唔受篩選影響。",
    viewTitle:"畫面疊加同語音",
    skyline:"預計山脊線", sun:"太陽位置", voice:"語音讀名",
    skylineOff:"開咗之後會載入地形高度數據（AWS 地形瓦片），計出「應該見到」嘅山脊輪廓疊喺畫面，等你同真山脊對齊。第一次載入要等幾秒，用緊數據。",
    skylineLoading:"載入緊地形數據，計緊預計山脊線…",
    skylineOk:"橙色線係按地形數據計出嘅預計山脊；同真山脊對齊，即係方向同位置都啱。",
    skylineFail:"地形數據載入唔到（可能冇網絡，或者呢個環境擋住咗），山脊線顯示唔到；山名標籤照常運作。",
    skylineNeedView:"先開始辨認或者入 手動模式，山脊線先會計。",
    sunNow:"太陽而家", sunAz:"方位", sunElev:"仰角", sunBelow:"太陽喺地平線下",
    sunrise:"日出", sunset:"日落", sunMarker:"太陽",
    weatherTitle:"天文台能見度",
    weatherLoading:"攞緊香港天文台最新能見度…",
    weatherFail:"攞唔到天文台能見度（可能冇網絡，或者呢個環境擋住咗）。唔會顯示舊數據扮最新。",
    weatherRefresh:"更新能見度",
    weatherSource:"來源：香港天文台開放數據（十分鐘平均能見度）",
    weatherUpdated:"數據時間",
    weatherLow:function(km){return "能見度偏低（最低約 "+km+" 公里），遠山可能睇唔到，標籤只供參考。";},
    weatherGood:function(km){return "能見度唔錯（最低約 "+km+" 公里），遠山應該睇得清。";},
    panoTitle:"全景掃描",
    panoStart:"開始掃描（轉一圈）", panoStop:"停止掃描",
    panoNote:"開始之後慢慢轉一圈，畫面中央對正過嘅山會自動收集入清單，之後可以複製／分享。",
    panoCount:function(n){return "已收集 "+n+" 座山。";},
    panoEmpty:"未收集到山峰。開始掃描之後，將中央十字掃過山頂。",
    panoShare:"複製／分享清單", panoClear:"清除清單",
    panoCopied:"清單已複製。", panoShared:"清單已準備好，可以分享。",
    panoReportTitle:"全景掃描山峰清單",
    status:"狀態", listTitle:"而家畫面入面嘅山峰（近中央排先）",
    listEmpty:"呢個方向同範圍內冇山峰。試下轉方向、加大搜尋範圍，或者放寬篩選。",
    mayHidden:"可能被前面嘅山遮住",
    mapBtn:"喺 Google 地圖睇山頂", close:"關閉",
    privacy:"私隱：相機畫面、定位同方向全部只喺你部裝置上面處理，唔會上載去任何地方。揀相片亦只會喺裝置入面讀取拍攝位置，唔會上載相片。山脊線同能見度只會下載公開地形／天氣數據，唔會傳送你嘅位置。",
    dataNote:"資料：共 245 座香港山峰（232 座有英文名；13 座查唔到可靠英文名，英文模式會顯示中文名），名稱同高度來自維基百科《香港山峰》列表，山頂座標經 OpenStreetMap／Wikidata 核對（2026-12-18，2026-12-25 補完英文名同修正太平山／馬鞍山／慈雲山／蚺蛇尖山頂座標），同香港行山路線 app 共用同一份目錄。標籤係用你嘅位置＋指南針方向計出嚟嘅幾何估計，唔係影像辨認；大廈、樹木遮擋同指南針誤差都會影響準確度。",
    hudHeading:"方向", hudGps:"GPS 精確度約", hudAlt:"高度約",
    hudAltAssumed:"未有高度數據，當海平面計",
    warnCompassPoor:"指南針精確度差，標籤可能偏咗；離開金屬物件，喺空中打 8 字校正。",
    warnNoCompass:"未收到指南針數據，可以用下面嘅方向滑桿手動轉向。",
    warnGpsPoor:"GPS 精確度差，距離同方向可能唔準。",
    warnNoLocation:"未有定位，暫時用觀景點位置計；撳「再試」或者揀觀景點。",
    compassPoints:["北","東北偏北","東北","東北偏東","東","東南偏東","東南","東南偏南","南","西南偏南","西南","西南偏西","西","西北偏西","西北","西北偏北"],
    statusIdle:"未開始。撳「開始辨認」用相機，或者用手動模式／揀相片試下。",
    statusLive:"相機模式：將手機直揸，對住座山，山名會標喺山頂位置。",
    statusManual:"手動模式：揀觀景點，拖方向滑桿（或者喺畫面左右拖）轉向。",
    statusPhoto:"相片模式：標籤按相片拍攝位置同方向計出嚟；可以用方向校正同視角微調。",
    photoNoGps:"呢張相冇 GPS 位置，暫時用而家揀咗嘅觀景點位置；你亦可以揀過其他觀景點。",
    photoNoDir:"呢張相冇拍攝方向，請用方向滑桿轉到影相嗰陣嘅方向。",
    photoOk:"已讀到相片嘅拍攝位置同方向。",
    photoFail:"讀唔到呢張相，請揀過另一張 JPEG 相。",
    snapSaved:"畫面已準備好，可以儲存或者分享。",
    snapDownloaded:"畫面已下載。",
    snapFail:"影唔到畫面，請再試一次。",
    locOk:"已取得你嘅定位。",
    locFail:"攞唔到定位，請檢查權限，或者用觀景點。",
    camFail:"開唔到相機。你仍然可以用手動模式或者揀相片辨認。",
    district:"地區", park:"郊野公園／一帶", summitCoord:"山頂座標",
    offsetFromCentre:"同畫面中央相差約", degrees:"°",
    settingsNote:"設定（校準、視角、範圍、篩選、疊加開關）會記喺呢部裝置，下次開返仲喺度；語言同字體選擇會同其他 Dixonary GitHub 小工具共用。如果呢個環境唔俾儲存，就只記今次。",
    helpTitle:"使用說明",
    helpBody:`
      <h3>點樣開始</h3>
      <ul>
        <li>撳「開始辨認」，依次允許<b>相機</b>、<b>定位</b>同<b>指南針（動作與方向）</b>三樣權限，每樣嘅狀態會分開顯示，邊樣失敗可以撳「再試」。</li>
        <li>將手機<b>直揸</b>對住座山，山名標籤會出現喺山頂附近；畫面中央十字最接近嗰座，會喺下面張卡顯示。</li>
        <li>如果任何權限用唔到，可以用<b>手動模式</b>（揀觀景點＋轉方向）或者<b>揀相片</b>（讀相片入面嘅 GPS 同拍攝方向），辨認邏輯一樣。</li>
      </ul>
      <h3>一鍵校準（最重要）</h3>
      <ul>
        <li>手機指南針好易有幾度誤差。先將<b>畫面中央十字對正一座你肯定嘅山頂</b>，再撳「一鍵校準」（中央山峰卡，或者撳標籤之後嘅「中央對正呢座，一鍵校準」），app 會自動計返偏差，之後其他標籤跟住準。</li>
        <li>亦可以手動用「方向校正」−1°／＋1° 微調，或者重設。</li>
        <li>「相機視角」預設 62°（iPhone 主鏡頭直揸大約值）。如果標籤喺畫面邊緣明顯偏入／偏出，可以微調視角滑桿；鏡頭支援變焦嗰陣，變焦滑桿會自動調整投影。</li>
        <li>指南針受金屬、磁性手機殼、室內同電器干擾；精確度差嗰陣畫面會有提示，離開干擾源，喺空中打 8 字可以重新校正。</li>
      </ul>
      <h3>搵山、凍結、篩選</h3>
      <ul>
        <li><b>搜尋山峰導向</b>：打中英文山名揀一座，畫面底部會出箭嘴，話你知向左／向右轉幾多度先對正佢；對正咗會講明。</li>
        <li><b>凍結畫面</b>：定格而家嘅相機畫面同標籤，慢慢撳標籤睇詳情，唔使舉住手機；撳「返去即時畫面」繼續。</li>
        <li><b>只顯示名山／最低高度</b>：標籤太多嗰陣一鍵清爽。搜尋導向唔受篩選影響。</li>
        <li><b>全景掃描</b>：開始之後慢慢轉一圈，中央對正過嘅山會收集成清單，可以複製／分享。</li>
        <li><b>語音讀名</b>：開咗之後，中央對正邊座就用廣東話（英文模式用英文）讀出山名，唔會不停重複。</li>
      </ul>
      <h3>山脊線、太陽、能見度</h3>
      <ul>
        <li><b>預計山脊線</b>：載入公開地形高度數據（AWS terrarium 瓦片），按你嘅位置同方向計出應該見到嘅山脊輪廓，橙色線疊喺畫面；同真山脊對齊，即係認啱方向。第一次載入要幾秒同用數據；載入唔到會講明，標籤照常運作，唔會畫假線。</li>
        <li><b>太陽位置</b>：按你嘅位置同今日日期喺裝置內計出太陽而家嘅方位／仰角，同日出、日落時間同方位，影相好用。</li>
        <li><b>天文台能見度</b>：香港天文台開放數據嘅十分鐘平均能見度，標明數據時間；能見度低嗰陣會提醒遠山可能睇唔到。攞唔到會講明，唔會攞舊數據扮最新。</li>
      </ul>
      <h3>要知道嘅限制</h3>
      <ul>
        <li>呢個 app <b>唔係影像辨認</b>：佢係用你嘅位置、指南針方向同 245 座山嘅山頂座標，計邊座山喺你望緊嘅方向。標籤同山脊線都係幾何估計。</li>
        <li>大廈、樹木同前面嘅山會遮住後面嘅山；被遮嘅山會喺清單標明「可能被前面嘅山遮住」。</li>
        <li>冇高度數據嗰陣會當你喺海平面，標籤上下位置可能有少少偏差。</li>
        <li>13 座較冷門嘅山查唔到可靠英文名，英文模式會顯示中文名。</li>
        <li>設定會記喺呢部裝置（瀏覽器儲存），語言同字體選擇會同其他 Dixonary GitHub 小工具共用；如果環境唔俾儲存，就只記今次使用期間。GitHub 公開版可以加到主畫面離線開（天氣同地形數據需要網絡）。</li>
      </ul>
      <h3>影低畫面</h3>
      <p>撳「影低呢個畫面」會將相機畫面連山名標籤合成一張相，可以經分享表儲存或者傳送俾朋友。</p>`,
  },
  en: {
    help:"Help", idleBig:"Point at a mountain, learn its name",
    idleSub:"Tap Start, allow camera, location and compass, then aim your phone at the peak.",
    start:"▶ Start identifying (camera + location + compass)", manual:"Manual mode (no permissions)",
    photo:"Identify from a photo", snapshot:"📷 Capture this view",
    freeze:"❄ Freeze frame", unfreeze:"▶ Back to live", frozenBadge:"Frozen — labels still tappable",
    permCamera:"Camera", permLocation:"Location", permCompass:"Compass",
    permWait:"Not asked yet", permAsking:"Asking…", permOk:"Allowed", permDenied:"Denied",
    permUnavailable:"Not supported", permNoData:"No data yet", retry:"Retry",
    candidateTitle:"Peak closest to the centre of the view",
    likely:"Very likely this one", possible:"Possibly this one", nearestDir:"Nearest peak in this direction",
    noCandidate:"No peak in range in this direction. Turn, or widen the search range.",
    height:"Height", dist:"Distance", bearing:"Bearing", metres:"m",
    preset:"Viewpoint (manual mode)", useLoc:"Use my location",
    heading:"Heading", range:"Search range", fov:"Camera field of view (horizontal)",
    zoom:"Camera zoom", zoomUnsupported:"This device/browser does not expose zoom control, so zoom is unavailable; the field-of-view slider still adjusts label projection.",
    zoomWait:"After the camera starts, this slider works if the lens supports zoom.",
    offset:"Heading calibration", offsetReset:"Reset",
    offsetNote:"One-tap calibration: centre the crosshair on a summit you are sure of, then tap One-tap calibrate on the card below, or tap that peak's label and choose calibrate. Manual −1°/+1° also works.",
    calibrateHere:function(n){return "Centred on "+n+"? One-tap calibrate";},
    calibrateDone:function(n,v){return "Calibrated on "+n+"; heading offset is now "+v+"°.";},
    calibrateTooFar:"The gap is over 45°, too large for compass error, so nothing changed. Check the crosshair really is on that summit.",
    detailCalibrate:"Crosshair is on this peak — calibrate",
    searchTitle:"Find a peak", searchPlaceholder:"Peak name, Chinese or English — e.g. Lion Rock / 獅子山",
    searchNote:"Pick a peak and an arrow tells you how far to turn left or right to centre it.",
    searchNone:"No matching peak.",
    guideLeft:function(n,d){return "Turn left "+d+"° → "+n;},
    guideRight:function(n,d){return "Turn right "+d+"° → "+n;},
    guideCentred:function(n){return n+" is centred";},
    guideClear:"Clear", detailGuide:"Guide me to this peak",
    filter:"Label filter", famousOnly:"Famous peaks only", minHeight:"Minimum height",
    minHeightAll:"All", filterNote:"Declutter labels: famous peaks only, or only peaks above a height. Search guidance ignores the filter.",
    viewTitle:"Overlays and voice",
    skyline:"Expected skyline", sun:"Sun position", voice:"Voice readout",
    skylineOff:"Loads terrain elevation data (AWS terrain tiles) and draws the skyline you should see, so you can align it with the real ridge. First load takes a few seconds and uses data.",
    skylineLoading:"Loading terrain data and computing the expected skyline…",
    skylineOk:"The orange line is the expected skyline from terrain data. If it lines up with the real ridge, your heading and position are right.",
    skylineFail:"Terrain data could not be loaded (no connection, or this environment blocks it), so no skyline is drawn. Peak labels still work.",
    skylineNeedView:"Start identifying, or enter manual mode, and the skyline will compute.",
    sunNow:"Sun now", sunAz:"azimuth", sunElev:"elevation", sunBelow:"The sun is below the horizon",
    sunrise:"Sunrise", sunset:"Sunset", sunMarker:"Sun",
    weatherTitle:"Observatory visibility",
    weatherLoading:"Fetching the latest Hong Kong Observatory visibility…",
    weatherFail:"Could not fetch Observatory visibility (no connection, or this environment blocks it). Stale data is never shown as current.",
    weatherRefresh:"Refresh visibility",
    weatherSource:"Source: Hong Kong Observatory open data (10-minute mean visibility)",
    weatherUpdated:"Data time",
    weatherLow:function(km){return "Visibility is low (lowest about "+km+" km); distant peaks may not be visible, so treat labels with care.";},
    weatherGood:function(km){return "Visibility is good (lowest about "+km+" km); distant peaks should be clear.";},
    panoTitle:"Panorama scan",
    panoStart:"Start scan (turn 360°)", panoStop:"Stop scan",
    panoNote:"Start, then turn slowly in a full circle. Peaks that pass through the centre are collected into a list you can copy or share.",
    panoCount:function(n){return n+" peak(s) collected.";},
    panoEmpty:"No peaks collected yet. Start a scan and sweep the crosshair over summits.",
    panoShare:"Copy / share list", panoClear:"Clear list",
    panoCopied:"List copied.", panoShared:"List ready to share.",
    panoReportTitle:"Panorama scan peak list",
    status:"Status", listTitle:"Peaks in view now (closest to centre first)",
    listEmpty:"No peaks in this direction and range. Turn, widen the range, or relax the filter.",
    mayHidden:"May be hidden behind nearer peaks",
    mapBtn:"Summit on Google Maps", close:"Close",
    privacy:"Privacy: camera view, location and heading are processed only on your device and never uploaded. Photos are read on-device for their capture location; the photo itself is not uploaded. The skyline and visibility features only download public terrain/weather data; your position is never sent.",
    dataNote:"Data: 245 Hong Kong peaks (232 with English names; 13 have no verifiable English name and show Chinese in English mode). Names and heights from the Wikipedia list of Hong Kong peaks; summit coordinates checked against OpenStreetMap/Wikidata (2026-12-18; English names completed and Victoria Peak / Ma On Shan / Temple Hill / Sharp Peak summits corrected 2026-12-25), shared with the Hong Kong hiking app catalog. Labels are geometric estimates from your position plus compass heading, not image recognition; buildings, trees and compass error all affect accuracy.",
    hudHeading:"Heading", hudGps:"GPS accuracy ≈", hudAlt:"Altitude ≈",
    hudAltAssumed:"No altitude data; assuming sea level",
    warnCompassPoor:"Compass accuracy is poor, labels may be shifted. Move away from metal and wave the phone in a figure-8.",
    warnNoCompass:"No compass data yet. Use the heading slider below to turn manually.",
    warnGpsPoor:"GPS accuracy is poor; distance and bearing may be off.",
    warnNoLocation:"No location yet; using the viewpoint position. Tap Retry or pick a viewpoint.",
    compassPoints:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],
    statusIdle:"Not started. Tap Start to use the camera, or try manual mode / a photo.",
    statusLive:"Camera mode: hold the phone upright and aim at a peak; its name is labelled at the summit.",
    statusManual:"Manual mode: pick a viewpoint and drag the heading slider (or drag sideways on the view).",
    statusPhoto:"Photo mode: labels are computed from the photo's capture position and direction; fine-tune with calibration and field of view.",
    photoNoGps:"This photo has no GPS position; using the currently selected viewpoint instead. You can pick another viewpoint.",
    photoNoDir:"This photo has no capture direction; use the heading slider to match where the photo was taken facing.",
    photoOk:"Read the photo's capture position and direction.",
    photoFail:"Could not read that photo. Please pick another JPEG.",
    snapSaved:"View captured — ready to save or share.",
    snapDownloaded:"View downloaded.",
    snapFail:"Could not capture the view. Please try again.",
    locOk:"Got your location.",
    locFail:"Could not get your location. Check permission, or use a viewpoint.",
    camFail:"Could not open the camera. Manual mode and photo identification still work.",
    district:"District", park:"Country park / area", summitCoord:"Summit coordinates",
    offsetFromCentre:"About", degrees:"° from screen centre",
    settingsNote:"Settings (calibration, field of view, range, filters, overlays) are remembered on this device; language and font-size choices are shared with the other Dixonary GitHub mini apps. If this environment blocks storage, they last for this session only.",
    helpTitle:"Help",
    helpBody:`
      <h3>Getting started</h3>
      <ul>
        <li>Tap <b>Start identifying</b> and allow <b>camera</b>, <b>location</b> and <b>compass (motion &amp; orientation)</b>. Each permission shows its own status; tap Retry on any that failed.</li>
        <li>Hold the phone <b>upright</b> and aim at a mountain. Name labels appear at the summits, and the peak closest to the centre crosshair is named in the card below.</li>
        <li>If any permission is unavailable, <b>manual mode</b> (pick a viewpoint and turn) or <b>photo mode</b> (reads the photo's GPS and capture direction) use the same identification logic.</li>
      </ul>
      <h3>One-tap calibration (important)</h3>
      <ul>
        <li>Phone compasses are easily a few degrees off. Put the <b>centre crosshair on a summit you are sure of</b>, then tap <b>One-tap calibrate</b> (on the centre-peak card, or tap the label and choose calibrate there). The app works out the compass offset and every label follows.</li>
        <li>Manual −1°/+1° fine-tuning and Reset are still there.</li>
        <li>Field of view defaults to 62° (about an iPhone main camera held upright). If labels drift near the screen edges, adjust the slider; when the lens supports zoom, the zoom slider adjusts projection automatically.</li>
        <li>Metal, magnetic cases, indoors and electronics disturb the compass. A warning appears when accuracy is poor; move away and wave the phone in a figure-8 to recalibrate.</li>
      </ul>
      <h3>Finding, freezing, filtering</h3>
      <ul>
        <li><b>Find a peak</b>: search in Chinese or English, pick one, and an arrow at the bottom of the view tells you how far to turn left or right to centre it.</li>
        <li><b>Freeze frame</b>: locks the current camera image and labels so you can tap labels without holding the phone up; tap Back to live to continue.</li>
        <li><b>Famous peaks only / minimum height</b>: one-tap declutter when labels crowd the view. Search guidance ignores the filter.</li>
        <li><b>Panorama scan</b>: turn a full circle and every peak that passes through the centre is collected into a list you can copy or share.</li>
        <li><b>Voice readout</b>: speaks the centred peak's name (Cantonese in Chinese mode, English in English mode), without repeating itself.</li>
      </ul>
      <h3>Skyline, sun, visibility</h3>
      <ul>
        <li><b>Expected skyline</b>: loads public terrain elevation data (AWS terrarium tiles) and draws the ridge outline you should see from your position and heading as an orange line. If it aligns with the real ridge, identification is spot on. First load takes a few seconds and uses data; if it cannot load, the app says so and labels keep working — no fake outline.</li>
        <li><b>Sun position</b>: computed on-device from your position and today's date — current sun azimuth/elevation plus sunrise and sunset times and azimuths, handy for photos.</li>
        <li><b>Observatory visibility</b>: Hong Kong Observatory 10-minute mean visibility with its data time; low visibility triggers a warning that distant peaks may not be visible. If it cannot be fetched, the app says so instead of showing stale data.</li>
      </ul>
      <h3>Limits to know</h3>
      <ul>
        <li>This is <b>not image recognition</b>: it computes which of 245 summits lies in the direction you face, from your position and compass heading. Labels and the skyline are geometric estimates.</li>
        <li>Buildings, trees and nearer mountains can hide peaks behind them; those are marked "may be hidden behind nearer peaks" in the list.</li>
        <li>Without altitude data you are assumed to be at sea level, so labels may sit slightly high or low.</li>
        <li>13 obscure peaks have no verifiable English name and show Chinese in English mode.</li>
        <li>Settings are remembered on this device (browser storage), and language and font-size choices are shared with the other Dixonary GitHub mini apps; if the environment blocks storage, they last for the session only. The GitHub public version can be added to the home screen and opens offline (weather and terrain still need a connection).</li>
      </ul>
      <h3>Capturing the view</h3>
      <p>“Capture this view” composites the camera image with the peak labels into one picture you can save or share.</p>`,
  }
};
const state = {
  lang:"zh", mode:"idle", fs:"m",
  pos:null, presetIdx:0,
  heading:225, pitch:0,
  compassHeading:null, compassAcc:null, compassSeen:false,
  offset:0, fov:62, rangeKm:20, zoom:1, zoomMax:1, zoomSupported:false,
  famousOnly:false, minHeight:0,
  skylineOn:false, sunOn:true, voiceOn:false,
  frozen:false,
  perm:{camera:"wait",location:"wait",compass:"wait"},
  stream:null, watchId:null, photoUrl:null,
  detailPeak:null, candidate:null, inView:[],
  guidePeak:null,
  panoActive:false, pano:new Map(),
  weather:null, weatherState:"idle",
  skyline:null, skylineState:"off", skylineKey:"",
  lastSpoken:"", lastSpokenAt:0, speakTimer:null,
};
const t = () => T[state.lang];
const D2R = Math.PI/180, R2D = 180/Math.PI;
function norm360(a){ return ((a%360)+360)%360; }
function angDiff(a,b){ let d = norm360(a-b); return d>180 ? d-360 : d; }
function haversineKm(lat1,lon1,lat2,lon2){
  const dLat=(lat2-lat1)*D2R, dLon=(lon2-lon1)*D2R;
  const s=Math.sin(dLat/2)**2 + Math.cos(lat1*D2R)*Math.cos(lat2*D2R)*Math.sin(dLon/2)**2;
  return 6371*2*Math.asin(Math.sqrt(s));
}
function initialBearing(lat1,lon1,lat2,lon2){
  const dLon=(lon2-lon1)*D2R;
  const y=Math.sin(dLon)*Math.cos(lat2*D2R);
  const x=Math.cos(lat1*D2R)*Math.sin(lat2*D2R)-Math.sin(lat1*D2R)*Math.cos(lat2*D2R)*Math.cos(dLon);
  return norm360(Math.atan2(y,x)*R2D);
}
function compassPoint(deg){ return t().compassPoints[Math.round(norm360(deg)/22.5)%16]; }
function peakName(p){ return state.lang==="zh" ? p[0] : p[1]; }
function fmtDist(km){
  if(km<1) return Math.round(km*1000)+" "+t().metres;
  return (km<10?km.toFixed(1):Math.round(km))+" km";
}
function currentPos(){
  if(state.pos) return state.pos;
  const pr=PRESETS[state.presetIdx];
  return {lat:pr.lat,lon:pr.lon,alt:pr.alt,acc:null,source:"preset"};
}
function effectiveHeading(){ return norm360(state.heading + state.offset); }
function effFov(){ return 2*Math.atan(Math.tan(state.fov/2*D2R)/state.zoom)*R2D; }

/* ---------- Remembered settings (device storage if allowed) ---------- */
const SETTINGS_KEY="hk-peak-identifier-settings-v1";
let storageOk=false;
function loadSettings(){
  try{
    const raw=localStorage.getItem(SETTINGS_KEY);
    storageOk=true;
    const s=raw ? JSON.parse(raw) : {};
    const sharedLang=localStorage.getItem("dixonary-lang");
    const sharedFs=localStorage.getItem("dixonary-font-size");
    if(sharedLang==="zh"||sharedLang==="en") state.lang=sharedLang;
    else if(s.lang==="zh"||s.lang==="en") state.lang=s.lang;
    if(["s","m","l"].includes(sharedFs)) state.fs=sharedFs;
    else if(["s","m","l"].includes(s.fs)) state.fs=s.fs;
    localStorage.setItem("dixonary-lang",state.lang);
    localStorage.setItem("dixonary-font-size",state.fs);
    if(typeof s.offset==="number") state.offset=Math.max(-45,Math.min(45,s.offset));
    if(typeof s.fov==="number") state.fov=Math.max(40,Math.min(90,s.fov));
    if([5,10,20,40].includes(s.rangeKm)) state.rangeKm=s.rangeKm;
    state.famousOnly=!!s.famousOnly;
    if([0,200,400,600].includes(s.minHeight)) state.minHeight=s.minHeight;
    state.skylineOn=!!s.skylineOn;
    state.sunOn=s.sunOn!==false;
    state.voiceOn=!!s.voiceOn;
  }catch(e){ storageOk=false; }
}
function saveSettings(){
  try{
    localStorage.setItem("dixonary-lang",state.lang);
    localStorage.setItem("dixonary-font-size",state.fs);
    localStorage.setItem(SETTINGS_KEY,JSON.stringify({
      lang:state.lang,fs:state.fs,offset:state.offset,fov:state.fov,
      rangeKm:state.rangeKm,famousOnly:state.famousOnly,minHeight:state.minHeight,
      skylineOn:state.skylineOn,sunOn:state.sunOn,voiceOn:state.voiceOn}));
    storageOk=true;
  }catch(e){ storageOk=false; }
}

/* ---------- Sun position (NOAA approximation, computed on-device) ---------- */
function sunCalc(date,lat,lon){
  const rad=D2R;
  const JD=date.getTime()/86400000+2440587.5;
  const JC=(JD-2451545)/36525;
  const L0=norm360(280.46646+JC*(36000.76983+0.0003032*JC));
  const M=357.52911+JC*(35999.05029-0.0001537*JC);
  const e=0.016708634-JC*(0.000042037+0.0000001267*JC);
  const C=Math.sin(M*rad)*(1.914602-JC*(0.004817+0.000014*JC))
        +Math.sin(2*M*rad)*(0.019993-0.000101*JC)+Math.sin(3*M*rad)*0.000289;
  const trueLong=L0+C;
  const omega=125.04-1934.136*JC;
  const lambda=trueLong-0.00569-0.00478*Math.sin(omega*rad);
  const eps0=23+(26+((21.448-JC*(46.815+JC*(0.00059-JC*0.001813))))/60)/60;
  const eps=eps0+0.00256*Math.cos(omega*rad);
  const decl=Math.asin(Math.sin(eps*rad)*Math.sin(lambda*rad))*R2D;
  const varY=Math.tan(eps/2*rad)**2;
  const eqTime=4*R2D*(varY*Math.sin(2*L0*rad)-2*e*Math.sin(M*rad)
    +4*e*varY*Math.sin(M*rad)*Math.cos(2*L0*rad)
    -0.5*varY*varY*Math.sin(4*L0*rad)-1.25*e*e*Math.sin(2*M*rad)); // minutes
  function posAt(d){
    const mins=d.getUTCHours()*60+d.getUTCMinutes()+d.getUTCSeconds()/60;
    let tst=(mins+eqTime+4*lon)%1440; if(tst<0)tst+=1440;
    let ha=tst/4; ha=ha<0?ha+180:ha-180; // degrees, morning negative
    const cosZen=Math.sin(lat*rad)*Math.sin(decl*rad)
      +Math.cos(lat*rad)*Math.cos(decl*rad)*Math.cos(ha*rad);
    const zen=Math.acos(Math.max(-1,Math.min(1,cosZen)))*R2D;
    const elev=90-zen;
    const azDen=Math.cos(lat*rad)*Math.sin(zen*rad);
    let az;
    if(Math.abs(azDen)<1e-9) az=ha<0?0:180;
    else{
      const cosAz=(Math.sin(lat*rad)*Math.cos(zen*rad)-Math.sin(decl*rad))/azDen;
      az=Math.acos(Math.max(-1,Math.min(1,cosAz)))*R2D;
      az=ha>0?norm360(az+180):norm360(540-az);
    }
    return {azimuth:az,elevation:elev};
  }
  // Sunrise/sunset: hour angle for zenith 90.833°
  const cosHa=(Math.cos(90.833*rad)/(Math.cos(lat*rad)*Math.cos(decl*rad)))
    -Math.tan(lat*rad)*Math.tan(decl*rad);
  let sunrise=null,sunset=null;
  if(cosHa>=-1&&cosHa<=1){
    const haDeg=Math.acos(cosHa)*R2D;
    const noonUTCmin=720-4*lon-eqTime;
    const base=Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate());
    sunrise=new Date(base+(noonUTCmin-haDeg*4)*60000);
    sunset=new Date(base+(noonUTCmin+haDeg*4)*60000);
  }
  return {now:posAt(date),sunrise,sunset,
    sunriseAz:sunrise?posAt(sunrise).azimuth:null,
    sunsetAz:sunset?posAt(sunset).azimuth:null};
}
function fmtTime(d){
  if(!d) return "—";
  return d.toLocaleTimeString(state.lang==="zh"?"zh-HK":"en-GB",
    {hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Asia/Hong_Kong"});
}

/* Compute every peak's geometry relative to the current view. */
function peakRow(p,pos,head){
  const distKm=haversineKm(pos.lat,pos.lon,p[3],p[4]);
  const bearing=initialBearing(pos.lat,pos.lon,p[3],p[4]);
  const alt=(pos.alt==null?0:pos.alt);
  const elev=Math.atan2(p[2]-alt,Math.max(1,distKm*1000))*R2D;
  const rel=angDiff(bearing,head);
  return {p,distKm,bearing,rel,elev,sep:Math.hypot(rel,elev-state.pitch),hidden:false};
}
function computePeaks(){
  const pos=currentPos(), head=effectiveHeading();
  const rows=[];
  for(const p of PEAKS){
    if(state.famousOnly&&!FAMOUS.has(p[0])) continue;
    if(p[2]<state.minHeight) continue;
    const r=peakRow(p,pos,head);
    if(r.distKm>state.rangeKm||r.distKm<0.05) continue;
    rows.push(r);
  }
  const byDist=[...rows].sort((a,b)=>a.distKm-b.distKm);
  for(const r of rows){
    for(const n of byDist){
      if(n.distKm>=r.distKm-0.3) break;
      if(Math.abs(angDiff(n.bearing,r.bearing))<2.5&&n.elev>r.elev-0.5){ r.hidden=true; break; }
    }
  }
  return rows;
}

/* ---------- Rendering ---------- */
const stage=$("stage"), labelLayer=$("labelLayer");
const labelPool=[];
for(let i=0;i<12;i++){
  const dot=document.createElement("div"); dot.className="peak-dot"; dot.style.display="none";
  const lab=document.createElement("button"); lab.className="peak-label"; lab.style.display="none";
  lab.addEventListener("click",()=>{ if(lab._row) showDetail(lab._row); });
  labelLayer.appendChild(dot); labelLayer.appendChild(lab);
  labelPool.push({dot,lab});
}
function stageAspect(){
  const r=stage.getBoundingClientRect();
  return r.width/Math.max(1,r.height);
}
function vfovDeg(){
  return 2*Math.atan(Math.tan(effFov()/2*D2R)/stageAspect())*R2D;
}
function projectRel(rel,elev){
  const hfov=effFov(), vfov=vfovDeg();
  return {
    x:0.5+Math.tan(rel*D2R)/(2*Math.tan(hfov/2*D2R)),
    y:0.5-Math.tan((elev-state.pitch)*D2R)/(2*Math.tan(vfov/2*D2R)),
    vfov};
}
function project(row){ return projectRel(row.rel,row.elev); }
let lastListRender=0, lastRows=[];
function render(){
  if(state.mode==="idle") return;
  const rows=computePeaks();
  lastRows=rows;
  const hfov=effFov(), vfov=vfovDeg();
  const inView=rows.filter(r=>Math.abs(r.rel)<=hfov/2+4&&Math.abs(r.elev-state.pitch)<=vfov/2+4);
  state.inView=[...inView].sort((a,b)=>a.sep-b.sep);
  const candPool=state.inView.filter(r=>r.sep<=28);
  state.candidate=candPool.find(r=>!r.hidden)||candPool[0]||null;
  const labelled=inView.filter(r=>!r.hidden)
    .map(r=>({r,score:r.elev+Math.min(9,r.p[2]/110)-r.distKm*0.12}))
    .sort((a,b)=>b.score-a.score).slice(0,12).map(o=>o.r)
    /* Nearer peaks' labels on top: render nearest first so it keeps its
       natural position in the overlap-lift pass, and give it the highest
       z-index below. Selection (which 12 show) stays prominence-based. */
    .sort((a,b)=>a.distKm-b.distKm);
  const rect=stage.getBoundingClientRect();
  const placed=[];
  labelPool.forEach((slot,i)=>{
    const row=labelled[i];
    if(!row){ slot.dot.style.display="none"; slot.lab.style.display="none"; slot.lab._row=null; return; }
    const {x,y}=project(row);
    const px=x*rect.width, py=y*rect.height;
    let lift=0;
    for(let k=0;k<4;k++){
      const top=py-46-lift;
      if(!placed.some(q=>Math.abs(q.x-px)<104&&Math.abs(q.top-top)<40)) break;
      lift+=38;
    }
    placed.push({x:px,top:py-46-lift});
    slot.dot.style.display="block";
    slot.dot.style.left=px+"px"; slot.dot.style.top=py+"px";
    slot.lab.style.display="block";
    slot.lab.className="peak-label"+(state.candidate===row?" centre":"")
      +(state.guidePeak===row.p?" target":"");
    slot.lab.innerHTML='<span class="nm"></span><span class="sub"></span>';
    slot.lab.querySelector(".nm").textContent=peakName(row.p);
    slot.lab.querySelector(".sub").textContent=row.p[2]+"m · "+fmtDist(row.distKm);
    const half=slot.lab.offsetWidth/2+4;
    slot.lab.style.left=Math.min(Math.max(px,half),rect.width-half)+"px";
    slot.lab.style.top=Math.max(88,py-13-lift)+"px";
    slot.lab.style.zIndex=String(20-i); /* nearest (i=0) highest */
    slot.dot.style.zIndex=String(8);
    slot.lab._row=row;
  });
  if(state.mode==="manual") drawSkyline(rows);
  renderHud(); renderCompassStrip(); renderCandidate(); renderGuide(); renderSun();
  drawSkylineOverlay();
  maybeCollectPano(); maybeSpeak();
  const now=performance.now();
  if(now-lastListRender>600){ lastListRender=now; renderList(); }
}
function drawSkyline(rows){
  const cv=$("sky"), rect=stage.getBoundingClientRect();
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const W=Math.round(rect.width*dpr), H=Math.round(rect.height*dpr);
  if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
  const ctx=cv.getContext("2d");
  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,"#7fb6c9"); sky.addColorStop(0.55,"#cfe4e2"); sky.addColorStop(1,"#e8e3cf");
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,H);
  const hfov=effFov();
  const vfov=2*Math.atan(Math.tan(hfov/2*D2R)/(rect.width/rect.height))*R2D;
  const yForElev=e=>(0.5-Math.tan((e-state.pitch)*D2R)/(2*Math.tan(vfov/2*D2R)))*H;
  const horizonY=yForElev(0);
  const cols=140, ridge=new Array(cols).fill(-Infinity);
  for(const r of rows){
    if(Math.abs(r.rel)>hfov/2+6) continue;
    const c=Math.round((r.rel/(hfov+12)+0.5)*(cols-1));
    const spread=Math.max(2,Math.round(cols*5/(hfov+12)));
    for(let k=-spread;k<=spread;k++){
      const cc=c+k; if(cc<0||cc>=cols) continue;
      const fall=1-Math.abs(k)/(spread+1);
      ridge[cc]=Math.max(ridge[cc],r.elev*fall+0.15);
    }
  }
  const sea=ctx.createLinearGradient(0,horizonY,0,H);
  sea.addColorStop(0,"#3d6b74"); sea.addColorStop(1,"#16323c");
  ctx.fillStyle=sea; ctx.fillRect(0,horizonY,W,H-horizonY);
  for(let pass=0;pass<2;pass++)
    for(let c=1;c<cols-1;c++)
      if(ridge[c]>-Infinity&&ridge[c-1]>-Infinity&&ridge[c+1]>-Infinity)
        ridge[c]=(ridge[c-1]+ridge[c]*2+ridge[c+1])/4;
  const layers=[{off:0.55,col:"rgba(70,110,120,0.55)"},{off:0,col:"rgba(38,74,80,0.92)"}];
  for(const layer of layers){
    ctx.beginPath(); ctx.moveTo(0,H);
    for(let c=0;c<cols;c++){
      const x=c/(cols-1)*W;
      const e=ridge[c]===-Infinity?-1.2:ridge[c]*(1-layer.off*0.45)-layer.off*0.4;
      ctx.lineTo(x,Math.min(H,yForElev(e)));
    }
    ctx.lineTo(W,H); ctx.closePath(); ctx.fillStyle=layer.col; ctx.fill();
  }
  ctx.strokeStyle="rgba(255,255,255,0.5)"; ctx.setLineDash([6*dpr,6*dpr]);
  ctx.beginPath(); ctx.moveTo(0,horizonY); ctx.lineTo(W,horizonY); ctx.stroke(); ctx.setLineDash([]);
}
function renderHud(){
  const pos=currentPos(), head=effectiveHeading();
  const chips=[];
  chips.push(t().hudHeading+" "+Math.round(head)+"° "+compassPoint(head));
  if(pos.source==="gps"&&pos.acc!=null) chips.push(t().hudGps+" "+Math.round(pos.acc)+" "+t().metres);
  if(pos.alt!=null) chips.push(t().hudAlt+" "+Math.round(pos.alt)+" "+t().metres);
  else chips.push(t().hudAltAssumed);
  let warn=null;
  if(state.mode==="live"&&!state.compassSeen) warn=t().warnNoCompass;
  else if(state.compassAcc!=null&&(state.compassAcc>25||state.compassAcc<0)) warn=t().warnCompassPoor;
  else if(pos.source==="gps"&&pos.acc!=null&&pos.acc>100) warn=t().warnGpsPoor;
  else if(state.mode==="live"&&pos.source==="preset") warn=t().warnNoLocation;
  const frozen=state.frozen?t().frozenBadge:null;
  const all=chips.concat(frozen?[frozen]:[],warn?[warn]:[]);
  $("hud").innerHTML=all.map(()=>'<span class="chip"></span>').join("");
  [...$("hud").children].forEach((el,i)=>{
    el.textContent=all[i];
    if(frozen&&i===chips.length) el.classList.add("frozen");
    if(warn&&i===all.length-1) el.classList.add("warn");
  });
}
function renderCompassStrip(){
  const strip=$("compassStrip"), head=effectiveHeading(), hfov=effFov();
  const w=stage.getBoundingClientRect().width;
  let html="";
  for(let d=0;d<360;d+=15){
    const rel=angDiff(d,head);
    if(Math.abs(rel)>hfov/2+6) continue;
    const x=(0.5+Math.tan(rel*D2R)/(2*Math.tan(hfov/2*D2R)))*w;
    const major=d%45===0;
    const label=major?compassPoint(d):(d%30===0?String(d):"·");
    html+='<span class="tick'+(major?" major":"")+'" style="left:'+x.toFixed(1)+'px">'+label+"</span>";
  }
  strip.innerHTML=html;
}
function confidenceText(row){
  const pos=currentPos();
  const goodGps=pos.source!=="gps"||(pos.acc!=null&&pos.acc<=30);
  const goodCompass=state.mode!=="live"||state.compassAcc==null||(state.compassAcc>=0&&state.compassAcc<=20);
  if(row.sep<3.5&&goodGps&&goodCompass) return t().likely;
  if(row.sep<9) return t().possible;
  return t().nearestDir;
}
function renderCandidate(){
  const card=$("candidateCard");
  if(state.mode==="idle"){ card.classList.add("hidden"); return; }
  card.classList.remove("hidden");
  $("candidateTitle").textContent=t().candidateTitle;
  const row=state.candidate;
  const calBtn=$("calibrateBtn");
  if(!row){
    $("candidateName").textContent="—";
    $("candidateMeta").textContent=t().noCandidate;
    calBtn.classList.add("hidden");
    return;
  }
  $("candidateName").textContent=peakName(row.p);
  const other=state.lang==="zh"?row.p[1]:row.p[0];
  $("candidateMeta").innerHTML="";
  const conf=document.createElement("span"); conf.className="conf"; conf.textContent=confidenceText(row);
  const rest=document.createElement("span");
  rest.textContent=" · "+(other!==peakName(row.p)?other+" · ":"")
    +t().height+" "+row.p[2]+" "+t().metres+" · "+t().dist+" "+fmtDist(row.distKm)
    +" · "+t().bearing+" "+Math.round(row.bearing)+"° "+compassPoint(row.bearing)
    +" · "+t().offsetFromCentre+" "+row.sep.toFixed(1)+t().degrees
    +(row.hidden?" · "+t().mayHidden:"");
  $("candidateMeta").append(conf,rest);
  calBtn.classList.remove("hidden");
  calBtn.textContent=t().calibrateHere(peakName(row.p));
}
function renderList(){
  const card=$("listCard");
  if(state.mode==="idle"){ card.classList.add("hidden"); return; }
  card.classList.remove("hidden");
  $("listTitle").textContent=t().listTitle;
  const ul=$("peakList"); ul.innerHTML="";
  const rows=state.inView.slice(0,20);
  $("listEmpty").textContent=rows.length?"":t().listEmpty;
  for(const row of rows){
    const li=document.createElement("li");
    const btn=document.createElement("button");
    const nm=document.createElement("span"); nm.className="nm"; nm.textContent=peakName(row.p);
    if(row.hidden){
      const tag=document.createElement("span"); tag.className="hidden-tag"; tag.textContent=t().mayHidden;
      nm.appendChild(tag);
    }
    const meta=document.createElement("span"); meta.className="meta";
    meta.textContent=row.p[2]+"m · "+fmtDist(row.distKm)+" · "+Math.round(row.bearing)+"° "+compassPoint(row.bearing);
    btn.append(nm,meta);
    btn.addEventListener("click",()=>showDetail(row));
    li.appendChild(btn); ul.appendChild(li);
  }
}
function showDetail(row){
  state.detailPeak=row;
  const p=row.p;
  $("detailCard").classList.remove("hidden");
  const other=state.lang==="zh"?p[1]:p[0];
  $("detailName").textContent=peakName(p)+(other!==peakName(p)?" · "+other:"");
  const district=state.lang==="zh"?p[5]:p[6];
  const park=state.lang==="zh"?p[7]:p[8];
  $("detailMeta").textContent=
    t().height+" "+p[2]+" "+t().metres+" · "+t().dist+" "+fmtDist(row.distKm)
    +" · "+t().bearing+" "+Math.round(row.bearing)+"° "+compassPoint(row.bearing)
    +(district?"\n"+t().district+"："+district:"")
    +(park?" · "+t().park+"："+park:"")
    +"\n"+t().summitCoord+"："+p[3].toFixed(5)+", "+p[4].toFixed(5)
    +(row.hidden?"\n"+t().mayHidden:"");
  $("detailMeta").style.whiteSpace="pre-line";
  const hl=state.lang==="zh"?"zh-HK":"en";
  $("detailMap").href="https://www.google.com/maps/search/?api=1&query="+p[3]+","+p[4]+"&hl="+hl;
  $("detailMap").textContent=t().mapBtn;
  $("detailGuide").textContent=t().detailGuide;
  $("detailCalibrate").textContent=t().detailCalibrate;
  $("detailClose").textContent=t().close;
  $("detailCard").scrollIntoView({behavior:"smooth",block:"nearest"});
}

/* ---------- One-tap calibration ---------- */
function calibrateOn(row){
  if(!row) return;
  const delta=angDiff(row.bearing,effectiveHeading());
  if(Math.abs(delta)>45){ setFeedback(t().calibrateTooFar); return; }
  setOffset(Math.round((state.offset+delta)*10)/10);
  setFeedback(t().calibrateDone(peakName(row.p),
    (state.offset>0?"+":"")+state.offset));
}
$("calibrateBtn").addEventListener("click",()=>calibrateOn(state.candidate));
$("detailCalibrate").addEventListener("click",()=>{
  if(state.detailPeak) calibrateOn(state.detailPeak);
});

/* ---------- Peak search + guidance ---------- */
function renderSearch(){
  const q=$("searchInput").value.trim().toLowerCase();
  const ul=$("searchResults"); ul.innerHTML="";
  if(!q) return;
  const pos=currentPos();
  const matches=PEAKS.filter(p=>
    p[0].toLowerCase().includes(q)||p[1].toLowerCase().includes(q)).slice(0,8);
  if(!matches.length){
    const li=document.createElement("li");
    li.className="note"; li.textContent=t().searchNone; ul.appendChild(li);
    return;
  }
  for(const p of matches){
    const li=document.createElement("li");
    const btn=document.createElement("button");
    const nm=document.createElement("span");
    nm.textContent=peakName(p)+(state.lang==="zh"&&p[1]!==p[0]?" · "+p[1]:"");
    const meta=document.createElement("span"); meta.className="meta";
    const d=haversineKm(pos.lat,pos.lon,p[3],p[4]);
    meta.textContent=p[2]+"m · "+fmtDist(d);
    btn.append(nm,meta);
    btn.addEventListener("click",()=>{
      state.guidePeak=p;
      $("searchInput").value=""; ul.innerHTML="";
      if(state.mode==="idle") setMode("manual");
      render();
      stage.scrollIntoView({behavior:"smooth",block:"nearest"});
    });
    li.appendChild(btn); ul.appendChild(li);
  }
}
$("searchInput").addEventListener("input",renderSearch);
$("detailGuide").addEventListener("click",()=>{
  if(state.detailPeak){ state.guidePeak=state.detailPeak.p; render(); }
});
$("guideClear").addEventListener("click",()=>{ state.guidePeak=null; render(); });
function renderGuide(){
  const bar=$("guideBar");
  if(!state.guidePeak||state.mode==="idle"){ bar.classList.remove("on"); return; }
  const row=peakRow(state.guidePeak,currentPos(),effectiveHeading());
  const name=peakName(state.guidePeak);
  let arrow,text;
  if(Math.abs(row.rel)<=3){ arrow="◎"; text=t().guideCentred(name); }
  else if(row.rel<0){ arrow="←"; text=t().guideLeft(name,Math.round(Math.abs(row.rel))); }
  else{ arrow="→"; text=t().guideRight(name,Math.round(row.rel)); }
  $("guideArrow").textContent=arrow;
  $("guideText").textContent=text+" · "+fmtDist(row.distKm);
  $("guideClear").textContent=t().guideClear;
  bar.classList.add("on");
}

/* ---------- Sun markers + info ---------- */
function renderSun(){
  const layer=$("sunLayer");
  layer.innerHTML="";
  const pos=currentPos();
  const sun=sunCalc(new Date(),pos.lat,pos.lon);
  const info=$("sunInfo");
  const nowTxt=sun.now.elevation>-1
    ? t().sunNow+"："+t().sunAz+" "+Math.round(sun.now.azimuth)+"° "+compassPoint(sun.now.azimuth)
      +" · "+t().sunElev+" "+Math.round(sun.now.elevation)+"°"
    : t().sunBelow;
  info.innerHTML="";
  const lines=[
    nowTxt,
    t().sunrise+" "+fmtTime(sun.sunrise)
      +(sun.sunriseAz!=null?" · "+t().sunAz+" "+Math.round(sun.sunriseAz)+"° "+compassPoint(sun.sunriseAz):""),
    t().sunset+" "+fmtTime(sun.sunset)
      +(sun.sunsetAz!=null?" · "+t().sunAz+" "+Math.round(sun.sunsetAz)+"° "+compassPoint(sun.sunsetAz):""),
  ];
  lines.forEach((ln,i)=>{
    const div=document.createElement("div");
    if(i===0){ const b=document.createElement("b"); b.textContent=ln; div.appendChild(b); }
    else div.textContent=ln;
    info.appendChild(div);
  });
  if(!state.sunOn||state.mode==="idle") return;
  const head=effectiveHeading(), rect=stage.getBoundingClientRect();
  const marks=[
    {az:sun.now.azimuth,elev:sun.now.elevation,label:t().sunMarker,horizon:false},
    {az:sun.sunriseAz,elev:0,label:t().sunrise+" "+fmtTime(sun.sunrise),horizon:true},
    {az:sun.sunsetAz,elev:0,label:t().sunset+" "+fmtTime(sun.sunset),horizon:true},
  ];
  for(const m of marks){
    if(m.az==null) continue;
    const rel=angDiff(m.az,head);
    if(Math.abs(rel)>effFov()/2) continue;
    if(!m.horizon&&m.elev<-2) continue;
    const {x,y}=projectRel(rel,Math.max(-2,m.elev));
    if(y<-0.05||y>1.05) continue;
    const el=document.createElement("div");
    el.className="sun-marker"+(m.horizon?" horizon":"");
    el.style.left=(x*rect.width)+"px"; el.style.top=(y*rect.height)+"px";
    const ball=document.createElement("span"); ball.className="ball";
    const lab=document.createElement("span"); lab.textContent=m.label;
    el.append(ball,lab);
    layer.appendChild(el);
  }
}

/* ---------- Expected skyline from terrain (AWS terrarium tiles) ---------- */
const tileCache=new Map();
function tileXY(lat,lon,z){
  const n=Math.pow(2,z);
  const x=(lon+180)/360*n;
  const latRad=lat*D2R;
  const y=(1-Math.log(Math.tan(latRad)+1/Math.cos(latRad))/Math.PI)/2*n;
  return {x,y};
}
function loadTile(z,x,y){
  const key=z+"/"+x+"/"+y;
  if(tileCache.has(key)) return tileCache.get(key);
  const promise=new Promise((resolve,reject)=>{
    const img=new Image();
    img.crossOrigin="anonymous";
    img.onload=()=>{
      try{
        const cv=document.createElement("canvas");
        cv.width=256; cv.height=256;
        const ctx=cv.getContext("2d",{willReadFrequently:true});
        ctx.drawImage(img,0,0);
        resolve(ctx.getImageData(0,0,256,256).data);
      }catch(e){ reject(e); }
    };
    img.onerror=()=>reject(new Error("tile failed"));
    img.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+key+".png";
  });
  tileCache.set(key,promise);
  promise.catch(()=>tileCache.delete(key));
  return promise;
}
async function elevationAt(lat,lon,z){
  const {x,y}=tileXY(lat,lon,z);
  const tx=Math.floor(x), ty=Math.floor(y);
  const data=await loadTile(z,tx,ty);
  const px=Math.min(255,Math.floor((x-tx)*256));
  const py=Math.min(255,Math.floor((y-ty)*256));
  const i=(py*256+px)*4;
  return data[i]*256+data[i+1]+data[i+2]/256-32768;
}
let skylineTimer=null, skylineSeq=0;
function scheduleSkyline(){
  if(!state.skylineOn) return;
  clearTimeout(skylineTimer);
  skylineTimer=setTimeout(computeSkyline,500);
}
async function computeSkyline(){
  if(!state.skylineOn||state.mode==="idle"){ updateSkylineNote(); return; }
  const pos=currentPos(), head=effectiveHeading();
  const key=[pos.lat.toFixed(3),pos.lon.toFixed(3),state.rangeKm].join(",");
  if(state.skyline&&state.skylineKey===key
     &&Math.abs(angDiff(head,state.skyline.centre))<25){
    state.skylineState="ok"; updateSkylineNote(); drawSkylineOverlay(); return;
  }
  const seq=++skylineSeq;
  state.skylineState="loading"; updateSkylineNote();
  try{
    const alt=(pos.alt==null?0:pos.alt)+2;
    const span=170, cols=170;
    const profile=[];
    const z=state.rangeKm<=10?12:11;
    const maxDist=state.rangeKm*1000;
    await Promise.all(Array.from({length:cols},async(_,c)=>{
      const bearing=head-span/2+span*c/(cols-1);
      let best=-Infinity;
      // Exponential distance steps out to the search range.
      for(let d=250;d<=maxDist;d*=1.16){
        const br=bearing*D2R;
        const dLat=d*Math.cos(br)/111320;
        const dLon=d*Math.sin(br)/(111320*Math.cos(pos.lat*D2R));
        const elev=await elevationAt(pos.lat+dLat,pos.lon+dLon,z);
        if(seq!==skylineSeq) return;
        const drop=d*d/(2*6371000)*0.87; // earth curvature, refracted
        const ang=Math.atan2(elev-alt-drop,d)*R2D;
        if(ang>best) best=ang;
      }
      profile[c]={bearing:norm360(bearing),elev:best};
    }));
    if(seq!==skylineSeq) return;
    state.skyline={profile,centre:head};
    state.skylineKey=key;
    state.skylineState="ok";
  }catch(e){
    if(seq!==skylineSeq) return;
    state.skyline=null;
    state.skylineState="fail";
  }
  updateSkylineNote(); drawSkylineOverlay();
}
function updateSkylineNote(){
  const note=$("skylineNote");
  if(!state.skylineOn){ note.textContent=t().skylineOff; note.classList.remove("warn"); return; }
  if(state.mode==="idle"){ note.textContent=t().skylineNeedView; note.classList.remove("warn"); return; }
  if(state.skylineState==="loading") note.textContent=t().skylineLoading;
  else if(state.skylineState==="ok") note.textContent=t().skylineOk;
  else if(state.skylineState==="fail") note.textContent=t().skylineFail;
  else note.textContent=t().skylineLoading;
  note.classList.toggle("warn",state.skylineState==="fail");
}
function drawSkylineOverlay(){
  const cv=$("skylineCanvas");
  const on=state.skylineOn&&state.skyline&&state.mode!=="idle";
  cv.classList.toggle("on",!!on);
  if(!on) return;
  const rect=stage.getBoundingClientRect();
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const W=Math.round(rect.width*dpr), H=Math.round(rect.height*dpr);
  if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
  const ctx=cv.getContext("2d");
  ctx.clearRect(0,0,W,H);
  const head=effectiveHeading();
  ctx.beginPath();
  let started=false;
  for(const pt of state.skyline.profile){
    const rel=angDiff(pt.bearing,head);
    if(Math.abs(rel)>effFov()/2+3){ started=false; continue; }
    const {x,y}=projectRel(rel,pt.elev);
    const px=x*W, py=Math.max(-40,Math.min(H+40,y*H));
    if(!started){ ctx.moveTo(px,py); started=true; }
    else ctx.lineTo(px,py);
  }
  ctx.strokeStyle="rgba(255,122,26,0.95)";
  ctx.lineWidth=3*dpr;
  ctx.setLineDash([]);
  ctx.shadowColor="rgba(0,0,0,0.7)"; ctx.shadowBlur=4*dpr;
  ctx.stroke();
  ctx.shadowBlur=0;
}

/* ---------- Hong Kong Observatory visibility ---------- */
async function fetchWeather(){
  state.weatherState="loading"; renderWeather();
  const lang=state.lang==="zh"?"tc":"en";
  try{
    const res=await fetch("https://data.weather.gov.hk/weatherAPI/opendata/opendata.php?dataType=LTMV&lang="+lang+"&rformat=json",
      {cache:"no-store"});
    if(!res.ok) throw new Error("http "+res.status);
    const data=await res.json();
    const rows=(data.data||[]).map(r=>({
      time:String(r[0]),place:String(r[1]),
      km:parseFloat(String(r[2]))})).filter(r=>!Number.isNaN(r.km));
    if(!rows.length) throw new Error("empty");
    state.weather={rows,time:rows[0].time};
    state.weatherState="ok";
  }catch(e){
    state.weather=null;
    state.weatherState="fail";
  }
  renderWeather();
}
function renderWeather(){
  const box=$("weatherInfo");
  $("weatherTitle").textContent=t().weatherTitle;
  $("weatherBtn").textContent=t().weatherRefresh;
  box.innerHTML="";
  if(state.weatherState==="loading"||state.weatherState==="idle"){
    box.textContent=t().weatherLoading; return;
  }
  if(state.weatherState==="fail"||!state.weather){
    const d=document.createElement("div");
    d.className="note warn"; d.textContent=t().weatherFail;
    box.appendChild(d); return;
  }
  const rows=state.weather.rows;
  const minKm=Math.min(...rows.map(r=>r.km));
  const head=document.createElement("div");
  const b=document.createElement("b");
  b.textContent=(minKm<10?t().weatherLow(minKm):t().weatherGood(minKm));
  head.appendChild(b); box.appendChild(head);
  for(const r of rows){
    const d=document.createElement("div");
    d.textContent=r.place+"："+r.km+" km";
    box.appendChild(d);
  }
  const ts=state.weather.time;
  const pretty=ts.length>=12
    ? ts.slice(0,4)+"-"+ts.slice(4,6)+"-"+ts.slice(6,8)+" "+ts.slice(8,10)+":"+ts.slice(10,12)
    : ts;
  const src=document.createElement("div");
  src.className="note";
  src.textContent=t().weatherSource+" · "+t().weatherUpdated+" "+pretty+" (HKT)";
  box.appendChild(src);
}
$("weatherBtn").addEventListener("click",fetchWeather);

/* ---------- Panorama scan ---------- */
function maybeCollectPano(){
  if(!state.panoActive) return;
  const row=state.inView.find(r=>!r.hidden&&Math.abs(r.rel)<=4);
  if(!row) return;
  const key=row.p[0]+"@"+row.p[3]+","+row.p[4];
  if(!state.pano.has(key)){
    state.pano.set(key,{p:row.p,bearing:row.bearing,distKm:row.distKm});
    renderPano();
  }
}
function renderPano(){
  $("panoTitle").textContent=t().panoTitle;
  $("panoBtn").textContent=state.panoActive?t().panoStop:t().panoStart;
  $("panoBtn").setAttribute("aria-pressed",String(state.panoActive));
  const items=[...state.pano.values()].sort((a,b)=>a.bearing-b.bearing);
  $("panoNote").textContent=items.length
    ? t().panoNote+" "+t().panoCount(items.length)
    : t().panoNote+" "+t().panoEmpty;
  $("panoShare").classList.toggle("hidden",!items.length);
  $("panoClear").classList.toggle("hidden",!items.length);
  $("panoShare").textContent=t().panoShare;
  $("panoClear").textContent=t().panoClear;
  const ul=$("panoList"); ul.innerHTML="";
  for(const it of items){
    const li=document.createElement("li");
    const btn=document.createElement("button");
    const nm=document.createElement("span"); nm.className="nm"; nm.textContent=peakName(it.p);
    const meta=document.createElement("span"); meta.className="meta";
    meta.textContent=it.p[2]+"m · "+fmtDist(it.distKm)+" · "
      +Math.round(it.bearing)+"° "+compassPoint(it.bearing);
    btn.append(nm,meta);
    btn.addEventListener("click",()=>{
      state.guidePeak=it.p;
      if(state.mode==="idle") setMode("manual");
      render();
    });
    li.appendChild(btn); ul.appendChild(li);
  }
}
$("panoBtn").addEventListener("click",()=>{
  state.panoActive=!state.panoActive;
  if(state.panoActive&&state.mode==="idle") setMode("manual");
  renderPano(); render();
});
$("panoClear").addEventListener("click",()=>{ state.pano.clear(); renderPano(); });
$("panoShare").addEventListener("click",async()=>{
  const pos=currentPos();
  const items=[...state.pano.values()].sort((a,b)=>a.bearing-b.bearing);
  const lines=[t().panoReportTitle+" · "+new Date().toLocaleString(
      state.lang==="zh"?"zh-HK":"en-GB"),
    pos.lat.toFixed(5)+", "+pos.lon.toFixed(5),""];
  items.forEach((it,i)=>{
    lines.push((i+1)+". "+peakName(it.p)
      +(state.lang==="zh"&&it.p[1]!==it.p[0]?" ("+it.p[1]+")":"")
      +" · "+it.p[2]+"m · "+fmtDist(it.distKm)
      +" · "+Math.round(it.bearing)+"° "+compassPoint(it.bearing));
  });
  const text=lines.join("\n");
  try{
    if(navigator.share){
      await navigator.share({title:t().panoReportTitle,text});
      setFeedback(t().panoShared);
    }else{
      await navigator.clipboard.writeText(text);
      setFeedback(t().panoCopied);
    }
  }catch(e){
    if(e&&e.name==="AbortError") return;
    try{ await navigator.clipboard.writeText(text); setFeedback(t().panoCopied); }
    catch(e2){ setFeedback(text); }
  }
});

/* ---------- Voice readout ---------- */
function maybeSpeak(){
  if(!state.voiceOn||state.mode==="idle") return;
  const row=state.candidate;
  if(!row||row.hidden||row.sep>8) return;
  const name=peakName(row.p);
  const now=Date.now();
  if(name===state.lastSpoken&&now-state.lastSpokenAt<30000) return;
  clearTimeout(state.speakTimer);
  state.speakTimer=setTimeout(()=>{
    if(!state.voiceOn) return;
    const cur=state.candidate;
    if(!cur||peakName(cur.p)!==name||cur.sep>8) return;
    if(!("speechSynthesis" in window)) return;
    const u=new SpeechSynthesisUtterance(name);
    u.lang=state.lang==="zh"?"zh-HK":"en-GB";
    u.rate=0.95;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    state.lastSpoken=name;
    state.lastSpokenAt=Date.now();
  },1200);
}

/* ---------- Modes & permissions ---------- */
function setFeedback(msg){ $("feedback").textContent=msg||""; }
function setMode(mode){
  state.mode=mode;
  stage.dataset.mode=mode;
  if(mode!=="live") setFrozen(false);
  $("snapshotBtn").classList.toggle("hidden",mode==="idle");
  $("freezeBtn").classList.toggle("hidden",mode!=="live");
  $("manualCtl").classList.toggle("hidden",mode==="idle"||mode==="live");
  $("statusText").textContent=
    mode==="live"?t().statusLive:mode==="manual"?t().statusManual:
    mode==="photo"?t().statusPhoto:t().statusIdle;
  updateSkylineNote();
  if(mode!=="idle"){ render(); scheduleSkyline(); }
  else{
    $("candidateCard").classList.add("hidden");
    $("listCard").classList.add("hidden");
    $("guideBar").classList.remove("on");
    $("sunLayer").innerHTML="";
    drawSkylineOverlay();
  }
}
function renderPerms(){
  const row=$("permRow"); row.innerHTML="";
  const items=[
    ["camera",t().permCamera,requestCamera],
    ["location",t().permLocation,requestLocation],
    ["compass",t().permCompass,requestCompass],
  ];
  for(const [key,label,fn] of items){
    const st=state.perm[key];
    const span=document.createElement("span"); span.className="perm";
    const name=document.createElement("span"); name.textContent=label;
    const status=document.createElement("span");
    status.className="st "+(st==="ok"?"ok":st==="denied"||st==="unavailable"?"bad":"wait");
    status.textContent={wait:t().permWait,asking:t().permAsking,ok:t().permOk,
      denied:t().permDenied,unavailable:t().permUnavailable,nodata:t().permNoData}[st]||st;
    span.append(name,status);
    if(st==="denied"||st==="unavailable"||st==="nodata"){
      const btn=document.createElement("button"); btn.textContent=t().retry;
      btn.addEventListener("click",()=>{ fn(); });
      span.appendChild(btn);
    }
    row.appendChild(span);
  }
}
function setupZoom(stream){
  const track=stream&&stream.getVideoTracks&&stream.getVideoTracks()[0];
  const slider=$("zoomSlider");
  state.zoom=1; state.zoomSupported=false; state.zoomMax=1;
  let caps=null;
  try{ caps=track&&track.getCapabilities?track.getCapabilities():null; }catch(e){}
  if(track&&caps&&caps.zoom&&caps.zoom.max>1){
    state.zoomSupported=true;
    state.zoomMax=Math.min(caps.zoom.max,10);
    slider.disabled=false;
    slider.min=caps.zoom.min||1;
    slider.max=state.zoomMax;
    slider.step=caps.zoom.step||0.1;
    slider.value=1;
    $("zoomNote").textContent="";
  }else{
    slider.disabled=true; slider.value=1;
    $("zoomNote").textContent=state.perm.camera==="ok"?t().zoomUnsupported:t().zoomWait;
  }
  $("zoomVal").textContent=state.zoom.toFixed(1)+"×";
}
async function requestCamera(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    state.perm.camera="unavailable"; renderPerms(); setFeedback(t().camFail); return false;
  }
  state.perm.camera="asking"; renderPerms();
  try{
    const stream=await navigator.mediaDevices.getUserMedia({
      video:{facingMode:{ideal:"environment"}},audio:false});
    state.stream=stream;
    const video=$("video");
    video.srcObject=stream;
    await video.play().catch(()=>{});
    state.perm.camera="ok"; renderPerms();
    setupZoom(stream);
    if(state.mode!=="live") setMode("live");
    return true;
  }catch(e){
    state.perm.camera="denied"; renderPerms(); setFeedback(t().camFail);
    setupZoom(null);
    return false;
  }
}
function requestLocation(){
  if(!navigator.geolocation){
    state.perm.location="unavailable"; renderPerms(); setFeedback(t().locFail); return;
  }
  state.perm.location="asking"; renderPerms();
  if(state.watchId!=null) navigator.geolocation.clearWatch(state.watchId);
  state.watchId=navigator.geolocation.watchPosition(
    pos=>{
      const prev=state.pos;
      state.pos={lat:pos.coords.latitude,lon:pos.coords.longitude,
        alt:pos.coords.altitude,acc:pos.coords.accuracy,source:"gps"};
      if(state.perm.location!=="ok"){ state.perm.location="ok"; renderPerms(); }
      if(state.mode!=="idle"&&!state.frozen) render();
      if(!prev||haversineKm(prev.lat,prev.lon,state.pos.lat,state.pos.lon)>0.3)
        scheduleSkyline();
    },
    err=>{
      state.perm.location=err.code===1?"denied":"nodata";
      renderPerms(); setFeedback(t().locFail);
    },
    {enableHighAccuracy:true,maximumAge:5000,timeout:20000});
}
let orientationBound=false;
function onOrientation(e){
  let heading=null;
  if(typeof e.webkitCompassHeading==="number"&&!Number.isNaN(e.webkitCompassHeading)){
    heading=e.webkitCompassHeading;
    state.compassAcc=(typeof e.webkitCompassAccuracy==="number")?e.webkitCompassAccuracy:null;
  }else if(e.alpha!=null){
    heading=norm360(360-e.alpha);
    state.compassAcc=null;
  }
  if(heading==null) return;
  const angle=(screen.orientation&&typeof screen.orientation.angle==="number")
    ?screen.orientation.angle:(window.orientation||0);
  heading=norm360(heading+angle);
  if(state.mode==="live"&&!state.frozen){
    if(!state.compassSeen){ state.heading=heading; state.compassSeen=true; }
    else{
      const d=angDiff(heading,state.heading);
      state.heading=norm360(state.heading+d*0.25);
    }
    let pitch=null;
    if(Math.abs(angle)===90&&e.gamma!=null) pitch=(angle>0?e.gamma:-e.gamma);
    else if(e.beta!=null) pitch=e.beta-90;
    if(pitch!=null&&pitch>-80&&pitch<80)
      state.pitch=state.pitch+(pitch-state.pitch)*0.25;
    render();
    if(state.skylineOn&&state.skyline
       &&Math.abs(angDiff(effectiveHeading(),state.skyline.centre))>40)
      scheduleSkyline();
  }
  if(state.perm.compass!=="ok"){ state.perm.compass="ok"; renderPerms(); }
}
async function requestCompass(){
  const DOE=window.DeviceOrientationEvent;
  if(!DOE){ state.perm.compass="unavailable"; renderPerms(); return false; }
  if(typeof DOE.requestPermission==="function"){
    state.perm.compass="asking"; renderPerms();
    try{
      const res=await DOE.requestPermission();
      if(res!=="granted"){ state.perm.compass="denied"; renderPerms(); return false; }
    }catch(e){ state.perm.compass="denied"; renderPerms(); return false; }
  }
  if(!orientationBound){
    window.addEventListener("deviceorientation",onOrientation,true);
    orientationBound=true;
  }
  if(state.perm.compass!=="ok"){ state.perm.compass="nodata"; renderPerms(); }
  return true;
}
$("startBtn").addEventListener("click",async()=>{
  setFeedback("");
  setFrozen(false);
  await requestCompass();
  const camOk=await requestCamera();
  requestLocation();
  if(!camOk&&state.mode==="idle"){ state.pitch=10; setMode("manual"); }
  if(state.mode==="live") setMode("live");
});
$("manualBtn").addEventListener("click",()=>{
  const pr=PRESETS[state.presetIdx];
  if(!state.pos) state.heading=pr.heading;
  setMode("manual"); syncHeadingSlider(); render();
});
$("useLocBtn").addEventListener("click",()=>{
  requestLocation();
  setFeedback(t().locOk);
});

/* ---------- Freeze frame ---------- */
function setFrozen(on){
  if(on&&state.mode!=="live") return;
  state.frozen=on;
  const cv=$("freezeCanvas");
  if(on){
    const video=$("video");
    if(video.videoWidth){
      cv.width=video.videoWidth; cv.height=video.videoHeight;
      cv.getContext("2d").drawImage(video,0,0);
    }
    cv.classList.add("on");
  }else{
    cv.classList.remove("on");
  }
  $("freezeBtn").textContent=on?t().unfreeze:t().freeze;
  $("freezeBtn").setAttribute("aria-pressed",String(on));
  if(state.mode!=="idle") render();
}
$("freezeBtn").addEventListener("click",()=>setFrozen(!state.frozen));

/* ---------- Controls ---------- */
function syncHeadingSlider(){
  $("headingSlider").value=Math.round(norm360(state.heading));
  $("headingVal").textContent=Math.round(effectiveHeading())+"° "+compassPoint(effectiveHeading());
}
$("headingSlider").addEventListener("input",e=>{
  state.heading=Number(e.target.value);
  syncHeadingSlider(); render();
  if(state.skylineOn&&state.skyline
     &&Math.abs(angDiff(effectiveHeading(),state.skyline.centre))>40)
    scheduleSkyline();
});
let dragX=null,dragHeading=0;
stage.addEventListener("pointerdown",e=>{
  if(state.mode!=="manual"&&state.mode!=="photo") return;
  if(e.target.closest("button")) return;
  dragX=e.clientX; dragHeading=state.heading;
});
stage.addEventListener("pointermove",e=>{
  if(dragX==null) return;
  const w=stage.getBoundingClientRect().width;
  state.heading=norm360(dragHeading-(e.clientX-dragX)/w*effFov());
  syncHeadingSlider(); render();
});
["pointerup","pointercancel"].forEach(ev=>stage.addEventListener(ev,()=>{
  if(dragX!=null&&state.skylineOn) scheduleSkyline();
  dragX=null;
}));
$("presetSel").addEventListener("change",e=>{
  state.presetIdx=Number(e.target.value);
  state.pos=null;
  state.heading=PRESETS[state.presetIdx].heading;
  state.skyline=null; state.skylineKey="";
  syncHeadingSlider(); render(); scheduleSkyline();
});
$("rangeSeg").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-range]"); if(!btn) return;
  state.rangeKm=Number(btn.dataset.range);
  [...$("rangeSeg").children].forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
  saveSettings(); render(); scheduleSkyline();
});
$("fovSlider").addEventListener("input",e=>{
  state.fov=Number(e.target.value);
  $("fovVal").textContent=state.fov+"°";
  saveSettings(); render();
});
$("zoomSlider").addEventListener("input",async e=>{
  state.zoom=Number(e.target.value);
  $("zoomVal").textContent=state.zoom.toFixed(1)+"×";
  const track=state.stream&&state.stream.getVideoTracks()[0];
  if(track&&state.zoomSupported){
    try{ await track.applyConstraints({advanced:[{zoom:state.zoom}]}); }
    catch(err){ /* keep projection zoom; note stays honest via capability check */ }
  }
  render();
});
function setOffset(v){
  state.offset=Math.max(-45,Math.min(45,v));
  $("offsetVal").textContent=(state.offset>0?"+":"")+state.offset+"°";
  saveSettings();
  syncHeadingSlider();
  if(state.mode!=="idle") render();
}
$("offsetMinus").addEventListener("click",()=>setOffset(state.offset-1));
$("offsetPlus").addEventListener("click",()=>setOffset(state.offset+1));
$("offsetReset").addEventListener("click",()=>setOffset(0));
$("detailClose").addEventListener("click",()=>$("detailCard").classList.add("hidden"));
$("famousBtn").addEventListener("click",()=>{
  state.famousOnly=!state.famousOnly;
  $("famousBtn").setAttribute("aria-pressed",String(state.famousOnly));
  saveSettings(); render();
});
$("minHeightSeg").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-mh]"); if(!btn) return;
  state.minHeight=Number(btn.dataset.mh);
  [...$("minHeightSeg").children].forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
  saveSettings(); render();
});
$("skylineBtn").addEventListener("click",()=>{
  state.skylineOn=!state.skylineOn;
  $("skylineBtn").setAttribute("aria-pressed",String(state.skylineOn));
  saveSettings();
  if(state.skylineOn){ state.skylineState=state.skyline?"ok":"loading"; scheduleSkyline(); }
  else{ skylineSeq++; state.skylineState="off"; }
  updateSkylineNote(); drawSkylineOverlay();
});
$("sunBtn").addEventListener("click",()=>{
  state.sunOn=!state.sunOn;
  $("sunBtn").setAttribute("aria-pressed",String(state.sunOn));
  saveSettings(); renderSun();
});
$("voiceBtn").addEventListener("click",()=>{
  state.voiceOn=!state.voiceOn;
  $("voiceBtn").setAttribute("aria-pressed",String(state.voiceOn));
  saveSettings();
  if(!state.voiceOn){
    clearTimeout(state.speakTimer);
    if("speechSynthesis" in window) speechSynthesis.cancel();
  }else{
    state.lastSpoken=""; render();
  }
});

/* ---------- Photo mode (EXIF GPS + direction, on-device only) ---------- */
function parseExif(buf){
  const v=new DataView(buf);
  if(v.getUint16(0)!==0xFFD8) return null;
  let off=2;
  while(off+4<=v.byteLength){
    const marker=v.getUint16(off);
    if(marker===0xFFE1){
      const len=v.getUint16(off+2);
      if(v.getUint32(off+4)===0x45786966) return parseTiff(v,off+10);
      off+=2+len;
    }else if((marker&0xFF00)===0xFF00&&marker!==0xFFD8){
      off+=2+v.getUint16(off+2);
    }else break;
  }
  return null;
}
function parseTiff(v,base){
  const le=v.getUint16(base)===0x4949;
  const u16=o=>v.getUint16(base+o,le), u32=o=>v.getUint32(base+o,le);
  const typeSize={1:1,2:1,3:2,4:4,5:8,7:1,9:4,10:8};
  function readIFD(off){
    const entries={}, n=u16(off);
    for(let i=0;i<n;i++){
      const e=off+2+i*12, tag=u16(e), type=u16(e+2), count=u32(e+4);
      const size=(typeSize[type]||1)*count;
      const valOff=size<=4?e+8:u32(e+8);
      entries[tag]={type,count,valOff};
    }
    return entries;
  }
  function rational(o){ const d=u32(o+4); return d?u32(o)/d:0; }
  function values(ent){
    if(!ent) return null;
    const out=[];
    for(let i=0;i<ent.count;i++){
      if(ent.type===5) out.push(rational(ent.valOff+i*8));
      else if(ent.type===3) out.push(u16(ent.valOff+i*2));
      else if(ent.type===4) out.push(u32(ent.valOff+i*4));
      else if(ent.type===2) out.push(String.fromCharCode(v.getUint8(base+ent.valOff+i)));
      else out.push(v.getUint8(base+ent.valOff+i));
    }
    return out;
  }
  const ifd0=readIFD(u32(4));
  const gpsPtr=values(ifd0[0x8825]);
  if(!gpsPtr) return {};
  const gps=readIFD(gpsPtr[0]);
  const latRef=(values(gps[1])||[]).join(""), lonRef=(values(gps[3])||[]).join("");
  const latV=values(gps[2]), lonV=values(gps[4]);
  const dirV=values(gps[17]), altV=values(gps[6]);
  const out={};
  if(latV&&lonV){
    out.lat=(latV[0]+latV[1]/60+latV[2]/3600)*(latRef.startsWith("S")?-1:1);
    out.lon=(lonV[0]+lonV[1]/60+lonV[2]/3600)*(lonRef.startsWith("W")?-1:1);
  }
  if(dirV) out.direction=dirV[0];
  if(altV) out.alt=altV[0];
  return out;
}
$("photoInput").addEventListener("change",async e=>{
  const file=e.target.files&&e.target.files[0];
  if(!file) return;
  try{
    const buf=await file.arrayBuffer();
    const exif=parseExif(buf);
    if(state.photoUrl) URL.revokeObjectURL(state.photoUrl);
    state.photoUrl=URL.createObjectURL(file);
    $("photoImg").src=state.photoUrl;
    const msgs=[];
    if(exif&&exif.lat!=null){
      state.pos={lat:exif.lat,lon:exif.lon,alt:exif.alt!=null?exif.alt:null,acc:null,source:"photo"};
      state.skyline=null; state.skylineKey="";
    }else{ state.pos=null; msgs.push(t().photoNoGps); }
    if(exif&&exif.direction!=null) state.heading=norm360(exif.direction);
    else msgs.push(t().photoNoDir);
    state.pitch=0;
    setMode("photo"); syncHeadingSlider(); render(); scheduleSkyline();
    setFeedback(msgs.length?msgs.join(" "):t().photoOk);
  }catch(err){ setFeedback(t().photoFail); }
  e.target.value="";
});

/* ---------- Snapshot ---------- */
$("snapshotBtn").addEventListener("click",async()=>{
  try{
    const rect=stage.getBoundingClientRect();
    const scale=1080/rect.width;
    const cv=document.createElement("canvas");
    cv.width=1080; cv.height=Math.round(rect.height*scale);
    const ctx=cv.getContext("2d");
    ctx.fillStyle="#0b1418"; ctx.fillRect(0,0,cv.width,cv.height);
    const drawCover=src=>{
      const sw=src.videoWidth||src.naturalWidth||src.width;
      const sh=src.videoHeight||src.naturalHeight||src.height;
      if(!sw||!sh) return;
      const s=Math.max(cv.width/sw,cv.height/sh);
      ctx.drawImage(src,(cv.width-sw*s)/2,(cv.height-sh*s)/2,sw*s,sh*s);
    };
    if(state.mode==="live") drawCover(state.frozen?$("freezeCanvas"):$("video"));
    else if(state.mode==="manual") ctx.drawImage($("sky"),0,0,cv.width,cv.height);
    else if(state.mode==="photo") drawCover($("photoImg"));
    if(state.skylineOn&&state.skyline){
      const head=effectiveHeading();
      ctx.beginPath();
      let started=false;
      for(const pt of state.skyline.profile){
        const rel=angDiff(pt.bearing,head);
        if(Math.abs(rel)>effFov()/2+3){ started=false; continue; }
        const {x,y}=projectRel(rel,pt.elev);
        const px=x*cv.width, py=y*cv.height;
        if(!started){ ctx.moveTo(px,py); started=true; }
        else ctx.lineTo(px,py);
      }
      ctx.strokeStyle="rgba(255,122,26,0.95)"; ctx.lineWidth=4; ctx.stroke();
    }
    ctx.textAlign="center";
    /* labelPool is nearest-first; draw farthest first so nearer labels
       end up on top in the snapshot too. */
    for(const slot of [...labelPool].reverse()){
      if(!slot.lab._row||slot.lab.style.display==="none") continue;
      const row=slot.lab._row, {x,y}=project(row);
      const px=x*cv.width, py=y*cv.height;
      ctx.strokeStyle="rgba(255,179,64,0.95)"; ctx.lineWidth=3;
      ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px,py-34); ctx.stroke();
      ctx.fillStyle="#ffb340";
      ctx.beginPath(); ctx.arc(px,py,7,0,Math.PI*2); ctx.fill();
      const name=peakName(row.p), sub=row.p[2]+"m · "+fmtDist(row.distKm);
      ctx.font="bold 34px sans-serif";
      const w=Math.max(ctx.measureText(name).width,ctx.measureText(sub).width)+28;
      const lx=Math.min(Math.max(px,w/2+6),cv.width-w/2-6);
      ctx.fillStyle="rgba(8,20,26,0.82)";
      ctx.beginPath(); ctx.roundRect(lx-w/2,py-118,w,82,14); ctx.fill();
      ctx.strokeStyle="rgba(255,179,64,0.9)"; ctx.lineWidth=2; ctx.stroke();
      ctx.fillStyle="#fff"; ctx.fillText(name,lx,py-76);
      ctx.font="26px sans-serif"; ctx.fillStyle="#ffd9a0"; ctx.fillText(sub,lx,py-44);
    }
    ctx.strokeStyle="rgba(255,255,255,0.9)"; ctx.lineWidth=3;
    const cx=cv.width/2, cy=cv.height/2;
    ctx.beginPath();
    ctx.moveTo(cx-42,cy);ctx.lineTo(cx-14,cy);ctx.moveTo(cx+14,cy);ctx.lineTo(cx+42,cy);
    ctx.moveTo(cx,cy-42);ctx.lineTo(cx,cy-14);ctx.moveTo(cx,cy+14);ctx.lineTo(cx,cy+42);
    ctx.stroke();
    const head=effectiveHeading();
    const cap=(state.candidate?peakName(state.candidate.p)+" · ":"")
      +t().hudHeading+" "+Math.round(head)+"° "+compassPoint(head)
      +" · "+new Date().toLocaleString(state.lang==="zh"?"zh-HK":"en-GB");
    ctx.fillStyle="rgba(8,20,26,0.85)"; ctx.fillRect(0,cv.height-64,cv.width,64);
    ctx.fillStyle="#fff"; ctx.font="30px sans-serif";
    ctx.fillText(cap,cv.width/2,cv.height-22);
    const blob=await new Promise(res=>cv.toBlob(res,"image/jpeg",0.92));
    if(!blob) throw new Error("no blob");
    const file=new File([blob],"hk-peak-"+Date.now()+".jpg",{type:"image/jpeg"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title:cap});
      setFeedback(t().snapSaved);
    }else{
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob); a.download=file.name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      setFeedback(t().snapDownloaded);
    }
  }catch(err){
    if(err&&err.name==="AbortError") setFeedback(t().snapSaved);
    else setFeedback(t().snapFail);
  }
});

/* ---------- Language / font size / help / init ---------- */
function applyLang(){
  document.documentElement.lang=state.lang==="zh"?"zh-Hant":"en";
  document.title=state.lang==="zh"?"香港山峰辨認":"Hong Kong Peak Identifier";
  $("langZh").setAttribute("aria-pressed",String(state.lang==="zh"));
  $("langEn").setAttribute("aria-pressed",String(state.lang==="en"));
  $("helpBtn").textContent=t().help;
  $("idleBig").textContent=t().idleBig;
  $("idleSub").textContent=t().idleSub;
  $("startBtn").textContent=t().start;
  $("manualBtn").textContent=t().manual;
  $("photoLabel").textContent=t().photo;
  $("snapshotBtn").textContent=t().snapshot;
  $("freezeBtn").textContent=state.frozen?t().unfreeze:t().freeze;
  $("presetLabel").textContent=t().preset;
  $("useLocBtn").textContent=t().useLoc;
  $("headingLabel").textContent=t().heading;
  $("rangeLabel").textContent=t().range;
  $("fovLabel").textContent=t().fov;
  $("fovVal").textContent=state.fov+"°";
  $("zoomLabel").textContent=t().zoom;
  $("zoomVal").textContent=state.zoom.toFixed(1)+"×";
  if(!state.zoomSupported)
    $("zoomNote").textContent=state.perm.camera==="ok"?t().zoomUnsupported:t().zoomWait;
  $("offsetLabel").textContent=t().offset;
  $("offsetReset").textContent=t().offsetReset;
  $("offsetNote").textContent=t().offsetNote;
  $("searchTitle").textContent=t().searchTitle;
  $("searchInput").placeholder=t().searchPlaceholder;
  $("searchNote").textContent=t().searchNote;
  $("filterLabel").textContent=t().filter;
  $("famousBtn").textContent=t().famousOnly;
  $("famousBtn").setAttribute("aria-pressed",String(state.famousOnly));
  $("minHeightLabel").textContent=t().minHeight;
  [...$("minHeightSeg").children].forEach(b=>{
    if(b.dataset.mh==="0") b.textContent=t().minHeightAll;
    b.setAttribute("aria-pressed",String(Number(b.dataset.mh)===state.minHeight));
  });
  $("filterNote").textContent=t().filterNote;
  $("viewTitle").textContent=t().viewTitle;
  $("skylineBtn").textContent=t().skyline;
  $("skylineBtn").setAttribute("aria-pressed",String(state.skylineOn));
  $("sunBtn").textContent=t().sun;
  $("sunBtn").setAttribute("aria-pressed",String(state.sunOn));
  $("voiceBtn").textContent=t().voice;
  $("voiceBtn").setAttribute("aria-pressed",String(state.voiceOn));
  $("statusLabel").textContent=t().status;
  $("privacyNote").textContent=t().privacy+" "+t().settingsNote;
  $("dataNote").textContent=t().dataNote;
  const sel=$("presetSel"), cur=sel.value;
  sel.innerHTML=PRESETS.map((p,i)=>'<option value="'+i+'"></option>').join("");
  [...sel.options].forEach((o,i)=>{ o.textContent=state.lang==="zh"?PRESETS[i].zh:PRESETS[i].en; });
  sel.value=cur||String(state.presetIdx);
  $("helpBody").innerHTML="<h2>"+t().helpTitle+"</h2>"+t().helpBody;
  $("helpClose").textContent=t().close;
  renderPerms(); renderWeather(); renderPano(); updateSkylineNote(); renderSearch();
  setOffset(state.offset); syncHeadingSlider();
  setMode(state.mode);
  if(state.detailPeak&&!$("detailCard").classList.contains("hidden"))
    showDetail(state.detailPeak);
}
$("langZh").addEventListener("click",()=>{
  state.lang="zh"; saveSettings(); applyLang();
  if(state.weatherState==="ok") fetchWeather();
});
$("langEn").addEventListener("click",()=>{
  state.lang="en"; saveSettings(); applyLang();
  if(state.weatherState==="ok") fetchWeather();
});
$("fontSeg").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-fs]"); if(!btn) return;
  state.fs=btn.dataset.fs;
  document.documentElement.className="fs-"+state.fs;
  [...$("fontSeg").children].forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
  saveSettings(); render();
});
$("helpBtn").addEventListener("click",()=>$("helpDialog").showModal());
window.addEventListener("resize",()=>render());
loadSettings();
document.documentElement.className="fs-"+state.fs;
[...$("fontSeg").children].forEach(b=>
  b.setAttribute("aria-pressed",String(b.dataset.fs===state.fs)));
$("fovSlider").value=state.fov;
[...$("rangeSeg").children].forEach(b=>
  b.setAttribute("aria-pressed",String(Number(b.dataset.range)===state.rangeKm)));
applyLang();
fetchWeather();
if("serviceWorker" in navigator&&document.querySelector('link[rel="manifest"]')){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}
