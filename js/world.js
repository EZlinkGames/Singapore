// ===== SINGAPORE : world map, buildings, collision =====
const T = 32, MW = 180, MH = 132;
const G = {GRASS:0,ROAD:1,WALK:2,WATER:3,PLAZA:4,BRIDGE:5,DECK:6,PATH:7,COURT:8};
const ground = new Uint8Array(MW*MH);
const solid = new Uint8Array(MW*MH);
const buildings = [], props = [], roads = [];
let _seed = 20260101;
function rnd(){ _seed = (_seed*1664525+1013904223)>>>0; return _seed/4294967296; }
function hash(x,y){ let h = (x*374761393 + y*668265263)>>>0; h = (h^(h>>13))*1274126177>>>0; return ((h^(h>>16))>>>0)/4294967296; }
const gi = (x,y)=>y*MW+x;
function paint(t,x,y,w,h,onlyOn){ for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){ if(i<0||j<0||i>=MW||j>=MH)continue; const k=gi(i,j); if(onlyOn!==undefined && !onlyOn.includes(ground[k]))continue; ground[k]=t; } }
function road(x,y,w,h){ // with sidewalks; water underneath becomes bridge
  roads.push({x,y,w,h,horiz:w>h});
  paint(G.WALK,x-1,y-1,w+2,h+2,[G.GRASS,G.PLAZA,G.COURT,G.PATH]);
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){ if(i<0||j<0||i>=MW||j>=MH)continue; const k=gi(i,j); ground[k] = (ground[k]===G.WATER||ground[k]===G.BRIDGE)?G.BRIDGE:G.ROAD; }
}
function B(kind,name,x,y,w,d,h,o={}){ const b=Object.assign({kind,name,x,y,w,d,h},o); if(!b.door) b.door={x:x+Math.floor(w/2),y:y+d}; buildings.push(b); return b; }
function station(code,x,y){ return B('mrt',STATIONS[code].n+' MRT',x,y,6,3,3,{act:'mrt',code,door:{x:x+3,y:y+3}}); }

