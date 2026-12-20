// ===== SINGAPORE : core engine (state, time, player, traffic, rendering) =====
const cv = document.getElementById('game'), ctx = cv.getContext('2d');
let VW=0, VH=0, DPR=1, ZOOM=2;
function resize(){ DPR=Math.min(1.25,window.devicePixelRatio||1); VW=innerWidth; VH=innerHeight; cv.width=VW*DPR; cv.height=VH*DPR; cv.style.width=VW+'px'; cv.style.height=VH+'px'; ZOOM=Math.max(1.4,Math.min(2.6,VH/(T*15))); }
addEventListener('resize',resize); resize();

const S = {}; // game state
function newGame(){
  Object.assign(S,{money:900,ez:6.40,cpf:0,day:0,min:7*60,hunger:70,energy:85,mood:70,
    inv:{bread:4,kaya:2,egg:2,milo:3,noodles:2,rice:2},owned:{},jobs:{},exp:0,debt:0,arrears:0,
    scene:'home',px:2.5*T,py:4.5*T,delivery:null,sights:{},weather:'sunny',rainStart:0,rainEnd:0,
    stats:{earned:0,meals:0,cooked:0,trips:0,deliveries:0},over:false,dir:0});
  rollWeather();
}
const WALK_SPEED = 84; // px / s
const MIN_PER_SEC = 1/0.7;
const keys = {};
addEventListener('keydown',e=>{ keys[e.key.toLowerCase()]=true; if(['arrowup','arrowdown','arrowleft','arrowright',' ','tab'].includes(e.key.toLowerCase())) e.preventDefault(); try{ onKey(e); }catch(err){ console.error(err); } });
addEventListener('keyup',e=>{ keys[e.key.toLowerCase()]=false; if(e.key==='Shift'){ for(const k in keys) if(k.length===1) keys[k]=false; } });
addEventListener('blur',()=>{ for(const k in keys) keys[k]=false; });
document.addEventListener('visibilitychange',()=>{ if(document.hidden) for(const k in keys) keys[k]=false; });

// ---------- time & needs ----------
function dateStr(){ const d=new Date(2027,0,4+S.day); return WEEKDAYS[S.day%7]+' '+d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]+' '+d.getFullYear(); }
function clockStr(m=S.min){ m=((m%1440)+1440)%1440; const h=Math.floor(m/60), mm=Math.floor(m%60); return String(h).padStart(2,'0')+':'+String(mm).padStart(2,'0'); }
function rollWeather(){ const r=Math.random(); S.weather = r<0.45?'sunny':r<0.7?'cloudy':'storm'; S.rainStart = S.weather==='storm'? (13+Math.floor(Math.random()*4))*60 : 9999; S.rainEnd=S.rainStart+60+Math.floor(Math.random()*90); }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function advance(mins,opts={}){
  if(!(mins>0)) return;
  let left=Math.min(mins,3000), guard=0;
  while(left>0 && !S.over && guard++<4000){
    const step=Math.min(1,left); left-=step; S.min+=step;
    const sleeping=opts.sleep;
    if(!sleeping){ S.hunger-=0.1*step*(opts.work?1.25:1); S.energy-=(0.065+(S.hunger<=0?0.2:0))*step*(opts.work?1.4:1); S.mood-=0.025*step; }
    if(raining() && S.scene==='city' && !opts.indoor && !S.owned.umbrella) S.mood-=0.08*step;
    S.hunger=clamp(S.hunger,0,100); S.energy=clamp(S.energy,0,100); S.mood=clamp(S.mood,0,100);
    if(S.min>=1440){ S.min-=1440; S.day++; S.sights={}; rollWeather(); }
    if(S.day%7===0 && S.day>0 && S.min>=8*60 && S.lastRentDay!==S.day){ S.lastRentDay=S.day; chargeRent(); }
    if(!sleeping && S.min>=2*60 && S.min<6*60){ passOut('It\'s past 2 AM and you collapsed from exhaustion.'); return; }
    if(!sleeping && S.energy<=0){ passOut('You fainted from exhaustion.'); return; }
  }
  if(S.delivery && S.delivery.deadline < absMin()){ toast('⏰ Delivery order expired. The customer cancelled.','bad'); S.delivery=null; }
}
function absMin(){ return S.day*1440+S.min; }
function raining(){ return S.min>=S.rainStart && S.min<S.rainEnd; }
function chargeRent(){
  const due=RENT+UTIL;
  if(S.money>=due){ S.money-=due; toast(`🏠 GIRO deduction: rent S$${RENT} + SP utilities S$${UTIL} paid.`,'ok'); S.arrears=0; }
  else { S.debt+=due; S.arrears++; toast(`⚠️ Rent payment FAILED (need S$${due}). Arrears: ${S.arrears}/3. Pay on your laptop!`,'bad');
    if(S.arrears>=3){ gameOver('Evicted','Three weeks of unpaid rent. The landlord changed the locks on #08-421.'); } }
}
function passOut(why){
  const fee=Math.min(S.money,58); S.money-=fee;
  if(S.min<6*60) S.min=9*60; else if(S.min>=18*60){ S.day++; S.min=9*60; S.sights={}; rollWeather(); } else S.min+=180;
  S.energy=45; S.hunger=Math.max(S.hunger,20); S.mood=clamp(S.mood-15,0,100);
  S.scene='home'; S.px=1.5*T; S.py=2.6*T; S.delivery=null;
  if(typeof closePanel==='function' && panelOpen) closePanel();
  showStory('😵 Lights out',`${why} A passer-by called for help. You were checked at a polyclinic and took a taxi home.<br><br><b>Clinic consult + taxi: −S$${fee.toFixed(2)}</b><br>Tip: sleep before 2 AM and keep your hunger up.`);
}
function gameOver(title,txt){ S.over=true; showStory('🏚️ '+title,txt+`<br><br>You lasted <b>${S.day} days</b> and earned <b>S$${S.stats.earned.toFixed(0)}</b>.<br><br><button class="btn" onclick="wipeSave();location.reload()">Start a new life</button>`,true); }

