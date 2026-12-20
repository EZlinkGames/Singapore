// ===== SINGAPORE : "Maps Lah!" navigation app =====
(function(){
  // ---------- street names ----------
  function roadName(r){ const x=r.x, y=r.y;
    if(r.horiz){ const seg=(n)=>n.find(([lim])=>x+2<lim)||n[n.length-1]; const at=(arr)=>{ for(const [lim,nm] of arr) if(mid<lim) return nm; return arr[arr.length-1][1]; }; const mid=r.x+r.w/2;
      const N={24:[[60,'Toa Payoh Lorong 1'],[140,'Orchard Road'],[180,'Rochor Road'],[222,'Serangoon Road'],[262,'Sims Avenue'],[999,'Tampines Avenue']],
               56:[[60,'Kim Keat Road'],[104,'Bras Basah Road'],[140,'Stamford Road'],[180,'Nicoll Highway'],[262,'Mountbatten Road'],[999,'Tampines Road']],
               84:[[60,'Upper Cross Street'],[112,'River Valley Road'],[180,'Esplanade Drive'],[222,'Kallang Road'],[999,'Airport Boulevard']],
               124:[[60,'Cantonment Road'],[112,'Shenton Way'],[180,'Marina Boulevard'],[999,'East Coast Road']],150:[[64,'Tiong Bahru Road'],[106,'Telok Blangah Road'],[999,'Keppel Road']]};
      return N[y]?N[y]:[[999,'the road']]; }
    const V={24:y<100?'Toa Payoh Lorong 6':'Jalan Bukit Merah',60:y<56?'Thomson Road':y<124?'New Bridge Road':'Outram Road',104:y<88?'Victoria Street':'Anson Road',140:'Beach Road',164:y<128?'Raffles Avenue':'Gardens Way',180:'Kallang Road',222:'Paya Lebar Road',262:'Tampines Expressway'};
    return [[999,V[x]||'the road']]; }
  function nameAt(tx,ty){ for(const r of roads){ if(tx>=r.x-1&&tx<r.x+r.w+1&&ty>=r.y-1&&ty<r.y+r.h+1){ const arr=roadName(r); if(r.horiz){ for(const [lim,nm] of arr) if(tx<lim) return nm; } return arr[arr.length-1][1]; } } return null; }
  window.streetAt=nameAt;

  // ---------- A* pathfinding (walking, prefers pavements over roads) ----------
  function walkable(k){ return !solid[k]; }
  function cost(k){ const g=ground[k]; return g===G.ROAD||g===G.BRIDGE?2.5:1; }
  function nearestFree(tx,ty){ for(let r=0;r<6;r++) for(let j=-r;j<=r;j++) for(let i=-r;i<=r;i++){ const x=tx+i,y=ty+j; if(x<0||y<0||x>=MW||y>=MH) continue; if(walkable(gi(x,y))) return [x,y]; } return [tx,ty]; }
  function findPath(sx,sy,tx,ty){ [sx,sy]=nearestFree(sx,sy); [tx,ty]=nearestFree(tx,ty); const N=MW*MH, start=gi(sx,sy), goal=gi(tx,ty);
    const gs=new Float32Array(N).fill(1e9), came=new Int32Array(N).fill(-1), closed=new Uint8Array(N); const heap=[];
    const push=(f,k)=>{ heap.push([f,k]); let i=heap.length-1; while(i>0){ const p=(i-1)>>1; if(heap[p][0]<=heap[i][0]) break; [heap[p],heap[i]]=[heap[i],heap[p]]; i=p; } };
    const pop=()=>{ const top=heap[0], last=heap.pop(); if(heap.length){ heap[0]=last; let i=0; for(;;){ const l=i*2+1, r=l+1; let m=i; if(l<heap.length&&heap[l][0]<heap[m][0]) m=l; if(r<heap.length&&heap[r][0]<heap[m][0]) m=r; if(m===i) break; [heap[m],heap[i]]=[heap[i],heap[m]]; i=m; } } return top; };
    gs[start]=0; push(Math.abs(sx-tx)+Math.abs(sy-ty),start); let iter=0;
    while(heap.length && iter++<200000){ const [,k]=pop(); if(k===goal) break; if(closed[k]) continue; closed[k]=1; const x=k%MW, y=(k/MW)|0;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy; if(nx<0||ny<0||nx>=MW||ny>=MH) continue; const nk=gi(nx,ny); if(closed[nk]||!walkable(nk)) continue;
        const ng=gs[k]+cost(nk); if(ng<gs[nk]){ gs[nk]=ng; came[nk]=k; push(ng+Math.abs(nx-tx)+Math.abs(ny-ty),nk); } } }
    if(came[goal]<0 && goal!==start) return null; const path=[]; for(let k=goal;k>=0;k=came[k]){ path.push(k); if(k===start) break; } return path.reverse(); }

  // ---------- turn-by-turn directions ----------
  const DIRN={'1,0':'east','-1,0':'west','0,1':'south','0,-1':'north'}, ARROW={east:'➡️',west:'⬅️',south:'⬇️',north:'⬆️'};
  function directions(path,destName){ const segs=[];
    for(let i=1;i<path.length;i++){ const a=path[i-1], b=path[i], d=DIRN[[(b%MW)-(a%MW),((b/MW)|0)-((a/MW)|0)].join(',')]; const last=segs[segs.length-1];
      if(last&&last.dir===d) { last.len++; last.tiles.push(b); } else segs.push({dir:d,len:1,tiles:[b]}); }
    // smooth zig-zags: fold tiny segments into their neighbours
    for(let pass=0;pass<3;pass++) for(let i=1;i<segs.length;i++){ if(segs[i].len<3 && segs[i-1]){ segs[i-1].len+=segs[i].len; segs[i-1].tiles.push(...segs[i].tiles); segs.splice(i,1); i--; if(segs[i]&&segs[i+1]&&segs[i].dir===segs[i+1].dir){ segs[i].len+=segs[i+1].len; segs[i].tiles.push(...segs[i+1].tiles); segs.splice(i+1,1); } } }
    const steps=segs.map((s,i)=>{ const names={}; s.tiles.forEach(k=>{ const n=nameAt(k%MW,(k/MW)|0); if(n) names[n]=(names[n]||0)+1; });
      const top=Object.entries(names).sort((a,b)=>b[1]-a[1])[0]; const mid=s.tiles[s.tiles.length>>1]; const area=districtAt(mid%MW,(mid/MW)|0);
      const where=top&&top[1]>=s.len*0.4?`along ${top[0]}`:`through ${area}`; return {dir:s.dir,len:s.len,text:`${i?'Turn and head':'Head'} ${s.dir} ${where}`,end:s.tiles[s.tiles.length-1]}; });
    steps.push({dir:null,len:0,text:`Arrive at ${destName}`}); return steps; }

  // ---------- search index ----------
  function places(){ const list=[]; const seen=new Set();
    for(const b of buildings){ if(!b.name||seen.has(b.name)) continue; seen.add(b.name); const kind=b.kind==='mrt'?'🚇 MRT station':b.kind==='seven'?'🏪 7-Eleven':b.act==='hawker'?'🍜 Hawker / food':b.act==='mall'?'🛍️ Shopping':b.act==='home'?'🏠 Your home':b.sight?'📸 Attraction':b.kind==='hdb'?'🏢 HDB block':'📍 Place';
      list.push({name:b.name,sub:kind+' · '+districtAt(b.door.x,b.door.y),x:b.door.x,y:b.door.y+1,b}); }
    const roadsSeen={}; for(const r of roads){ const arr=roadName(r); const parts=r.horiz?arr.map(([lim,nm],i)=>{ const x0=i?arr[i-1][0]:r.x, x1=Math.min(lim,r.x+r.w); return [nm,(x0+x1)/2]; }):[[arr[0][1],r.x+1]];
      parts.forEach(([nm,cx])=>{ if(!nm||nm==='the road') return; const tx=Math.round(r.horiz?cx:r.x+1), ty=Math.round(r.horiz?r.y-1:r.y+r.h/2);
        if(tx<0||tx>=MW) return; (roadsSeen[nm]=roadsSeen[nm]||[]).push([tx,ty]); }); }
    for(const [nm,pts] of Object.entries(roadsSeen)) list.push({name:nm,sub:'🛣️ Street',pts});
    return list; }
  function search(q){ q=q.trim().toLowerCase(); if(!q) return []; const toks=q.split(/\s+/);
    return places().map(p=>{ const n=p.name.toLowerCase(), s=(p.name+' '+p.sub).toLowerCase(); let sc=n.startsWith(q)?100:n.includes(q)?70:toks.every(t=>s.includes(t))?40:0; if(sc&&p.b) sc+=10-Math.min(10,Math.hypot(p.x-S.px/T,p.y-S.py/T)/30); return [sc,p]; })
      .filter(a=>a[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,8).map(a=>a[1]); }
  function nearest(filter){ let best=null,bd=1e9; for(const b of buildings){ if(!filter(b)) continue; const d=Math.hypot(b.door.x-S.px/T,b.door.y-S.py/T); if(d<bd){ bd=d; best=b; } } return best; }

  // ---------- active route ----------
  let route=null;
  function placeTarget(p){ if(p.pts){ let best=p.pts[0],bd=1e9; for(const q of p.pts){ const d=Math.hypot(q[0]-S.px/T,q[1]-S.py/T); if(d<bd){ bd=d; best=q; } } return {x:best[0],y:best[1]}; } return {x:p.x,y:p.y}; }
  window.mapsGo=function(p,note){ if(S.scene!=='city'){ toast('🗺️ Leave your room first, then start the route.','bad'); return false; }
    const tg=placeTarget(p), path=findPath(Math.floor(S.px/T),Math.floor(S.py/T),tg.x,tg.y); if(!path){ toast('🗺️ Maps Lah! could not find a walking route there.','bad'); return false; }
    route={name:p.name,path,tx:tg.x,ty:tg.y,steps:directions(path,p.name),note:note||'',i0:0}; return true; };
  window.mapsStop=()=>{ route=null; const c=document.getElementById('navCard'); if(c) c.style.display='none'; };
  const walkMin=tiles=>Math.max(1,Math.round(tiles*0.55));

  // ---------- phone app UI ----------
  let lastResults=[];
  function quickPicks(){ const q=[]; const h=buildings.find(b=>b.act==='home'); if(h) q.push(['🏠 Home',h]);
    const m=nearest(b=>b.kind==='mrt'); if(m) q.push(['🚇 Nearest MRT',m]); const s=nearest(b=>b.kind==='seven'||b.act==='shop'); if(s) q.push(['🏪 Nearest 7-Eleven',s]);
    const f=nearest(b=>b.act==='hawker'); if(f) q.push(['🍜 Nearest food',f]); if(S.delivery&&S.delivery.to) q.push(['📦 Delivery drop-off',S.delivery.to]); return q; }
  window.openMaps=function(){ openPanel('🗺️ Maps Lah!',`<div class="ml">
      <div class="mlbar"><span class="mllogo">Maps <b>Lah!</b></span><input id="mlq" placeholder="Search a place, street or MRT… e.g. Merlion, Orchard Road" autocomplete="off" spellcheck="false"></div>
      <div class="mlchips">${quickPicks().map(([l],i)=>`<button class="chip" onclick="mapsPick(${i})">${l}</button>`).join('')}${route?'<button class="chip stop" onclick="mapsStop();openMaps()">✕ Stop navigation</button>':''}</div>
      <div id="mlres"></div><div class="mlgrid"><canvas id="mlmap" width="${MW*3}" height="${MH*3}"></canvas><div id="mlsteps"></div></div></div>`,'wide maps');
    const inp=$('mlq'); inp.addEventListener('input',()=>renderResults(inp.value));
    inp.addEventListener('keydown',e=>{ e.stopPropagation(); if(e.key==='Enter'&&lastResults[0]) mapsChoose(0); if(e.key==='Escape') closePanel(); });
    setTimeout(()=>inp.focus(),30); renderSteps(); drawMap(); };
  window.mapsPick=i=>{ const q=quickPicks()[i]; if(!q) return; const b=q[1]; choose({name:b.name,x:b.door.x,y:b.door.y+1,b}); };
  window.mapsChoose=i=>choose(lastResults[i]);
  function choose(p){ if(!p) return; if(!mapsGo(p)) return; const len=route.path.length;
    // suggest the MRT for long trips
    const from=nearest(b=>b.kind==='mrt'), tg=placeTarget(p); let to=null,bd=1e9; for(const b of buildings) if(b.kind==='mrt'){ const d=Math.hypot(b.door.x-tg.x,b.door.y-tg.y); if(d<bd){ bd=d; to=b; } }
    route.mrt = (len>110 && from && to && from!==to) ? {from,to} : null; $('mlq').value=p.name; renderResults(''); renderSteps(); drawMap(); }
  window.mapsViaMRT=()=>{ if(!route||!route.mrt) return; const {from,to}=route.mrt, dest=route.name;
    if(mapsGo({name:from.name,x:from.door.x,y:from.door.y+1,b:from},`Then ride the MRT to ${STATIONS[to.code].n} and search “${dest}” again.`)){ renderSteps(); drawMap(); } };
  function renderResults(q){ lastResults=search(q); $('mlres').innerHTML=lastResults.map((p,i)=>`<button class="mlrow" onclick="mapsChoose(${i})"><b>${p.name}</b><small>${p.sub}</small></button>`).join('')||(q.trim()?'<p class="muted">No places found. Try a landmark, a street or an MRT station name.</p>':''); }
  function renderSteps(){ const el=$('mlsteps'); if(!el) return; if(!route){ el.innerHTML='<p class="muted">Type where you want to go, or tap a quick pick. The blue line shows your walking route on the map and on the street.</p>'; return; }
    const len=route.path.length;
    el.innerHTML=`<div class="mlsum"><b>${route.name}</b><span>🚶 ${walkMin(len)} min · ${len} m</span></div>${route.note?`<p class="muted">${route.note}</p>`:''}
      ${route.mrt?`<div class="mltip">🚇 Faster by MRT: walk to <b>${STATIONS[route.mrt.from.code].n}</b>, ride to <b>${STATIONS[route.mrt.to.code].n}</b>. <button class="chip" onclick="mapsViaMRT()">Route to the station</button></div>`:''}
      <ol class="mlol">${route.steps.map(s=>`<li>${s.dir?ARROW[s.dir]:'📍'} ${s.text}${s.len?` <small>${s.len} m</small>`:''}</li>`).join('')}</ol>
      <button class="btn" onclick="closePanel()">▶ Start walking</button>`; }
  function drawMap(){ const c=$('mlmap'); if(!c) return; const g=c.getContext('2d'); if(!mini) buildMini(); g.drawImage(mini,0,0);
    Object.values(LINES).forEach(l=>{ g.strokeStyle=l.c; g.globalAlpha=0.5; g.lineWidth=2; g.beginPath(); l.st.forEach((s,i)=>{ const b=buildings.find(x=>x.code===s); if(!b) return; i?g.lineTo(b.door.x*3,b.door.y*3):g.moveTo(b.door.x*3,b.door.y*3); }); g.stroke(); g.globalAlpha=1; });
    if(route){ g.strokeStyle='#fff'; g.lineWidth=7; g.lineJoin='round'; g.beginPath(); route.path.forEach((k,i)=>{ const x=(k%MW)*3+1.5, y=((k/MW)|0)*3+1.5; i?g.lineTo(x,y):g.moveTo(x,y); }); g.stroke();
      g.strokeStyle='#1a73e8'; g.lineWidth=4; g.stroke();
      const x=route.tx*3+1.5, y=route.ty*3+1.5; g.fillStyle='#ea4335'; g.beginPath(); g.arc(x,y-10,8,Math.PI,0); g.lineTo(x,y); g.closePath(); g.fill(); g.fillStyle='#fff'; g.beginPath(); g.arc(x,y-10,3,0,7); g.fill(); }
    const px=S.scene==='home'?33:S.px/T*3, py=S.scene==='home'?102:S.py/T*3; g.fillStyle='rgba(26,115,232,.25)'; g.beginPath(); g.arc(px,py,12,0,7); g.fill(); g.fillStyle='#fff'; g.beginPath(); g.arc(px,py,6,0,7); g.fill(); g.fillStyle='#1a73e8'; g.beginPath(); g.arc(px,py,4.5,0,7); g.fill(); }

  // ---------- on-street guidance (blue dots + top card) ----------
  const card=document.createElement('div'); card.id='navCard'; card.className='hud card'; card.innerHTML='<div id="navArrow">⬆️</div><div id="navTxt"></div><button id="navX" title="Stop">✕</button>'; document.body.appendChild(card);
  card.querySelector('#navX').onclick=()=>mapsStop();
  const _rc=window.renderCity; window.renderCity=function(now){ _rc(now); if(!route||(window.csActive&&csActive())) return; try{ drawRoute(); }catch(e){} };
  function drawRoute(){ const ptx=Math.floor(S.px/T), pty=Math.floor(S.py/T);
    // trim the part of the route already walked
    let bi=route.i0, bd=1e9; for(let i=route.i0;i<Math.min(route.path.length,route.i0+40);i++){ const k=route.path[i], d=Math.abs(k%MW-ptx)+Math.abs(((k/MW)|0)-pty); if(d<bd){ bd=d; bi=i; } } route.i0=bi;
    ctx.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,-Math.round(camX*DPR*ZOOM),-Math.round(camY*DPR*ZOOM));
    const t=performance.now()/300;
    for(let i=route.i0;i<route.path.length;i+=2){ const k=route.path[i], x=(k%MW+0.5)*T, y=((k/MW)|0)*T+T*0.6; if(x<camX-40||x>camX+VW/ZOOM+40||y<camY-40||y>camY+VH/ZOOM+40) continue;
      ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x,y,5.5,0,7); ctx.fill(); ctx.fillStyle=((i/2+t)|0)%6===0?'#7fb4ff':'#1a73e8'; ctx.beginPath(); ctx.arc(x,y,4,0,7); ctx.fill(); }
    const ex=(route.tx+0.5)*T, ey=route.ty*T+T*0.6, bob=Math.sin(t)*3; ctx.fillStyle='#ea4335'; ctx.beginPath(); ctx.arc(ex,ey-26+bob,11,Math.PI,0); ctx.lineTo(ex,ey+bob); ctx.closePath(); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(ex,ey-26+bob,4,0,7); ctx.fill();
    ctx.setTransform(DPR,0,0,DPR,0,0); }
  setInterval(()=>{ if(!route){ card.style.display='none'; return; } if(S.scene!=='city'){ card.style.display='none'; return; }
    const left=route.path.length-route.i0, dx=route.tx-S.px/T, dy=route.ty-S.py/T;
    if(Math.hypot(dx,dy)<2){ toast(`📍 You have arrived at ${route.name}!`,'ok'); SFX&&SFX.jingle&&SFX.jingle(); mapsStop(); return; }
    let acc=0, step=route.steps[0]; for(const s of route.steps){ acc+=s.len; step=s; if(acc>route.i0+2) break; }
    card.style.display='flex'; $('navArrow').textContent=step.dir?ARROW[step.dir]:'📍'; $('navTxt').innerHTML=`<b>${step.text}</b><br>${route.name} · ${left} m · ${walkMin(left)} min`; },250);

  // phone tab + "N" hotkey
  const _oph=window.openPhone; window.openPhone=function(tab){ if(tab==='maps') return openMaps(); _oph(tab); const tabs=$('pbody').querySelector('.tabs'); if(tabs&&!tabs.querySelector('.mapstab')){ const b=document.createElement('button'); b.className='mapstab'; b.textContent='🗺️ Maps Lah!'; b.onclick=()=>openMaps(); tabs.appendChild(b); } };
  const _ok=window.onKey; window.onKey=function(e){ const k=(e.key||'').toLowerCase(); if(k==='n' && S.started && !panelOpen && !storyOpen && !(window.csActive&&csActive())){ openMaps(); return; } return _ok(e); };
  const css=document.createElement('style'); css.textContent=`
    .panel.maps .sheet{width:min(1100px,97vw);max-height:95vh}
    .ml .mlbar{display:flex;gap:10px;align-items:center;background:#fff;border:2px solid #2a2622;border-radius:28px;padding:6px 8px 6px 16px;box-shadow:0 3px 0 rgba(42,38,34,.8)}
    .mllogo{font:700 16px Bahnschrift,sans-serif;white-space:nowrap;color:#1a73e8}.mllogo b{color:#c8102e}
    #mlq{flex:1;min-width:0;border:0;outline:0;font:16px Corbel,"Segoe UI",sans-serif;background:transparent;padding:6px}
    .mlchips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
    .chip{border:2px solid #2a2622;background:#fff;border-radius:18px;padding:4px 12px;font:700 13px Corbel,sans-serif;cursor:pointer}.chip:hover{background:#e8f0fe}.chip.stop{background:#fde8e8}
    #mlres{display:flex;flex-direction:column;gap:4px;margin-bottom:8px}
    .mlrow{text-align:left;border:0;border-bottom:1px dashed #e3d9c4;background:none;padding:6px 8px;cursor:pointer;font:15px Corbel,sans-serif}.mlrow:hover{background:#e8f0fe}.mlrow small{display:block;color:#7b7266}
    .mlgrid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:14px;align-items:start}
    #mlmap{width:100%;border:2px solid #2a2622;border-radius:12px;image-rendering:pixelated;background:#cfe3e8}
    .mlsum{display:flex;justify-content:space-between;gap:8px;align-items:baseline;font-size:16px}.mlsum span{font:700 14px Bahnschrift,sans-serif;color:#1a73e8}
    .mltip{background:#fff6dc;border:2px solid #d9a521;border-radius:10px;padding:8px 10px;margin:8px 0;font-size:13px}
    .mlol{padding-left:20px;margin:8px 0;font-size:14px;line-height:1.5}.mlol small{color:#7b7266}
    #navCard{display:none;top:78px;left:50%;transform:translateX(-50%);align-items:center;gap:12px;padding:8px 12px;border-color:#1a73e8;font-size:13px;min-width:280px;pointer-events:auto}
    #navArrow{font-size:26px}#navX{margin-left:auto;border:2px solid #2a2622;background:#fff;border-radius:8px;cursor:pointer;font-weight:700}
    @media (max-width:760px){.mlgrid{grid-template-columns:1fr}}`; document.head.appendChild(css);
})();

