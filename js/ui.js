// ===== SINGAPORE : UI, interactions, economy =====
const $=id=>document.getElementById(id);
const money=v=>'S$'+(+v||0).toFixed(2);
let panelOpen=false, storyOpen=false;
function uiOpen(){ return panelOpen||storyOpen||!S.started; }
function toast(msg,kind=''){ const d=document.createElement('div'); d.className='toast '+kind; d.innerHTML=msg; const box=$('toasts'); box.prepend(d); while(box.children.length>6) box.lastChild.remove(); setTimeout(()=>d.classList.add('out'),4200); setTimeout(()=>d.remove(),4800); }
function fade(){ const f=$('fade'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
function openPanel(title,html,cls=''){ panelOpen=true; $('panel').className='panel show '+cls; delete $('pbody').dataset.inv; $('ptitle').innerHTML=title; $('pbody').innerHTML=html; }
function closePanel(){ panelOpen=false; $('panel').className='panel'; blurUI(); }
function showStory(title,html,locked){ if(panelOpen) closePanel(); storyOpen=true; $('story').classList.add('show'); $('stitle').innerHTML=title; $('sbody').innerHTML=html; $('sclose').style.display=locked?'none':''; $('sok').style.display=locked?'none':''; }
function closeStory(){ if(S.over) return; storyOpen=false; $('story').classList.remove('show'); blurUI(); }
// A clicked button keeps keyboard focus; pressing Space/Enter would then "click" it again. Drop focus.
function blurUI(){ const a=document.activeElement; if(a && a!==document.body && a.blur) a.blur(); }
function wipeSave(){ try{ localStorage.removeItem('sg_save'); }catch(e){} }
function addInv(id,n){ S.inv[id]=(S.inv[id]||0)+n; if(S.inv[id]<=0) delete S.inv[id]; }
function has(need){ return Object.entries(need).every(([k,v])=>(S.inv[k]||0)>=v); }
function pay(v){ if(S.money<v-1e-9){ toast('💸 Not enough cash. You need '+money(v)+'.','bad'); return false; } S.money-=v; return true; }
function boost(h=0,e=0,m=0){ S.hunger=clamp(S.hunger+h,0,100); S.energy=clamp(S.energy+e,0,100); S.mood=clamp(S.mood+m,0,100); }
function safe(fn){ return function(...a){ try{ return fn.apply(this,a); }catch(err){ console.error(err); panelOpen=false; $('panel').className='panel'; toast('⚠️ Something went wrong. The game recovered.','bad'); } }; }

// ---------- keyboard ----------
function onKey(e){
  const k=e.key.toLowerCase();
  if(document.activeElement && document.activeElement.tagName==='BUTTON' && (k===' '||k==='enter')) { e.preventDefault(); blurUI(); }
  if(!S.started) return;
  if(k==='escape'){ if(panelOpen) closePanel(); else if(storyOpen) closeStory(); return; }
  if(storyOpen){ if(k==='enter'||k===' ') closeStory(); return; }
  if(panelOpen) return;
  if(k==='e'||k===' '||k==='enter') interact();
  if(k==='tab'||k==='p') openPhone('status');
  if(k==='m') openPhone('map');
  if(k==='i') openInventory();
  if(k>='1'&&k<='9'){ const eats=Object.keys(S.inv).filter(i=>ITEMS[i]&&ITEMS[i].eat); const id=eats[+k-1]; if(id) eat(id); }
}
function interact(){
  const it=nearbyInteraction(); if(!it) return;
  if(it.type==='exit') return exitHome();
  if(it.type==='furn') return furnAction(it.f.act);
  if(it.type==='npc'){ const n=it.n; n.say=3.5; n.line=SINGLISH[Math.floor(Math.random()*SINGLISH.length)]; boost(0,0,1); return; }
  const b=it.b;
  if(S.delivery && S.delivery.to===b) return completeDelivery();
  if(b.act==='home') return enterHome();
  if(b.act==='mrt') return openMRT(b.code);
  if(b.act==='shop') return openShop(b);
  if(b.act==='hawker') return openHawker(b);
  if(b.act==='mall') return openMall(b);
  if(b.act==='sight'||b.act==='job') return openSight(b);
}

// ---------- HUD ----------
function bar(id,v){ const e=$(id); e.style.width=v+'%'; e.style.background=v<20?'#e5484d':v<45?'#f5a524':''; }
let hudCache={};
function setText(id,t){ if(hudCache[id]!==t){ hudCache[id]=t; $(id).textContent=t; } }
function updateHUD(){
  if(!S.started) return;
  setText('hDate',dateStr()); setText('hTime',clockStr());
  setText('hWx',raining()?'⛈️ Thunderstorm':S.weather==='storm'?(S.min<S.rainStart?'🌤️ Storm later':'🌥️ After the rain'):S.weather==='cloudy'?'⛅ Cloudy · 31°C':'☀️ Sunny · 33°C');
  setText('hMoney',money(S.money)); setText('hEz',money(S.ez));
  bar('bH',S.hunger); bar('bE',S.energy); bar('bM',S.mood);
  const nd=7-(S.day%7); setText('hRent', S.debt>0?`⚠️ Arrears ${money(S.debt)}`:`Rent S$${RENT+UTIL} in ${nd}d`);
  setText('hPlace', S.scene==='home'?'Blk 79C Toa Payoh · #08-421':districtAt(Math.floor(S.px/T),Math.floor(S.py/T)));
  const it=uiOpen()?null:nearbyInteraction(); let p='';
  if(it){ if(it.type==='building') p=(S.delivery&&S.delivery.to===it.b)?'Deliver order to '+it.b.name:it.b.name; else if(it.type==='npc') p='Talk'; else if(it.type==='exit') p='Leave room'; else p={sleep:'Sleep',laptop:'Laptop: jobs & bank',cook:'Cook',fridge:'Fridge',eat:'Eat at table',wardrobe:'Wardrobe'}[it.f.act]||''; }
  $('prompt').style.display=p?'flex':'none'; setText('promptTxt',p);
  const eats=Object.keys(S.inv).filter(i=>ITEMS[i]&&ITEMS[i].eat); const hb=eats.map((id,i)=>`<div class="slot" title="${ITEMS[id].n}" onclick="eat('${id}')"><span class="k">${i+1}</span>${ITEMS[id].i}<b>${S.inv[id]}</b></div>`).join('');
  if($('hotbar')._h!==hb){ $('hotbar').innerHTML=hb||'<div class="hint">No ready-to-eat food. Cook or buy some.</div>'; $('hotbar')._h=hb; }
  const dv=$('deliv'); if(S.delivery&&S.delivery.to){ const t=S.delivery.to; const dx=(t.door.x+0.5)*T-S.px, dy=(t.door.y+0.5)*T-S.py; const left=S.delivery.deadline-absMin();
    dv.style.display='flex'; $('dArrow').style.transform=`rotate(${Math.atan2(dy,dx)}rad)`; $('dTxt').innerHTML=`<b>${S.delivery.dish}</b> → ${t.name}<br>${Math.round(Math.hypot(dx,dy)/T)} m · ${Math.max(0,Math.floor(left))} min left · ${money(S.delivery.pay)}`; }
  else dv.style.display='none';
}
// Watchdog: if a menu flag is set but nothing is visible on screen, un-stick the game.
setInterval(()=>{ if(panelOpen && !$('panel').classList.contains('show')) panelOpen=false; if(storyOpen && !$('story').classList.contains('show')) storyOpen=false;
  for(const k of ['money','ez','cpf','hunger','energy','mood','min','px','py']) if(!isFinite(S[k])) S[k]=({money:0,ez:0,cpf:0,hunger:50,energy:50,mood:50,min:480,px:12*T,py:35*T})[k]; },1000);

// ---------- food ----------
function eat(id){ const it=ITEMS[id]; if(!it||!it.eat||!S.inv[id]||uiOpen()&&!panelOpen) return; addInv(id,-1); boost(it.eat.h||0,it.eat.e||0,it.eat.m||0); advance(id.startsWith('d_')?15:5,{indoor:true}); S.stats.meals++; toast(`${it.i} Ate ${it.n}. Hunger +${it.eat.h||0}`); if(panelOpen&&$('pbody').dataset.inv) openInventory(); }
function openInventory(){ const rows=Object.entries(S.inv).filter(([id])=>ITEMS[id]).map(([id,n])=>`<div class="row"><span class="ico">${ITEMS[id].i}</span><span class="grow">${ITEMS[id].n}</span><b>×${n}</b>${ITEMS[id].eat?`<button class="btn sm" onclick="eat('${id}')">Eat</button>`:''}</div>`).join('');
  openPanel('🎒 Bag',rows||'<p class="muted">Empty bag. Go shopping at 7-Eleven in Toa Payoh Hub.</p>'); $('pbody').dataset.inv=1; }
function openHawker(b){
  const menu=HAWKER[b.menu];
  let h=`<p class="muted">${b.name}. Find a seat and choose your food. Eating takes about 20 minutes.</p><div class="menu">`+menu.map((m,i)=>`<button class="dish" onclick="buyHawker('${b.menu}',${i})"><span>${m[0]}</span><b>${money(m[1])}</b><small>${m[4]?'Takeaway item':'Hunger +'+m[2]}</small></button>`).join('')+'</div>';
  h+=deliveryHTML(b)+jobHTML(b.job,b);
  openPanel('🍜 '+b.name,h,'hawker');
}
function buyHawker(menu,i){ const m=HAWKER[menu][i]; if(!pay(m[1])) return; if(m[4]){ addInv(m[4],1); toast(`${ITEMS[m[4]].i} Bought ${m[0]}`); return; }
  boost(m[2],m[2]>20?4:2,m[3]); advance(m[2]>10?20:6,{indoor:true}); S.stats.meals++; toast(`😋 ${m[0]}. Shiok! Hunger +${m[2]}`,'ok'); }
function openShop(b){
  const h=`<p class="muted">7-Eleven supermarket. Groceries cost far less than hawker food if you cook at home.</p><div class="grocery">`+GROCERY.map((g,i)=>{ const k=Object.keys(g.give)[0]; return `<div class="row"><span class="ico">${ITEMS[k].i}</span><span class="grow">${g.n}<small>+${g.give[k]} ${ITEMS[k].n.toLowerCase()}</small></span><b>${money(g.p)}</b><button class="btn sm" onclick="buyGrocery(${i})">Add</button></div>`; }).join('')+'</div>'+jobHTML(b.job,b);
  openPanel('🛒 7-Eleven · Toa Payoh Hub',h);
}
function buyGrocery(i){ const g=GROCERY[i]; if(!pay(g.p)) return; for(const [k,v] of Object.entries(g.give)) addInv(k,v); toast(`🧾 ${g.n} ${money(g.p)}`); }
function openMall(b){ const h=`<p class="muted">${b.name}. Air-conditioning makes it the most popular place to escape the heat.</p>`+MALL[b.mall].map((m,i)=>`<div class="row"><span class="grow"><b>${m.n}</b><small>${m.desc}</small></span>${m.disabled?'<span class="muted">n/a</span>':S.owned[m.id]?'<span class="tag">Owned</span>':`<b>${money(m.p)}</b><button class="btn sm" onclick="buyMall('${b.mall}',${i})">Buy</button>`}</div>`).join('')+`<div class="row"><span class="grow">Walk around in the air-con</span><button class="btn sm" onclick="advance(30,{indoor:true});boost(0,2,6);toast('❄️ Ahh, aircon. Mood +6')">30 min</button></div>`;
  openPanel('🛍️ '+b.name,h); }
function buyMall(mall,i){ const m=MALL[mall][i]; if(m.disabled||S.owned[m.id]) return; if(!pay(m.p)) return; S.owned[m.id]=1; toast('🛍️ Bought '+m.n,'ok'); openMall(buildings.find(b=>b.mall===mall)); }

// ---------- home furniture ----------
function furnAction(a){
  if(a==='sleep') return openPanel('🛏️ Bed',`<p>It is ${clockStr()}. Energy ${Math.round(S.energy)}%.</p><button class="btn" onclick="sleep(true)">Sleep until 06:30</button> <button class="btn ghost" onclick="sleep(false)">Nap 2 hours</button><p class="muted">Sleeping before midnight gives a mood bonus. The game saves when you sleep.</p>`);
  if(a==='cook') return openCook();
  if(a==='fridge'||a==='eat') return openInventory();
  if(a==='laptop') return openLaptop('jobs');
  if(a==='wardrobe') return openPanel('👔 Wardrobe',['office','shoes','umbrella','fan'].map(k=>`<div class="row"><span class="grow">${({office:'Smart office wear',shoes:'Running shoes',umbrella:'Foldable umbrella',fan:'Standing fan'})[k]}</span>${S.owned[k]?'<span class="tag">Owned</span>':'<span class="muted">Not owned</span>'}</div>`).join('')+'<p class="muted">Buy clothes and gear at ION Orchard or Bugis Junction.</p>');
}
function sleep(full){
  closePanel(); fade(); const before=S.min; let mins;
  if(full){ mins = S.min<6.5*60 ? 6.5*60-S.min : 1440-S.min+6.5*60; } else mins=120;
  const early = full && before>=18*60;
  S.hunger=clamp(S.hunger-mins/60*1.8,0,100);
  advance(mins,{sleep:true});
  boost(0,mins/60*12.5*(S.owned.fan?1.1:1),early?6:0);
  toast(full?`🌅 Good morning! ${dateStr()}`:'😴 Power nap done.','ok'); if(full) saveGame();
  if(full && S.weather==='storm') toast(`📡 NEA forecast: thundery showers around ${clockStr(S.rainStart)}. Bring an umbrella!`);
}
function openCook(){
  const h=`<p class="muted">Single induction hob. Cooking at home costs a fraction of hawker prices.</p>`+RECIPES.map((r,i)=>{ const it=ITEMS[r.id], ok=has(r.need);
    return `<div class="row ${ok?'':'dim'}"><span class="ico">${it.i}</span><span class="grow"><b>${it.n}</b><small>${Object.entries(r.need).map(([k,v])=>`${ITEMS[k].i}${v} ${ITEMS[k].n.split(' (')[0]} <i>(${S.inv[k]||0})</i>`).join(' · ')} · ${r.min} min · Hunger +${it.eat.h}</small></span><button class="btn sm" ${ok?'':'disabled'} onclick="cook(${i})">Cook</button></div>`; }).join('');
  openPanel('🍳 Kitchen',h);
}
function cook(i){ const r=RECIPES[i]; if(!has(r.need)) return; for(const [k,v] of Object.entries(r.need)) addInv(k,-v); S.cooking=1; advance(r.min,{indoor:true}); S.cooking=0; addInv(r.id,1); boost(0,0,2); S.stats.cooked++; toast(`👩‍🍳 Cooked ${ITEMS[r.id].n}! Press its number key to eat it.`,'ok'); if(!storyOpen) openCook(); }
function openLaptop(tab){
  const tabs=`<div class="tabs">${['jobs','bank','goal'].map(t=>`<button class="${t===tab?'on':''}" onclick="openLaptop('${t}')">${({jobs:'MyCareersFuture',bank:'Bank & bills',goal:'BTO goal'})[t]}</button>`).join('')}</div>`;
  let h='';
  if(tab==='jobs') h='<p class="muted">Job listings near you. Apply in person at the location shown.</p>'+Object.entries(JOBS).map(([id,j])=>`<div class="row"><span class="grow"><b>${j.n}</b><small>📍 ${j.at} · ${clockStr(j.start*60)} for ${j.len}h · needs ${j.exp} shifts of experience${j.req?' + office wear':''}</small></span><b>${money(j.wage)}/h</b>${S.jobs[id]?'<span class="tag">Hired</span>':''}</div>`).join('')+`<div class="row"><span class="grow"><b>Food Delivery Rider (freelance)</b><small>📍 Any hawker centre · 10:00 to 22:00 · no experience needed</small></span><b>per trip</b></div>`;
  if(tab==='bank') h=`<div class="kv"><span>Cash</span><b>${money(S.money)}</b><span>CPF Ordinary Account</span><b>${money(S.cpf)}</b><span>EZ-Link card</span><b>${money(S.ez)}</b><span>Weekly rent (room)</span><b>S$${RENT}</b><span>SP utilities</span><b>S$${UTIL}</b><span>Rent arrears</span><b>${money(S.debt)}</b></div>`+(S.debt>0?`<button class="btn" onclick="payDebt()">Pay arrears ${money(S.debt)}</button>`:'<p class="muted">Rent is deducted by GIRO every Monday at 08:00. If it fails 3 weeks in a row, you will be evicted.</p>')+`<p class="muted">20% of your wages goes to your CPF account.</p>`;
  if(tab==='goal'){ const tot=S.money+S.cpf, pct=clamp(tot/GOAL*100,0,100); h=`<p>Save <b>S$${GOAL.toLocaleString()}</b> (cash + CPF) for the down payment on your own 3-room BTO flat.</p><div class="prog"><div style="width:${pct}%"></div></div><p><b>${money(tot)}</b> saved (${pct.toFixed(1)}%).</p>`+(tot>=GOAL?`<button class="btn" onclick="winGame()">🎉 Book your BTO flat!</button>`:'')+`<div class="kv"><span>Days survived</span><b>${S.day}</b><span>Shifts worked</span><b>${S.exp}</b><span>Deliveries</span><b>${S.stats.deliveries}</b><span>Meals cooked</span><b>${S.stats.cooked}</b><span>Total earned</span><b>${money(S.stats.earned)}</b></div>`; }
  openPanel('💻 Laptop',tabs+h);
}
function payDebt(){ if(!pay(S.debt)) return; S.debt=0; S.arrears=0; toast('✅ Arrears cleared. The landlord is happy again.','ok'); openLaptop('bank'); }
function winGame(){ S.over=true; wipeSave(); showStory('🏡 You got the keys!',`After ${S.day} days of hustling in Singapore you booked a 3-room BTO flat. Your journey from a 6 × 6 m rented room is complete.<br><br><button class="btn" onclick="wipeSave();location.reload()">Play again</button>`,true); }

// ---------- jobs ----------
function jobHTML(jid,b){
  if(!jid||!JOBS[jid]) return ''; const j=JOBS[jid], hired=S.jobs[jid];
  let h=`<div class="jobcard"><div class="jt">💼 ${j.n} <b>${money(j.wage*(1+0.08*Math.floor((hired?hired.shifts:0)/10)))}/h</b></div><small>Shift ${clockStr(j.start*60)} to ${clockStr((j.start+j.len)*60)} (${j.len}h) · Arrive between ${clockStr(j.start*60-60)} and ${clockStr(j.start*60+30)}</small>`;
  if(!hired){ const okExp=S.exp>=j.exp, okReq=!j.req||S.owned[j.req];
    h+= okExp&&okReq?`<button class="btn" onclick="applyJob('${jid}')">Apply for this job</button>`:`<p class="bad">Requirements: ${j.exp} shifts of experience (you have ${S.exp})${j.req?' and smart office wear from ION Orchard':''}.</p>`; }
  else { const t=S.min, ok=t>=j.start*60-60&&t<=j.start*60+30, done=hired.lastDay===S.day;
    h+= done?'<p class="muted">You already worked today. See you tomorrow!</p>': ok?`<button class="btn" onclick="work('${jid}')">Start shift</button>`:`<p class="muted">Come back between ${clockStr(j.start*60-60)} and ${clockStr(j.start*60+30)}. Shifts done: ${hired.shifts}.</p>`; }
  return h+'</div>';
}
function applyJob(jid){ S.jobs[jid]={shifts:0,lastDay:-1}; toast(`🎉 You're hired as ${JOBS[jid].n}!`,'ok'); closePanel(); }
function work(jid){
  const j=JOBS[jid], hj=S.jobs[jid]; if(!hj) return; if(S.energy<20){ toast('😫 You are too tired to work. Rest or eat first.','bad'); return; }
  closePanel(); fade(); const s0={h:S.hunger,e:S.energy};
  advance(j.len*60,{sleep:true,indoor:true}); if(S.over) return;
  S.energy=clamp(s0.e-j.e,0,100); S.hunger=clamp(s0.h-j.h,0,100);
  const rate=j.wage*(1+0.08*Math.floor(hj.shifts/10)); let gross=rate*j.len; let note='';
  if(S.mood<25){ gross*=0.9; note='<br>😞 You looked unhappy and lost a 10% performance bonus.'; }
  if(S.hunger<5){ gross*=0.9; note+='<br>🤤 You were too hungry to focus (−10%).'; }
  const cpf=gross*0.2, net=gross-cpf; S.money+=net; S.cpf+=cpf; S.stats.earned+=gross; hj.shifts++; hj.lastDay=S.day; S.exp++;
  const promo = hj.shifts%10===0 ? `<br>📈 <b>Promotion!</b> Your pay goes up 8% from the next shift.`:'';
  if(!storyOpen) showStory('✅ Shift complete',`${j.n} at ${j.at}<br>${j.len}h × ${money(rate)} = <b>${money(gross)}</b><br>CPF (20%): −${money(cpf)}<br>Take-home: <b>${money(net)}</b>${note}${promo}`);
}
// ---------- food delivery ----------
function deliveryHTML(b){
  if(S.min<10*60||S.min>22*60) return `<div class="jobcard"><div class="jt">🛵 Food delivery (freelance)</div><small>Orders run from 10:00 to 22:00.</small></div>`;
  if(S.delivery) return `<div class="jobcard"><div class="jt">🛵 You are carrying ${S.delivery.dish}</div><small>Deliver it to ${S.delivery.to.name}.</small></div>`;
  return `<div class="jobcard"><div class="jt">🛵 Food delivery (freelance) <b>S$4 to S$12 per trip</b></div><small>Pick up an order and deliver it on foot or by MRT before the deadline. Arrive early for a tip.</small><button class="btn" onclick="takeDelivery()">Take an order</button></div>`;
}
function takeDelivery(){
  const here={x:S.px/T,y:S.py/T}; const cands=buildings.filter(b=>['hdb','tower','mbfc','pinnacle','hub','ngeeann','raffles','fullerton','police','gallery','chijmes','shophouse'].includes(b.kind)&&Math.hypot(b.door.x-here.x,b.door.y-here.y)>12);
  if(!cands.length){ toast('No orders right now. Try again later.','bad'); return; }
  const to=cands[Math.floor(Math.random()*cands.length)], d=Math.abs(to.door.x-here.x)+Math.abs(to.door.y-here.y);
  const dish=['Chicken rice ×2','Laksa','Char kway teow','Nasi lemak set','Bubble tea ×3','Prata set','Fishball noodles'][Math.floor(Math.random()*7)];
  S.delivery={to,dish,pay:Math.min(12,4+d*0.045),deadline:absMin()+d/1.1+20,limit:d/1.1+20};
  toast(`🛵 Order accepted: ${dish} → ${to.name}. Follow the arrow!`,'ok'); closePanel();
}
function completeDelivery(){ const dl=S.delivery; const frac=(dl.deadline-absMin())/dl.limit; const tip=frac>0.4?Math.round((1+Math.random()*2)*10)/10:0; S.money+=dl.pay+tip; S.stats.earned+=dl.pay+tip; S.stats.deliveries++; S.delivery=null;
  if(S.stats.deliveries%4===0) S.exp++; toast(`✅ Delivered! +${money(dl.pay)}${tip?` + tip ${money(tip)}`:''}`,'ok'); boost(0,-2,2); }

// ---------- sights ----------
const ATTRACT={flyer:['Ride the Singapore Flyer (30 min)',40,30,30],mbs:['SkyPark Observation Deck',32,25,40],domes:['Flower Dome + Cloud Forest tickets',53,28,60],gardens:['OCBC Skyway walk',14,15,20]};
function openSight(b){
  const key=b.sight; let h='';
  if(key){ h+=`<p class="fact">${SIGHTS[key]||''}</p>`;
    h+= S.sights[key]?'<p class="muted">📸 You already took a photo here today.</p>':`<button class="btn ghost" onclick="photo('${key}')">📸 Take a photo (+mood)</button>`;
    if(ATTRACT[key]){ const a=ATTRACT[key]; h+=` <button class="btn" onclick="attraction('${key}')">${a[0]} · ${money(a[1])}</button>`; } }
  h+=jobHTML(b.job,b); openPanel('🏛️ '+b.name,h||'<p class="muted">Nothing to do here right now.</p>');
}
function photo(k){ S.sights[k]=1; boost(0,0,10); advance(5); toast('📸 Nice shot! Mood +10','ok'); closePanel(); }
function attraction(k){ const a=ATTRACT[k]; if(!pay(a[1])) return; closePanel(); fade(); advance(a[3],{indoor:k!=='gardens'}); boost(0,-3,a[2]); toast(`🤩 ${a[0]}: totally worth it. Mood +${a[2]}`,'ok'); }

// ---------- MRT ----------
let MRT_ADJ=null;
function mrtRoute(a,b){
  if(!MRT_ADJ){ MRT_ADJ={}; for(const [k,l] of Object.entries(LINES)) for(let i=0;i<l.st.length-1;i++){ const x=l.st[i],y=l.st[i+1]; (MRT_ADJ[x]=MRT_ADJ[x]||[]).push([y,k]); (MRT_ADJ[y]=MRT_ADJ[y]||[]).push([x,k]); } }
  if(a===b) return {hops:0,transfers:0};
  // Dijkstra over (station,line) states: cost = hops*10 + transfers. Bounded, no path copying.
  const dist={}, q=[[0,a,'',0,0]]; let iter=0;
  while(q.length && iter++<5000){ let bi=0; for(let i=1;i<q.length;i++) if(q[i][0]<q[bi][0]) bi=i; const [cost,s,line,h,tr]=q.splice(bi,1)[0];
    if(s===b) return {hops:h,transfers:tr};
    const key=s+'|'+line; if(dist[key]!==undefined) continue; dist[key]=cost;
    for(const [n,l] of MRT_ADJ[s]||[]){ const t=tr+(line&&line!==l?1:0); if(dist[n+'|'+l]===undefined) q.push([(h+1)*10+t,n,l,h+1,t]); } }
  return null; }
function fareFor(r){ return Math.min(2.37,1.09+0.14*Math.max(0,r.hops-1)); }
function openMRT(code){
  // Big schematic: 1000 x 660 canvas, map scaled to leave margins; labels near the right edge flip to the left side.
  const pos=c=>{ const b=buildings.find(x=>x.code===c); return [60+b.door.x*3.9, 40+b.door.y*4.1]; };
  let svg=`<svg viewBox="0 0 1300 900" class="mrtmap"><rect width="1300" height="900" fill="#f7f4ec"/>`;
  Object.entries(LINES).forEach(([k,l],li)=>{ const off=(li-2.5)*3.2; svg+=`<polyline fill="none" stroke="${l.c}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" points="${l.st.map(s=>{const p=pos(s);return (p[0]+off)+','+(p[1]+off);}).join(' ')}"/>`; });
  for(const c of Object.keys(STATIONS)){ const p=pos(c), here=c===code; const r=here?null:mrtRoute(code,c); if(!here&&!r) continue;
    const lp=STATIONS[c].lp||'r', left=lp==='l', below=lp==='b', tx=below?p[0]:left?p[0]-16:p[0]+16, anc=below?'middle':left?'end':'start', ny=below?p[1]+30:p[1]-4, fy=below?p[1]+46:p[1]+14;
    const fare=r?`${money(fareFor(r))} · ${Math.round(r.hops*2.5+4+r.transfers*4)} min`:'You are here';
    svg+=`<g class="st ${here?'here':''}" ${here?'':`onclick="rideMRT('${code}','${c}')"`}>`+
      `<circle cx="${p[0]}" cy="${p[1]}" r="${here?13:10}" fill="#fff" stroke="#222" stroke-width="3.5"/>`+
      `<text class="nm" x="${tx}" y="${ny}" text-anchor="${anc}" paint-order="stroke" stroke="#f7f4ec" stroke-width="5">${STATIONS[c].n}</text>`+
      `<text class="fare" x="${tx}" y="${fy}" text-anchor="${anc}" paint-order="stroke" stroke="#f7f4ec" stroke-width="4">${STATIONS[c].code} · ${fare}</text></g>`; }
  // line names: a code badge on every line + a legend box with the full names
  const ents=Object.entries(LINES).filter(([k])=>k!=='CE');
  ents.forEach(([k,l])=>{ const n=l.st.length, i=Math.max(0,Math.floor((n-1)/2)), a=pos(l.st[i]), b=pos(l.st[Math.min(n-1,i+1)]), mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2;
    svg+=`<g pointer-events="none"><rect x="${mx-19}" y="${my-11}" width="38" height="22" rx="6" fill="${l.c}" stroke="#fff" stroke-width="2.5"/><text x="${mx}" y="${my+5}" text-anchor="middle" class="lncode">${k}</text></g>`; });
  const lx=660, ly=650; svg+=`<g pointer-events="none"><rect x="${lx}" y="${ly}" width="610" height="${44+Math.ceil(ents.length/2)*34}" rx="12" fill="#fff" stroke="#2a2622" stroke-width="2"/><text x="${lx+16}" y="${ly+24}" class="nm">MRT lines</text>`;
  ents.forEach(([k,l],i)=>{ const x=lx+16+(i%2)*296, y=ly+38+Math.floor(i/2)*34; svg+=`<rect x="${x}" y="${y}" width="40" height="22" rx="6" fill="${l.c}"/><text x="${x+20}" y="${y+16}" text-anchor="middle" class="lncode">${k}</text><text x="${x+50}" y="${y+16}" class="lnname">${l.n}</text>`; });
  svg+='</g></svg>';
  const legend=Object.entries(LINES).map(([k,l])=>`<span class="ln" style="background:${l.c}">${k}</span>${l.n}`).join(' ');
  openPanel(`🚇 ${STATIONS[code].n} <small>${STATIONS[code].code}</small>`,`<div class="ezcard"><div><b>EZ-Link</b><span>${money(S.ez)}</span></div><div class="topup">Top up: ${[10,20,50].map(v=>`<button class="btn sm" onclick="topUp(${v},'${code}')">+S$${v}</button>`).join('')}</div></div>${svg}<p class="muted" style="margin:4px 0 0">Click a station to tap in and ride. Fares are distance-based.</p>`,'wide mrt');
}
function topUp(v,code){ if(!pay(v)) return; S.ez+=v; toast(`💳 EZ-Link topped up +S$${v}`,'ok'); openMRT(code); }
function rideMRT(from,to){ const r=mrtRoute(from,to); if(!r) return; const f=fareFor(r); if(S.ez<f){ toast('🚫 Insufficient value on your EZ-Link. Please top up.','bad'); return; }
  S.ez-=f; closePanel(); fade(); const mins=Math.round(r.hops*2.5+4+r.transfers*4);
  const b=buildings.find(x=>x.code===to); S.px=(b.door.x+0.5)*T; S.py=(b.door.y+0.9)*T; S.dir=0; ensureFree(); camX=S.px-VW/2/ZOOM; camY=S.py-VH/2/ZOOM; S.stats.trips++;
  advance(mins,{indoor:true}); if(S.scene!=='city') return; // fainted on the train
  const hour=S.min/60, peak=(hour>=7.5&&hour<9.5)||(hour>=17.5&&hour<19.5); if(peak) boost(0,-3,-4);
  toast(`🚇 Arrived at ${STATIONS[to].n} (${mins} min${r.transfers?`, ${r.transfers} transfer${r.transfers>1?'s':''}`:''}). Fare ${money(f)}${peak?' · Peak hour crush 😩':''}`,'ok'); }

// ---------- phone ----------
let mini=null;
function buildMini(){ mini=document.createElement('canvas'); mini.width=MW*3; mini.height=MH*3; const c=mini.getContext('2d');
  const col={0:'#9fcf7f',1:'#7c8086',2:'#d8d2c4',3:'#5fa8d3',4:'#ebe4d6',5:'#7c8086',6:'#bfc7cc',7:'#e0d3a8',8:'#e2dccf'};
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){ c.fillStyle=col[ground[gi(x,y)]]; c.fillRect(x*3,y*3,3,3); }
  for(const b of buildings){ c.fillStyle=b.kind==='mrt'?'#d42e12':b.act==='home'?'#8e44ad':b.act?'#c28b3c':'#9a9184'; c.fillRect(b.x*3,b.y*3,b.w*3,b.d*3); } }
function openPhone(tab){
  const tabs=`<div class="tabs">${['status','map','jobs','help'].map(t=>`<button class="${t===tab?'on':''}" onclick="openPhone('${t}')">${({status:'Status',map:'Map',jobs:'My jobs',help:'Help'})[t]}</button>`).join('')}</div>`;
  let h='';
  if(tab==='status') h=`<div class="kv"><span>Cash</span><b>${money(S.money)}</b><span>CPF</span><b>${money(S.cpf)}</b><span>EZ-Link</span><b>${money(S.ez)}</b><span>Hunger</span><b>${Math.round(S.hunger)}%</b><span>Energy</span><b>${Math.round(S.energy)}%</b><span>Mood</span><b>${Math.round(S.mood)}%</b><span>Experience</span><b>${S.exp} shifts</b><span>Next rent</span><b>Mon 08:00 · S$${RENT+UTIL}</b><span>BTO savings goal</span><b>${money(S.money+S.cpf)} / S$${GOAL.toLocaleString()}</b></div>`+(S.weather==='storm'?`<p class="muted">📡 NEA: thundery showers expected ${clockStr(S.rainStart)} to ${clockStr(S.rainEnd)}.</p>`:'');
  if(tab==='map') h='<canvas id="minimap" width="'+MW*3+'" height="'+MH*3+'"></canvas><p class="muted">🟣 your block · 🔴 MRT · 🟠 places you can visit · ● you</p>';
  if(tab==='jobs'){ const js=Object.entries(S.jobs).filter(([id])=>JOBS[id]); h= js.length? js.map(([id,hj])=>`<div class="row"><span class="grow"><b>${JOBS[id].n}</b><small>${JOBS[id].at} · ${clockStr(JOBS[id].start*60)} for ${JOBS[id].len}h</small></span><b>${hj.shifts} shifts</b></div>`).join('') : '<p class="muted">No job yet! Check the laptop in your room, or visit the Toa Payoh Kopitiam or 7-Eleven next to your block.</p>'; h+='<p class="muted">🛵 Freelance food delivery is available at any hawker centre from 10:00 to 22:00.</p>'; }
  if(tab==='help') h=`<div class="kv"><span>Move</span><b>WASD / arrows</b><span>Run</span><b>Shift (uses energy)</b><span>Interact / enter</span><b>E or Space</b><span>Close menu</span><b>Esc</b><span>Pause</span><b>Esc (when no menu is open)</b><span>Drive / get out</span><b>E or F next to a road</b><span>Phone</span><b>Tab / P</b><span>Map</span><b>M</b><span>Bag</span><b>I</b><span>Quick-eat</span><b>1 to 9</b></div><p><b>🎮 Controller</b></p><div class="kv"><span>Move / run</span><b>Left stick or D-pad · hold RT</b><span>Interact / press</span><b>A</b><span>Back / close</span><b>B</b><span>Eat selected snack</span><b>X (pick with LB / RB)</b><span>Bag</span><b>Y</b><span>Phone / map</span><b>Start / Select</b><span>In menus</span><b>Stick moves highlight · LB/RB tabs · R-stick scrolls</b></div><p class="muted">Rent is paid automatically every Monday at 08:00. Eat, and sleep before 2 AM. Rush hour (07:30 to 09:30 and 17:30 to 19:30) makes the MRT tiring.</p><button class="btn ghost" onclick="if(confirm('Delete save and restart?')){wipeSave();location.reload()}">Restart life</button>`;
  openPanel('📱 Phone',tabs+h,tab==='map'?'wide':'');
  if(tab==='map'){ if(!mini) buildMini(); const c=$('minimap').getContext('2d'); c.drawImage(mini,0,0); Object.values(LINES).forEach(l=>{ c.strokeStyle=l.c; c.lineWidth=2.5; c.beginPath(); l.st.forEach((s,i)=>{ const b=buildings.find(x=>x.code===s); const x=b.door.x*3, y=b.door.y*3; i?c.lineTo(x,y):c.moveTo(x,y); }); c.stroke(); });
    const hx=S.scene==='home'?33:S.px/T*3, hy=S.scene==='home'?102:S.py/T*3; c.fillStyle='#111'; c.beginPath(); c.arc(hx,hy,5,0,7); c.fill(); c.fillStyle='#ffd166'; c.beginPath(); c.arc(hx,hy,3,0,7); c.fill();
    if(S.delivery&&S.delivery.to){ c.fillStyle='#ff3d71'; c.beginPath(); c.arc(S.delivery.to.door.x*3,S.delivery.to.door.y*3,5,0,7); c.fill(); }
    c.font='bold 11px Bahnschrift, sans-serif'; c.fillStyle='#333'; [['TOA PAYOH',14,90],['ORCHARD',200,60],['CIVIC',230,130],['KAMPONG GLAM',440,120],['CHINATOWN',30,220],['CBD',220,300],['MARINA BAY',380,290],['GARDENS',500,380],['LITTLE INDIA',556,30],['FARRER PARK',556,110],['KALLANG',556,200],['PAYA LEBAR',680,30],['TAMPINES',800,60],['CHANGI',700,260],['CHANGI AIRPORT',700,370],['EAST COAST',640,460],['TIONG BAHRU',10,420],['KEPPEL',10,500],['HARBOURFRONT',200,470],['MARINA SOUTH',330,420],['SENTOSA',240,560]].forEach(([t,x,y])=>c.fillText(t,x,y)); }
}

// ---------- save / load ----------
function saveGame(){ if(!S.started||S.over) return; try{ const o=Object.assign({},S); o.started=false; if(o.delivery) o.delivery=Object.assign({},o.delivery,{to:buildings.indexOf(o.delivery.to)}); localStorage.setItem('sg_save',JSON.stringify(o)); }catch(e){ console.error('Save failed',e); } }
function loadGame(){ try{ const o=JSON.parse(localStorage.getItem('sg_save')); if(!o||typeof o!=='object') return false;
    newGame(); Object.assign(S,o); // newGame fills in any fields an older save is missing
    for(const k of ['money','ez','cpf','hunger','energy','mood','min','px','py','day']) if(!isFinite(S[k])) return false;
    if(S.delivery){ const b=buildings[S.delivery.to]; if(b) S.delivery.to=b; else S.delivery=null; }
    if(S.over) return false; return true; }catch(e){ return false; } }
addEventListener('pagehide',saveGame);

// wrap every action the menus call, so a bug in one button can never lock the game
for(const n of ['interact','eat','openInventory','openHawker','buyHawker','openShop','buyGrocery','openMall','buyMall','furnAction','sleep','openCook','cook','openLaptop','payDebt','applyJob','work','takeDelivery','completeDelivery','openSight','photo','attraction','openMRT','topUp','rideMRT','openPhone']) if(typeof window[n]==='function') window[n]=safe(window[n]);

// ---------- boot (every step is isolated so the Start button always works) ----------
let hadSave=false, booted=false;
function bootStep(name,fn){ try{ fn(); }catch(err){ console.error('Boot step failed: '+name,err); const e=$('bootErr'); if(e){ e.style.display='block'; e.textContent+='⚠️ '+name+': '+(err&&err.message||err)+'  '; } } }
bootStep('world',()=>{ buildWorld(); });
bootStep('traffic',()=>{ spawnCars(); spawnNPCs(); });
bootStep('save',()=>{ hadSave=loadGame(); if(!hadSave){ wipeSave(); for(const k in S) delete S[k]; newGame(); } });
if(!isFinite(S.money)){ for(const k in S) delete S[k]; newGame(); hadSave=false; }
S.started=false; bootStep('spawn',()=>ensureFree());
function startGame(){
  if(booted) return; booted=true;
  try{ $('title').classList.add('gone'); }catch(e){}
  S.started=true; blurUI();
  try{ welcome(); }catch(err){ console.error(err); storyOpen=false; }
}
const sb=$('startBtn'); sb.textContent = hadSave?'Continue your life':'Start your life';
sb.onclick=null; sb.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); startGame(); });
// keyboard / controller can start too
addEventListener('keydown',e=>{ if(!booted && !/INPUT|TEXTAREA/.test((e.target&&e.target.tagName)||'') && ['Enter',' ','e','E'].includes(e.key)){ e.preventDefault(); e.stopImmediatePropagation(); startGame(); } },true);
function welcome(){
  if(!hadSave) showStory('🇸🇬 Welcome to Singapore',`You just moved into a <b>6 × 6 m rented room</b> at Blk 79C Toa Payoh, unit #08-421.<br><br>💵 You have <b>S$900</b> in cash and S$6.40 on your EZ-Link card.<br>🏠 Rent + utilities: <b>S$${RENT+UTIL} every Monday</b>, paid by GIRO. Your first payment is in 7 days.<br>💼 Find work: the <b>Kopitiam</b> and <b>7-Eleven</b> are right beside your block, and food delivery runs at every hawker centre.<br>🍳 Buy groceries and cook at home, or eat at hawker centres.<br>🚇 Use the MRT to get around the city.<br><br>🎯 Goal: save <b>S$${GOAL.toLocaleString()}</b> for your own BTO flat.<br><br><small>WASD to move · E to interact · Esc to close · Tab for phone · M for map</small>`);
  else toast('💾 Welcome back! '+dateStr()+' '+clockStr(),'ok'); };
requestAnimationFrame(frame);