// ---------- player movement & collision ----------
const P = {w:16,h:9,anim:0,moving:false};
function hitsSolid(x,y){ const hw=P.w/2; return isSolidPx(x-hw,y-P.h)||isSolidPx(x+hw,y-P.h)||isSolidPx(x-hw,y)||isSolidPx(x+hw,y); }
function carOverlaps(c,cx,cy,x,y){ return Math.abs(cx-x)<c.hw+P.w/2 && Math.abs(cy-(y-4))<c.hh+5; }
function hitsCar(x,y){ for(const c of cars) if(carOverlaps(c,c.x,c.y,x,y)) return true; return false; }
function blockedCity(x,y){
  if(hitsSolid(x,y)) return true; // walls, trees and water always block (being stuck is fixed by ensureFree instead)
  if(hitsCar(x,y) && !hitsCar(S.px,S.py)) return true;
  return false;
}
function tileWalkable(tx,ty){ if(tx<0||ty<0||tx>=MW||ty>=MH) return false; const k=gi(tx,ty); return !solid[k] && ground[k]!==G.WATER; }
function ensureFree(){ // put the player on the nearest walkable land tile (after loads, teleports, or getting stuck)
  if(S.scene!=='city') return;
  const ok=isFinite(S.px)&&isFinite(S.py)&&S.px>0&&S.py>0&&S.px<MW*T&&S.py<MH*T;
  if(ok && !hitsSolid(S.px,S.py) && groundAt(S.px,S.py)!==G.WATER) return;
  let sx=ok?Math.floor(S.px/T):11, sy=ok?Math.floor(S.py/T):35;
  const seen=new Uint8Array(MW*MH), q=[[sx,sy]]; seen[gi(clamp(sx,0,MW-1),clamp(sy,0,MH-1))]=1;
  while(q.length){ const [x,y]=q.shift();
    if(tileWalkable(x,y)){ const px=(x+0.5)*T, py=(y+0.85)*T; if(!hitsSolid(px,py)){ S.px=px; S.py=py; camX=px-VW/2/ZOOM; camY=py-VH/2/ZOOM; return; } }
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy; if(nx<0||ny<0||nx>=MW||ny>=MH) continue; const k=gi(nx,ny); if(!seen[k]){ seen[k]=1; q.push([nx,ny]); } } }
  // last resort: your block's front door
  const h=buildings.find(b=>b.act==='home'); if(h){ S.px=(h.door.x+0.5)*T; S.py=(h.door.y+0.9)*T; }
}
function updatePlayer(dt){
  if(uiOpen()) { P.moving=false; return; }
  let dx=0,dy=0; if(keys['w']||keys['arrowup'])dy--; if(keys['s']||keys['arrowdown'])dy++; if(keys['a']||keys['arrowleft'])dx--; if(keys['d']||keys['arrowright'])dx++;
  P.moving = !!(dx||dy); if(!P.moving) return;
  if(dx&&dy){ dx*=0.7071; dy*=0.7071; }
  S.dir = dy>0?0:dy<0?1:dx<0?2:3; if(Math.abs(dx)>Math.abs(dy)) S.dir=dx<0?2:3;
  let sp=WALK_SPEED*(S.owned.shoes?1.15:1)*(S.energy<15?0.7:1);
  const run=keys['shift'] && S.energy>10; if(run){ sp*=1.6; S.energy-=dt*0.08; }
  P.anim+=dt*(run?14:9);
  const nx=S.px+dx*sp*dt, ny=S.py+dy*sp*dt;
  if(S.scene==='city'){ if(!blockedCity(nx,S.py)) S.px=nx; if(!blockedCity(S.px,ny)) S.py=ny; }
  else { if(!blockedHome(nx,S.py)) S.px=nx; if(!blockedHome(S.px,ny)) S.py=ny;
    if(S.py>6*T-4 && S.px>2*T && S.px<3*T) exitHome(); }
}
function enterHome(){ S.scene='home'; S.px=2.5*T; S.py=5.6*T; S.dir=1; fade(); }
function exitHome(){ const h=buildings.find(b=>b.act==='home'); S.scene='city'; S.px=(h.door.x+0.5)*T; S.py=(h.door.y+0.9)*T; S.dir=0; ensureFree(); fade(); }

