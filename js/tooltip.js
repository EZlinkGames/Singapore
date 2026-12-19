// ===== SINGAPORE : hover info for buildings (city view + phone map) =====
(function(){
  const KIND = {
    hdb:['HDB flat block','Public housing. About 80% of Singaporeans live in HDB flats.'],
    hub:['Town hub','Mall, supermarket and town council offices in one building.'],
    kopitiam:['Kopitiam','Neighbourhood coffee shop with several food stalls.'],
    mrt:['MRT station','Tap in with your EZ-Link card here.'],
    dragon:['Playground','Heritage HDB playground.'],
    shophouse:['Shophouse row','Two-storey shophouses with a covered "five-foot way" in front.'],
    ion:['Shopping mall','Orchard Road flagship mall.'], ngeeann:['Shopping mall','Orchard Road landmark.'], bugisj:['Shopping mall','Mall built around conserved shophouse streets.'],
    cathedral:['Cathedral','National Monument.'], raffles:['Heritage hotel','National Monument.'], chijmes:['Heritage complex','Former convent.'],
    gallery:['Museum','National Monument.'], police:['Heritage building','Now government offices.'], clarke:['Riverside quay','Restaurants and nightlife.'],
    mosque:['Mosque','National Monument.'], esplanade:['Performing arts centre','Concert hall and theatre.'], flyer:['Observation wheel','Tourist attraction.'],
    buddha:['Buddhist temple','Chinatown landmark.'], mariamman:['Hindu temple','National Monument.'], pinnacle:['HDB skyscraper','Public housing, 50 storeys.'],
    maxwell:['Hawker centre','Famous for its Hainanese chicken rice.'], fullerton:['Heritage hotel','Former General Post Office.'],
    tower:['Office tower','Raffles Place financial district.'], laupasat:['Hawker centre','Victorian cast-iron market (1894).'],
    mbfc:['Office complex','Banks and offices.'], merlion:['Statue','Singapore\'s national icon.'], artscience:['Museum','Art, science and technology.'],
    mbs:['Integrated resort','Hotel, casino, mall and SkyPark.'], domes:['Conservatories','Cooled glass greenhouses.'], gardenhq:['Visitor centre','Gardens by the Bay.'],
    seven:['7-Eleven','Convenience store, open 24 hours.'],
    hawkerc:['Hawker centre','Cheap local food from many stalls.'], vivo:['Shopping mall','Singapore\'s biggest mall, by the harbour.'], cablecar:['Cable car station','Ride over the water to Sentosa.'],
    barrage:['Dam & park','Fly a kite on the green roof.'], rws:['Integrated resort','Hotels, casino and aquarium.'], fort:['Historic fort','Coastal defence from the 1880s.'],
    beachbar:['Beach kiosk','Food and drinks by the sea.'], lifeguard:['Beach','Swim and relax.'], mustafa:['Department store','Open 24 hours, sells almost everything.'],
    stadium:['Stadium','Concerts and football.'], civicmod:['Public building','Shops, offices and community services.'], jewel:['Airport mall','Glass dome with an indoor waterfall.'], terminal:['Airport terminal','Flights to everywhere.'], carshop:['Car showroom','Buy a car, or rent one by the hour.'],
  };
  const tip=document.createElement('div'); tip.id='bldTip';
  const css=document.createElement('style');
  css.textContent=`#bldTip{position:fixed;z-index:9999;pointer-events:none;display:none;max-width:290px;background:#fbf6ea;border:2px solid #2a2622;border-radius:10px;
    box-shadow:0 4px 0 rgba(42,38,34,.85);padding:9px 12px;font:13px Corbel,"Segoe UI",sans-serif;color:#2a2622;line-height:1.35}
  #bldTip .t{font:700 15px Constantia,Georgia,serif;margin-bottom:2px}
  #bldTip .k{display:inline-block;font:700 10px Bahnschrift,sans-serif;letter-spacing:.06em;text-transform:uppercase;background:#0f7c7a;color:#fff;padding:2px 7px;border-radius:5px;margin-right:4px}
  #bldTip .d{color:#7b7266;font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
  #bldTip .a{margin-top:6px;padding-top:6px;border-top:1px dashed #e3d9c4}
  #bldTip .a div{margin:2px 0}
  #bldTip .ln{color:#fff;font:700 10px Bahnschrift,sans-serif;padding:1px 5px;border-radius:4px;margin-right:3px}
  #bldTip .f{margin-top:6px;color:#4d463e;font-style:italic;font-size:12px}`;
  document.head.appendChild(css); document.body.appendChild(tip);

  function info(b){
    const k=KIND[b.kind]||['Building',''];
    const acts=[];
    if(b.act==='home') acts.push('🏠 <b>Your room</b> (#08-421). Sleep, cook and use your laptop here.');
    if(b.act==='mrt'){ const lines=Object.entries(LINES).filter(([c,l])=>l.st.includes(b.code)).map(([c,l])=>`<span class="ln" style="background:${l.c}">${c}</span>`).join(''); acts.push(`🚇 ${STATIONS[b.code].code} ${lines}`); }
    if(b.act==='shop') acts.push('🏪 7-Eleven: snacks, ready meals and groceries');
    if(b.act==='carshop') acts.push('🚗 Buy a car, or rent one from '+money(32));
    if(b.act==='hawker') acts.push('🍜 Hawker food from '+money(Math.min(...HAWKER[b.menu].map(m=>m[1])))+' · 🛵 food delivery orders');
    if(b.act==='mall') acts.push('🛍️ '+MALL[b.mall].filter(m=>!m.disabled).map(m=>m.n.split(' (')[0]).join(', '));
    if(b.sight && SIGHTS[b.sight]) acts.push('📸 Photo spot (+mood)');
    if(b.sight && typeof ATTRACT!=='undefined' && ATTRACT[b.sight]) acts.push('🎟️ '+ATTRACT[b.sight][0]+' · '+money(ATTRACT[b.sight][1]));
    if(b.job && JOBS[b.job]){ const j=JOBS[b.job], hired=S.jobs&&S.jobs[b.job]; acts.push(`💼 ${j.n} · ${money(j.wage)}/h · ${clockStr(j.start*60)}${hired?' · <b>you work here</b>':''}`); }
    if(S.delivery && S.delivery.to===b) acts.push('📦 <b>Your delivery goes here!</b>');
    if(!b.act && !acts.length) acts.push('<span style="color:#7b7266">Not open to visit</span>');
    let fact = b.sight&&SIGHTS[b.sight] ? SIGHTS[b.sight] : k[1];
    if(fact.length>150) fact=fact.slice(0,fact.lastIndexOf(' ',147))+'…';
    return `<div class="t">${b.name}</div><span class="k">${k[0]}</span><span class="d">${districtAt(b.door.x,b.door.y)}</span>`+
      (fact?`<div class="f">${fact}</div>`:'')+`<div class="a">${acts.map(a=>`<div>${a}</div>`).join('')}</div>`;
  }
  function show(b,mx,my){ if(!b){ hide(); return; } const h=info(b); if(tip._h!==h){ tip.innerHTML=h; tip._h=h; } tip.style.display='block';
    const w=tip.offsetWidth, ht=tip.offsetHeight; let x=mx+16, y=my+16; if(x+w>innerWidth-8) x=mx-w-14; if(y+ht>innerHeight-60) y=my-ht-12; tip.style.left=Math.max(8,x)+'px'; tip.style.top=Math.max(8,y)+'px'; }
  function hide(){ tip.style.display='none'; }

  // How tall each building looks on screen (relative to its height value), so hovering the roof counts too.
  const VIS={ion:3.1,ngeeann:2,cathedral:2.3,chijmes:2,mosque:1.6,flyer:1.4,mariamman:1.1,shophouse:1.4,clarke:2.3,buddha:1.15,maxwell:1.5,raffles:1.5,mbs:1.1,mbfc:1.05,tower:1.1,pinnacle:1.05,
    hub:1.95,kopitiam:1.8,mrt:1.5,hdb:1.15,laupasat:2.3,merlion:1.2,artscience:1.2,domes:2,gallery:1.3,fullerton:1.4,esplanade:1.4,bugisj:2.3,dragon:1.4,police:1.3,gardenhq:1.6};
  function cityHit(mx,my){
    const wx=camX+mx/ZOOM, wy=camY+my/ZOOM; let best=null, bb=-1;
    for(const b of buildings){ const X=b.x*T, W=b.w*T, base=(b.y+b.d)*T, top=base-b.h*T*(VIS[b.kind]||1.2)-T*0.8;
      if(wx>=X-4 && wx<=X+W+4 && wy<=base+4 && wy>=top && base>bb){ best=b; bb=base; } } // front-most wins
    return best;
  }
  let mouse=null, mapHover=false;
  // City-view hover is disabled on purpose: the info card only appears on the phone map screen.
  // Hide the card whenever the map closes.
  (function loop(){ requestAnimationFrame(loop); if(mapHover && !document.getElementById('minimap')){ mapHover=false; hide(); } })();

  // Phone map: buildings are drawn 3 px per tile
  document.addEventListener('mousemove',e=>{
    const m=e.target&&e.target.id==='minimap'?e.target:null;
    if(!m){ if(mapHover){ mapHover=false; hide(); } return; }
    const r=m.getBoundingClientRect(), tx=(e.clientX-r.left)*(m.width/r.width)/3, ty=(e.clientY-r.top)*(m.height/r.height)/3;
    let hit=null; for(const b of buildings) if(tx>=b.x-0.5&&tx<b.x+b.w+0.5&&ty>=b.y-0.5&&ty<b.y+b.d+0.5){ hit=b; break; }
    mapHover=!!hit; show(hit,e.clientX,e.clientY); m.style.cursor=hit?'pointer':'';
  },{passive:true});
  document.addEventListener('mousedown',()=>{ if(!mapHover) hide(); });
})();
