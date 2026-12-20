// ===== SINGAPORE : controller support (Xbox / PlayStation / Switch Pro via standard Gamepad API) =====
// In the city:  Left stick / D-pad move · RT or LT run · A interact · X eat selected snack · LB/RB pick snack
//               Y bag · Start phone · Back/Select map
// In menus:     Left stick / D-pad move the highlight · A press · B back · Right stick scroll · LB/RB switch tabs
(function(){
  const BTN={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9,UP:12,DOWN:13,LEFT:14,RIGHT:15};
  const DEAD=0.35;
  let prev=[], prevAxes=[], padActive=false, padOn=false, sel=null, slot=0, navHeld=null, navNext=0, lastDir={w:false,a:false,s:false,d:false,shift:false};
  const KEYHINT_PAD='<b>🎮 L-stick</b> move · <b>RT</b> run · <b>A</b> interact · <b>B</b> back · <b>X</b> eat · <b>LB/RB</b> snack · <b>Y</b> bag · <b>Start</b> phone · <b>Select</b> map';
  let keyHintKB=null;

  const css=document.createElement('style');
  css.textContent=`.padfocus{outline:3px solid #d9a521!important;outline-offset:2px;box-shadow:0 0 0 6px rgba(217,165,33,.35)!important;border-radius:9px}
  .mrtmap .st.padfocus{outline:none!important;box-shadow:none!important}.mrtmap .st.padfocus circle{fill:#ffd166;stroke:#d9a521;stroke-width:4}
  .slot.sel{background:#fff1c2;transform:translateY(-3px);border-color:#d9a521;box-shadow:0 0 0 3px rgba(217,165,33,.5)}
  #padBadge{position:fixed;left:14px;top:auto;bottom:100px;z-index:6;font:700 12px Bahnschrift,sans-serif;background:#2a2622;color:#fff;padding:5px 10px;border-radius:14px;display:none}`;
  document.head.appendChild(css);
  const badge=document.createElement('div'); badge.id='padBadge'; badge.textContent='🎮 Controller connected'; document.body.appendChild(badge);

  // ---------- controller compatibility layer ----------
  // Browsers give most Xbox/PlayStation pads a "standard" layout. Switch Pro, 8BitDo (D-input mode), cheap USB pads and
  // PlayStation pads in Firefox often come through as "non-standard": buttons in another order and the D-pad as a hat axis.
  // Everything below turns any raw controller into the standard layout the game uses.
  const LS_MAP='sg_padmap', LS_NIN='sg_padnin';
  let calMaps={}; try{ calMaps=JSON.parse(localStorage.getItem(LS_MAP))||{}; }catch(e){}
  let nintendo=false; try{ nintendo=localStorage.getItem(LS_NIN)==='1'; }catch(e){}
  // std index -> raw index  (std: 0 bottom,1 right,2 left,3 top,4 LB,5 RB,6 LT,7 RT,8 select,9 start,10 LS,11 RS,12-15 dpad,16 home)
  const PROFILES=[
    {name:'Nintendo Switch Pro / Joy-Con',test:id=>/057e|nintendo|pro controller|joy-?con/i.test(id),b:{0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,10:10,11:11,16:12},nin:1},
    {name:'8BitDo (D-input mode)',test:id=>/2dc8|8bitdo/i.test(id),b:{0:1,1:0,2:4,3:3,4:6,5:7,6:8,7:9,8:10,9:11,10:13,11:14,16:12}},
    {name:'PlayStation',test:id=>/054c|dualshock|dualsense|wireless controller/i.test(id),b:{0:1,1:2,2:0,3:3,4:4,5:5,6:6,7:7,8:8,9:9,10:10,11:11,16:12}},
    {name:'Xbox',test:id=>/045e|xbox|xinput/i.test(id),b:{}},
    {name:'Generic USB gamepad',test:()=>true,b:{0:2,1:1,2:3,3:0,4:4,5:5,6:6,7:7,8:8,9:9,10:10,11:11}},
  ];
  const profileFor=id=>PROFILES.find(p=>p.test(id||''));
  const hatSeen={}, lastActive={};
  const OFF={pressed:false,value:0};
  function rawBtn(raw,i){ const x=raw.buttons[i]; return x?{pressed:!!(x.pressed||x.value>0.5),value:x.value||0}:OFF; }
  function normalize(raw){
    const std=raw.mapping==='standard', prof=std?null:profileFor(raw.id), cal=calMaps[raw.id];
    const b=[];
    for(let s=0;s<17;s++){ let r=s;
      if(cal && cal[s]!==undefined) r=cal[s];
      else if(prof && prof.b[s]!==undefined) r=prof.b[s];
      else if(!std && s>=12 && s<=15 && raw.buttons.length<16) r=-1;
      b[s]= r>=0?rawBtn(raw,r):OFF; }
    if(nintendo && !cal){ [b[0],b[1]]=[b[1],b[0]]; [b[2],b[3]]=[b[3],b[2]]; }
    // D-pad reported as a "hat" axis (resting value > 1, 8 directions between -1 and 1)
    if(!std) for(let i=2;i<raw.axes.length;i++){ const v=raw.axes[i], key=raw.id+'#'+i; if(v>1.05) hatSeen[key]=1;
      if(hatSeen[key] && v>=-1.05 && v<=1.05){ const d=((Math.round((v+1)/(2/7))%8)+8)%8, on={pressed:true,value:1};
        if([0,1,7].includes(d)) b[12]=on; if([3,4,5].includes(d)) b[13]=on; if([5,6,7].includes(d)) b[14]=on; if([1,2,3].includes(d)) b[15]=on; } }
    const ax=raw.axes, rx=ax[2], ry=(!std&&prof&&/8BitDo|Generic/.test(prof.name)&&ax.length>5)?ax[5]:ax[3];
    const axes=[ax[0]||0,ax[1]||0,rx||0,ry||0].map(v=>Math.abs(v)>1.05?0:v);
    return {id:raw.id,index:raw.index,mapping:raw.mapping,buttons:b,axes,raw};
  }
  function rawPads(){ let ps=[]; try{ ps=[...(navigator.getGamepads?navigator.getGamepads():[])]; }catch(e){} return ps.filter(p=>p&&p.connected); }
  // Use the controller that was touched most recently (ignores idle virtual pads from Steam, drivers etc.)
  function getPad(){ const ps=rawPads(); if(!ps.length) return null; const now=performance.now();
    for(const p of ps){ if(p.buttons.some(x=>x&&(x.pressed||x.value>0.5)) || Math.abs(p.axes[0]||0)>0.5 || Math.abs(p.axes[1]||0)>0.5) lastActive[p.index]=now; }
    let best=null, bt=-1; for(const p of ps){ const t=lastActive[p.index]||0; if(t>bt){ bt=t; best=p; } }
    if(bt<=0) best=ps.find(p=>p.mapping==='standard')||ps[0];
    return normalize(best); }
  window.padInfo=()=>{ const p=getPad(); if(!p) return null; const prof=p.mapping==='standard'?null:profileFor(p.id);
    return {name:(p.id||'Controller').replace(/\(.*\)/,'').trim()||'Controller',std:p.mapping==='standard',profile:prof&&prof.name,custom:!!calMaps[p.id],raw:p.raw,pad:p}; };

  // ---------- controller setup screen ----------
  const STEPS=[[0,'Confirm / interact','A on Xbox, B on Switch'],[1,'Back / close','B on Xbox, A on Switch'],[2,'Eat snack','X'],[3,'Bag','Y'],[4,'Previous snack','LB / L'],[5,'Next snack','RB / R'],[7,'Run','RT / ZR'],[9,'Phone','Start / +'],[8,'Map','Select / −']];
  let calib=null;
  const NAMES={0:'A (confirm)',1:'B (back)',2:'X (eat)',3:'Y (bag)',4:'LB',5:'RB',6:'LT',7:'RT (run)',8:'Select (map)',9:'Start (phone)',12:'D-pad up',13:'D-pad down',14:'D-pad left',15:'D-pad right'};
  window.openPadSetup=function(){ const inf=padInfo();
    const body = !inf ? '<p class="bad">No controller found. Plug it in or pair it over Bluetooth, then press any button on it.</p><p class="muted">Tip: 8BitDo controllers work best in X-input mode (hold X while switching on) or D-input mode (hold B). Both are supported.</p>'
      : `<div class="kv"><span>Controller</span><b>${inf.name}</b><span>Detected layout</span><b>${inf.custom?'Your custom setup':inf.std?'Standard (works automatically)':'Auto profile: '+inf.profile}</b></div>
         <p><b>Live test:</b> <span id="padLive" class="tag" style="background:#2a2622">press a button…</span></p>
         <div class="row"><span class="grow"><b>Nintendo layout</b><small>Confirm with the right button and go back with the bottom button, like on a Switch</small></span><button class="btn sm ${nintendo?'':'ghost'}" onclick="padSetNintendo(${nintendo?0:1})">${nintendo?'On':'Off'}</button></div>
         <div class="row"><span class="grow"><b>Set up buttons yourself</b><small>Press each button when asked. Use this if a button does the wrong thing.</small></span><button class="btn sm" onclick="padCalibStart()">Start</button></div>
         ${inf.custom?`<div class="row"><span class="grow"><b>Reset</b><small>Forget your custom setup for this controller</small></span><button class="btn sm ghost" onclick="padCalibReset()">Reset</button></div>`:''}`;
    openPanel('🎮 Controller setup',body+'<p class="muted">Supported: Xbox, PlayStation, Switch Pro, 8BitDo, Logitech and most USB or Bluetooth controllers. Sticks and D-pads both work for moving.</p>'); };
  window.padSetNintendo=v=>{ nintendo=!!v; try{ localStorage.setItem(LS_NIN,v?'1':'0'); }catch(e){} openPadSetup(); };
  window.padCalibReset=()=>{ const inf=padInfo(); if(inf){ delete calMaps[inf.pad.id]; try{ localStorage.setItem(LS_MAP,JSON.stringify(calMaps)); }catch(e){} } toast('🎮 Controller setup reset','ok'); openPadSetup(); };
  function calibScreen(){ const [s,label,hint]=STEPS[calib.step];
    openPanel('🎮 Controller setup',`<p>Step ${calib.step+1} of ${STEPS.length}</p><h2 style="margin:6px 0">Press the button for: ${label}</h2><p class="muted">Usually ${hint}</p>
      <div class="prog"><div style="width:${calib.step/STEPS.length*100}%"></div></div><p><button class="btn ghost" onclick="padCalibSkip()">Skip this one</button> <button class="btn ghost" onclick="padCalibCancel()">Cancel</button></p>`); }
  window.padCalibStart=()=>{ const ps=rawPads(); const inf=padInfo(); if(!inf){ openPadSetup(); return; }
    calib={id:inf.raw.id,index:inf.raw.index,step:0,map:{},held:new Set(inf.raw.buttons.map((x,i)=>x&&(x.pressed||x.value>0.5)?i:-1).filter(i=>i>=0))}; calibScreen(); };
  window.padCalibSkip=()=>{ if(!calib) return; calib.step++; if(calib.step>=STEPS.length) return calibDone(); calibScreen(); };
  window.padCalibCancel=()=>{ calib=null; openPadSetup(); };
  function calibDone(){ calMaps[calib.id]=calib.map; try{ localStorage.setItem(LS_MAP,JSON.stringify(calMaps)); }catch(e){} calib=null; toast('🎮 Controller set up! Your buttons are saved.','ok'); openPadSetup(); }
  function calibPoll(){ const raw=rawPads().find(p=>p.index===calib.index&&p.id===calib.id); if(!raw) return;
    for(let i=0;i<raw.buttons.length;i++){ const on=raw.buttons[i]&&(raw.buttons[i].pressed||raw.buttons[i].value>0.5);
      if(on && !calib.held.has(i)){ calib.map[STEPS[calib.step][0]]=i; calib.held.add(i); calib.step++; if(calib.step>=STEPS.length) return calibDone(); calibScreen(); return; }
      if(!on) calib.held.delete(i); } }
  setInterval(()=>{ const el=document.getElementById('padLive'); if(!el) return; const p=getPad(); if(!p) return;
    const on=Object.keys(NAMES).filter(i=>p.buttons[i]&&p.buttons[i].pressed).map(i=>NAMES[i]); const st=Math.hypot(p.axes[0],p.axes[1])>0.4?['Left stick']:[];
    const t=[...on,...st].join(' + '); if(t) el.textContent=t; },60);
  // add the setup button to the pause menu and the phone's Help tab
  const addSetupBtn=()=>{ const b=$('pbody'); if(b && !b.querySelector('.padsetupbtn')) b.insertAdjacentHTML('beforeend','<button class="btn ghost padsetupbtn" onclick="openPadSetup()">🎮 Controller setup</button>'); };
  if(window.openPause){ const _op=window.openPause; window.openPause=function(){ _op(); addSetupBtn(); }; }
  const _oph=window.openPhone; window.openPhone=function(tab){ _oph(tab); if(tab==='help') addSetupBtn(); };
  const down=(p,i)=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>0.5));

  // ---------- menu navigation ----------
  function menuRoot(){ if(!S.started) return $('title'); if(storyOpen) return $('story'); if(panelOpen) return $('panel'); return null; }
  function navItems(root){
    return [...root.querySelectorAll('button:not([disabled]),.dish,.mrtmap .st,#hotbar .slot')].filter(el=>{
      if(el.closest('#hotbar')) return false; const r=el.getBoundingClientRect(); const cs=getComputedStyle(el);
      return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&!(el.classList.contains('x')&&root.id!=='title'); });
  }
  function setSel(el){ document.querySelectorAll('.padfocus').forEach(x=>x.classList.remove('padfocus')); sel=el; if(sel){ sel.classList.add('padfocus'); try{ sel.scrollIntoView({block:'nearest',inline:'nearest'}); }catch(e){} } }
  function ensureSel(root){ if(sel && root.contains(sel) && document.contains(sel)) return; const items=navItems(root);
    // MRT map: start on the station you are standing at; otherwise prefer the main action over tab pills
    const here=root.querySelector('.mrtmap .st.here');
    setSel(here || items.find(e=>e.id==='sok'||e.id==='startBtn') || items.find(e=>!e.closest('.tabs')) || items[0] || null); }
  function move(root,dx,dy){
    const items=navItems(root); if(!items.length) return; if(!sel||!items.includes(sel)){ setSel(items[0]); return; }
    const a=sel.getBoundingClientRect(), ax=a.left+a.width/2, ay=a.top+a.height/2; let best=null, bs=1e9;
    for(const el of items){ if(el===sel) continue; const r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2, ddx=x-ax, ddy=y-ay;
      const along=dx?ddx*dx:ddy*dy, side=dx?Math.abs(ddy):Math.abs(ddx); if(along<=4) continue;
      const score=along+side*2.5; if(score<bs){ bs=score; best=el; } }
    if(best) setSel(best);
  }
  function press(el){ if(!el) return; el.classList.remove('padfocus'); if(typeof el.click==='function' && !(el instanceof SVGElement)) el.click(); else el.dispatchEvent(new MouseEvent('click',{bubbles:true})); sel=null; }
  function switchTab(root,dir){ const tabs=[...root.querySelectorAll('.tabs button')]; if(!tabs.length) return; let i=tabs.findIndex(t=>t.classList.contains('on')); i=(i+dir+tabs.length)%tabs.length; press(tabs[i]); }

  // ---------- main poll ----------
  function poll(now){
    requestAnimationFrame(poll);
    let p; try{ p=getPad(); }catch(e){ p=null; }
    if(!p){ if(padOn){ padOn=false; releaseDirs(); badge.style.display='none'; setHint(false); } return; }
    if(!padOn){ padOn=true; badge.style.display='block'; setHint(true); }
    if(calib){ calibPoll(); prev=p.buttons.map(b=>b.pressed||b.value>0.5); return; } // capturing buttons for setup
    // Only count the controller as "in use" after a real button press or stick push (some PCs report idle virtual pads)
    const axes=[0,1,2,3].map(i=>p.axes[i]||0);
    if(p.buttons.some((b,i)=>(b.pressed||b.value>0.5)&&!prev[i]) || axes.some((a,i)=>Math.abs(a)>0.6&&Math.abs(prevAxes[i]||0)<=0.6)) padActive=true;
    try{ step(p,now); }catch(err){ console.error('Controller error (recovered):',err); }
    prev=p.buttons.map(b=>b.pressed||b.value>0.5); prevAxes=axes;
  }
  const pressed=(p,i)=>down(p,i)&&!prev[i];

  function step(p,now){
    if(window.csActive&&csActive()){ releaseDirs(); if(pressed(p,BTN.A)||pressed(p,BTN.B)||pressed(p,BTN.START)) csSkip(); return; }
    const lx=p.axes[0]||0, ly=p.axes[1]||0;
    const up=down(p,BTN.UP)||ly<-DEAD, dn=down(p,BTN.DOWN)||ly>DEAD, lf=down(p,BTN.LEFT)||lx<-DEAD, rt=down(p,BTN.RIGHT)||lx>DEAD;
    const root=menuRoot();
    if(root){
      releaseDirs();
      if(!padActive){ if(sel){ sel.classList.remove('padfocus'); sel=null; } navHeld=null; return; } // mouse/keyboard user: no controller highlight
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

  addEventListener('gamepadconnected',e=>{ try{ const g=e.gamepad, nm=(g.id||'gamepad').replace(/\(.*\)/,'').trim()||'Controller';
    if(g.mapping==='standard') toast(`🎮 Controller connected: ${nm}`,'ok');
    else { const pr=profileFor(g.id); toast(`🎮 ${nm} connected (${pr?pr.name:'custom'} layout). If a button feels wrong, open Pause (Esc) → 🎮 Controller setup.`,'ok'); } }catch(_){} });
  addEventListener('gamepaddisconnected',()=>{ releaseDirs(); try{ toast('🎮 Controller disconnected','bad'); }catch(_){} });
  // Moving the mouse or typing hides the controller highlight
  // Using the mouse or keyboard hides the controller highlight until the controller is used again
  const usePointer=()=>{ padActive=false; sel=null; document.querySelectorAll('.padfocus').forEach(x=>x.classList.remove('padfocus')); };
  addEventListener('mousemove',usePointer,{passive:true}); addEventListener('mousedown',usePointer,true); addEventListener('keydown',usePointer,true);
  requestAnimationFrame(poll);
})();