// ---------- traffic ----------
const cars=[];
function spawnCars(){
  const types=[['bus',0.14],['taxi',0.3],['car',1]];
  for(const r of roads){ const len=r.horiz?r.w:r.h; const n=Math.floor(len/9);
    for(let i=0;i<n;i++){ const lane=Math.floor(Math.random()*4); const fwd=r.horiz?(lane<2?1:-1):(lane>=2?1:-1);
      const tr=Math.random(); const type=types.find(t=>tr<t[1])[0];
      const along=(r.horiz?r.x:r.y)+Math.random()*len;
      const c={r,lane,fwd,type,v:0,sp:(type==='bus'?55:75)+Math.random()*25,col:['#f5f5f5','#c0c4c8','#1f2326','#7d1f1f','#2d4f7c','#e8e8e8','#5b5f63'][Math.floor(Math.random()*7)]};
      const L=type==='bus'?46:26, W=16; if(r.horiz){ c.x=along*T; c.y=(r.y+lane+0.5)*T; c.hw=L/2; c.hh=W/2; } else { c.x=(r.x+lane+0.5)*T; c.y=along*T; c.hw=W/2; c.hh=L/2; }
      if(!cars.some(o=>o.r===r&&o.lane===lane&&Math.abs((r.horiz?o.x-c.x:o.y-c.y))<70)) cars.push(c); } }
}
function updateCars(dt){
  const inCity=S.scene==='city';
  if(!roads[0]._cars){ for(const r of roads) r._cars=[]; for(const c of cars) c.r._cars.push(c); } // per-road lists: only compare cars on the same road
  for(const c of cars){ const r=c.r; let stop=false; const look=c.hw+c.hh+26;
    const overlapping = inCity && carOverlaps(c,c.x,c.y,S.px,S.py); // touching you already: drive off rather than wait forever
    const ax=r.horiz?c.x+c.fwd*(look*0.8):c.x, ay=r.horiz?c.y:c.y+c.fwd*(look*0.8);
    if(inCity && !overlapping && Math.abs(S.px-ax)<(r.horiz?look*0.7:16) && Math.abs(S.py-4-ay)<(r.horiz?16:look*0.7)) stop=true;
    if(!stop) for(const o of r._cars){ if(o===c||o.lane!==c.lane) continue; const d=r.horiz?(o.x-c.x)*c.fwd:(o.y-c.y)*c.fwd; if(d>0&&d<(c.hw+c.hh)*1.1+o.hw+o.hh+8){stop=true;break;} }
    c.v = stop? Math.max(0,c.v-dt*300) : Math.min(c.sp,c.v+dt*80);
    let nx=c.x, ny=c.y; if(r.horiz) nx+=c.fwd*c.v*dt; else ny+=c.fwd*c.v*dt;
    if(inCity && !overlapping && carOverlaps(c,nx,ny,S.px,S.py)){ c.v=0; continue; } // never drive into you
    c.x=nx; c.y=ny;
    if(r.horiz){ if(c.x>(r.x+r.w)*T+30) c.x=r.x*T-30; if(c.x<r.x*T-30) c.x=(r.x+r.w)*T+30; }
    else { if(c.y>(r.y+r.h)*T+30) c.y=r.y*T-30; if(c.y<r.y*T-30) c.y=(r.y+r.h)*T+30; } }
}
function drawCar(c){
  const x=c.x, y=c.y, hw=c.hw, hh=c.hh;
  R(ctx,'rgba(0,0,0,.25)',x-hw+3,y-hh+5,hw*2,hh*2);
  let body=c.col; if(c.type==='taxi') body='#1e63c6'; if(c.type==='bus') body='#3aa655';
  R(ctx,body,x-hw,y-hh-4,hw*2,hh*2+4); R(ctx,shade(body,-0.25),x-hw,y+hh-3,hw*2,3);
  const horiz=c.r.horiz;
  if(c.type==='bus'){ R(ctx,'#f2f2f2',x-hw,y-hh-4,hw*2,5); if(horiz){ for(let i=0;i<6;i++) R(ctx,'#22343c',x-hw+4+i*(hw*2-8)/6,y-hh+2,(hw*2-8)/6-2,5);} else { R(ctx,'#22343c',x-hw+2,y-hh+(c.fwd>0?hh*2-10:2),hw*2-4,6);} R(ctx,'#ffd54f',horiz?(c.fwd>0?x+hw-6:x-hw+1):x-4,horiz?y-hh-2:(c.fwd>0?y+hh-4:y-hh-4),5,3); return; }
  if(horiz){ R(ctx,'#26343b',x-hw*0.45,y-hh-2,hw*0.9,hh*1.4); R(ctx,shade(body,0.15),x-hw*0.3,y-hh-2,hw*0.6,hh*1.4); }
  else { R(ctx,'#26343b',x-hw+2,y-hh*0.45,hw*2-4,hh*0.9); R(ctx,shade(body,0.15),x-hw+2,y-hh*0.3,hw*2-4,hh*0.6); }
  if(c.type==='taxi'){ R(ctx,'#ffd600',x-4,y-hh*0.1-6,8,4); }
  if(NIGHT>0.3){ ctx.fillStyle='rgba(255,240,180,.35)'; const fx=horiz?x+c.fwd*hw:x, fy=horiz?y:y+c.fwd*hh; ctx.beginPath(); arcS(ctx,fx+(horiz?c.fwd*18:0),fy+(horiz?0:c.fwd*18),16,0,7); ctx.fill(); }
}

// ---------- pedestrians ----------
const npcs=[];
const LOOKS = ()=>({skin:['#f1c9a5','#d9a47a','#a86f45','#7a4a2a','#f5d6b8'][Math.floor(Math.random()*5)],hair:['#1a1a1a','#2b1d14','#4a3426','#777','#c9c9c9'][Math.floor(Math.random()*5)],
  shirt:['#e74c3c','#3498db','#ecf0f1','#2ecc71','#f39c12','#9b59b6','#34495e','#fd79a8','#00b894'][Math.floor(Math.random()*9)],pants:['#2c3e50','#34495e','#7f8c8d','#1b2631','#8d6e63'][Math.floor(Math.random()*5)],
  hijab:Math.random()<0.12?['#6c5ce7','#00b894','#e84393','#fdcb6e'][Math.floor(Math.random()*4)]:null,cap:Math.random()<0.15});
function spawnNPCs(){ let tries=0; while(npcs.length<110 && tries<6000){ tries++; const tx=Math.floor(Math.random()*MW), ty=Math.floor(Math.random()*MH); const g=ground[gi(tx,ty)];
  if(solid[gi(tx,ty)]||![G.WALK,G.PLAZA,G.COURT,G.PATH,G.DECK].includes(g)) continue; npcs.push({x:(tx+0.5)*T,y:(ty+0.8)*T,dx:0,dy:0,t:0,anim:Math.random()*9,look:LOOKS(),line:SINGLISH[Math.floor(Math.random()*SINGLISH.length)],say:0}); } }
