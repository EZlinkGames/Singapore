// ===== SINGAPORE : housing upgrades (part B of extras) =====
(function(){
  const F=(id,x,y,w,h,act,decor)=>({id,x,y,w:w||1,h:h||1,act:act||null,decor:!!decor});
  window.HOMES=[
    {n:'Rented room',unit:'Blk 79C Toa Payoh · #08-421',W:6,H:6,rent:320,util:32,dep:0,mood:0,floor:'vinyl',wall:'#efe6d2',win:[[2.1,0.9]],
      perks:'Bed, single hob, fridge and desk. Shared bathroom.',
      furn:[F('bed',0,0,1,2,'sleep'),F('desk',1,0,1,1,'laptop'),F('sink',3,0,1,1,'cook'),F('stove',4,0,1,1,'cook'),F('fridge',5,0,1,1,'fridge'),F('table',3,3,2,1,'eat'),F('wardrobe',0,4,1,2,'wardrobe'),F('shoe',5,5)]},
    {n:'1-room HDB flat',unit:'Blk 79C Toa Payoh · #11-305',W:8,H:7,rent:450,util:38,dep:900,mood:3,floor:'tile',wall:'#e9efe6',win:[[2.1,1.4]],
      perks:'Your own shower, a sofa and TV. +3 mood every morning.',
      furn:[F('bed',0,0,1,2,'sleep'),F('desk',1,0,1,1,'laptop'),F('plant',3,0),F('sink',4,0,1,1,'cook'),F('stove',5,0,1,1,'cook'),F('fridge',6,0,1,1,'fridge'),F('shelf',7,0),
        F('table',3,3,2,1,'eat'),F('wardrobe',0,5,1,2,'wardrobe'),F('sofa',5,4,2,1,'tv'),F('rug',5,5,2,1,null,1),F('tvstand',5,6,2,1),F('shower',7,5,1,2,'shower')]},
    {n:'3-room HDB flat',unit:'Blk 79C Toa Payoh · #14-112',W:10,H:8,rent:700,util:55,dep:1400,mood:6,floor:'parquet',wall:'#f3ece0',win:[[3,2.2],[6.3,1.4]],
      perks:'Queen bed, a real kitchen, a living room and a bathroom. +6 mood every morning.',
      furn:[F('bigbed',0,0,2,2,'sleep'),F('desk',2,0,1,1,'laptop'),F('shelf',3,0),F('sink',6,0,1,1,'cook'),F('stove',7,0,1,1,'cook'),F('fridge',8,0,1,1,'fridge'),F('plant',9,0),
        F('table',4,3,3,1,'eat'),F('wardrobe',0,6,1,2,'wardrobe'),F('shelf',1,7),F('sofa',6,5,3,1,'tv'),F('rug',6,6,3,1,null,1),F('tvstand',6,7,3,1),F('shower',9,3,1,2,'shower'),F('plant',9,7)]},
    {n:'HDB executive maisonette',unit:'Blk 79C Toa Payoh · #20-01',W:12,H:9,rent:950,util:70,dep:1900,mood:9,floor:'marble',wall:'#f6f3ee',win:[[2.6,4.6],[8.2,2.6]],
      perks:'The biggest HDB flat type: a huge living room with a skyline view. +9 mood every morning.',
      furn:[F('bigbed',0,0,2,2,'sleep'),F('desk',2,0,1,1,'laptop'),F('shelf',3,0),F('plant',5,0),F('sink',7,0,1,1,'cook'),F('stove',8,0,1,1,'cook'),F('stove',9,0,1,1,'cook'),F('fridge',10,0,1,1,'fridge'),F('shelf',11,0),
        F('rug',4,2,5,3,null,1),F('table',5,3,3,1,'eat'),F('wardrobe',0,7,1,2,'wardrobe'),F('shelf',1,8),F('sofa',7,6,4,1,'tv'),F('rug',7,7,4,1,null,1),F('tvstand',7,8,4,1),F('shower',11,3,1,2,'shower'),F('plant',11,8),F('plant',4,8)]},
  ];
  const MOVERS=180;
  // ---------- storage chest (10 of the same item per slot; bigger homes have more slots) ----------
  [[5,3],[7,2],[9,1],[11,1]].forEach(([x,y],i)=>HOMES[i].furn.push(F('chest',x,y,1,1,'storage')));
  const HOME_SLOTS=[50,70,100,140], STACK=10; if(!Array.isArray(S.storage)) S.storage=[]; let moveAll=false;
  const slotsNow=()=>HOME_SLOTS[S.home]||50;
  Object.defineProperty(window,'STORAGE_SLOTS',{get:slotsNow});
  // older saves allowed 30 per slot: split those into stacks of 10
  (function(){ const out=[]; for(const s of S.storage){ let n=s.n; while(n>0){ out.push({id:s.id,n:Math.min(STACK,n)}); n-=STACK; } } S.storage=out; })();
  const SLOTS_LABEL=()=>slotsNow();
  const used=()=>S.storage.length;
  function storeOne(id){ let s=S.storage.find(x=>x.id===id&&x.n<STACK); if(!s){ if(used()>=slotsNow()){ toast(`📦 Your storage is full (${slotsNow()} slots). A bigger home has more room!`,'bad'); return false; } s={id,n:0}; S.storage.push(s); } s.n++; addInv(id,-1); return true; }
  window.storeItem=safe(function(id){ let n=moveAll?(S.inv[id]||0):1; while(n-->0&&S.inv[id]>0) if(!storeOne(id)) break; SFX&&SFX.pop&&SFX.pop(); openStorage(); });
  window.takeItem=safe(function(i){ const s=S.storage[i]; if(!s) return; const n=moveAll?s.n:1; s.n-=n; addInv(s.id,n); if(s.n<=0) S.storage.splice(i,1); SFX&&SFX.pop&&SFX.pop(); openStorage(); });
  window.storeAllOf=safe(function(kind){ for(const id of Object.keys(S.inv)){ const it=ITEMS[id]; if(!it) continue; const isFood=!!it.eat; if(kind==='food'&&!isFood) continue; if(kind==='ingr'&&isFood) continue; while(S.inv[id]>0) if(!storeOne(id)) return openStorage(); } openStorage(); });
  window.storageToggle=()=>{ moveAll=!moveAll; openStorage(); };
  window.openStorage=function(){ const it=id=>ITEMS[id]||{n:id,i:'❔'}, SLOTS=Math.max(slotsNow(),used());
    const bag=Object.entries(S.inv).filter(([id,n])=>n>0&&ITEMS[id]).map(([id,n])=>`<button class="stslot" title="${it(id).n}" onclick="storeItem('${id}')">${it(id).i}<b>${n}</b></button>`).join('');
    let grid=''; for(let i=0;i<SLOTS;i++){ const s=S.storage[i]; grid+= s?`<button class="stslot" title="${it(s.id).n}" onclick="takeItem(${i})">${it(s.id).i}<b>${s.n}</b></button>`:'<span class="stslot empty"></span>'; }
    openPanel('📦 Storage',`<p class="muted">Click an item to move it. Your bag is on the left and your storage is on the right. Each slot holds up to ${STACK} of the same item.</p>
      <div class="stbar"><button class="btn sm ${moveAll?'':'ghost'}" onclick="storageToggle()">Move: ${moveAll?'whole stack':'one at a time'}</button>
        <button class="btn sm ghost" onclick="storeAllOf('ingr')">Store all ingredients</button><button class="btn sm ghost" onclick="storeAllOf('food')">Store all food</button><span class="muted">${used()} / ${slotsNow()} slots used · holds ${slotsNow()*STACK} items${S.home<HOMES.length-1?` · a bigger home gives ${HOME_SLOTS[S.home+1]} slots`:''}</span></div>
      <div class="stwrap"><div><h3 class="sec">🎒 Bag</h3><div class="stgrid bag">${bag||'<p class="muted">Your bag is empty.</p>'}</div></div>
        <div><h3 class="sec">📦 Storage</h3><div class="stgrid">${grid}</div></div></div>`,'wide');
  };
  const stcss=document.createElement('style'); stcss.textContent=`.stwrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:16px}
    .stgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px;background:#f3ead6;border:2px solid #2a2622;border-radius:12px;padding:8px}.stgrid.bag{background:#e7f2ee}
    .stslot{position:relative;aspect-ratio:1;border:2px solid #b9a882;border-radius:10px;background:#fffaf0;font-size:22px;display:grid;place-items:center;cursor:pointer;padding:0}
    .stslot:hover{background:#fff1c2;border-color:#d9a521;transform:translateY(-1px)} .stslot b{position:absolute;right:3px;bottom:1px;font:700 11px Bahnschrift,sans-serif}
    .stslot.empty{background:rgba(255,255,255,.35);border-style:dashed;cursor:default}
    .stbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0 10px} @media(max-width:700px){.stwrap{grid-template-columns:1fr}}`; document.head.appendChild(stcss);
  if(!(S.home>=0&&S.home<HOMES.length)) S.home=0; if(!isFinite(S.paidAtHome)) S.paidAtHome=0;
  const L=()=>HOMES[S.home]||HOMES[0];
  window.carWeekly=()=> (S.cars&&S.cars.length||0)*85;
  window.weeklyDue=()=> L().rent+L().util+carWeekly();

  // ---------- rent ----------
  window.chargeRent=function(){ const h=L(), car=carWeekly(), due=h.rent+h.util+car;
    if(S.money>=due){ S.money-=due; S.arrears=0; S.paidAtHome=(S.paidAtHome||0)+1;
      toast(`🏠 GIRO deduction: rent S$${h.rent} + utilities S$${h.util}${car?` + car costs S$${car}`:''} paid.`+(S.paidAtHome===1&&S.home<HOMES.length-1?'<br>✨ You can now upgrade your home on your laptop!':''),'ok'); }
    else { S.debt+=due; S.arrears++; toast(`⚠️ Rent payment FAILED (need S$${due}). Arrears: ${S.arrears}/3. Pay on your laptop!`,'bad');
      if(S.arrears>=3) gameOver('Evicted',`Three weeks of unpaid rent. The landlord changed the locks on ${h.unit.split('· ')[1]}.`); } };

  // ---------- laptop: housing tab ----------
  function canUpgrade(){ return S.debt<=0 && (S.paidAtHome||0)>=1; }
  function homeHTML(){ const cur=L(); let h=`<div class="jobcard"><div class="jt">🏠 ${cur.n} <b>S$${cur.rent+cur.util}/week</b></div><small>${cur.unit} · ${cur.W} × ${cur.H} m · ${cur.perks}</small></div>`;
    const ok=canUpgrade();
    h+=`<p class="${ok?'muted':'bad'}">${ok?'✅ Your rent is fully paid. You can upgrade.':`🔒 To upgrade, pay at least one full week of rent here with no arrears. Weeks paid here: ${S.paidAtHome||0}${S.debt>0?` · arrears ${money(S.debt)}`:''}.`}</p>`;
    HOMES.forEach((t,i)=>{ if(i<=S.home) return; const cost=t.dep+MOVERS;
      h+=`<div class="row"><span class="grow"><b>${t.n}</b> · ${t.W} × ${t.H} m<small>${t.perks} 📦 Storage: ${HOME_SLOTS[i]} slots (${HOME_SLOTS[i]*STACK} items).<br>Rent S$${t.rent} + utilities S$${t.util} per week · move-in: deposit S$${t.dep} + movers S$${MOVERS}</small></span><b>${money(cost)}</b>${ok?`<button class="btn sm" onclick="upgradeHome(${i})">Move in</button>`:''}</div>`; });
    if(S.home===HOMES.length-1) h+='<p class="muted">🏆 You already live in the biggest flat type. Next step: your own BTO flat!</p>';
    return h; }
  window.upgradeHome=safe(function(i){ const t=HOMES[i]; if(!t||i<=S.home||!canUpgrade()) return; if(!pay(t.dep+MOVERS)) return;
    S.home=i; S.paidAtHome=0; if(S.scene==='home'){ S.px=2.5*T; S.py=(t.H-0.6)*T; } closePanel(); fade(); advance(120,{indoor:true});
    showStory('📦 New home!',`You moved into a <b>${t.n}</b> (${t.W} × ${t.H} m) at ${t.unit}.<br><br>${t.perks}<br><br>New weekly rent: <b>S$${t.rent+t.util}</b> (rent + utilities), every Monday at 08:00.`); });
  const _ol=window.openLaptop;
  function addTab(active){ const tabs=$('pbody').querySelector('.tabs'); if(!tabs) return; const b=document.createElement('button'); b.textContent='🏠 Housing'; b.onclick=()=>openLaptop('home');
    if(active){ tabs.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); } tabs.appendChild(b); }
  window.openLaptop=safe(function(tab){
    if(tab==='home'){ _ol('jobs'); const body=$('pbody'), tabs=body.querySelector('.tabs'); body.innerHTML=''; if(tabs) body.appendChild(tabs); addTab(true); body.insertAdjacentHTML('beforeend',homeHTML()); return; }
    _ol(tab); addTab(false);
    if(tab==='bank'){ const kv=[...$('pbody').querySelectorAll('.kv > *')]; kv.forEach((el,i)=>{ if(el.textContent.startsWith('Weekly rent')){ el.textContent='Weekly rent ('+L().n+')'; kv[i+1].textContent='S$'+L().rent; } if(el.textContent==='SP utilities') kv[i+1].textContent='S$'+L().util; });
      const k=$('pbody').querySelector('.kv'); if(k&&carWeekly()) k.insertAdjacentHTML('beforeend',`<span>Car costs (insurance, road tax, parking)</span><b>S$${carWeekly()}</b>`); }
  });

  // ---------- bigger interiors ----------
  window.blockedHome=function(x,y){ const h=L(), hw=P.w/2; if(x-hw<0||x+hw>h.W*T||y-P.h<T*0.25) return true; if(y>h.H*T-2 && !(x>2*T&&x<3*T)) return true;
    for(const f of h.furn){ if(f.decor) continue; if(x+hw>f.x*T&&x-hw<(f.x+f.w)*T&&y>f.y*T&&y-P.h<(f.y+f.h)*T-4) return true; } return false; };
  const _ni=window.nearbyInteraction;
  window.nearbyInteraction=function(){ if(S.scene!=='home') return _ni(); const h=L();
    const fx=S.px+[0,0,-20,20][S.dir], fy=S.py-5+[18,-18,0,0][S.dir];
    for(const f of h.furn){ if(!f.act) continue; if(fx>f.x*T-6&&fx<(f.x+f.w)*T+6&&fy>f.y*T-T*0.6&&fy<(f.y+f.h)*T+6) return {type:'furn',f}; }
    if(S.py>(h.H-1)*T && S.px>1.6*T && S.px<3.4*T) return {type:'exit'}; return null; };
  window.enterHome=function(){ if(S.driving&&window.exitCar) exitCar(true); S.scene='home'; S.px=2.5*T; S.py=(L().H-0.4)*T; S.dir=1; fade(); };
  const _fa=window.furnAction;
  window.furnAction=safe(function(a){
    if(a==='storage') return openStorage();
    if(a==='tv') return openPanel('📺 Sofa & TV',`<p class="muted">Put your feet up. Tonight on TV: a local drama, the football, or a cooking show.</p><button class="btn" onclick="watchTV(60)">Watch 1 hour (+12 mood)</button> <button class="btn ghost" onclick="watchTV(30)">Quick 30 min (+6)</button>`);
    if(a==='shower'){ advance(15,{indoor:true}); boost(0,4,7); toast('🚿 Cold shower in the heat. Shiok! Mood +7','ok'); return; }
    return _fa(a); });
  window.watchTV=safe(function(m){ closePanel(); advance(m,{indoor:true}); boost(0,1,m/5); toast(`📺 Relaxed for ${m} minutes. Mood +${m/5}`,'ok'); });
  const _sl=window.sleep; window.sleep=safe(function(full){ _sl(full); if(full&&L().mood){ boost(0,0,L().mood); } });

  function sky(){ const m=S.min; return m<6*60||m>20*60?'#1b2140':m<7.5*60?'#f6a26b':m>18.5*60?'#e8775b':'#9fd3ee'; }
  function homeWindow(x,w){ const night=S.min<6.5*60||S.min>19.5*60; R(ctx,'#fff',x,-T*1.35,w,T*0.95); R(ctx,sky(),x+2,-T*1.3,w-4,T*0.85);
    for(let i=0;i<(w-6)/5;i++){ const bh=T*0.18+((i*37)%11)*1.6; R(ctx,night?(i%3?'#ffd98a':'#3a3f5a'):'#9aa8b0',x+3+i*5,-T*0.47-bh,4,bh); }
    R(ctx,'#fff',x+w/2-1,-T*1.35,2,T*0.95); R(ctx,'rgba(255,255,255,.25)',x+4,-T*1.28,w*0.2,T*0.8); }
  function floorTile(h,i,j){ const x=i*T,y=j*T;
    if(h.floor==='vinyl'){ R(ctx,(i+j)%2?'#c79a66':'#c2935f',x,y,T,T); R(ctx,'rgba(0,0,0,.08)',x,y+T/2,T,1); }
    else if(h.floor==='tile'){ R(ctx,'#e8e4dc',x,y,T,T); R(ctx,'rgba(0,0,0,.08)',x,y,T,1); R(ctx,'rgba(0,0,0,.08)',x,y,1,T); }
    else if(h.floor==='parquet'){ for(let k=0;k<4;k++) R(ctx,(i+j+k)%2?'#b8834f':'#a9743f',x+((j%2)?k*8:0),y+((j%2)?0:k*8),(j%2)?8:T,(j%2)?T:8); }
    else { R(ctx,(i+j)%2?'#f1eee9':'#e6e2db',x,y,T,T); R(ctx,'rgba(150,140,130,.15)',x+((i*13)%T),y,1,T); } }
  function drawF(f){ const x=f.x*T,y=f.y*T,w=f.w*T,h=f.h*T;
    switch(f.id){
      case 'chest': R(ctx,'rgba(0,0,0,.18)',x+3,y+T-6,T-4,5); R(ctx,'#8d5a2b',x+3,y+4,T-6,T-8); R(ctx,'#a66b35',x+3,y-6,T-6,12); R(ctx,'#6d4220',x+3,y+5,T-6,2);
        R(ctx,'#d4af37',x+3,y-6,3,T-2); R(ctx,'#d4af37',x+T-6,y-6,3,T-2); R(ctx,'#d4af37',x+T/2-3,y+2,6,7); R(ctx,'#2a2622',x+T/2-1,y+5,2,2); break;
      case 'bed': R(ctx,'#6b4b2e',x+1,y-6,T-2,2*T+4); R(ctx,'#f3f1ea',x+3,y,T-6,2*T-4); R(ctx,'#7fa7c9',x+3,y+T*0.6,T-6,T*1.3); R(ctx,'#fff',x+5,y+2,T-10,9); break;
      case 'bigbed': R(ctx,'#5d3f24',x+1,y-8,w-2,h+6); R(ctx,'#f6f4ee',x+3,y,w-6,h-4); R(ctx,'#c9a0dc',x+3,y+T*0.6,w-6,h-T*0.7); R(ctx,'#fff',x+5,y+2,w/2-7,9); R(ctx,'#fff',x+w/2+2,y+2,w/2-7,9); break;
      case 'desk': R(ctx,'#a77b4f',x+2,y-8,T-4,T); R(ctx,'#333',x+8,y-6,16,11); R(ctx,'#7fd3ff',x+9,y-5,14,8); break;
      case 'sink': R(ctx,'#9fa7ad',x+5,y-6,T-10,14); R(ctx,'#ccc',x+14,y-12,3,8); break;
      case 'stove': R(ctx,'#2d2d2d',x+3,y-6,T-6,16); ctx.fillStyle=S.cooking?'#ff6a2a':'#555'; ctx.beginPath(); ctx.arc(x+11,y+2,4,0,7); ctx.arc(x+22,y+2,4,0,7); ctx.fill(); break;
      case 'fridge': R(ctx,'#eef1f2',x+2,y-T,T-4,T*1.8); R(ctx,'#c9cfd2',x+2,y-T*0.2,T-4,2); R(ctx,'#999',x+T-9,y-T*0.7,2,10); break;
      case 'table': R(ctx,'#8b5e34',x+4,y,w-8,T-6); R(ctx,'#a8743f',x+4,y,w-8,4); R(ctx,'#6d4626',x+10,y+T-6,6,6); R(ctx,'#6d4626',x+w-16,y+T-6,6,6); R(ctx,'#9c6b3c',x+w*0.2,y+T+4,T*0.6,T*0.5); break;
      case 'wardrobe': R(ctx,'#7a5634',x+1,y-T*0.8,T-2,h+T*0.8-2); R(ctx,'#5d3f24',x+T/2,y-T*0.6,1,h); R(ctx,'#d4af37',x+T/2-4,y+T*0.3,2,5); R(ctx,'#d4af37',x+T/2+3,y+T*0.3,2,5); break;
      case 'shoe': R(ctx,'#a1887f',x+3,y+8,T-6,T-12); R(ctx,'#333',x+7,y+12,7,4); R(ctx,'#c0392b',x+17,y+12,7,4); break;
      case 'plant': R(ctx,'#b5651d',x+10,y+12,12,14); ctx.fillStyle='#2e7d32'; ctx.beginPath(); ctx.arc(x+16,y+6,11,0,7); ctx.fill(); ctx.fillStyle='#43a047'; ctx.beginPath(); ctx.arc(x+12,y+2,6,0,7); ctx.fill(); break;
      case 'shelf': R(ctx,'#6d4c33',x+2,y-T*0.9,T-4,T*1.7); for(let k=0;k<4;k++){ R(ctx,'#4e3423',x+2,y-T*0.9+k*13+11,T-4,2); for(let b=0;b<4;b++) R(ctx,['#c0392b','#2980b9','#f1c40f','#27ae60'][(k+b)%4],x+5+b*6,y-T*0.9+k*13+2,4,9); } break;
      case 'sofa': R(ctx,'#3d5a80',x+2,y+2,w-4,T-6); R(ctx,'#2c4363',x+2,y+T-12,w-4,8); R(ctx,'#4f6f99',x+2,y+2,8,T-6); R(ctx,'#4f6f99',x+w-10,y+2,8,T-6); for(let k=1;k<f.w;k++) R(ctx,'#2c4363',x+k*T,y+4,1,T-12); break;
      case 'rug': R(ctx,'#c86b5a',x+2,y+2,w-4,h-4); R(ctx,'#e8b04b',x+6,y+6,w-12,h-12); R(ctx,'#c86b5a',x+10,y+10,w-20,Math.max(2,h-20)); break;
      case 'tvstand': R(ctx,'#3b2f2a',x+4,y+10,w-8,T-12); R(ctx,'#111',x+w*0.2,y-8,w*0.6,20); const on=S.min%60<59; R(ctx,on?`hsl(${(S.min*7)%360},50%,55%)`:'#223',x+w*0.2+2,y-6,w*0.6-4,16); break;
      case 'shower': R(ctx,'#cfe3ea',x+2,y+2,w-4,h-4); R(ctx,'#a9c6d1',x+2,y+2,w-4,3); R(ctx,'#9aa',x+w-10,y+6,4,10); for(let k=0;k<5;k++) R(ctx,'rgba(255,255,255,.6)',x+8+k*3,y+12+(k*7)%14,1,6); R(ctx,'#e0e8ec',x+4,y+h-8,w-8,4); break;
    } }
  window.renderHome=function(){ const h=L(), W=h.W, H=h.H;
    const Z=Math.min(VW/(T*(W+3)),VH/(T*(H+3.8))), ox=VW/2-W/2*T*Z, oy=VH/2-(H/2-0.8)*T*Z;
    ctx.setTransform(DPR,0,0,DPR,0,0); ctx.fillStyle='#2b2a33'; ctx.fillRect(0,0,VW,VH);
    ctx.setTransform(DPR*Z,0,0,DPR*Z,ox*DPR,oy*DPR);
    R(ctx,h.wall,0,-T*1.6,W*T,T*1.6); R(ctx,shade(h.wall,-0.12),0,-6,W*T,6);
    h.win.forEach(([wx,ww])=>homeWindow(wx*T,ww*T));
    for(let j=0;j<H;j++) for(let i=0;i<W;i++) floorTile(h,i,j);
    R(ctx,'#8a6a45',-6,-T*1.6,6,T*(H+1.6)); R(ctx,'#8a6a45',W*T,-T*1.6,6,T*(H+1.6)); R(ctx,'#8a6a45',0,H*T,2*T,6); R(ctx,'#8a6a45',3*T,H*T,(W-3)*T,6); R(ctx,'#5a3d22',2*T,H*T,T,4);
    label(ctx,h.unit.split('· ')[1]+'  ·  '+h.n,W*T/2,H*T+16,9,'#cfc3ad');
    const k=h.furn.filter(f=>['sink','stove','fridge'].includes(f.id)&&f.y===0); if(k.length){ const a=Math.min(...k.map(f=>f.x)), b=Math.max(...k.map(f=>f.x+1)); R(ctx,'#d9d4cc',a*T,-T*0.4,(b-a)*T,T*1.3); R(ctx,'#bdb7ad',a*T,T*0.75,(b-a)*T,4); }
    h.furn.filter(f=>f.decor).forEach(drawF);
    if(S.owned&&S.owned.fan){ const a=performance.now()/80; R(ctx,'#ddd',T*2.5-1,T*0.3,2,18); ctx.fillStyle='#bbb'; ctx.beginPath(); ctx.ellipse(T*2.5,T*0.3,Math.max(0.5,8*Math.abs(Math.cos(a))),8,0,0,7); ctx.fill(); }
    const solidF=h.furn.filter(f=>!f.decor).sort((a,b)=>(a.y+a.h)-(b.y+b.h)); let drawn=false;
    for(const f of solidF){ if(!drawn && S.py<(f.y+f.h)*T-2){ drawPerson(S.px,S.py,S.dir,P.anim,PLOOK,P.moving); drawn=true; } drawF(f); }
    if(!drawn) drawPerson(S.px,S.py,S.dir,P.anim,PLOOK,P.moving);
    const a=performance.now()/120; ctx.fillStyle='rgba(0,0,0,.08)'; for(let i=0;i<3;i++){ const aa=a+i*2.09; ctx.beginPath(); ctx.ellipse(W*T/2+Math.cos(aa)*22,H*T*0.45+Math.sin(aa)*22,14,4,aa,0,7); ctx.fill(); }
    ctx.setTransform(DPR,0,0,DPR,0,0); NIGHT=(S.min<6.5*60||S.min>19.5*60)?1:0; if(NIGHT){ ctx.fillStyle='rgba(30,25,60,.18)'; ctx.fillRect(0,0,VW,VH); } };
})();