function buildWorld(){
  ground.fill(G.GRASS);
  // ---------- districts ground ----------
  paint(G.COURT,0,0,60,56);          // Toa Payoh HDB estate
  paint(G.PLAZA,64,0,76,24);         // Orchard
  paint(G.PLAZA,64,28,76,28);        // Civic
  paint(G.PLAZA,144,0,36,56);        // Kampong Glam / Bugis
  paint(G.PLAZA,0,60,60,72);         // Chinatown
  paint(G.PLAZA,64,88,48,44);        // CBD
  paint(G.PLAZA,64,60,40,24);        // Civic south
  // green lungs
  paint(G.GRASS,108,60,32,24); paint(G.GRASS,144,60,36,24);
  paint(G.GRASS,0,40,24,16,[G.COURT]); paint(G.PATH,4,41,14,8);
  paint(G.GRASS,64,40,26,15);        // Fort Canning-ish lawn / Padang
  paint(G.GRASS,166,88,14,36); paint(G.PATH,168,90,11,32);  // Gardens by the Bay
  paint(G.GRASS,112,114,54,12); paint(G.PLAZA,114,114,50,8);
  // water: Singapore River and Marina Bay
  paint(G.WATER,64,88,48,4); paint(G.WATER,112,88,48,26);
  paint(G.WATER,40,88,24,3);
  // Helix Bridge (pedestrian)
  paint(G.DECK,150,88,3,26);
  // Esplanade promenade edge
  paint(G.PLAZA,112,84,48,0);
  // ---------- roads (4 wide, left-hand traffic) ----------
  road(0,24,180,4);   // Orchard Rd / Lorong 1
  road(0,56,180,4);   // Bras Basah / Stamford
  road(0,84,180,4);   // Esplanade Dr / Fort Canning
  road(0,124,180,4);  // Shenton / Marina Blvd
  road(24,0,4,56);    // Toa Payoh Lor 6
  road(60,0,4,132);   // Bukit Pasoh / Cantonment / Penang Rd
  road(104,0,4,124);  // Victoria St / Anson (bridge over river)
  road(140,0,4,84);   // Beach Rd
  road(164,56,4,76);  // Raffles Ave / Gardens Way
  paint(G.WALK,108,88,4,1,[G.WATER]);

  // ---------- TOA PAYOH (HDB heartland) ----------
  B('hdb','Blk 177',2,4,19,4,10,{c:'#e9e1cf',acc:'#c0392b',no:'177'});
  B('hdb','Blk 178',30,3,14,4,11,{c:'#efe7d4',acc:'#2e86c1',no:'178'});
  B('hub','Toa Payoh Hub · FairPrice',46,3,12,7,6,{act:'shop',shop:'fairprice',job:'cashier'});
  B('hdb','Blk 179',2,15,19,4,10,{c:'#f1e4d0',acc:'#16a085',no:'179'});
  B('hdb','Blk 180',30,15,26,4,9,{c:'#e8e4da',acc:'#d35400',no:'180'});
  const home = B('hdb','Blk 79C · Your room (#08-421)',2,30,19,4,10,{c:'#f3ead8',acc:'#8e44ad',no:'79C',act:'home'});
  home.door={x:11,y:34};
  B('dragon','Toa Payoh Dragon Playground',6,43,9,4,2,{act:'sight',sight:'dragon'});
  B('hdb','Blk 81',2,50,19,4,9,{c:'#ede2cc',acc:'#27ae60',no:'81'});
  B('kopitiam','Toa Payoh Kopitiam',30,31,11,6,3,{act:'hawker',menu:'kopitiam',job:'kopi'});
  station('TPY',44,32);
  B('hdb','Blk 82',30,46,26,4,10,{c:'#f0e6d6',acc:'#e67e22',no:'82'});
  // ---------- ORCHARD ----------
  B('ion','ION Orchard',66,7,24,12,9,{act:'mall',mall:'ion'});
  station('ORC',92,17);
  B('ngeeann','Ngee Ann City',108,4,26,14,10,{act:'sight',sight:'ngeeann'});
  // ---------- CIVIC ----------
  station('DBG',92,47);
  B('cathedral',"St Andrew's Cathedral",68,30,12,7,6,{act:'sight',sight:'standrew'});
  B('raffles','Raffles Hotel',110,32,24,9,5,{act:'sight',sight:'raffles'});
  B('chijmes','CHIJMES',84,30,14,7,5,{act:'sight',sight:'chijmes'});
  B('gallery','National Gallery Singapore',66,62,28,9,7,{act:'sight',sight:'gallery',job:'guide'});
  B('police','Old Hill Street Police Station',66,75,18,6,5,{act:'sight',sight:'police'});
  station('CTH',96,76);
  B('clarke','Clarke Quay shophouses',86,76,8,5,3,{act:'sight',sight:'clarke',pal:['#f39c12','#e84393','#00b894']});
  // ---------- KAMPONG GLAM / BUGIS ----------
  B('bugisj','Bugis Junction',146,5,20,10,5,{act:'mall',mall:'bugisj'});
  station('BGS',170,13);
  B('mosque','Masjid Sultan',152,30,14,10,9,{act:'sight',sight:'mosque'});
  B('shophouse','Arab Street',146,46,16,6,3,{pal:['#e17055','#00b894','#fdcb6e','#0984e3','#e84393'],act:'hawker',menu:'glam'});
  B('shophouse','Haji Lane',164,46,15,6,3,{pal:['#6c5ce7','#fd79a8','#00cec9','#ffeaa7','#ff7675']});
  B('shophouse','Bugis Street Market',168,30,11,8,3,{pal:['#d63031','#fab1a0','#74b9ff'],act:'hawker',menu:'bugis'});
  // ---------- MARINA CENTRE ----------
  station('EPN',110,62);
  B('esplanade','Esplanade · Theatres on the Bay',116,72,20,10,6,{act:'sight',sight:'esplanade'});
  B('flyer','Singapore Flyer',150,72,8,5,22,{act:'sight',sight:'flyer'});
  // ---------- CHINATOWN ----------
  B('buddha','Buddha Tooth Relic Temple',4,62,16,10,8,{act:'sight',sight:'buddha'});
  B('mariamman','Sri Mariamman Temple',30,63,12,8,9,{act:'sight',sight:'mariamman'});
  B('shophouse','Pagoda Street',44,64,15,6,3,{pal:['#f8c291','#82ccdd','#b8e994','#f6b93b','#e55039']});
  B('shophouse','Temple Street',2,76,20,6,3,{pal:['#fad390','#6a89cc','#f8a5c2','#78e08f','#e58e26']});
  B('shophouse','Smith Street',28,76,30,6,3,{pal:['#60a3bc','#e55039','#f6b93b','#38ada9','#fa983a','#b71540']});
  station('CNT',44,93);
  B('shophouse','Club Street',2,92,22,6,3,{pal:['#c7ecee','#dff9fb','#f9ca24','#badc58','#ff7979']});
  B('shophouse','Ann Siang Hill',26,99,16,6,3,{pal:['#7ed6df','#e056fd','#ffbe76','#686de0']});
  B('pinnacle','The Pinnacle@Duxton',28,108,28,5,20,{act:'sight',sight:'pinnacle'});
  B('maxwell','Maxwell Food Centre',3,108,20,10,3,{act:'hawker',menu:'maxwell',job:'hawker'});
  station('TPG',40,118);
  // ---------- CBD ----------
  B('fullerton','The Fullerton Hotel',66,93,18,7,6,{act:'sight',sight:'fullerton'});
  B('tower','UOB Plaza',86,94,8,6,26,{c:'#8fa6b8',style:'uob'});
  B('tower','One Raffles Place',95,94,8,6,30,{c:'#6d8798',style:'orp'});
  B('tower','Republic Plaza',66,104,8,6,32,{c:'#b9c7d0',style:'rep'});
  station('RFP',76,106);
  B('laupasat','Lau Pa Sat',84,104,14,10,5,{act:'hawker',menu:'laupasat'});
  B('mbfc','Marina Bay Financial Centre',66,114,20,8,24,{job:'office',act:'job'});
  station('MRB',92,118);
  // Boon Tat Street satay carts (open 19:00 to 01:00)
  [[86,'Stall 7'],[89,'Stall 8'],[92,'Stall 9'],[95,'Stall 10']].forEach(([x,n],i)=>B('satay','Satay '+n+' · Boon Tat St',x,115,2,1,1,{act:'hawker',menu:'satay',no:n,job:i===0?'satay':undefined}));
  // extra MRT stations
  station('SOM',134,18); station('BBS',97,39); station('CQY',96,66); station('PMN',144,62); station('NCH',172,40); station('LVR',172,2);
  station('OTP',2,100); station('MXW',16,119); station('TLA',50,100); station('DTN',98,102); station('STW',98,110); station('MSP',130,128);
  B('merlion','Merlion',108,92,3,3,4,{act:'sight',sight:'merlion',door:{x:109,y:95}});
  // ---------- MARINA SOUTH ----------
  B('artscience','ArtScience Museum',113,115,7,6,6,{act:'sight',sight:'artscience'});
  B('mbs','Marina Bay Sands',122,115,24,6,30,{act:'job',job:'hotel',sight:'mbs'});
  station('BFT',146,118);
  B('domes','Flower Dome & Cloud Forest',153,114,11,8,5,{act:'sight',sight:'domes'});
  station('GBB',170,128);
  B('gardenhq','Gardens by the Bay · Visitor Centre',168,117,10,5,3,{act:'job',job:'garden',sight:'gardens'});

  // ---------- solids ----------
  for(const b of buildings) for(let j=b.y;j<b.y+b.d;j++) for(let i=b.x;i<b.x+b.w;i++) if(i>=0&&i<MW&&j<MH) solid[gi(i,j)]=1;
  for(let k=0;k<MW*MH;k++) if(ground[k]===G.WATER) solid[k]=1;
  // Supertrees grove
  [[170,92,1.1],[175,95,1],[169,100,1.25],[176,103,0.9],[171,108,1.15],[176,111,1],[170,114,0.85]].forEach(([x,y,s],i)=>{props.push({t:'supertree',x,y,s,hue:[300,330,20,190,280,350,40][i]});solid[gi(x,y)]=1;});
  // palms at Raffles & Merlion park
  [[109,42],[133,42],[112,30],[131,30],[111,98],[110,101],[114,86],[132,86]].forEach(([x,y])=>addTree('palm',x,y));
  // rain trees along Orchard Rd & lawns
  for(let x=66;x<139;x+=5){ addTree('rain',x,22); }
  for(let x=66;x<103;x+=4){ addTree('rain',x,29 + (x%8===2?0:0)); }
  for(let i=0;i<70;i++){ const x=Math.floor(rnd()*MW), y=Math.floor(rnd()*MH); const k=gi(x,y); if(ground[k]===G.GRASS && freeAround(x,y)) addTree(rnd()<0.25?'palm':'rain',x,y); }
  // HDB estate trees
  [[23,10],[23,21],[45,12],[57,13],[1,13],[22,39],[58,42],[42,43],[1,45],[20,46]].forEach(([x,y])=>{ if(freeAround(x,y)) addTree('rain',x,y); });
  // lamps along roads
  for(const r of roads){ if(r.horiz){ for(let x=r.x+3;x<r.x+r.w;x+=9){ addLamp(x,r.y-1); addLamp(x+4,r.y+r.h);} } else { for(let y=r.y+3;y<r.y+r.h;y+=9){ addLamp(r.x-1,y); addLamp(r.x+r.w,y+4);} } }
  // bus stops
  [[34,28],[80,28],[120,23],[150,28],[30,88],[80,123],[130,60]].forEach(([x,y])=>{ if(isFree(x,y)&&isFree(x+1,y)){props.push({t:'busstop',x,y}); solid[gi(x,y)]=1; solid[gi(x+1,y)]=1;} });
}
function nearBuilding(x,y,pad){ for(const b of buildings){ if(x>=b.x-pad&&x<b.x+b.w+pad&&y>=b.y-pad-2&&y<=b.y+b.d+pad) return true; } return false; }
function isFree(x,y){ if(x<0||y<0||x>=MW||y>=MH) return false; const k=gi(x,y); return !solid[k] && ground[k]!==G.ROAD && ground[k]!==G.BRIDGE && !nearBuilding(x,y,0) && !isDoor(x,y); }
function isDoor(x,y){ for(const b of buildings){ if(Math.abs(b.door.x-x)<=1&&Math.abs(b.door.y-y)<=1) return true;} return false; }
function freeAround(x,y){ for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){ if(!isFree(x+i,y+j)) return false; } return !nearBuilding(x,y,1); }
function addTree(t,x,y){ if(!isFree(x,y)) return; props.push({t,x,y,s:0.85+hash(x,y)*0.4}); solid[gi(x,y)]=1; }
function addLamp(x,y){ if(x<0||y<0||x>=MW||y>=MH) return; const k=gi(x,y); if(ground[k]!==G.WALK || solid[k] || isDoor(x,y)) return; props.push({t:'lamp',x,y}); solid[k]=1; }
function isSolidPx(px,py){ const x=Math.floor(px/T), y=Math.floor(py/T); if(x<0||y<0||x>=MW||y>=MH) return true; return solid[gi(x,y)]===1; }
function groundAt(px,py){ const x=Math.floor(px/T), y=Math.floor(py/T); if(x<0||y<0||x>=MW||y>=MH) return -1; return ground[gi(x,y)]; }
function districtAt(tx,ty){
  if(tx<60&&ty<58) return 'Toa Payoh'; if(tx>=60&&tx<140&&ty<26) return 'Orchard Road'; if(tx>=144&&ty<58) return 'Kampong Glam · Bugis';
  if(tx<60&&ty>=58) return ty>104?'Tanjong Pagar':'Chinatown'; if(tx>=64&&tx<112&&ty>=88) return 'Raffles Place · CBD';
  if(tx>=112&&ty>=112) return tx>=164?'Gardens by the Bay':'Marina South'; if(tx>=108&&ty>=58&&ty<88) return 'Marina Centre';
  if(tx>=112&&ty>=88) return 'Marina Bay'; return 'Civic District';
}
const SIGHTS = {
  dragon:'Built in 1979 from terrazzo and mosaic tiles, the Toa Payoh dragon is one of the last surviving designs by HDB designer Khor Ean Ghee.',
  ngeeann:'Opened 1993, Ngee Ann City\'s red-granite twin towers house Takashimaya and one of Southeast Asia\'s largest bookstores.',
  standrew:'Singapore\'s largest cathedral (1861), built by Indian convict labourers. Its white walls were finished with "Madras chunam": shell lime, egg white, sugar and coconut husk.',
  raffles:'Opened 1887 by the Sarkies brothers. Birthplace of the Singapore Sling (Long Bar, ~1915). The white colonial façade is a National Monument.',
  chijmes:'A former Catholic convent (Convent of the Holy Infant Jesus), now restaurants and a Gothic chapel with 648 plaster capitals, each one different.',
  gallery:'Former Supreme Court and City Hall, joined in 2015 by a gold "veil" canopy. Holds the world\'s largest public collection of Southeast Asian modern art.',
  police:'1934 police station with 927 window shutters painted in rainbow colours. Now houses government ministries.',
  clarke:'Clarke Quay: 19th-century godowns (warehouses) on the Singapore River, now restaurants and nightlife.',
  mosque:'Masjid Sultan (1928), designed by Denis Santry. The base of its golden domes is decorated with glass bottle-ends donated by poor Muslims.',
  esplanade:'Opened 2002. Locals call it "the Durian". 7,139 triangular aluminium sunshades on the glass domes.',
  flyer:'165 m tall, 28 air-conditioned capsules, one rotation takes about 30 minutes. It was the world\'s tallest Ferris wheel from 2008 to 2014.',
  buddha:'Completed 2007 in Tang dynasty style. The stupa on the 4th floor is said to hold a tooth relic of the Buddha, and is made from 320 kg of gold.',
  mariamman:'Singapore\'s oldest Hindu temple (1827). Its 6-tier gopuram (entrance tower) is covered in sculpted deities.',
  pinnacle:'Seven 50-storey HDB towers linked by skybridges on levels 26 and 50. The 500 m sky garden is open to the public.',
  fullerton:'Built 1928 as the General Post Office. The Doric colonnade faces the mouth of the Singapore River.',
  merlion:'8.6 m tall. Half lion (Singapura, "lion city") and half fish (Temasek, the old sea town). Sculpted by Lim Nang Seng, 1972.',
  artscience:'Moshe Safdie\'s lotus-shaped museum. The "fingers" collect rainwater that drains through the centre in a waterfall.',
  mbs:'Opened 2010. Three 55-storey towers topped by a 340 m SkyPark, which includes a 150 m infinity pool.',
  domes:'The Flower Dome is the world\'s largest glass greenhouse. Next door, Cloud Forest has a 35 m indoor mountain and waterfall.',
  gardens:'Supertrees from 25 to 50 m tall, covered in more than 162,900 plants. Light show "Garden Rhapsody" plays at 19:45 and 20:45.',
};