function updateNPCs(dt){
  for(const n of npcs){ n.t-=dt; if(n.say>0) n.say-=dt;
    if(n.t<=0){ n.t=1+Math.random()*4; const d=Math.floor(Math.random()*6); n.dx=[1,-1,0,0,0,0][d]; n.dy=[0,0,1,-1,0,0][d]; }
    if(Math.abs(n.x-S.px)>VW*1.2 || Math.abs(n.y-S.py)>VH*1.2) continue; // only animate people near you
    if(n.say>0) continue;
    const sp=38, nx=n.x+n.dx*sp*dt, ny=n.y+n.dy*sp*dt; const g=groundAt(nx,ny);
    if(!isSolidPx(nx-6,ny)&&!isSolidPx(nx+6,ny)&&!isSolidPx(nx,ny-6) && g!==G.ROAD && g!==G.BRIDGE && g!==-1 && Math.hypot(nx-S.px,ny-S.py)>14){ n.x=nx; n.y=ny; n.anim+=dt*8; } else n.t=0;
  }
}
function drawPerson(x,y,dir,anim,look,moving){
  const bob=moving?Math.abs(Math.sin(anim))*1.5:0, leg=moving?Math.sin(anim)*3:0;
  ctx.fillStyle='rgba(0,0,0,.22)'; ctx.beginPath(); ellS(ctx,x,y,8,3,0,0,7); ctx.fill();
  R(ctx,look.pants,x-5,y-10+leg*0.3,4,9-leg*0.3); R(ctx,look.pants,x+1,y-10-leg*0.3,4,9+leg*0.3);
  R(ctx,'#222',x-5,y-2+leg*0.3,4,2); R(ctx,'#222',x+1,y-2-leg*0.3,4,2);
  R(ctx,look.shirt,x-6,y-20-bob,12,11); R(ctx,shade(look.shirt,-0.2),x-6,y-11-bob,12,2);
  R(ctx,look.skin,x-8,y-19-bob+(moving?leg*0.4:0),2,8); R(ctx,look.skin,x+6,y-19-bob-(moving?leg*0.4:0),2,8);
  R(ctx,look.skin,x-5,y-29-bob,10,9);
  if(look.hijab){ R(ctx,look.hijab,x-6,y-31-bob,12,6); R(ctx,look.hijab,x-6,y-27-bob,2,8); R(ctx,look.hijab,x+4,y-27-bob,2,8); if(dir===1) R(ctx,look.hijab,x-6,y-29-bob,12,10); }
  else { R(ctx,look.hair,x-5,y-31-bob,10,4); if(dir===1) R(ctx,look.hair,x-5,y-29-bob,10,7); if(dir===2) R(ctx,look.hair,x+1,y-29-bob,4,5); if(dir===3) R(ctx,look.hair,x-5,y-29-bob,4,5); }
  if(look.cap){ R(ctx,'#c0392b',x-6,y-33-bob,12,4); if(dir===0) R(ctx,'#a93226',x-6,y-30-bob,12,2); }
  if(dir===0){ R(ctx,'#1b1b1b',x-3,y-25-bob,2,2); R(ctx,'#1b1b1b',x+1,y-25-bob,2,2); } else if(dir===2) R(ctx,'#1b1b1b',x-4,y-25-bob,2,2); else if(dir===3) R(ctx,'#1b1b1b',x+2,y-25-bob,2,2);
}
const PLOOK={skin:'#e7b98f',hair:'#2a1b12',shirt:'#f6c744',pants:'#2f3e5c'};

