// ===== SINGAPORE : controller support (Xbox / PlayStation / Switch Pro via standard Gamepad API) =====
// In the city:  Left stick / D-pad move · RT or LT run · A interact · X eat selected snack · LB/RB pick snack
//               Y bag · Start phone · Back/Select map
// In menus:     Left stick / D-pad move the highlight · A press · B back · Right stick scroll · LB/RB switch tabs
(function(){
  const BTN={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9,UP:12,DOWN:13,LEFT:14,RIGHT:15};
  const DEAD=0.35;
  let prev=[], padOn=false, sel=null, slot=0, navHeld=null, navNext=0, lastDir={w:false,a:false,s:false,d:false,shift:false};
  const KEYHINT_PAD='<b>🎮 L-stick</b> move · <b>RT</b> run · <b>A</b> interact · <b>B</b> back · <b>X</b> eat · <b>LB/RB</b> snack · <b>Y</b> bag · <b>Start</b> phone · <b>Select</b> map';
  let keyHintKB=null;

  const css=document.createElement('style');
  css.textContent=`.padfocus{outline:3px solid #d9a521!important;outline-offset:2px;box-shadow:0 0 0 6px rgba(217,165,33,.35)!important;border-radius:9px}
  .mrtmap .st.padfocus{outline:none!important;box-shadow:none!important}.mrtmap .st.padfocus circle{fill:#ffd166;stroke:#d9a521;stroke-width:4}
  .slot.sel{background:#fff1c2;transform:translateY(-3px);border-color:#d9a521;box-shadow:0 0 0 3px rgba(217,165,33,.5)}
  #padBadge{position:fixed;left:14px;top:auto;bottom:100px;z-index:6;font:700 12px Bahnschrift,sans-serif;background:#2a2622;color:#fff;padding:5px 10px;border-radius:14px;display:none}`;
  document.head.appendChild(css);
  const badge=document.createElement('div'); badge.id='padBadge'; badge.textContent='🎮 Controller connected'; document.body.appendChild(badge);

  function getPad(){ const ps=navigator.getGamepads?navigator.getGamepads():[]; for(const p of ps) if(p&&p.connected) return p; return null; }
  const down=(p,i)=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>0.5));

  // ---------- menu navigation ----------
  function menuRoot(){ if(!S.started) return $('title'); if(storyOpen) return $('story'); if(panelOpen) return $('panel'); return null; }
  function navItems(root){
    return [...root.querySelectorAll('button:not([disabled]),.dish,.mrtmap .st:not(.here),#hotbar .slot')].filter(el=>{
      if(el.closest('#hotbar')) return false; const r=el.getBoundingClientRect(); const cs=getComputedStyle(el);
      return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&!(el.classList.contains('x')&&root.id!=='title'); });
  }
  function setSel(el){ if(sel) sel.classList.remove('padfocus'); sel=el; if(sel){ sel.classList.add('padfocus'); try{ sel.scrollIntoView({block:'nearest',inline:'nearest'}); }catch(e){} } }
  function ensureSel(root){ if(sel && root.contains(sel) && document.contains(sel)) return; const items=navItems(root);
    // prefer the main action (e.g. "Okay lah!", "Start your life") over tab pills
    setSel(items.find(e=>e.id==='sok'||e.id==='startBtn') || items.find(e=>!e.closest('.tabs')) || items[0] || null); }
  function move(root,dx,dy){
    const items=navItems(root); if(!items.length) return; if(!sel||!items.includes(sel)){ setSel(items[0]); return; }
    const a=sel.getBoundingClientRect(), ax=a.left+a.width/2, ay=a.top+a.height/2; let best=null, bs=1e9;
    for(const el of items){ if(el===sel) continue; const r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2, ddx=x-ax, ddy=y-ay;
      const along=dx?ddx*dx:ddy*dy, side=dx?Math.abs(ddy):Math.abs(ddx); if(along<=4) continue;
      const score=along+side*2.5; if(score<bs){ bs=score; best=el; } }
    if(best) setSel(best);
  }
  function press(el){ if(!el) return; if(typeof el.click==='function' && !(el instanceof SVGElement)) el.click(); else el.dispatchEvent(new MouseEvent('click',{bubbles:true})); sel=null; }
  function switchTab(root,dir){ const tabs=[...root.querySelectorAll('.tabs button')]; if(!tabs.length) return; let i=tabs.findIndex(t=>t.classList.contains('on')); i=(i+dir+tabs.length)%tabs.length; press(tabs[i]); }

  // ---------- main poll ----------
  function poll(now){
    requestAnimationFrame(poll);
    let p; try{ p=getPad(); }catch(e){ p=null; }
    if(!p){ if(padOn){ padOn=false; releaseDirs(); badge.style.display='none'; setHint(false); } return; }
    if(!padOn){ padOn=true; badge.style.display='block'; setHint(true); }
    try{ step(p,now); }catch(err){ console.error('Controller error (recovered):',err); }
    prev=p.buttons.map(b=>b.pressed||b.value>0.5);
  }
  const pressed=(p,i)=>down(p,i)&&!prev[i];

  function step(p,now){
    const lx=p.axes[0]||0, ly=p.axes[1]||0;
    const up=down(p,BTN.UP)||ly<-DEAD, dn=down(p,BTN.DOWN)||ly>DEAD, lf=down(p,BTN.LEFT)||lx<-DEAD, rt=down(p,BTN.RIGHT)||lx>DEAD;
    const root=menuRoot();
    if(root){
      releaseDirs();
      ensureSel(root);
      // directional repeat: first move instantly, then repeat while held
      const dir=up?'u':dn?'d':lf?'l':rt?'r':null;
      if(dir){ if(dir!==navHeld){ navHeld=dir; navNext=now+320; doNav(root,dir); } else if(now>=navNext){ navNext=now+110; doNav(root,dir); } } else navHeld=null;
      const ry=p.axes[3]||0; if(Math.abs(ry)>DEAD){ const body=root.querySelector('#pbody,#sbody'); if(body) body.scrollTop+=ry*14; }
      if(pressed(p,BTN.A)) press(sel);
      if(pressed(p,BTN.B)){ if(panelOpen) closePanel(); else if(storyOpen) closeStory(); sel=null; }
      if(panelOpen){ if(pressed(p,BTN.LB)) switchTab(root,-1); if(pressed(p,BTN.RB)) switchTab(root,1); }
      if(pressed(p,BTN.START)&&panelOpen){ closePanel(); sel=null; }
      return;
    }
    if(sel){ sel.classList.remove('padfocus'); sel=null; }
    navHeld=null;
    // movement → virtual keys (only touch keys the controller owns, so the keyboard keeps working)
    const run=down(p,BTN.RT)||down(p,BTN.LT);
    setDir('w',up); setDir('s',dn); setDir('a',lf); setDir('d',rt); setDir('shift',run);
    // actions
    if(pressed(p,BTN.A)) safeCall(interact);
    if(pressed(p,BTN.Y)) safeCall(openInventory);
    if(pressed(p,BTN.START)) safeCall(()=>openPhone('status'));
    if(pressed(p,BTN.BACK)) safeCall(()=>openPhone('map'));
    const eats=Object.keys(S.inv||{}).filter(i=>ITEMS[i]&&ITEMS[i].eat);
    if(eats.length){ if(pressed(p,BTN.RB)) slot=(slot+1)%eats.length; if(pressed(p,BTN.LB)) slot=(slot-1+eats.length)%eats.length; slot=Math.min(slot,eats.length-1);
      if(pressed(p,BTN.X)) safeCall(()=>eat(eats[slot])); }
    const slots=$('hotbar').querySelectorAll('.slot'); slots.forEach((s,i)=>s.classList.toggle('sel',i===slot));
  }
  function doNav(root,d){ move(root,d==='l'?-1:d==='r'?1:0,d==='u'?-1:d==='d'?1:0); }
  function setDir(k,v){ if(v){ lastDir[k]=true; keys[k]=true; } else if(lastDir[k]){ lastDir[k]=false; keys[k]=false; } }
  function releaseDirs(){ for(const k in lastDir) if(lastDir[k]){ lastDir[k]=false; keys[k]=false; } }
  function safeCall(fn){ try{ fn(); }catch(e){ console.error(e); } }
  function setHint(on){ const h=document.querySelector('.keys'); if(!h) return; if(keyHintKB===null) keyHintKB=h.innerHTML; h.innerHTML=on?KEYHINT_PAD:keyHintKB; }

  addEventListener('gamepadconnected',e=>{ try{ toast(`🎮 Controller connected: ${(e.gamepad.id||'gamepad').split('(')[0].trim()}`,'ok'); }catch(_){} });
  addEventListener('gamepaddisconnected',()=>{ releaseDirs(); try{ toast('🎮 Controller disconnected','bad'); }catch(_){} });
  // Moving the mouse or typing hides the controller highlight
  addEventListener('mousemove',()=>{ if(sel){ sel.classList.remove('padfocus'); sel=null; } },{passive:true});
  requestAnimationFrame(poll);
})();
