// ===== SINGAPORE : cars, driving and pause menu (part C of extras) =====
(function(){
  if(!Array.isArray(S.cars)) S.cars=[]; if(S.activeCar===undefined) S.activeCar=null; if(S.rental===undefined) S.rental=null; S.driving=false;
  // Prices include the Certificate of Entitlement (COE), which is why cars in Singapore cost so much.
  window.CARS=[
    {id:'vios',n:'Toyota Vios 1.5 (2016, used)',p:21800,col:'#c0c4c8',note:'Used car. Its COE runs out in 14 months'},
    {id:'jazz',n:'Honda Jazz 1.3 (2019, used)',p:56800,col:'#d42e12',note:'Used car. COE valid until 2029'},
    {id:'corolla',n:'Toyota Corolla Altis Hybrid (new)',p:172888,col:'#f5f5f5',note:'New car, Cat A COE included'},
    {id:'model3',n:'Tesla Model 3 RWD (new)',p:198000,col:'#1f2326',note:'Electric, Cat B COE included'},
    {id:'bmw',n:'BMW 330i M Sport (new)',p:289888,col:'#2d4f7c',note:'New car, Cat B COE included'},
  ];
  const RENTALS=[['3 hours',32,180],['Rest of the day (until 23:59)',95,0]];
  const RENT_COL='#ff8c00';
  const s=findSpot(120,46,14,6,18)||findSpot(130,64,14,6,25)||findSpot(80,40,14,6,30);
  if(s) placeBuilding({kind:'carshop',name:'Lion City Motors · Buy & Rent',x:s.x,y:s.y,w:14,d:6,h:4,act:'carshop'});

  function showCar(ctx,x,y,c){ R(ctx,'rgba(0,0,0,.2)',x-24,y+2,50,4); R(ctx,c,x-24,y-12,48,11); ctx.fillStyle=shade(c,-0.15); ctx.beginPath(); ctx.moveTo(x-14,y-12); ctx.lineTo(x-8,y-21); ctx.lineTo(x+10,y-21); ctx.lineTo(x+17,y-12); ctx.fill();
    R(ctx,'#26343b',x-7,y-19,7,6); R(ctx,'#26343b',x+2,y-19,7,6); ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(x-14,y,5,0,7); ctx.arc(x+14,y,5,0,7); ctx.fill(); R(ctx,'#ffe08a',x+21,y-10,3,3); }
  ART.carshop=(ctx,b,X,base,W,H)=>{ const top=base-H;
    R(ctx,'#3b4650',X-6,top-14,W+12,16); sign(ctx,'LION CITY MOTORS',X+W*0.06,top-34,W*0.5,20,'#c8102e','#fff',13); sign(ctx,'BUY · RENT · COE INCLUDED',X+W*0.6,top-30,W*0.34,14,'#1d2b33','#ffd166',8);
    R(ctx,'#bfdde7',X,top,W,H); R(ctx,'#e9e6df',X,base-16,W,16);
    for(let i=0;i<=W;i+=40) R(ctx,'#6f7d86',X+i,top,3,H);
    CARS.slice(0,4).forEach((c,i)=>showCar(ctx,X+50+i*(W-100)/3,base-18,c.col));
    const g=ctx.createLinearGradient(X,top,X+W,base); g.addColorStop(0,'rgba(255,255,255,.35)'); g.addColorStop(0.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(255,255,255,.18)'); ctx.fillStyle=g; ctx.fillRect(X,top,W,H);
    [X-10,X+W+6].forEach(fx=>{ R(ctx,'#777',fx,top-30,3,H+30); R(ctx,'#c8102e',fx+3,top-30,16,10); R(ctx,'#fff',fx+3,top-25,16,5); });
    if(NIGHT>0.3){ ctx.fillStyle='rgba(255,245,210,.25)'; ctx.fillRect(X,top,W,H); } };

  // ---------- shop ----------
  const rentalLeft=()=>S.rental? S.rental.until-absMin():0;
  window.canDrive=()=> (S.cars&&S.cars.length>0) || (S.rental && rentalLeft()>0);
  function carInfo(){ if(S.rental&&rentalLeft()>0 && (!S.activeCar||S.rental.prefer)) return {n:'Rental car',col:RENT_COL,rental:1};
    const c=CARS.find(x=>x.id===S.activeCar)||CARS.find(x=>S.cars.includes(x.id)); return c?{n:c.n.split(' (')[0],col:c.col}:{n:'Rental car',col:RENT_COL,rental:1}; }
  window.openCarShop=safe(function(tab='rent'){
    const tabs=`<div class="tabs">${[['rent','🔑 Rent'],['buy','🚗 Buy'],['garage','🅿️ My cars']].map(([t,l])=>`<button class="${t===tab?'on':''}" onclick="openCarShop('${t}')">${l}</button>`).join('')}</div>`;
    let h='';
    if(tab==='rent'){ h=`<p class="muted">Car sharing, the way most people in Singapore get a car. Petrol and insurance are included.</p>`+
      (S.rental&&rentalLeft()>0?`<div class="jobcard"><div class="jt">🔑 Rental active</div><small>Return by ${clockStr(S.rental.until%1440)} · ${Math.floor(rentalLeft())} min left</small></div>`:'')+
      RENTALS.map((r,i)=>`<div class="row"><span class="ico">🚙</span><span class="grow"><b>${r[0]}</b><small>Toyota Corolla (orange car-sharing car)</small></span><b>${money(r[1])}</b><button class="btn sm" onclick="rentCar(${i})">Rent</button></div>`).join(''); }
    if(tab==='buy') h=`<p class="muted">Singapore has some of the most expensive cars in the world. Every price includes a COE, a 10-year permit to own a car. Owning a car also costs <b>S$85 a week</b> for insurance, road tax and HDB season parking, plus petrol.</p>`+
      CARS.map(c=>`<div class="row"><span class="ico" style="color:${c.col};text-shadow:0 0 1px #000">■</span><span class="grow"><b>${c.n}</b><small>${c.note}</small></span><b>${money(c.p)}</b>${S.cars.includes(c.id)?'<span class="tag">Owned</span>':`<button class="btn sm" onclick="buyCar('${c.id}')">Buy</button>`}</div>`).join('');
    if(tab==='garage') h= S.cars.length? S.cars.map(id=>{ const c=CARS.find(x=>x.id===id); return `<div class="row"><span class="grow"><b>${c.n}</b><small>${id===S.activeCar?'⭐ Your car for driving':''}</small></span>${id===S.activeCar?'':`<button class="btn sm ghost" onclick="useCar('${id}')">Drive this one</button>`} <button class="btn sm" onclick="sellCar('${id}')">Sell ${money(c.p*0.6)}</button></div>`; }).join('')+'<p class="muted">Used cars sell for about 60% of what you paid.</p>' : '<p class="muted">You don\'t own a car yet.</p>';
    h+='<p class="muted">🚗 Drive: stand next to any road and press <b>E</b> or <b>F</b> (controller: <b>A</b>). You can only drive on roads.</p>';
    openPanel('🚗 Lion City Motors',tabs+h);
  });
  window.rentCar=safe(function(i){ const r=RENTALS[i]; if(!pay(r[1])) return; const now=absMin(); const until=r[2]?now+r[2]:S.day*1440+1439;
    S.rental={until:Math.max(until,(S.rental&&S.rental.until)||0),prefer:1}; toast(`🔑 Car rented until ${clockStr(S.rental.until%1440)}. Walk to a road and press E to drive.`,'ok'); openCarShop('rent'); });
  window.buyCar=safe(function(id){ const c=CARS.find(x=>x.id===id); if(S.cars.includes(id)) return; if(!pay(c.p)) return; S.cars.push(id); S.activeCar=id; if(S.rental) S.rental.prefer=0;
    toast(`🎉 You bought a ${c.n}! It costs S$85 a week to keep, charged with your rent.`,'ok'); openCarShop('garage'); });
  window.useCar=safe(function(id){ S.activeCar=id; if(S.rental) S.rental.prefer=0; openCarShop('garage'); });
  window.sellCar=safe(function(id){ const c=CARS.find(x=>x.id===id); if(S.driving&&!S.rental) exitCar(true); S.cars=S.cars.filter(x=>x!==id); if(S.activeCar===id) S.activeCar=S.cars[0]||null; S.money+=c.p*0.6; toast(`💵 Sold the ${c.n} for ${money(c.p*0.6)}`,'ok'); openCarShop('garage'); });

  // ---------- driving ----------
  const isRoad=g=>g===G.ROAD||g===G.BRIDGE;
  function box(x,y,dir){ const hz=dir>=2; return {cx:x,cy:y-8,hw:hz?13:8,hh:hz?8:13}; }
  function onTraffic(b){ for(const c of cars) if(Math.abs(c.x-b.cx)<c.hw+b.hw && Math.abs(c.y-b.cy)<c.hh+b.hh) return true; return false; }
  function fits(x,y,dir,ignoreTraffic){ const b=box(x,y,dir); for(const [ox,oy] of [[-1,-1],[1,-1],[-1,1],[1,1],[0,0]]) if(!isRoad(groundAt(b.cx+ox*b.hw,b.cy+oy*b.hh))) return false; return ignoreTraffic||!onTraffic(b); }
  function roadNear(){ const tx=Math.floor(S.px/T), ty=Math.floor(S.py/T); let best=null,bd=1e9;
    for(let j=-3;j<=3;j++) for(let i=-3;i<=3;i++){ const x=tx+i,y=ty+j; if(x<0||y<0||x>=MW||y>=MH||!isRoad(ground[gi(x,y)])) continue; const px=(x+0.5)*T, py=(y+0.5)*T+8;
      for(const dir of [3,0]) if(fits(px,py,dir,true)){ const d=Math.hypot(px-S.px,py-S.py); if(d<bd){ bd=d; best={px,py,dir}; } break; } } return best; }
  window.enterCar=function(){ if(!canDrive()){ toast('🚗 You need to buy or rent a car first, at Lion City Motors.','bad'); return; } const r=roadNear(); if(!r){ toast('🚗 Walk next to a road first.','bad'); return; }
    S.px=r.px; S.py=r.py; S.dir=r.dir; S.driving=true; const c=carInfo(); toast(`🚗 Driving your ${c.n}. Press E or F to park and get out.`,'ok'); };
  window.exitCar=function(force){ const tx=Math.floor(S.px/T), ty=Math.floor(S.py/T); let best=null,bd=1e9;
    for(let j=-4;j<=4;j++) for(let i=-4;i<=4;i++){ const x=tx+i,y=ty+j; if(x<0||y<0||x>=MW||y>=MH) continue; const k=gi(x,y); if(solid[k]||isRoad(ground[k])||ground[k]===G.WATER) continue;
      const px=(x+0.5)*T, py=(y+0.85)*T; if(isSolidPx(px-8,py)||isSolidPx(px+8,py)||isSolidPx(px,py-9)) continue; const d=Math.hypot(px-S.px,py-S.py); if(d<bd){ bd=d; best={px,py}; } }
    if(!best && !force){ toast('🚫 No place to get out here. Drive closer to the pavement.','bad'); return; }
    S.driving=false; if(best){ S.px=best.px; S.py=best.py; } else if(window.ensureFree) ensureFree(); S.dir=0; };
  window.toggleCar=()=> S.driving?exitCar():enterCar();
  let fuelAcc=0;
  function drive(dx,dy,dt){ let want=dy>0?0:dy<0?1:dx<0?2:3; if(Math.abs(dx)>Math.abs(dy)) want=dx<0?2:3;
    const stuck=onTraffic(box(S.px,S.py,S.dir)); if(fits(S.px,S.py,want,stuck)) S.dir=want;
    const sp=(keys['shift']?330:220), x0=S.px, y0=S.py, nx=S.px+dx*sp*dt, ny=S.py+dy*sp*dt;
    if(fits(nx,S.py,S.dir,stuck)) S.px=nx; if(fits(S.px,ny,S.dir,stuck)) S.py=ny;
    P.anim+=dt*6; const moved=Math.hypot(S.px-x0,S.py-y0)/T;
    if(!carInfo().rental){ fuelAcc+=moved*0.012; if(fuelAcc>=0.5){ S.money-=fuelAcc; fuelAcc=0; } } }
  window.updatePlayer=function(dt){
    if(uiOpen()){ P.moving=false; return; }
    let dx=0,dy=0; if(keys['w']||keys['arrowup'])dy--; if(keys['s']||keys['arrowdown'])dy++; if(keys['a']||keys['arrowleft'])dx--; if(keys['d']||keys['arrowright'])dx++;
    P.moving=!!(dx||dy); if(!P.moving) return; if(dx&&dy){ dx*=0.7071; dy*=0.7071; }
    if(S.scene==='city' && S.driving) return drive(dx,dy,dt);
    S.dir=dy>0?0:dy<0?1:dx<0?2:3; if(Math.abs(dx)>Math.abs(dy)) S.dir=dx<0?2:3;
    let sp=WALK_SPEED*(S.owned&&S.owned.shoes?1.15:1)*(S.owned&&S.owned.bicycle?1.3:1)*(S.energy<15?0.7:1); const run=keys['shift']&&S.energy>10; if(run){ sp*=1.6; S.energy-=dt*0.08; }
    P.anim+=dt*(run?14:9); const nx=S.px+dx*sp*dt, ny=S.py+dy*sp*dt;
    if(S.scene==='city'){ if(!blockedCity(nx,S.py)) S.px=nx; if(!blockedCity(S.px,ny)) S.py=ny; }
    else { if(!blockedHome(nx,S.py)) S.px=nx; if(!blockedHome(S.px,ny)) S.py=ny; const h=HOMES[S.home]||HOMES[0]; if(S.py>h.H*T-4 && S.px>2*T && S.px<3*T) exitHome(); } };
  const _ex=window.exitHome; window.exitHome=function(){ S.driving=false; _ex(); };
  const _dp=window.drawPerson;
  window.drawPerson=function(x,y,dir,anim,look,moving){ if(look===PLOOK && S.driving && S.scene==='city'){ const hz=dir>=2, c=carInfo();
      drawCar({x,y:y-8,hw:hz?13:8,hh:hz?8:13,type:'car',col:c.col,r:{horiz:hz},fwd:(dir===3||dir===0)?1:-1});
      if(c.rental){ R(ctx,'#fff',x-4,y-14,8,3); } return; }
    return _dp(x,y,dir,anim,look,moving); };

  // ---------- interact / keys / pause ----------
  const _in=window.interact;
  window.interact=safe(function(){ if(S.scene==='city'&&S.driving) return exitCar(); const it=nearbyInteraction();
    if(S.scene==='city' && it && it.type==='building' && it.b.act==='carshop') return openCarShop();
    if(S.scene==='city' && !it && canDrive() && roadNear()) return enterCar(); return _in(); });
  window.openPause=function(){ openPanel('⏸️ Game paused',`<p class="muted">${dateStr()} · ${clockStr()} · Time is stopped.</p><div class="pausebtns">
    <button class="btn" onclick="closePanel()">▶ Resume</button><button class="btn ghost" onclick="saveGame();toast('💾 Game saved','ok')">💾 Save game</button>
    <button class="btn ghost" onclick="openPhone('help')">🎮 Controls</button><button class="btn ghost" onclick="if(confirm('Delete your save and restart?')){wipeSave();location.reload()}">↺ Restart life</button></div>
    <p class="muted">Press Esc again to resume.</p>`,'pause'); };
  const _ok=window.onKey;
  window.onKey=function(e){ const k=(e.key||'').toLowerCase(), free=S.started&&!panelOpen&&!storyOpen;
    if(free && k==='escape'){ e.preventDefault(); openPause(); return; }
    if(free && k==='f' && S.scene==='city'){ toggleCar(); return; }
    return _ok(e); };
  document.addEventListener('visibilitychange',()=>{ if(document.hidden && S.started && !panelOpen && !storyOpen && !S.over) openPause(); });

  // ---------- HUD additions + rental timer ----------
  const chip=document.createElement('div'); chip.id='hCar'; const tr=document.getElementById('tr'); if(tr) tr.appendChild(chip);
  const _hud=window.updateHUD;
  const put=(id,t)=>{ const el=$(id); if(el.textContent!==t) el.textContent=t; hudCache[id]=t; };
  window.updateHUD=function(){ _hud(); if(!S.started) return;
    if(S.rental && rentalLeft()<=0){ S.rental=null; toast('🔑 Your rental car has been returned.','ok'); if(S.driving && !S.cars.length) exitCar(true); }
    if(S.scene!=='city') S.driving=false;
    const h=HOMES[S.home]||HOMES[0], nd=7-(S.day%7);
    put('hRent', S.debt>0?`⚠️ Arrears ${money(S.debt)}`:`Rent S$${weeklyDue()} in ${nd}d`);
    if(S.scene==='home') put('hPlace',h.unit);
    if(!uiOpen()){ let p=null; const it=nearbyInteraction();
      if(S.scene==='city'&&S.driving) p='Park and get out';
      else if(S.scene==='city' && !it && canDrive() && roadNear()) p='Get in your car';
      else if(it&&it.type==='furn'&&['tv','shower','storage'].includes(it.f.act)) p={tv:'Sofa & TV',shower:'Shower',storage:'Storage chest'}[it.f.act];
      if(p){ $('prompt').style.display='flex'; put('promptTxt',p); } }
    const ct= canDrive()? `🚗 ${carInfo().n}${S.rental&&rentalLeft()>0?` · ${Math.floor(rentalLeft())} min`:''} · ${S.driving?'driving':'E/F at a road'}`:'';
    if(chip.textContent!==ct) chip.textContent=ct; chip.style.display=ct?'block':'none'; };
})();