// ---------- ground rendering ----------
const GCOL={0:'#7fb65a',1:'#4a4e53',2:'#cbc4b6',3:'#2f84ad',4:'#ddd5c6',5:'#53585e',6:'#a7b0b5',7:'#d8c89c',8:'#d2cbbb'};
function gAt(a,b){ if(a<0||b<0||a>=MW||b>=MH) return -1; return ground[gi(a,b)]; }
function drawTile(tx,ty,now){
  const g=ground[gi(tx,ty)], x=tx*T, y=ty*T, h=hash(tx,ty);
  ctx.fillStyle=GCOL[g]; ctx.fillRect(x,y,T+0.5,T+0.5);
  if(g===0){ if(h<0.35){ R(ctx,'#73a94f',x+h*28,y+(h*97%1)*28,3,2); } if(h>0.9) R(ctx,'#f4e04d',x+12,y+18,2,2); }
  else if(g===4){ R(ctx,'rgba(0,0,0,.06)',x,y,T,1); R(ctx,'rgba(0,0,0,.06)',x,y,1,T); if(h<0.2) R(ctx,'rgba(255,255,255,.15)',x+4,y+4,T/2,T/2); }
  else if(g===8){ R(ctx,'rgba(0,0,0,.05)',x,y+T/2,T,1); R(ctx,'rgba(0,0,0,.05)',x+T/2,y,1,T); }
  else if(g===2){ R(ctx,'rgba(0,0,0,.07)',x,y,T,1); R(ctx,'rgba(0,0,0,.07)',x+((ty%2)?T/2:0),y,1,T);
    if(gAt(tx,ty+1)===1) R(ctx,'#9e978a',x,y+T-4,T,4); if(gAt(tx,ty-1)===1) R(ctx,'#9e978a',x,y,T,4); if(gAt(tx+1,ty)===1) R(ctx,'#9e978a',x+T-4,y,4,T); if(gAt(tx-1,ty)===1) R(ctx,'#9e978a',x,y,4,T); }
  else if(g===3){ const w=Math.sin((tx*0.9+ty*0.6)+TIME*0.15+now/900); R(ctx,'rgba(255,255,255,'+(0.06+0.06*w)+')',x+(h*16),y+10+w*3,12,2);
    if(NIGHT>0.3) R(ctx,`rgba(255,200,120,${0.08*NIGHT})`,x,y,T,T); }
  else if(g===6){ R(ctx,'rgba(0,0,0,.1)',x,y+T/2,T,1); R(ctx,'#e8ecef',x,y,3,T); R(ctx,'#e8ecef',x+T-3,y,3,T);
    if(tx===151){ const ph=(ty*0.7+now/700); ctx.strokeStyle='rgba(220,230,235,.9)'; ctx.lineWidth=2; ctx.beginPath(); for(let k=0;k<=T;k+=4){ const xx=x+T/2+Math.sin(ph+k/9)*T*1.4; k?ctx.lineTo(xx,y+k):ctx.moveTo(xx,y+k);} ctx.stroke(); ctx.strokeStyle='rgba(180,200,210,.8)'; ctx.beginPath(); for(let k=0;k<=T;k+=4){ const xx=x+T/2-Math.sin(ph+k/9)*T*1.4; k?ctx.lineTo(xx,y+k):ctx.moveTo(xx,y+k);} ctx.stroke(); if(NIGHT>0.3) R(ctx,`hsla(${(ty*20)%360},90%,70%,.7)`,x+T/2+Math.sin(ph)*T*1.4,y+8,3,3);} }
  else if(g===7){ if(h<0.3) R(ctx,'#c9b885',x+h*20,y+8,4,3); }
}
function drawRoadMarks(r,x0,y0,x1,y1){
  const rx0=r.x*T, ry0=r.y*T, rx1=(r.x+r.w)*T, ry1=(r.y+r.h)*T; if(rx1<x0||rx0>x1||ry1<y0||ry0>y1) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x0,y0,x1-x0,y1-y0); ctx.clip();
  if(r.horiz){ const y=ry0; R(ctx,'#e8e8e8',rx0,y+2*T-2,r.w*T,1.5); R(ctx,'#e8e8e8',rx0,y+2*T+1,r.w*T,1.5);
    for(let x=Math.max(rx0,x0-(x0%40));x<Math.min(rx1,x1);x+=40){ R(ctx,'#e0e0e0',x,y+T-1,20,2); R(ctx,'#e0e0e0',x,y+3*T-1,20,2); }
    R(ctx,'#e6c229',rx0,y+2,r.w*T,2); R(ctx,'#e6c229',rx0,y+4*T-4,r.w*T,2); }
  else { const x=rx0; R(ctx,'#e8e8e8',x+2*T-2,ry0,1.5,r.h*T); R(ctx,'#e8e8e8',x+2*T+1,ry0,1.5,r.h*T);
    for(let y=Math.max(ry0,y0-(y0%40));y<Math.min(ry1,y1);y+=40){ R(ctx,'#e0e0e0',x+T-1,y,2,20); R(ctx,'#e0e0e0',x+3*T-1,y,2,20); }
    R(ctx,'#e6c229',x+2,ry0,2,r.h*T); R(ctx,'#e6c229',x+4*T-4,ry0,2,r.h*T); }
  ctx.restore();
}
function drawIntersections(x0,y0,x1,y1){
  for(const a of roads) if(a.horiz) for(const b of roads) if(!b.horiz){
    if(b.x<a.x||b.x>=a.x+a.w||a.y<b.y||a.y>=b.y+b.h) continue;
    const X=b.x*T, Y=a.y*T; if(X>x1+200||X<x0-200||Y>y1+200||Y<y0-200) continue;
    R(ctx,GCOL[1],X,Y,4*T,4*T);
    for(let k=0;k<8;k++){ if(gAt(b.x,a.y-2)===1) R(ctx,'#f2f2f2',X+4+k*15.5,Y-T+4,9,T-8); if(gAt(b.x,a.y+5)===1) R(ctx,'#f2f2f2',X+4+k*15.5,Y+4*T+4,9,T-8);
      if(gAt(b.x-2,a.y)===1) R(ctx,'#f2f2f2',X-T+4,Y+4+k*15.5,T-8,9); if(gAt(b.x+5,a.y)===1) R(ctx,'#f2f2f2',X+4*T+4,Y+4+k*15.5,T-8,9); }
    R(ctx,'#333',X-6,Y-6,4,4); R(ctx,(Math.floor(TIME/3)%2)?'#2ecc71':'#e74c3c',X-6,Y-12,4,4);
  }
}
function bridgeRails(tx0,ty0,tx1,ty1){ for(let ty=ty0;ty<=ty1;ty++) for(let tx=tx0;tx<=tx1;tx++){ if(ground[gi(tx,ty)]!==5) continue;
  if(gAt(tx-1,ty)===3) R(ctx,'#b9b2a3',tx*T-6,ty*T,6,T); if(gAt(tx+1,ty)===3) R(ctx,'#b9b2a3',tx*T+T,ty*T,6,T); } }

