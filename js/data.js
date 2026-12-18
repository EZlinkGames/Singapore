// ===== SINGAPORE : static game data =====
const ITEMS = {
  rice:{n:'Jasmine rice (serving)',i:'🍚'}, egg:{n:'Egg',i:'🥚'}, chicken:{n:'Chicken thigh',i:'🍗'},
  bread:{n:'Bread slices',i:'🍞',eat:{h:7}}, kaya:{n:'Kaya (scoop)',i:'🫙'}, veg:{n:'Kangkong / bok choy',i:'🥬'},
  tofu:{n:'Tau kwa (tofu)',i:'🧈'}, noodles:{n:'Instant noodles',i:'🍜'}, milo:{n:'Milo sachet',i:'🥤',eat:{h:4,e:10,m:3}},
  banana:{n:'Banana',i:'🍌',eat:{h:11,e:2}}, paste:{n:'Laksa paste',i:'🥫'}, ynoodle:{n:'Yellow noodles',i:'🍝'},
  prawn:{n:'Prawns',i:'🦐'}, chilli:{n:'Chilli sauce',i:'🌶️'}, curry:{n:'Curry puff',i:'🥟',eat:{h:12,m:2}},
  // cooked dishes
  d_kaya:{n:'Kaya toast',i:'🥪',eat:{h:18,e:4,m:3}}, d_eggs:{n:'Soft-boiled eggs',i:'🍳',eat:{h:14,e:3}},
  d_fried:{n:'Egg fried rice',i:'🍛',eat:{h:34,e:5,m:2}}, d_chix:{n:'Hainanese chicken rice',i:'🍱',eat:{h:55,e:10,m:8}},
  d_mee:{n:'Maggi mee with egg',i:'🍜',eat:{h:30,e:3,m:3}}, d_kang:{n:'Sambal kangkong rice',i:'🥗',eat:{h:38,e:6,m:4}},
  d_soup:{n:'Tofu bok choy soup',i:'🍲',eat:{h:26,e:8,m:3}}, d_laksa:{n:'Homemade laksa',i:'🥘',eat:{h:62,e:10,m:12}},
};
// FairPrice catalogue (2026-ish SGD prices)
const GROCERY = [
  {id:'g_rice',n:'Thai Hom Mali Rice 5kg',p:13.50,give:{rice:20}},
  {id:'g_egg',n:'Fresh Eggs (10 pcs)',p:3.95,give:{egg:10}},
  {id:'g_chix',n:'Chicken Thigh 500g',p:5.20,give:{chicken:2}},
  {id:'g_bread',n:'Wholemeal Bread 400g',p:2.85,give:{bread:6}},
  {id:'g_kaya',n:'Pandan Kaya 400g',p:3.60,give:{kaya:8}},
  {id:'g_veg',n:'Kangkong 250g',p:1.50,give:{veg:2}},
  {id:'g_bok',n:'Baby Bok Choy 300g',p:1.80,give:{veg:2}},
  {id:'g_tofu',n:'Tau Kwa (2 pcs)',p:1.20,give:{tofu:2}},
  {id:'g_mee',n:'Curry Instant Noodles 5-pack',p:4.20,give:{noodles:5}},
  {id:'g_milo',n:'Milo 3-in-1 (18 sachets)',p:8.90,give:{milo:18}},
  {id:'g_banana',n:'Bananas (bunch of 5)',p:2.50,give:{banana:5}},
  {id:'g_paste',n:'Laksa Paste 200g',p:3.20,give:{paste:3}},
  {id:'g_yn',n:'Yellow Noodles 500g',p:1.60,give:{ynoodle:3}},
  {id:'g_prawn',n:'Frozen Prawns 300g',p:7.50,give:{prawn:3}},
  {id:'g_chilli',n:'Chilli Sauce 340g',p:2.40,give:{chilli:10}},
];
const RECIPES = [
  {id:'d_kaya',need:{bread:1,kaya:1},min:10},
  {id:'d_eggs',need:{egg:2},min:10},
  {id:'d_mee',need:{noodles:1,egg:1},min:10},
  {id:'d_fried',need:{rice:1,egg:1},min:20},
  {id:'d_kang',need:{rice:1,veg:1,chilli:1},min:20},
  {id:'d_soup',need:{tofu:1,veg:1},min:25},
  {id:'d_chix',need:{rice:1,chicken:1,chilli:1},min:45},
  {id:'d_laksa',need:{paste:1,ynoodle:1,prawn:1,tofu:1},min:40},
];
// Hawker menus: [name, price, hunger, mood]
const HAWKER = {
  kopitiam:[['Kaya toast set + kopi',4.80,22,6],['Nasi lemak',4.00,40,6],['Fishball noodles (dry)',4.50,38,5],['Kopi O',1.40,2,4],['Teh C',1.60,2,4],['Curry puff (takeaway)',1.80,0,0,'curry']],
  maxwell:[['Hainanese chicken rice',5.50,52,10],['Fish soup with rice',6.00,45,7],['Char kway teow',5.00,48,8],['Popiah (2 rolls)',4.00,26,5],['Sugarcane juice',2.00,3,5]],
  laupasat:[['Hokkien prawn mee',6.50,48,9],['Carrot cake (black)',4.50,36,6],['Wanton mee',5.50,42,7],['Nasi padang (2 dishes)',7.00,52,8],['Rojak',5.00,24,6],['Bandung',2.20,3,4],['Chendol',3.00,10,7],['Teh tarik',1.80,3,5]],
  satay:[['Chicken satay (10 sticks)',8.00,34,10],['Mutton satay (10 sticks)',9.00,36,11],['Beef satay (10 sticks)',9.00,36,11],['Satay set for 2 (30 sticks + ketupat)',26.00,70,18],['BBQ chicken wings (2)',4.00,22,6],['Tiger beer (large)',9.00,2,9]],
  glam:[['Mutton murtabak',8.00,58,10],['Nasi biryani',7.50,55,9],['Roti prata (2) + curry',3.20,28,6],['Teh tarik',1.80,3,6]],
  bugis:[['Ice kacang',3.50,12,8],['Chicken wings (2)',4.00,25,6],['Fresh coconut',3.50,6,6]],
};
// Mall goods
const MALL = {
  ion:[{id:'office',n:'Smart office wear (shirt + slacks)',p:89,desc:'Required for office jobs'},
       {id:'shoes',n:'Running shoes',p:129,desc:'+15% walking speed'},
       {id:'umbrella',n:'Foldable umbrella',p:14.90,desc:'No mood loss in rain'}],
  bugisj:[{id:'umbrella',n:'Foldable umbrella',p:12.90,desc:'No mood loss in rain'},
          {id:'fan',n:'Standing fan for your room',p:39,desc:'+10% sleep recovery'},
          {id:'bike',n:'Foldable e-scooter? (banned on paths!)',p:0,desc:'Not sold. PMDs are banned on footpaths in SG.',disabled:true}],
};
// Jobs  wage = SGD / hour
const JOBS = {
  kopi:{n:'Drinks Stall Assistant',at:'Toa Payoh Kopitiam',wage:9.00,start:6.5,len:5,exp:0,e:28,h:22},
  cashier:{n:'FairPrice Cashier',at:'FairPrice Toa Payoh Hub',wage:10.50,start:8,len:6,exp:0,e:30,h:26},
  hawker:{n:'Hawker Stall Assistant',at:'Maxwell Food Centre',wage:9.50,start:7,len:6,exp:0,e:34,h:20},
  satay:{n:'Satay Stall Helper',at:'Boon Tat Street · Lau Pa Sat',wage:10.50,start:18.5,len:5,exp:0,e:30,h:18},
  garden:{n:'Horticulture Assistant',at:'Gardens by the Bay',wage:13.00,start:8,len:6,exp:3,e:38,h:30},
  hotel:{n:'Hotel Housekeeping',at:'Marina Bay Sands',wage:12.80,start:9,len:7,exp:3,e:40,h:30},
  office:{n:'Office Admin Assistant',at:'Marina Bay Financial Centre',wage:17.50,start:9,len:8,exp:6,e:30,h:32,req:'office'},
  guide:{n:'Heritage Tour Guide',at:'National Gallery Singapore',wage:22.00,start:10,len:5,exp:12,e:30,h:24,req:'office'},
};
// MRT network (real line colours)
const LINES = {
  NS:{n:'North South Line',c:'#d42e12',st:['TPY','ORC','SOM','DBG','CTH','RFP','MRB','MSP']},
  EW:{n:'East West Line',c:'#009645',st:['OTP','TPG','RFP','CTH','BGS','LVR']},
  NE:{n:'North East Line',c:'#9900aa',st:['OTP','CNT','CQY','DBG']},
  CC:{n:'Circle Line',c:'#fa9e0d',st:['DBG','BBS','EPN','PMN','NCH']},
  CE:{n:'Circle Line Extension',c:'#fa9e0d',st:['PMN','BFT','MRB']},
  DT:{n:'Downtown Line',c:'#005ec4',st:['CNT','TLA','DTN','BFT','PMN','BGS']},
  TE:{n:'Thomson-East Coast Line',c:'#9d5b25',st:['ORC','OTP','MXW','STW','MRB','GBB']},
};
const STATIONS = {
  TPY:{n:'Toa Payoh',code:'NS19'}, ORC:{n:'Orchard',code:'NS22 · TE14'}, SOM:{n:'Somerset',code:'NS23'},
  DBG:{n:'Dhoby Ghaut',code:'NS24 · NE6 · CC1'}, CTH:{n:'City Hall',code:'NS25 · EW13'}, RFP:{n:'Raffles Place',code:'NS26 · EW14'},
  MRB:{n:'Marina Bay',code:'NS27 · CE2 · TE20'}, MSP:{n:'Marina South Pier',code:'NS28'},
  OTP:{n:'Outram Park',code:'EW16 · NE3 · TE17'}, TPG:{n:'Tanjong Pagar',code:'EW15'}, BGS:{n:'Bugis',code:'EW12 · DT14'}, LVR:{n:'Lavender',code:'EW11'},
  CNT:{n:'Chinatown',code:'NE4 · DT19'}, CQY:{n:'Clarke Quay',code:'NE5'},
  BBS:{n:'Bras Basah',code:'CC2'}, EPN:{n:'Esplanade',code:'CC3'}, PMN:{n:'Promenade',code:'CC4 · DT15'}, NCH:{n:'Nicoll Highway',code:'CC5'},
  BFT:{n:'Bayfront',code:'CE1 · DT16'}, DTN:{n:'Downtown',code:'DT17'}, TLA:{n:'Telok Ayer',code:'DT18'},
  MXW:{n:'Maxwell',code:'TE18'}, STW:{n:'Shenton Way',code:'TE19'}, GBB:{n:'Gardens by the Bay',code:'TE22'},
};
const SINGLISH = [
  'Eh, you makan already or not?','Wah, so hot today ah. Confirm rain later.','Got chope seat with tissue packet, don\'t sit there hor.',
  'Rent so expensive now, siao liao.','Shiok! Just ate chicken rice.','You new here ah? Toa Payoh very nice one.',
  'MRT later peak hour, packed like sardines lor.','Don\'t anyhow jaywalk, kena fine you know.','Steady lah bro!',
  'Aiyo, my EZ-Link card no value again.','Hawker centre best place to eat, cheap and good.','Later go Orchard window shop, can?',
  'Durian season coming, cannot tahan the smell.','Work hard, save money, one day can buy BTO.','Chewing gum? Cannot buy here one lah.',
];
const WEEKDAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const RENT = 320, UTIL = 32; // weekly room rent + SP utilities
const GOAL = 15000; // BTO downpayment savings goal