// ===== save codes: copy your whole game as text, log in anywhere by pasting it (or with #save=CODE in the link) =====
(function(){
  const b64u={ enc:u8=>{ let s=''; for(let i=0;i<u8.length;i+=0x8000) s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); },
    dec:str=>{ str=str.replace(/-/g,'+').replace(/_/g,'/'); while(str.length%4) str+='='; const s=atob(str), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); return u; } };
  async function pipe(u8,Stream,fmt){ const st=new Stream(fmt), w=st.writable.getWriter(); w.write(u8); w.close(); return new Uint8Array(await new Response(st.readable).arrayBuffer()); }
  function snapshot(){ const o=Object.assign({},S); o.started=false; o.driving=false; if(o.delivery) o.delivery=Object.assign({},o.delivery,{to:buildings.indexOf(o.delivery.to)}); o._v=2; return o; }
  window.makeSaveCode=async function(){ const raw=new TextEncoder().encode(JSON.stringify(snapshot()));
    try{ if(window.CompressionStream) return 'SGZ.'+b64u.enc(await pipe(raw,CompressionStream,'deflate-raw')); }catch(e){} return 'SGJ.'+b64u.enc(raw); };
  window.readSaveCode=async function(code){ code=(code||'').trim().replace(/\s+/g,''); const m=code.match(/^(SG[ZJ])\.([A-Za-z0-9_-]+)$/); if(!m) throw new Error('This is not a Singapore save code.');
    let bytes=b64u.dec(m[2]); if(m[1]==='SGZ'){ if(!window.DecompressionStream) throw new Error('This browser cannot read compressed codes.'); bytes=await pipe(bytes,DecompressionStream,'deflate-raw'); }
    const o=JSON.parse(new TextDecoder().decode(bytes)); if(!o||typeof o!=='object'||!isFinite(o.money)||!isFinite(o.day)) throw new Error('The save code is damaged.'); return o; };
  window.loginWithCode=async function(code,quiet){ try{ const o=await readSaveCode(code); localStorage.setItem('sg_save',JSON.stringify(o)); sessionStorage.setItem('sg_autostart','1');
      if(location.hash) history.replaceState(null,'',location.pathname+location.search); location.reload(); return true; }
    catch(e){ if(!quiet){ const el=document.getElementById('codeMsg'); if(el){ el.textContent='❌ '+e.message; el.style.display='block'; } else toast('❌ '+e.message,'bad'); } return false; } };
  const h=location.hash.match(/save=([^&]+)/); if(h) loginWithCode(decodeURIComponent(h[1]),false);
  if(sessionStorage.getItem('sg_autostart')){ sessionStorage.removeItem('sg_autostart'); setTimeout(()=>{ try{ startGame(); toast('🔑 Logged in with your save code. Welcome back'+(S.name?', '+S.name:'')+'!','ok'); }catch(e){} },60); }
  const autoLogin=ta=>ta.addEventListener('input',()=>{ if(/^\s*SG[ZJ]\.[A-Za-z0-9_-]{40,}\s*$/.test(ta.value)) loginWithCode(ta.value,true); });
  const box=document.querySelector('#title .box');
  if(box){ box.insertAdjacentHTML('beforeend',`<div class="codelogin"><button class="btn ghost" id="codeOpen">🔑 Log in with a save code</button>
      <div id="codePanel" style="display:none"><textarea id="codeIn" rows="3" placeholder="Paste your save code here (it starts with SGZ.). You log in automatically."></textarea>
      <div class="codebtns"><button class="btn" id="codeGo">Log in</button><button class="btn ghost" id="codeCancel">Cancel</button></div><p id="codeMsg" class="bad" style="display:none"></p></div></div>`);
    const ta=document.getElementById('codeIn'), op=document.getElementById('codeOpen'), pn=document.getElementById('codePanel');
    op.onclick=()=>{ pn.style.display='block'; op.style.display='none'; ta.focus(); };
    document.getElementById('codeCancel').onclick=()=>{ pn.style.display='none'; op.style.display=''; };
    document.getElementById('codeGo').onclick=()=>loginWithCode(ta.value);
    ta.addEventListener('keydown',e=>{ e.stopPropagation(); if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); loginWithCode(ta.value); } }); autoLogin(ta); }
  window.openSaveCode=async function(){ openPanel('🔑 Save code','<p class="muted">Making your code…</p>'); const code=await makeSaveCode();
    openPanel('🔑 Save code',`<p>This code is your whole game: money, jobs, home, cars, things you own and your progress. Keep it somewhere safe.</p>
      <label class="muted">Player name (shown when you log in)</label><input id="pname" class="codefield" maxlength="20" value="${(S.name||'').replace(/"/g,'')}" placeholder="Your name">
      <label class="muted">Your save code</label><textarea id="codeOut" class="codefield" rows="4" readonly>${code}</textarea>
      <div class="codebtns"><button class="btn" id="copyCode">📋 Copy code</button><span class="muted">${code.length} characters · made ${dateStr()} ${clockStr()}</span></div>
      <hr style="border:0;border-top:1px dashed #e3d9c4;margin:14px 0">
      <label class="muted">Log in with another save code</label><textarea id="codeIn2" class="codefield" rows="3" placeholder="Paste a code that starts with SGZ."></textarea>
      <div class="codebtns"><button class="btn ghost" id="codeGo2">Log in</button></div><p id="codeMsg" class="bad" style="display:none"></p>`);
    const out=$('codeOut'), nm=$('pname'), ta=$('codeIn2');
    nm.addEventListener('keydown',e=>e.stopPropagation()); nm.addEventListener('change',()=>{ S.name=nm.value.trim(); saveGame(); openSaveCode(); });
    $('copyCode').onclick=async()=>{ try{ await navigator.clipboard.writeText(out.value); }catch(e){ out.select(); document.execCommand&&document.execCommand('copy'); } toast('📋 Save code copied!','ok'); };
    out.addEventListener('focus',()=>out.select()); ta.addEventListener('keydown',e=>{ e.stopPropagation(); if(e.key==='Escape') closePanel(); }); autoLogin(ta);
    $('codeGo2').onclick=()=>{ if(confirm('Log in with this code? Your current game will be replaced. Copy your own code first if you want to keep it.')) loginWithCode(ta.value); }; };
  if(window.openPause){ const _op=window.openPause; window.openPause=function(){ _op(); const b=$('pbody'); if(b) b.insertAdjacentHTML('beforeend','<button class="btn" onclick="openSaveCode()">🔑 Save code</button>'); }; }
  const css=document.createElement('style'); css.textContent=`.codelogin{margin-top:14px}.codelogin textarea,.codefield{width:min(520px,90vw);font:12px Consolas,monospace;border:2px solid #2a2622;border-radius:10px;padding:8px;background:#fff;resize:vertical;display:block;margin:6px auto 0}
    .panel .codefield{width:100%;margin:4px 0 10px;font-size:12px} input.codefield{font:15px Corbel,sans-serif}
    .codebtns{display:flex;gap:10px;justify-content:center;align-items:center;margin-top:8px;flex-wrap:wrap}.panel .codebtns{justify-content:flex-start}`; document.head.appendChild(css);
})();