// ---------- city render ----------
let camX=0,camY=0;
const VF={ion:3,ngeeann:1.9,cathedral:2.2,chijmes:1.9,mosque:1.4,flyer:1.35,mariamman:1.1,shophouse:1.3,clarke:1.6,buddha:1.1,maxwell:1.5,raffles:1.4,bugisj:2.2};
function renderCity(now){
  if(!isFinite(camX)||!isFinite(camY)){ camX=S.px; camY=S.py; }
  camX += ((S.px - VW/2/ZOOM) - camX)*0.18; camY += ((S.py - 20 - VH/2/ZOOM) - camY)*0.18;
  camX=clamp(camX,0,Math.max(0,MW*T-VW/ZOOM)); camY=clamp(camY,0,Math.max(0,MH*T-VH/ZOOM));
  ctx.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,-Math.round(camX*DPR*ZOOM),-Math.round(camY*DPR*ZOOM));
  const x0=camX, y0=camY, x1=camX+VW/ZOOM, y1=camY+VH/ZOOM;
  const tx0=Math.max(0,Math.floor(x0/T)), ty0=Math.max(0,Math.floor(y0/T)), tx1=Math.min(MW-1,Math.ceil(x1/T)), ty1=Math.min(MH-1,Math.ceil(y1/T));
  for(let ty=ty0;ty<=ty1;ty++) for(let tx=tx0;tx<=tx1;tx++) drawTile(tx,ty,now);
  for(const r of roads) drawRoadMarks(r,x0,y0,x1,y1);
  drawIntersections(x0,y0,x1,y1); bridgeRails(tx0,ty0,tx1,ty1);
  if(S.delivery&&S.delivery.to){ const t=S.delivery.to; const X=(t.door.x+0.5)*T, Y=(t.door.y+0.5)*T; ctx.strokeStyle='#ff3d71'; ctx.lineWidth=3; ctx.beginPath(); arcS(ctx,X,Y,12+Math.sin(now/200)*3,0,7); ctx.stroke(); }
  const list=[];
  for(const b of buildings){ const X=b.x*T, base=(b.y+b.d)*T, W=b.w*T, H=b.h*T; if(X>x1+300||X+W<x0-300||base<y0-40||base-H*3.2-260>y1) continue; list.push({y:base,b}); }
  for(const p of props){ const X=p.x*T; if(X<x0-120||X>x1+120||p.y*T<y0-40||p.y*T-260>y1) continue; list.push({y:(p.y+1)*T-1,p}); }
  for(const c of cars){ if(c.x<x0-60||c.x>x1+60||c.y<y0-60||c.y>y1+60) continue; list.push({y:c.y+c.hh,c}); }
  for(const n of npcs){ if(n.x<x0-30||n.x>x1+30||n.y<y0-10||n.y>y1+50) continue; list.push({y:n.y,n}); }
  list.push({y:S.py,me:1});
  list.sort((a,b)=>a.y-b.y);
  for(const it of list){
    if(it.b){ const b=it.b, X=b.x*T, base=(b.y+b.d)*T, W=b.w*T, H=b.h*T;
      shadowFor(ctx,X,base,W,H);
      const behind = S.px>X-8 && S.px<X+W+8 && S.py<base && S.py>base-H*(VF[b.kind]||1.1)-T*1.5;
      ctx.globalAlpha = behind?0.45:1;
      try{ if(window.drawBuildingArt) drawBuildingArt(b,X,base,W,H); else (ART[b.kind]||ART.hdb)(ctx,b,X,base,W,H); }catch(e){ ctx.restore && ctx.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,-Math.round(camX*DPR*ZOOM),-Math.round(camY*DPR*ZOOM)); }
      ctx.globalAlpha=1;
      if(b.act){ const dx=(b.door.x+0.5)*T, dy=b.door.y*T; R(ctx,'rgba(255,255,255,.55)',dx-9,dy+2,18,3); }
    }
    else if(it.p) drawProp(ctx,it.p);
    else if(it.c) drawCar(it.c);
    else if(it.n){ const n=it.n; drawPerson(n.x,n.y,n.dy>0?0:n.dy<0?1:n.dx<0?2:3,n.anim,n.look,n.say<=0&&(n.dx||n.dy)); if(n.say>0) bubble(n.x,n.y-38,n.line); }
    else if(it.me){ drawPerson(S.px,S.py,S.dir,P.anim,PLOOK,P.moving); if(S.owned.umbrella&&raining()){ ctx.fillStyle='#e84393'; ctx.beginPath(); arcS(ctx,S.px,S.py-36,15,Math.PI,0); ctx.fill(); R(ctx,'#555',S.px,S.py-36,1.5,16);} }
  }
  ctx.setTransform(DPR,0,0,DPR,0,0);
  lightingOverlay();
  if(raining()) drawRain(now);
}
function bubble(x,y,txt){ ctx.font='600 9px "Segoe UI", sans-serif'; const w=Math.min(190,ctx.measureText(txt).width+14); R(ctx,'rgba(0,0,0,.15)',x-w/2+2,y-20,w,18); R(ctx,'#fffdf5',x-w/2,y-22,w,18); ctx.fillStyle='#fffdf5'; ctx.beginPath(); ctx.moveTo(x-4,y-4); ctx.lineTo(x+4,y-4); ctx.lineTo(x,y+2); ctx.fill(); ctx.fillStyle='#2b2b2b'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,x,y-13,Math.max(10,w-8)); }
function lightingOverlay(){
  const m=S.min; let n=0; if(m<6*60) n=1; else if(m<7.25*60) n=1-(m-360)/75; else if(m<18.75*60) n=0; else if(m<20*60) n=(m-1125)/75; else n=1;
  NIGHT=n; let a=n*0.55 + (raining()?0.18:0) + (S.weather==='cloudy'?0.05:0);
  if(a>0){ ctx.fillStyle=`rgba(${raining()?40:20},${raining()?50:30},${raining()?70:80},${a})`; ctx.fillRect(0,0,VW,VH); }
  if(m>=18.5*60&&m<19.5*60){ ctx.fillStyle=`rgba(255,120,60,${0.12*(1-Math.abs(m-1140)/30)})`; ctx.fillRect(0,0,VW,VH); }
}
const drops=Array.from({length:260},()=>({x:Math.random(),y:Math.random(),s:0.6+Math.random()*0.8}));
let flash=0;
function drawRain(now){ ctx.strokeStyle='rgba(200,220,240,.55)'; ctx.lineWidth=1; ctx.beginPath(); const t=now/1000;
  for(const d of drops){ const y=((d.y+t*1.6*d.s)%1)*VH, x=((d.x+t*0.15)%1)*VW; ctx.moveTo(x,y); ctx.lineTo(x-3,y+14*d.s); } ctx.stroke();
  if(Math.random()<0.002) flash=0.5; if(flash>0){ ctx.fillStyle=`rgba(255,255,255,${flash})`; ctx.fillRect(0,0,VW,VH); flash-=0.1; } }

// ---------- home interior (6 x 6 m room) ----------
const FURN=[ {id:'bed',x:0,y:0,w:1,h:2,act:'sleep'}, {id:'desk',x:1,y:0,w:1,h:1,act:'laptop'}, {id:'sink',x:3,y:0,w:1,h:1,act:'cook'}, {id:'stove',x:4,y:0,w:1,h:1,act:'cook'}, {id:'fridge',x:5,y:0,w:1,h:1,act:'fridge'},
  {id:'table',x:3,y:3,w:2,h:1,act:'eat'}, {id:'wardrobe',x:0,y:4,w:1,h:2,act:'wardrobe'}, {id:'shoe',x:5,y:5,w:1,h:1,act:null} ];
function inFurn(x,y){ const hw=P.w/2; for(const f of FURN){ if(x+hw>f.x*T&&x-hw<(f.x+f.w)*T&&y>f.y*T&&y-P.h<(f.y+f.h)*T-4) return true; } return false; }
function blockedHome(x,y){ const hw=P.w/2; if(x-hw<0||x+hw>6*T||y-P.h<T*0.25) return true; if(y>6*T-2 && !(x>2*T&&x<3*T)) return true;
  if(inFurn(x,y) && !inFurn(S.px,S.py)) return true; return false; }
