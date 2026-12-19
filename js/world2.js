// ===== SINGAPORE : map expansion layout (called inside buildWorld, before collision is computed) =====
function buildExpansion(){
  // ---- sea, Sentosa island, beaches ----
  paint(G.WATER,0,168,MW,MH-168);
  paint(G.GRASS,16,177,155,21); paint(G.PATH,16,192,155,6); paint(G.PATH,18,178,151,3);
  paint(G.DECK,86,168,3,10);                       // Sentosa Boardwalk
  paint(G.PATH,184,160,116,16);                    // East Coast beach
  // ---- district ground ----
  paint(G.COURT,0,129,60,20); paint(G.PLAZA,0,155,60,13);
  paint(G.PLAZA,64,129,40,20); paint(G.PLAZA,64,155,40,13); paint(G.PLAZA,108,129,56,20);
  paint(G.PLAZA,184,0,38,23); paint(G.PLAZA,184,29,38,26); paint(G.PLAZA,184,61,38,22); paint(G.COURT,184,89,38,34);
  paint(G.PLAZA,226,0,36,23); paint(G.PLAZA,226,29,36,26); paint(G.COURT,266,0,34,55);
  paint(G.PLAZA,226,61,36,22); paint(G.PLAZA,266,61,34,22); paint(G.PLAZA,226,89,74,34); paint(G.COURT,184,129,40,12);
  // ---- roads ----
  road(180,0,4,168); road(222,0,4,168); road(262,0,4,84);
  road(24,128,4,40); road(60,132,4,36); road(104,128,4,40); road(164,132,4,36);
  road(0,150,184,4);

  // ---- TIONG BAHRU / OUTRAM ----
  B('hdb','Tiong Bahru Blk 55 (1930s flats)',2,131,18,4,5,{c:'#f1ebdc',acc:'#2e86c1',no:'55'});
  B('hawkerc','Tiong Bahru Market',30,131,22,9,4,{act:'hawker',menu:'tiongbahru',roof:'#7a5c3a',sc:'#7a2d1d'});
  station('TBH',4,141); B('hdb','Tiong Bahru Blk 78',12,141,10,4,5,{c:'#efe3cf',acc:'#16a085',no:'78'}); station('OTP',52,142);
  // ---- KEPPEL / TELOK BLANGAH ----
  B('tower','Reflections at Keppel Bay',4,158,8,6,22,{c:'#9fb8c6',style:'orp'});
  B('tower','Keppel Bay Tower',14,158,7,6,18,{c:'#7f97a6',style:'uob'});
  B('cablecar','Mount Faber Cable Car',32,156,10,6,8,{act:'sight',sight:'cablecar'});
  station('HBF',46,158);
  // ---- HARBOURFRONT ----
  B('vivo','VivoCity',66,130,34,12,5,{act:'mall',mall:'vivo'});
  B('civicmod','HarbourFront Centre',66,157,16,6,6,{});
  // ---- MARINA SOUTH ----
  B('barrage','Marina Barrage',112,132,20,6,3,{act:'sight',sight:'barrage'});
  B('tower','Marina One Residences',136,131,10,7,20,{c:'#8fb3a0',style:'rep'});
  B('civicmod','Marina South Pier',120,158,14,6,4,{});
  // ---- SENTOSA ----
  B('fort','Fort Siloso',22,182,14,6,4,{act:'sight',sight:'siloso'});
  B('beachbar','Siloso Beach Bar',40,186,10,4,3,{act:'hawker',menu:'beach'});
  B('lifeguard','Siloso Beach',56,189,4,3,3,{act:'sight',sight:'beach'});
  B('rws','Resorts World Sentosa',70,181,30,7,10,{act:'job',job:'resort',sight:'rws'});
  B('tower','Sentosa Cove condos',130,182,10,6,14,{c:'#d9e2e8',style:'rep'});

  // ---- LITTLE INDIA ----
  B('shophouse','Serangoon Road',185,2,22,6,3,{pal:['#ff6b6b','#feca57','#48dbfb','#1dd1a1','#ff9ff3','#5f27cd']});
  B('mariamman','Sri Veeramakaliamman Temple',209,2,11,8,8,{act:'sight',sight:'veera'});
  B('hawkerc','Tekka Centre',185,12,16,8,4,{act:'hawker',menu:'tekka',roof:'#a0522d',sc:'#1d6a3a'});
  // ---- FARRER PARK ----
  B('mustafa','Mustafa Centre',186,30,20,10,7,{act:'mall',mall:'mustafa'});
  station('LTI',210,36);
  B('shophouse','Kampong Kapor shophouses',186,46,22,6,3,{pal:['#f8a5c2','#63cdda','#f7d794','#cf6a87','#786fa6']});
  B('hdb','Blk 661 Buffalo Road',210,45,11,4,9,{c:'#efe6d6',acc:'#e17055',no:'661'});
  // ---- KALLANG ----
  B('stadium','National Stadium',186,61,26,14,8,{act:'sight',sight:'stadium',job:'events'});
  station('KAL',186,77); station('STD',212,77);
  B('hdb','Blk 3 Kallang Bahru',186,90,20,4,12,{c:'#e8e4da',acc:'#0984e3',no:'3'});
  B('tower','Kallang Riverside condo',208,90,10,6,18,{c:'#a3b8c2',style:'rep'});
  B('hdb','Blk 5 Kallang Bahru',186,104,20,4,10,{c:'#f0e6d6',acc:'#00b894',no:'5'});
  // ---- GEYLANG / PAYA LEBAR ----
  B('shophouse','Geylang Road',227,2,26,6,3,{pal:['#e17055','#00b894','#fdcb6e','#0984e3','#e84393','#a29bfe']});
  B('hawkerc','Geylang Serai Market',227,12,18,9,4,{act:'hawker',menu:'geylang',roof:'#b8860b',sc:'#006266'});
  station('PYL',248,14);
  B('tower','PLQ Tower 1',228,30,8,6,20,{c:'#86a8b8',style:'orp'});
  B('tower','PLQ Tower 2',238,30,8,6,24,{c:'#7c9fb0',style:'uob'});
  B('tower','Paya Lebar Quarter offices',248,30,10,8,16,{act:'job',job:'plq',c:'#7b98a7',style:'rep'});
  B('hdb','Blk 2 Sims Avenue',228,46,30,4,10,{c:'#f1e4d0',acc:'#6c5ce7',no:'2'});
  // ---- TAMPINES ----
  B('hdb','Tampines Blk 201',267,2,14,4,12,{c:'#f6e7d2',acc:'#e74c3c',no:'201'});
  B('hdb','Tampines Blk 202',283,2,15,4,12,{c:'#e9f0e6',acc:'#27ae60',no:'202'});
  B('civicmod','Our Tampines Hub',276,12,20,9,6,{});
  B('hdb','Tampines Blk 301',267,30,30,4,12,{c:'#f3ead8',acc:'#f39c12',no:'301'});
  B('hdb','Tampines Blk 302',267,40,30,4,12,{c:'#ece5f3',acc:'#8e44ad',no:'302'});
  station('TAM',268,48);
  // ---- CHANGI ----
  B('hdb','Blk 9 Changi Village',228,64,30,4,8,{c:'#f2ead9',acc:'#16a085',no:'9'});
  B('civicmod','Singapore EXPO',268,63,28,12,4,{});
  B('jewel','Jewel Changi Airport',228,92,22,12,8,{act:'sight',sight:'jewel',job:'jewelretail'});
  B('terminal','Changi Airport Terminal 3',254,90,40,12,6,{act:'job',job:'airport',sight:'changi'});
  station('CGA',252,114);
  // ---- MARINE PARADE / EAST COAST ----
  B('tower','Marine Parade condo',186,130,10,6,16,{c:'#b8c9d3',style:'orp'});
  B('hdb','Marine Parade Blk 12',198,130,20,4,12,{c:'#f4ecdd',acc:'#d35400',no:'12'});
  station('MRP',228,130);
  B('hawkerc','East Coast Lagoon Food Village',240,150,18,7,3,{act:'hawker',menu:'eastcoast',roof:'#5d4037',sc:'#00838f'});
  B('beachbar','Bicycle rental',264,152,6,4,2,{act:'sight',sight:'bike'});
}

