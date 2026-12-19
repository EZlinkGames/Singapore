// ===== SINGAPORE : expanded mall shopping (The Shoppes at MBS, ION, Takashimaya, VivoCity, Jewel ...) =====
// Item fields: own (one-time purchase) · mood (+mood every morning) · sleep (% extra energy when sleeping) · wage (% extra pay at every job)
//              give (consumable added to bag) · meal (eat now) · act (activity: minutes, mood, energy)
(function(){
  Object.assign(ITEMS,{
    twg:{n:'TWG Singapore Breakfast tea',i:'🍵',eat:{h:2,e:8,m:6}}, bacha:{n:'Bacha Coffee (takeaway)',i:'☕',eat:{h:2,e:14,m:5}},
    bbt:{n:'Brown sugar bubble tea',i:'🧋',eat:{h:8,e:4,m:8}}, macaron:{n:'Macarons (box of 6)',i:'🍬',eat:{h:10,e:2,m:10}},
    spices:{n:'Mustafa curry spice mix',i:'🌶️'}, onigiri2:{n:'Bento box',i:'🍱',eat:{h:40,e:6,m:6}},
  });
  const C=(o)=>o;
  const STORES={
    mbs:{title:'The Shoppes at Marina Bay Sands',blurb:'Luxury shopping along an indoor canal, under the hotel towers.',cats:{
      '💎 Luxury':[
        C({id:'rolex',n:'Rolex Submariner (Rolex boutique)',p:14500,own:1,mood:5,desc:'+5 mood every morning. People notice it.'}),
        C({id:'lvbag',n:'Louis Vuitton Keepall bag',p:3250,own:1,mood:3,desc:'+3 mood every morning'}),
        C({id:'chanel',n:'Chanel Nº5 perfume 100 ml',p:245,own:1,mood:2,desc:'+2 mood every morning'}),
        C({id:'guccisneak',n:'Gucci Ace sneakers',p:1090,own:1,mood:1,alsoOwn:'shoes',desc:'+15% walking speed and +1 mood every morning'}),
        C({id:'suit',n:'Tailored suit (Hugo Boss)',p:1290,own:1,wage:0.10,alsoOwn:'office',desc:'+10% pay at every job, and counts as office wear'})],
      '🍰 Food & drink':[
        C({id:'f_bacha',n:'Bacha Coffee (takeaway cup)',p:12.50,give:{bacha:1}}),
        C({id:'f_twg',n:'TWG Tea tin (6 servings)',p:48,give:{twg:6}}),
        C({id:'f_mac',n:'Ladurée macarons, box of 6',p:28,give:{macaron:1}}),
        C({id:'m_cut',n:'Dinner at CUT by Wolfgang Puck',p:185,meal:{h:70,e:10,m:30,min:90}}),
        C({id:'m_food',n:'Rasapura Masters food court meal',p:9.50,meal:{h:45,e:6,m:6,min:25}})],
      '🎟️ Experiences':[
        C({id:'a_sampan',n:'Sampan boat ride on the indoor canal',p:15,act:{min:15,m:12,e:0}}),
        C({id:'a_spectra',n:'Watch Spectra, the light and water show (free)',p:0,act:{min:15,m:10,e:0}}),
        C({id:'a_casino',n:'Try your luck at the casino (S$100 chips)',p:100,casino:1}),
        C({id:'a_spa',n:'Banyan Tree spa massage (60 min)',p:220,act:{min:60,m:25,e:25}})]}},
    ion:{title:'ION Orchard',blurb:'Eight floors of shopping on Orchard Road. The basement is a huge food hall.',cats:{
      '👕 Fashion':[
        C({id:'office',n:'Smart office wear (shirt + slacks)',p:89,own:1,desc:'Required for office jobs'}),
        C({id:'shoes',n:'Running shoes',p:129,own:1,desc:'+15% walking speed'}),
        C({id:'umbrella',n:'Foldable umbrella',p:14.90,own:1,desc:'No mood loss in rain'}),
        C({id:'uniqlo',n:'Uniqlo AIRism tee 3-pack',p:39.90,own:1,mood:1,desc:'Cool in the heat: +1 mood every morning'}),
        C({id:'prada',n:'Prada sunglasses',p:520,own:1,mood:2,desc:'+2 mood every morning'})],
      '📱 Tech':[
        C({id:'iphone',n:'iPhone 17 Pro (Apple Orchard)',p:1749,own:1,mood:2,tips:1,desc:'+2 mood every morning and bigger food-delivery tips'}),
        C({id:'airpods',n:'AirPods Pro',p:349,own:1,mood:1,desc:'Music on the MRT: +1 mood every morning'})],
      '🍜 Food hall':[
        C({id:'m_ramen',n:'Tonkotsu ramen (ION Food Hall)',p:16.80,meal:{h:50,e:6,m:9,min:25}}),
        C({id:'f_bbt',n:'Brown sugar bubble tea',p:5.90,give:{bbt:1}}),
        C({id:'f_mac2',n:'Macaron box from the patisserie',p:22,give:{macaron:1}})],
      '🎟️ Experiences':[C({id:'a_ionsky',n:'ION Sky viewing gallery, level 56 (free)',p:0,act:{min:30,m:10,e:-2}})]}},
    ngeeann:{title:'Ngee Ann City · Takashimaya',blurb:'Japanese department store, plus Kinokuniya, one of the biggest bookstores in the region.',cats:{
      '🏠 Home':[
        C({id:'muji',n:'Muji cotton bedding set',p:189,own:1,sleep:0.10,desc:'+10% energy from sleeping'}),
        C({id:'dyson',n:'Dyson Purifier Cool fan',p:799,own:1,sleep:0.15,alsoOwn:'fan',desc:'+15% energy from sleeping, and counts as a fan'}),
        C({id:'ricecooker',n:'Zojirushi rice cooker',p:329,own:1,cook:1,desc:'Cooking takes half the time'}),
        C({id:'aquarium',n:'Desk aquarium with fish',p:160,own:1,mood:2,desc:'+2 mood every morning'})],
      '📚 Kinokuniya':[
        C({id:'book',n:'Bestseller novel',p:28,act:{min:60,m:12,e:0}}),
        C({id:'a_read',n:'Read in the store for an hour (free)',p:0,act:{min:60,m:7,e:0}}),
        C({id:'course',n:'Excel & data course book',p:65,own:1,exp:3,desc:'Study at home: counts as 3 shifts of work experience'})],
      '🍱 Food hall':[C({id:'m_bento',n:'Japanese bento',p:14.90,give:{onigiri2:1}}),C({id:'m_tonkatsu',n:'Tonkatsu set lunch',p:22,meal:{h:55,e:8,m:10,min:35}})]}},
    bugisj:{title:'Bugis Junction',blurb:'A mall built around glass-roofed shophouse streets.',cats:{
      '🛍️ Shops':[
        C({id:'umbrella',n:'Foldable umbrella',p:12.90,own:1,desc:'No mood loss in rain'}),
        C({id:'fan',n:'Standing fan for your room',p:39,own:1,desc:'+10% sleep recovery'}),
        C({id:'daiso',n:'Daiso storage boxes and plants',p:18,own:1,mood:1,desc:'A tidy room: +1 mood every morning'}),
        C({id:'switch',n:'Nintendo Switch 2',p:599,own:1,mood:3,desc:'+3 mood every morning'})],
      '🧋 Snacks':[C({id:'f_bbt2',n:'Brown sugar bubble tea',p:4.80,give:{bbt:1}}),C({id:'m_ayam',n:'Ayam penyet set',p:9.90,meal:{h:52,e:6,m:7,min:25}})],
      '🎟️ Experiences':[C({id:'a_movie',n:'Movie at the cinema',p:14.50,act:{min:120,m:20,e:-3}})]}},
    vivo:{title:'VivoCity',blurb:'Singapore\'s biggest mall, by the harbour, with a rooftop wading pool.',cats:{
      '👕 Fashion':[C({id:'shoes',n:'Running shoes',p:119,own:1,desc:'+15% walking speed'}),C({id:'office',n:'Smart office wear (shirt + slacks)',p:79,own:1,desc:'Required for office jobs'}),C({id:'umbrella',n:'Foldable umbrella',p:12.90,own:1,desc:'No mood loss in rain'})],
      '🔌 Best Denki electronics':[
        C({id:'aircon',n:'Daikin inverter air-conditioner (installed)',p:1399,own:1,sleep:0.25,mood:2,desc:'+25% energy from sleeping and +2 mood every morning'}),
        C({id:'tv65',n:'65" OLED TV',p:2399,own:1,mood:3,desc:'+3 mood every morning'}),
        C({id:'switch',n:'Nintendo Switch 2',p:579,own:1,mood:3,desc:'+3 mood every morning'})],
      '🍤 Food':[C({id:'m_dintai',n:'Din Tai Fung xiao long bao',p:24,meal:{h:50,e:6,m:14,min:40}}),C({id:'m_kopi',n:'Toast Box kaya set',p:6.20,meal:{h:22,e:8,m:5,min:15}})],
      '🎟️ Experiences':[C({id:'a_gv',n:'Golden Village movie (IMAX)',p:21,act:{min:150,m:24,e:-3}}),C({id:'a_pool',n:'Rooftop wading pool (free)',p:0,act:{min:30,m:9,e:3}})]}},
    mustafa:{title:'Mustafa Centre',blurb:'Open 24 hours, and it sells almost everything.',cats:{
      '🛒 Everything':[
        C({id:'umbrella',n:'Foldable umbrella',p:9.90,own:1,desc:'No mood loss in rain'}),C({id:'fan',n:'Standing fan for your room',p:29,own:1,desc:'+10% sleep recovery'}),
        C({id:'bicycle',n:'Foldable bicycle',p:249,own:1,desc:'+30% travel speed on foot paths'}),
        C({id:'gold',n:'22k gold chain',p:890,own:1,mood:2,desc:'+2 mood every morning'}),
        C({id:'f_spice',n:'Curry spice mix (5 packs)',p:6,give:{spices:5}}),
        C({id:'f_choc',n:'Chocolate & snacks haul',p:15,give:{macaron:2}})]}},
    jewel:{title:'Jewel Changi Airport',blurb:'Shops and restaurants around the Rain Vortex waterfall.',cats:{
      '🛍️ Shops':[C({id:'pokemon',n:'Pikachu plush (Pokémon Center)',p:35,own:1,mood:1,desc:'+1 mood every morning'}),C({id:'suitcase',n:'Rimowa cabin suitcase',p:1650,own:1,mood:2,desc:'+2 mood every morning'}),C({id:'umbrella',n:'Foldable umbrella',p:15.90,own:1,desc:'No mood loss in rain'})],
      '🍔 Food':[C({id:'m_shack',n:'Shake Shack burger and fries',p:19.50,meal:{h:55,e:5,m:10,min:25}}),C({id:'f_bbt3',n:'Bubble tea',p:5.50,give:{bbt:1}})],
      '🎟️ Experiences':[C({id:'a_vortex',n:'Watch the Rain Vortex light show (free)',p:0,act:{min:15,m:10,e:0}}),C({id:'a_maze',n:'Hedge maze and mirror maze',p:16,act:{min:45,m:14,e:-4}})]}},
  };
  window.STORES=STORES;
  const mbs=buildings.find(b=>b.kind==='mbs'); if(mbs) mbs.mall='mbs';
  const nac=buildings.find(b=>b.kind==='ngeeann'); if(nac){ nac.mall='ngeeann'; }
  const jw=buildings.find(b=>b.kind==='jewel'); if(jw) jw.mall='jewel';
  // keep tooltips working (they read MALL[...] names)
  for(const [k,s] of Object.entries(STORES)) MALL[k]=Object.values(s.cats).flat().filter(i=>i.own).slice(0,4).map(i=>({id:i.id,n:i.n,p:i.p,desc:i.desc||''}));

  const all=()=>Object.values(STORES).flatMap(s=>Object.values(s.cats).flat());
  const info=id=>all().find(i=>i.id===id);
  const ownedList=()=>{ const seen={}; return all().filter(i=>i.own&&S.owned[i.id]&&!seen[i.id]&&(seen[i.id]=1)); };
  window.ownedMood=()=>ownedList().reduce((a,i)=>a+(i.mood||0),0);
  window.ownedSleep=()=>ownedList().reduce((a,i)=>a+(i.sleep||0),0);
  window.ownedWage=()=>ownedList().reduce((a,i)=>a+(i.wage||0),0);

  function itemRow(sk,cat,i,idx){
    const owned=i.own&&S.owned[i.id]; const price=i.p?money(i.p):'Free';
    let sub=i.desc||''; if(i.meal) sub=`Eat now · ${i.meal.min} min · Hunger +${i.meal.h} · Mood +${i.meal.m}`; if(i.give){ const k=Object.keys(i.give)[0]; sub=`${ITEMS[k].i} Goes in your bag (×${i.give[k]})`+(ITEMS[k].eat?` · Mood +${ITEMS[k].eat.m}`:''); }
    if(i.act) sub=`${i.act.min} min · Mood +${i.act.m}${i.act.e?` · Energy ${i.act.e>0?'+':''}${i.act.e}`:''}`; if(i.casino) sub='Win or lose: roughly 45% chance to win. Must be 21+.';
    const btn= owned?'<span class="tag">Owned</span>':`<button class="btn sm" onclick="buyStore('${sk}','${cat}',${idx})">${i.own?'Buy':i.meal?'Eat':i.act||i.casino?'Go':'Buy'}</button>`;
    return `<div class="row"><span class="grow"><b>${i.n}</b><small>${sub}</small></span><b>${price}</b>${btn}</div>`; }
  window.openStore=safe(function(sk,tab){ const s=STORES[sk]; if(!s) return; const cats=Object.keys(s.cats); tab=tab&&s.cats[tab]?tab:cats[0];
    const tabs=`<div class="tabs">${cats.map(c=>`<button class="${c===tab?'on':''}" onclick="openStore('${sk}','${c}')">${c}</button>`).join('')}</div>`;
    const bonus=ownedMood()||ownedSleep()||ownedWage()?`<p class="muted">Your stuff gives you: ${ownedMood()?`+${ownedMood()} mood every morning · `:''}${ownedSleep()?`+${Math.round(ownedSleep()*100)}% sleep energy · `:''}${ownedWage()?`+${Math.round(ownedWage()*100)}% pay`:''}</p>`:'';
    openPanel('🛍️ '+s.title,`<p class="muted">${s.blurb}</p>${tabs}`+s.cats[tab].map((i,idx)=>itemRow(sk,tab,i,idx)).join('')+bonus+`<div class="row"><span class="grow">Walk around in the air-con</span><button class="btn sm ghost" onclick="advance(30,{indoor:true});boost(0,2,6);toast('❄️ Ahh, aircon. Mood +6')">30 min</button></div>`,'wide');
    $('panel').dataset.store=sk; $('panel').dataset.cat=tab; });
  window.buyStore=safe(function(sk,cat,idx){ const i=STORES[sk].cats[cat][idx]; if(!i) return;
    if(i.own&&S.owned[i.id]) return;
    if(i.casino){ if(!pay(i.p)) return; closePanel(); advance(45,{indoor:true}); const r=Math.random(); let win=0; if(r<0.05) win=500; else if(r<0.45) win=200;
      S.money+=win; boost(0,-4,win?15:-10); showStory('🎰 Casino',win?`You won <b>${money(win)}</b>! (You spent S$100 on chips.)`:'You lost your S$100 of chips. The house always wins in the end.'); return; }
    if(i.p>0 && !pay(i.p)) return;
    if(i.own){ S.owned[i.id]=1; if(i.alsoOwn) S.owned[i.alsoOwn]=1; if(i.exp) S.exp+=i.exp; toast(`🛍️ Bought ${i.n}!`+(i.mood?` +${i.mood} mood every morning`:''),'ok'); }
    else if(i.give){ for(const [k,v] of Object.entries(i.give)) addInv(k,v); toast(`🛍️ ${i.n} added to your bag`,'ok'); }
    else if(i.meal){ advance(i.meal.min,{indoor:true}); boost(i.meal.h,i.meal.e,i.meal.m); S.stats.meals++; toast(`😋 ${i.n}. Hunger +${i.meal.h}, mood +${i.meal.m}`,'ok'); }
    else if(i.act){ advance(i.act.min,{indoor:true}); boost(0,i.act.e,i.act.m); toast(`🤩 ${i.n}. Mood +${i.act.m}`,'ok'); }
    if(panelOpen) openStore(sk,cat); });

  // malls open the new store screen; buildings that are also sights get a "Shop" button
  window.openMall=safe(function(b){ if(STORES[b.mall]) return openStore(b.mall); });
  const _os=window.openSight;
  window.openSight=safe(function(b){ _os(b); if(b.mall&&STORES[b.mall]) $('pbody').insertAdjacentHTML('afterbegin',`<button class="btn" style="margin:0 0 10px" onclick="openStore('${b.mall}')">🛍️ Shop at ${STORES[b.mall].title}</button>`); });

  // effects: morning mood, extra sleep energy, wage bonus, rice cooker, delivery tips
  const _sl=window.sleep; window.sleep=safe(function(full){ _sl(full); const m=ownedMood(), sp=ownedSleep();
    if(full&&m) boost(0,0,m); if(sp) boost(0,(full?40:10)*sp,0); if(full&&(m||sp)) toast(`✨ Your things: ${m?`+${m} mood`:''}${m&&sp?', ':''}${sp?`+${Math.round((full?40:10)*sp)} energy`:''}`,'ok'); });
  const _wk=window.work; window.work=safe(function(jid){ const j=JOBS[jid], w=ownedWage(); if(!j||!w) return _wk(jid); const base=j.wage; j.wage=base*(1+w); try{ _wk(jid); } finally { j.wage=base; } });
  const _ck=window.cook; window.cook=safe(function(i){ const r=RECIPES[i]; if(!S.owned.ricecooker||!r) return _ck(i); const m=r.min; r.min=Math.ceil(m/2); try{ _ck(i); } finally { r.min=m; } });
  const _cd=window.completeDelivery; window.completeDelivery=safe(function(){ const before=S.money; _cd(); if(S.owned.iphone && S.money>before){ S.money+=1.5; S.stats.earned+=1.5; toast('📱 Extra S$1.50 tip, thanks to fast in-app updates','ok'); } });
  // wardrobe shows everything you own
  const _fa=window.furnAction; window.furnAction=safe(function(a){ if(a!=='wardrobe') return _fa(a);
    const list=ownedList(); openPanel('👔 Your stuff',list.length?list.map(i=>`<div class="row"><span class="grow"><b>${i.n}</b><small>${i.desc||''}</small></span><span class="tag">Owned</span></div>`).join(''):'<p class="muted">You don\'t own anything special yet. Go shopping at ION, Takashimaya, Marina Bay Sands, VivoCity or Jewel!</p>'); });
})();