function renderHome(now){
  const Z=Math.min(VW/(T*9),VH/(T*9.5)); const ox=VW/2-3*T*Z, oy=VH/2-2.6*T*Z;
  ctx.setTransform(DPR,0,0,DPR,0,0); ctx.fillStyle='#2b2a33'; ctx.fillRect(0,0,VW,VH);
  ctx.setTransform(DPR*Z,0,0,DPR*Z,ox*DPR,oy*DPR);
  NIGHT = (S.min<6.5*60||S.min>19.5*60)?1:0;
  R(ctx,'#efe6d2',0,-T*1.6,6*T,T*1.6); R(ctx,'#d8ccb2',0,-6,6*T,6);
  const m=S.min, sky=m<6*60||m>20*60?'#1b2140':m<7.5*60?'#f6a26b':m>18.5*60?'#e8775b':'#9fd3ee';
  R(ctx,'#fff',T*2.1,-T*1.35,T*0.9,T*0.95); R(ctx,sky,T*2.15,-T*1.3,T*0.8,T*0.85); for(let i=0;i<5;i++) R(ctx,NIGHT>0.3?'#ffd98a':'#9aa8b0',T*2.2+i*5,-T*0.7-i%3*5,4,T*0.25+i%3*5);
  R(ctx,'#fff',T*2.58,-T*1.35,2,T*0.95);
  for(let j=0;j<6;j++) for(let i=0;i<6;i++){ R(ctx,(i+j)%2?'#c79a66':'#c2935f',i*T,j*T,T,T); R(ctx,'rgba(0,0,0,.08)',i*T,j*T+T/2,T,1); }
  R(ctx,'#8a6a45',-6,-T*1.6,6,T*7.6); R(ctx,'#8a6a45',6*T,-T*1.6,6,T*7.6); R(ctx,'#8a6a45',0,6*T,2*T,6); R(ctx,'#8a6a45',3*T,6*T,3*T,6); R(ctx,'#5a3d22',2*T,6*T,T,4);
  label(ctx,'#08-421',3*T,6*T+14,9,'#cfc3ad');
  const F=(id)=>FURN.find(f=>f.id===id);
  let f=F('bed'); R(ctx,'#6b4b2e',f.x*T+1,f.y*T-6,T-2,2*T+4); R(ctx,'#f3f1ea',f.x*T+3,f.y*T,T-6,2*T-4); R(ctx,'#7fa7c9',f.x*T+3,f.y*T+T*0.6,T-6,T*1.3); R(ctx,'#fff',f.x*T+5,f.y*T+2,T-10,9);
  f=F('desk'); R(ctx,'#a77b4f',f.x*T+2,f.y*T-8,T-4,T); R(ctx,'#333',f.x*T+8,f.y*T-6,16,11); R(ctx,'#7fd3ff',f.x*T+9,f.y*T-5,14,8);
  if(S.owned.fan){ const a=now/80; R(ctx,'#ddd',T*2.5-1,T*0.3,2,18); ctx.fillStyle='#bbb'; ctx.beginPath(); ellS(ctx,T*2.5,T*0.3,8*Math.abs(Math.cos(a)),8,0,0,7); ctx.fill(); }
  R(ctx,'#d9d4cc',3*T,-T*0.4,3*T,T*1.3); R(ctx,'#bdb7ad',3*T,T*0.75,3*T,4);
  f=F('sink'); R(ctx,'#9fa7ad',f.x*T+5,f.y*T-6,T-10,14); R(ctx,'#ccc',f.x*T+14,f.y*T-12,3,8);
  f=F('stove'); R(ctx,'#2d2d2d',f.x*T+3,f.y*T-6,T-6,16); ctx.fillStyle=S.cooking?'#ff6a2a':'#555'; ctx.beginPath(); arcS(ctx,f.x*T+11,f.y*T+2,4,0,7); ctx.fill(); ctx.beginPath(); arcS(ctx,f.x*T+22,f.y*T+2,4,0,7); ctx.fill();
  f=F('fridge'); R(ctx,'#eef1f2',f.x*T+2,f.y*T-T*1.0,T-4,T*1.8); R(ctx,'#c9cfd2',f.x*T+2,f.y*T-T*0.2,T-4,2); R(ctx,'#999',f.x*T+T-9,f.y*T-T*0.7,2,10);
  f=F('table'); R(ctx,'#8b5e34',f.x*T+4,f.y*T,f.w*T-8,T-6); R(ctx,'#a8743f',f.x*T+4,f.y*T,f.w*T-8,4); R(ctx,'#6d4626',f.x*T+10,f.y*T+T-6,6,6); R(ctx,'#6d4626',(f.x+f.w)*T-16,f.y*T+T-6,6,6);
  R(ctx,'#9c6b3c',3.2*T,4.15*T,T*0.6,T*0.5);
  f=F('wardrobe'); R(ctx,'#7a5634',f.x*T+1,f.y*T-T*0.8,T-2,2*T+T*0.8-2); R(ctx,'#5d3f24',f.x*T+T/2,f.y*T-T*0.6,1,2*T); R(ctx,'#d4af37',f.x*T+T/2-4,f.y*T+T*0.3,2,5); R(ctx,'#d4af37',f.x*T+T/2+3,f.y*T+T*0.3,2,5);
  f=F('shoe'); R(ctx,'#a1887f',f.x*T+3,f.y*T+8,T-6,T-12); R(ctx,'#333',f.x*T+7,f.y*T+12,7,4); R(ctx,'#c0392b',f.x*T+17,f.y*T+12,7,4);
  drawPerson(S.px,S.py,S.dir,P.anim,PLOOK,P.moving);
  const a=now/120; ctx.fillStyle='rgba(0,0,0,.08)'; for(let i=0;i<3;i++){ const aa=a+i*2.09; ctx.beginPath(); ellS(ctx,3*T+Math.cos(aa)*22,2.6*T+Math.sin(aa)*22,14,4,aa,0,7); ctx.fill(); }
  ctx.setTransform(DPR,0,0,DPR,0,0); if(NIGHT){ ctx.fillStyle='rgba(30,25,60,.18)'; ctx.fillRect(0,0,VW,VH);}
}

