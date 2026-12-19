// ===== SINGAPORE : map expansion data (new stations, lines, food, jobs, facts) =====
Object.assign(STATIONS,{
  LTI:{n:'Little India',code:'NE7 · DT12'}, PYL:{n:'Paya Lebar',code:'EW8 · CC9'}, STD:{n:'Stadium',code:'CC6'},
  KAL:{n:'Kallang',code:'EW10',lp:'l'}, TAM:{n:'Tampines',code:'EW2 · DT32',lp:'l'}, CGA:{n:'Changi Airport',code:'CG2',lp:'l'},
  HBF:{n:'HarbourFront',code:'NE1 · CC29'}, OTP:{n:'Outram Park',code:'EW16 · NE3 · TE17'}, TBH:{n:'Tiong Bahru',code:'EW17',lp:'b'},
  MRP:{n:'Marine Parade',code:'TE26'},
});
LINES.EW.st=['TBH','OTP','TPG','RFP','CTH','BGS','KAL','PYL','TAM','CGA'];
LINES.NE.st=['HBF','OTP','CNT','DBG','LTI'];
LINES.CC.st=['DBG','EPN','STD','PYL'];
LINES.CE={n:'Circle Line (Bayfront branch)',c:'#fa9e0d',st:['EPN','BFT']};
LINES.DT.st=['LTI','BGS','BFT','CNT'];
LINES.TE.st=['ORC','OTP','MRB','GBB','MRP'];
Object.assign(HAWKER,{
  tekka:[['Fish head curry',12.00,55,10],['Chicken biryani',6.50,52,9],['Thosai with chutney',3.00,26,5],['Masala tea',1.50,2,5],['Mango lassi',3.00,6,6]],
  tiongbahru:[['Chwee kueh (4 pcs)',2.50,22,6],['Lor mee',4.50,40,6],['Roast pork rice',5.00,46,8],['Soya bean milk',1.60,3,4],['Curry puff (takeaway)',1.80,0,0,'curry']],
  geylang:[['Nasi padang',6.00,50,8],['Mee rebus',4.00,38,6],['Kueh platter',3.00,14,6],['Teh halia',1.80,3,5]],
  eastcoast:[['BBQ stingray with sambal',14.00,45,12],['Chilli crab (small)',28.00,50,22],['Satay (10 sticks)',8.00,40,10],['Sugarcane juice',2.20,3,5]],
  beach:[['Fish & chips',16.00,45,10],['Fresh coconut',6.00,6,8],['Iced lemon tea',5.00,3,6]],
});
Object.assign(MALL,{
  vivo:[{id:'shoes',n:'Running shoes',p:119,desc:'+15% walking speed'},{id:'office',n:'Smart office wear (shirt + slacks)',p:79,desc:'Required for office jobs'},{id:'umbrella',n:'Foldable umbrella',p:12.90,desc:'No mood loss in rain'}],
  mustafa:[{id:'umbrella',n:'Foldable umbrella',p:9.90,desc:'No mood loss in rain'},{id:'fan',n:'Standing fan for your room',p:29,desc:'+10% sleep recovery'},{id:'bicycle',n:'Foldable bicycle',p:249,desc:'+30% travel speed on foot paths'}],
});
Object.assign(JOBS,{
  events:{n:'Event Crew',at:'National Stadium',wage:12.00,start:16,len:5,exp:0,e:30,h:22},
  jewelretail:{n:'Retail Assistant',at:'Jewel Changi Airport',wage:11.50,start:10,len:6,exp:2,e:26,h:24},
  resort:{n:'Resort Attendant',at:'Resorts World Sentosa',wage:13.50,start:8,len:7,exp:4,e:34,h:28},
  airport:{n:'Airport Ground Crew',at:'Changi Airport T3',wage:14.20,start:6,len:8,exp:5,e:40,h:34},
  plq:{n:'Junior Data Analyst',at:'Paya Lebar Quarter',wage:26.00,start:9,len:8,exp:20,e:30,h:30,req:'office'},
  // evening side job: Boon Tat Street next to Lau Pa Sat closes to traffic each night for the satay stalls
  satay:{n:'Satay Street Night Helper (evening shift)',at:'Lau Pa Sat',wage:12.50,start:18,len:4,exp:0,e:22,h:18},
});
Object.assign(SIGHTS,{
  veera:'Built in the 1850s by Bengali labourers and dedicated to the goddess Kali. It is the heart of Little India.',
  stadium:'Opened 2014. Its 310 m dome is the largest free-spanning dome in the world, and the roof can close in about 20 minutes. Holds 55,000 people.',
  cablecar:'The cable car runs from Mount Faber to Sentosa, about 60 m above the water. It has carried passengers since 1974.',
  barrage:'A dam across the Marina Channel, finished in 2008. It turned Marina Bay into a freshwater reservoir and helps prevent floods. People fly kites on its green roof.',
  rws:'Opened 2010 and cost around S$6.6 billion. It has hotels, a casino and the S.E.A. Aquarium.',
  siloso:'Singapore\'s only preserved coastal fort, built in the 1880s to guard Keppel Harbour.',
  beach:'Siloso Beach is man-made. Much of Sentosa\'s sand was imported from Indonesia and Malaysia.',
  jewel:'Opened 2019. The Rain Vortex is the world\'s tallest indoor waterfall at 40 m, falling through a hole in the glass roof.',
  changi:'Changi Airport has been voted the world\'s best airport many times. It opened in 1981 on reclaimed land.',
  bike:'East Coast Park is about 15 km of beach on reclaimed land. Cycling and BBQ pits are popular at weekends.',
});
// district names for the new areas
const _districtAt0=districtAt;
window.districtAt=function(tx,ty){
  if(tx>=180){ if(ty>=176) return 'Straits of Singapore'; if(ty>=146) return 'East Coast Park'; if(ty>=126) return 'Marine Parade';
    if(tx>=224&&ty>=86) return 'Changi Airport'; if(tx<222) return ty<26?'Little India':ty<58?'Farrer Park':ty<86?'Kallang':'Kallang Riverside';
    if(tx<262&&ty<58) return ty<26?'Geylang · Paya Lebar':'Paya Lebar Quarter'; return tx<262?'Changi Village':'Tampines'; }
  if(ty>=128){ if(ty>=176) return 'Sentosa'; if(ty>=168) return 'Keppel Strait'; if(tx<62) return ty<150?'Tiong Bahru · Outram':'Telok Blangah · Keppel';
    if(tx<106) return 'HarbourFront'; return 'Marina South'; }
  return _districtAt0(tx,ty);
};