// extra people and palms once the whole game has loaded
document.addEventListener('DOMContentLoaded',()=>{ try{
  const lps=buildings.find(b=>b.kind==='laupasat'); if(lps) lps.job='satay';
  Object.assign(ATTRACT,{cablecar:['Cable car ride to Sentosa and back',35,25,30],jewel:['Canopy Park at Jewel',8,15,40],stadium:['Concert at the National Stadium',88,45,180],
    beach:['Swim at Siloso Beach (1 h)',0,20,60],bike:['Cycle along East Coast Park (1 h)',10,18,60],rws:['S.E.A. Aquarium ticket',44,30,90]});
  for(let x=186;x<298;x+=6) addTree('palm',x,158); for(let x=20;x<168;x+=7) addTree('palm',x,191);
  for(let i=0;i<160;i++){ const x=184+Math.floor(Math.random()*115), y=129+Math.floor(Math.random()*30); if(ground[gi(x,y)]===G.GRASS && freeAround(x,y)) addTree(Math.random()<0.4?'palm':'rain',x,y); }
  let tries=0; while(npcs.length<240 && tries<8000){ tries++; const tx=Math.floor(Math.random()*MW), ty=Math.floor(Math.random()*MH), k=gi(tx,ty);
    if(solid[k]||![G.WALK,G.PLAZA,G.COURT,G.PATH,G.DECK].includes(ground[k])) continue;
    npcs.push({x:(tx+0.5)*T,y:(ty+0.8)*T,dx:0,dy:0,t:0,anim:Math.random()*9,look:LOOKS(),line:SINGLISH[Math.floor(Math.random()*SINGLISH.length)],say:0}); }
}catch(e){ console.error('Expansion extras failed',e); } });