// ---------- interaction lookup ----------
function nearbyInteraction(){
  if(S.scene==='home'){
    const fx=S.px+[0,0,-20,20][S.dir], fy=S.py-5+[18,-18,0,0][S.dir];
    for(const f of FURN){ if(!f.act) continue; if(fx>f.x*T-6&&fx<(f.x+f.w)*T+6&&fy>f.y*T-T*0.6&&fy<(f.y+f.h)*T+6) return {type:'furn',f}; }
    if(S.py>5*T && S.px>1.6*T && S.px<3.4*T) return {type:'exit'};
    return null; }
  let best=null, bd=1e9;
  for(const b of buildings){ if(!b.act && !(S.delivery&&S.delivery.to===b)) continue; const dx=(b.door.x+0.5)*T-S.px, dy=(b.door.y+0.6)*T-S.py; const d=Math.hypot(dx,dy); if(d<T*1.4&&d<bd){ bd=d; best={type:'building',b}; } }
  if(!best){ for(const n of npcs){ const d=Math.hypot(n.x-S.px,n.y-S.py); if(d<26&&d<bd){ bd=d; best={type:'npc',n}; } } }
  return best;
}

// ---------- main loop (self-healing: an error in one frame can never stop the game) ----------
let last=performance.now(), saveTimer=0, errCount=0;
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(0.05,Math.max(0,(now-last)/1000)); last=now;
  try{
    if(S.scene==='city' && S.started){ const st=frame._st=(frame._st||0)+1; if(st%15===0) ensureFree(); }
    if(!uiOpen() && !S.over && S.started){ advance(dt*MIN_PER_SEC); updatePlayer(dt); }
    TIME=S.min;
    if(S.scene==='city'){ updateCars(dt); updateNPCs(dt); renderCity(now); } else renderHome(now);
    updateHUD(); saveTimer+=dt; if(saveTimer>20){ saveTimer=0; saveGame(); }
  }catch(err){
    ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1;
    if(errCount++<5) console.error('Frame error (recovered):',err);
    showGameError('Drawing error: '+(err&&err.message||err)+(err&&err.stack?' @ '+String(err.stack).split('\n')[1]:''));
  }
}
function showGameError(msg){ let b=document.getElementById('gameErr'); if(!b){ b=document.createElement('div'); b.id='gameErr';
  b.style.cssText='position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:99999;max-width:80vw;background:#fff;border:2px solid #c8102e;color:#c8102e;font:12px Consolas,monospace;padding:6px 10px;border-radius:8px;pointer-events:none';
  document.body.appendChild(b); } if(b.textContent!==msg) b.textContent='⚠️ '+msg; clearTimeout(b._t); b._t=setTimeout(()=>b.remove(),4000); }

// ---------- performance: building image cache ----------
// Each building is drawn once into an off-screen image and reused every frame; redrawn only when lighting or zoom changes.
// Animated buildings are drawn live; ART.<kind>Fx (e.g. Marina Bay Sands lasers) is drawn live on top of the cached image.
(function(){
  const LIVE=new Set(['flyer','ion','merlion','kopitiam','laupasat','cablecar','barrage','jewel','stadium','mustafa','terminal']);
  const TALL={mbs:1.12,ion:3.3,bugisj:3.4,hub:2.1,cathedral:2.4,chijmes:2.1,ngeeann:2.1,clarke:2.4,kopitiam:2,mrt:1.9,mosque:1.8,gardenhq:1.9,carshop:2.1,domes:2.1,esplanade:1.5,raffles:1.7,shophouse:1.5,dragon:1.6,hawkerc:1.6,lifeguard:1.3};
  const cache=new Map(); let budget=0;
  const nightKey=()=>(NIGHT>0.25?'n'+Math.floor(TIME/90):'d')+(NIGHT>0.3?'1':'0')+(NIGHT>0.5?'1':'0');
  window.drawBuildingArt=function(b,X,base,W,H){
    const fn=ART[b.kind]||ART.hdb; if(LIVE.has(b.kind)) return fn(ctx,b,X,base,W,H);
    const wide=b.kind==='mbs', top=base-H*(TALL[b.kind]||1.25)-T*3.6, left=X-(wide?140:100), w=W+(wide?380:200), h=base+50-top;
    let sc=Math.min(DPR*ZOOM,3); if(w*h*sc*sc>4.5e6) sc=Math.sqrt(4.5e6/(w*h));
    const key=nightKey()+'|'+sc.toFixed(2)+'|'+(b.name||''); let c=cache.get(b);
    if(!c||c.key!==key){
      if(c && budget<=0){ ctx.drawImage(c.cv,c.left,c.top,c.w,c.h); return; }
      if(!c){ c={cv:document.createElement('canvas')}; cache.set(b,c); }
      const pw=Math.ceil(w*sc), ph=Math.ceil(h*sc); if(c.cv.width!==pw||c.cv.height!==ph){ c.cv.width=pw; c.cv.height=ph; }
      const g=c.cv.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,pw,ph); g.setTransform(sc,0,0,sc,-left*sc,-top*sc);
      try{ fn(g,b,X,base,W,H); }catch(e){} Object.assign(c,{key,left,top,w,h}); budget--; }
    ctx.drawImage(c.cv,c.left,c.top,c.w,c.h);
    const fx=ART[b.kind+'Fx']; if(fx) try{ fx(ctx,b,X,base,W,H); }catch(e){}
  };
  (function tick(){ budget=8; requestAnimationFrame(tick); })();
  setInterval(()=>{ if(cache.size<70) return; for(const [b] of cache){ if(Math.abs(b.x*T-S.px)>2600||Math.abs(b.y*T-S.py)>2000) cache.delete(b); } },5000);
})();
