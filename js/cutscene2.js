// ===== SINGAPORE : more cutscenes (eating, sleeping, MRT, cooking) + photo album =====
(function(){
  const ease=csEase, c01=v=>v<0?0:v>1?1:v;
  const DISH=[[/crab/i,'🦀'],[/satay/i,'🍢'],[/prata|roti|murtabak|thosai/i,'🫓'],[/biryani|nasi|rice|padang/i,'🍛'],[/chicken|wings/i,'🍗'],[/laksa|noodle|mee|kway|ramen|lor mee|fishball/i,'🍜'],
    [/xiao long|dumpling|pau|chwee/i,'🥟'],[/popiah/i,'🌯'],[/fish|stingray/i,'🐟'],[/burger|shack/i,'🍔'],[/toast|kaya/i,'🍞'],[/soup/i,'🍲'],[/carrot cake|kueh/i,'🍘'],
    [/kopi|teh|tea|coffee|bacha/i,'☕'],[/juice|lassi|bandung|sugarcane|soya/i,'🥤'],[/ice|chendol|kacang/i,'🍧'],[/coconut/i,'🥥'],[/tonkatsu|bento/i,'🍱'],[/dinner|cut/i,'🥩']];
  const dishEmoji=n=>(DISH.find(([r])=>r.test(n))||[0,'🍽️'])[1];

  // ---------- EATING ----------
  window.playEat=function(name,hunger,place){ const em=dishEmoji(name);
    playScene('eat',4.6,(t,d)=>{ const s=VH/80, cx=VW/2;
      const g=ctx.createLinearGradient(0,0,0,VH); g.addColorStop(0,'#ffe8b8'); g.addColorStop(1,'#ffcf8a'); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH);
      const cols=['#e53935','#fb8c00','#43a047','#1e88e5','#8e24aa']; for(let i=0;i<5;i++){ const x=i*VW/5; R(ctx,'#f7f0e1',x+8,VH*0.12,VW/5-16,VH*0.3); R(ctx,cols[i],x+8,VH*0.12,VW/5-16,VH*0.06);
        ctx.font='700 '+Math.round(VH*0.03)+'px "Microsoft YaHei",sans-serif'; ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(['海南鸡饭','炒粿条','叻沙','沙爹','咖啡'][i],x+VW/10,VH*0.15); }
      for(let i=0;i<3;i++){ const a=performance.now()/90+i*2.1; R(ctx,'#555',VW*(0.25+i*0.25)-1,0,2,VH*0.06); ctx.fillStyle='rgba(60,60,60,.5)'; ctx.fillRect(VW*(0.25+i*0.25)-30*Math.abs(Math.cos(a)),VH*0.06,60*Math.abs(Math.cos(a)),5); }
      csPerson(cx,VH*0.82,s,0,0,false);
      R(ctx,'#f5f5f5',0,VH*0.66,VW,VH*0.34); R(ctx,'#e0e0e0',0,VH*0.66,VW,8); for(let i=0;i<14;i++) R(ctx,'rgba(180,180,190,.25)',(i*173)%VW,VH*0.7+(i*37)%(VH*0.25),120,2);
      const BITES=[0.9,1.5,2.1,2.7], bites=BITES.filter(b=>t>b).length, sc=[1,0.7,0.45,0.2,0][bites];
      ctx.fillStyle='rgba(0,0,0,.12)'; ctx.beginPath(); ctx.ellipse(cx,VH*0.79,VH*0.2,VH*0.05,0,0,7); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.ellipse(cx,VH*0.77,VH*0.19,VH*0.055,0,0,7); ctx.fill(); ctx.strokeStyle='#5aa9e6'; ctx.lineWidth=4; ctx.stroke();
      if(sc>0) csEmoji(em,cx,VH*0.72+(1-sc)*VH*0.04,VH*0.16*sc,Math.sin(t*3)*0.05);
      else for(let i=0;i<4;i++){ ctx.fillStyle='rgba(200,170,120,.7)'; ctx.beginPath(); ctx.arc(cx+(i-1.5)*VH*0.04,VH*0.765+(i%2)*4,3,0,7); ctx.fill(); } // empty plate, a few crumbs
      if(t>0.6&&t<2.85){ const k=(t*3.3)%1, up=k<0.5?k*2:2-k*2; ctx.strokeStyle='#8d6e63'; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(cx+VH*0.12,VH*0.5); ctx.lineTo(cx+VH*0.03,VH*0.72-up*VH*0.16); ctx.moveTo(cx+VH*0.14,VH*0.52); ctx.lineTo(cx+VH*0.05,VH*0.73-up*VH*0.16); ctx.stroke(); }
      BITES.forEach((b,i)=>{ csOnce(d,'n'+i,t>b,()=>SFX.nom()); if(t>b&&t<b+0.55) csBig(['nom!','nom nom!','mmm!','*gulp*'][i],cx+[-1,0,1,0][i]*VW*0.18,VH*0.4-(t-b)*60,30,'#fff',[-1,0,1,0][i]*0.15); });
      if(t>2.95){ csOnce(d,'sp',true,()=>SFX.jingle()); csSparkles(cx,VH*0.42,VH*0.2,t,10); csBig('All finished! Shiok!',cx,VH*0.36,Math.min(VH*0.09,VW/14),'#ffd166',Math.sin(t*4)*0.05); csBig(name+(hunger?'  ·  Hunger +'+hunger:''),cx,VH*0.9,22,'#fff'); }
    });
  };
  const _bh=window.buyHawker; window.buyHawker=safe(function(menu,i){ const m=HAWKER[menu][i], before=S.money; _bh(menu,i); if(S.money<before && !m[4]) playEat(m[0],m[2]); });
  const _bs=window.buyStore; if(_bs) window.buyStore=safe(function(sk,cat,idx){ const it=STORES[sk]&&STORES[sk].cats[cat]&&STORES[sk].cats[cat][idx], before=S.money; _bs(sk,cat,idx);
    if(it&&it.meal&&S.money<before) playEat(it.n,it.meal.h); });

  // ---------- SLEEPING ----------
  window.playSleep=function(){ playScene('sleep',5.2,(t,d)=>{ const p=c01((t-1.8)/1.6);
      const mix=(a,b,k)=>{ const h=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16)); const A=h(a),B=h(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')})`; };
      ctx.fillStyle=mix('#1c1f3d','#f3e7d1',p); ctx.fillRect(0,0,VW,VH);
      const wx=VW*0.58, wy=VH*0.14, ww=VW*0.3, wh=VH*0.34; const sg=ctx.createLinearGradient(0,wy,0,wy+wh); sg.addColorStop(0,mix('#0d1030','#6fc3ef',p)); sg.addColorStop(1,mix('#2a2f5c','#ffd29a',p)); ctx.fillStyle=sg; ctx.fillRect(wx,wy,ww,wh);
      if(p<1){ ctx.fillStyle=`rgba(255,250,220,${1-p})`; ctx.beginPath(); ctx.arc(wx+ww*0.3,wy+wh*(0.3+p*0.6),wh*0.12,0,7); ctx.fill(); for(let i=0;i<14;i++){ ctx.fillStyle=`rgba(255,255,255,${(1-p)*0.8})`; ctx.fillRect(wx+(i*53)%ww,wy+(i*29)%(wh*0.7),2,2); } }
      if(p>0){ ctx.fillStyle='#ffd54f'; ctx.beginPath(); ctx.arc(wx+ww*0.7,wy+wh*(1.1-p*0.65),wh*0.14,0,7); ctx.fill(); }
      for(let i=0;i<6;i++) R(ctx,mix('#20244a','#8aa0ad',p),wx+i*ww/6+4,wy+wh-12-((i*37)%5)*10,ww/6-8,12+((i*37)%5)*10);
      R(ctx,'#fff',wx-6,wy-6,ww+12,8); R(ctx,'#fff',wx-6,wy+wh,ww+12,8); R(ctx,'#fff',wx-6,wy,8,wh); R(ctx,'#fff',wx+ww-2,wy,8,wh); R(ctx,'#fff',wx+ww/2-3,wy,6,wh);
      // bed with sleeping player
      const bx=VW*0.12, by=VH*0.52, bw=VW*0.42, bh=VH*0.3; R(ctx,'#6b4b2e',bx-10,by-20,20,bh+30); R(ctx,'#7a5634',bx,by+bh-10,bw,20); R(ctx,'#f3f1ea',bx,by,bw,bh-10);
      ctx.fillStyle='#fff'; csRR(bx+12,by+bh*0.18,bw*0.22,bh*0.5,14); ctx.fill();
      const wake=t>3.4; ctx.fillStyle=PLOOK.skin; ctx.beginPath(); ctx.arc(bx+bw*0.18,by+bh*0.42-(wake?Math.min(1,(t-3.4)*3)*bh*0.25:0),bh*0.16,0,7); ctx.fill();
      ctx.fillStyle=PLOOK.hair; ctx.beginPath(); ctx.arc(bx+bw*0.16,by+bh*0.36-(wake?Math.min(1,(t-3.4)*3)*bh*0.25:0),bh*0.14,Math.PI*0.9,Math.PI*1.9); ctx.fill();
      ctx.fillStyle='#7fa7c9'; csRR(bx+bw*0.3,by+bh*0.1,bw*0.68,bh*0.75,20); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.25)'; for(let i=0;i<5;i++) ctx.fillRect(bx+bw*0.33+i*bw*0.13,by+bh*0.12,6,bh*0.7);
      if(!wake) for(let i=0;i<3;i++){ const k=((t*0.7+i/3)%1); csBig('Z',bx+bw*0.25+k*90,by-k*VH*0.25,18+k*30,`rgba(255,255,255,${1-k})`,0.2); }
      csOnce(d,'b',t>3.0,()=>SFX.birds());
      if(t>3.0){ const sh=Math.sin(t*60)*(t<3.8?4:0); R(ctx,'#e53935',VW*0.08+sh,VH*0.3,70,56); R(ctx,'#fff',VW*0.08+6+sh,VH*0.3+8,58,40); ctx.font='700 20px Bahnschrift,sans-serif'; ctx.fillStyle='#222'; ctx.textAlign='center'; ctx.fillText('06:30',VW*0.08+35+sh,VH*0.3+30); if(t<3.8) csBig('RING!',VW*0.08+35,VH*0.25,22,'#ffd166',-0.2); }
      if(t>3.7){ csBubble(bx+bw*0.18,by-VH*0.08,'*yawn* Good morning, Singapore! ☀️',20,c01((t-3.7)*4)); csBig(dateStr(),VW/2,VH*0.9,26,'#fff'); }
    }); };
  const _sl=window.sleep; window.sleep=safe(function(full){ _sl(full); if(full) playSleep(); });

  // ---------- MRT ride ----------
  window.playTrain=function(from,to,mins){ const line=Object.values(LINES).find(l=>l.st.includes(to)&&l.st.includes(from))||Object.values(LINES).find(l=>l.st.includes(to))||{c:'#d42e12',n:'MRT'};
    const pax=Array.from({length:5},()=>LOOKS());
    playScene('mrt',5.6,(t,d)=>{ const sway=Math.sin(t*3)*3, arrive=t>3.9, slow=arrive?Math.max(0,1-(t-3.9)*1.4):1;
      ctx.save(); ctx.translate(sway,0);
      R(ctx,'#e8ecee',-10,0,VW+20,VH); const wy=VH*0.2, wh=VH*0.3;
      ctx.fillStyle=arrive?'#cfd8dc':'#1b1f24'; ctx.fillRect(0,wy,VW,wh);
      d.off=(d.off||0)+slow*45;
      if(!arrive){ for(let i=0;i<8;i++){ const x=((i*230)-d.off*3)%(VW+300); R(ctx,'#ffcf70',(x<0?x+VW+300:x)-150,wy+wh*0.5,120,4); } }
      else { R(ctx,'#b0bec5',0,wy+wh*0.6,VW,wh*0.4); R(ctx,'#ffd600',0,wy+wh*0.6,VW,6); const sx=VW*0.5-((t-3.9)*-40);
        R(ctx,'#fff',sx-140,wy+20,280,46); R(ctx,line.c,sx-140,wy+20,14,46); ctx.font='800 22px Bahnschrift,sans-serif'; ctx.fillStyle='#222'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(STATIONS[to].n,sx+6,wy+44); }
      for(let i=0;i<4;i++){ const x=i*VW/4; R(ctx,'#e8ecee',x-12,wy,24,wh); } // window frames
      R(ctx,line.c,0,wy+wh+8,VW,10);
      // LED display
      R(ctx,'#111',VW*0.3,VH*0.06,VW*0.4,VH*0.08); ctx.save(); ctx.beginPath(); ctx.rect(VW*0.3+6,VH*0.06,VW*0.4-12,VH*0.08); ctx.clip();
      ctx.font='700 '+Math.round(VH*0.04)+'px Consolas,monospace'; ctx.fillStyle='#ff8a00'; ctx.textBaseline='middle'; ctx.textAlign='left'; const msg=arrive?'Arriving at '+STATIONS[to].n+' · '+STATIONS[to].code:'Next station: '+STATIONS[to].n+'   下一站   '+line.n+'   Please give up your seat to those in need';
      const mw=ctx.measureText(msg).width; ctx.fillText(msg,VW*0.7-((t*160)%(mw+VW*0.4)),VH*0.1); ctx.restore();
      // seats + passengers
      R(ctx,shade(line.c,-0.1),0,VH*0.62,VW,VH*0.1); R(ctx,shade(line.c,-0.3),0,VH*0.72,VW,8); R(ctx,'#cfd8dc',0,VH*0.73,VW,VH*0.27);
      pax.forEach((lk,i)=>{ const x=VW*(0.08+i*0.2); if(i===2) return; csPerson(x,VH*0.7,VH/150,0,0,false,lk); if(i%2) csEmoji('📱',x+VH*0.04,VH*0.6,22); });
      for(let i=1;i<4;i++) R(ctx,'#ffd600',i*VW/4-4,0,8,VH*0.73);
      for(let i=0;i<8;i++){ const x=VW*(0.06+i*0.125), sw=Math.sin(t*3+i)*0.15; ctx.save(); ctx.translate(x,VH*0.02); ctx.rotate(sw); R(ctx,'#90a4ae',-1,0,2,VH*0.08); ctx.strokeStyle='#90a4ae'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(0,VH*0.1,12,0,7); ctx.stroke(); ctx.restore(); }
      csPerson(VW/2,VH*0.95,VH/85,0,0,false);
      if(arrive){ const o=ease((t-4.3)/0.6); if(t>4.3){ ctx.fillStyle='rgba(255,255,255,.8)'; ctx.fillRect(VW/2-VW*0.12*o,wy-10,VW*0.24*o,VH*0.55); } }
      ctx.restore();
      csOnce(d,'c1',t>0.1,()=>SFX.chime()); csOnce(d,'c2',t>4.2,()=>SFX.chime());
      if(t>0.5&&t<3.6) csBubble(VW/2,VH*0.95-VH/85*40,['Packed like sardines…','Next stop soon!','*checks phone*'][Math.floor(t)%3],18,1);
      if(t>4.4) csBig('🚇 '+STATIONS[to].n+(mins?'  ·  '+mins+' min':''),VW/2,VH*0.88,26,'#fff');
    }); };
  const _rm=window.rideMRT; window.rideMRT=safe(function(from,to){ const ez=S.ez; let mins=0; try{ const r=mrtRoute(from,to); mins=Math.round(r.hops*2.5+4+r.transfers*4); }catch(e){} _rm(from,to); if(S.ez<ez) playTrain(from,to,mins); });

  // ---------- COOKING ----------
  window.playCook=function(recipe){ const dish=ITEMS[recipe.id], ing=Object.keys(recipe.need).map(k=>ITEMS[k].i);
    playScene('cook',4.8,(t,d)=>{ const cx=VW/2, cy=VH*0.62;
      ctx.fillStyle='#e9f1ef'; ctx.fillRect(0,0,VW,VH); for(let y=0;y<VH*0.5;y+=40) for(let x=(y/40%2)*20;x<VW;x+=40) R(ctx,'rgba(0,0,0,.04)',x,y,38,38);
      R(ctx,'#d9d4cc',0,VH*0.5,VW,VH*0.5); R(ctx,'#2d2d2d',cx-VH*0.36,VH*0.55,VH*0.72,VH*0.3);
      const fl=t<2.9; if(fl) for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; ctx.fillStyle=`rgba(${255},${120+Math.random()*80},40,.8)`; ctx.beginPath(); ctx.arc(cx+Math.cos(a)*VH*0.14,cy+VH*0.05+Math.sin(a)*VH*0.03,6+Math.random()*5,0,7); ctx.fill(); }
      const tilt=fl?Math.sin(t*9)*0.08:0; ctx.save(); ctx.translate(cx,cy); ctx.rotate(tilt); R(ctx,'#3b3b3b',VH*0.17,-8,VH*0.22,16);
      ctx.fillStyle='#4a4a4a'; ctx.beginPath(); ctx.ellipse(0,0,VH*0.19,VH*0.07,0,0,7); ctx.fill(); ctx.fillStyle='#262626'; ctx.beginPath(); ctx.ellipse(0,-4,VH*0.16,VH*0.05,0,0,7); ctx.fill(); ctx.restore();
      if(fl) ing.forEach((e,i)=>{ const k=((t*1.4+i/ing.length)%1), h=Math.sin(k*Math.PI)*VH*0.22; csEmoji(e,cx+(i-(ing.length-1)/2)*VH*0.08,cy-10-h,VH*0.07,k*6); });
      for(let i=0;i<6;i++){ const k=((t*0.8+i/6)%1); ctx.fillStyle=`rgba(255,255,255,${0.6*(1-k)})`; ctx.beginPath(); ctx.arc(cx+(i-3)*20+Math.sin(t*2+i)*14,cy-VH*0.08-k*VH*0.35,10+k*24,0,7); ctx.fill(); }
      csOnce(d,'sz',t>0.1,()=>SFX.sizzle());
      csPerson(VW*0.2,VH*0.97,VH/90,3,t*3,false);
      if(t>0.3&&t<2.6) csBubble(VW*0.2,VH*0.97-VH/90*40,['Toss toss…','Smells good!','Almost ready…'][Math.min(2,Math.floor(t))],18,1);
      if(!fl){ csOnce(d,'j',true,()=>SFX.jingle()); const p=ease((t-2.9)/0.5); csEmoji(dish.i,cx,cy-VH*0.12*p,VH*0.2*p); csSparkles(cx,cy-VH*0.12,VH*0.18,t,10); csBig('Homemade '+dish.n+'!',cx,VH*0.2,Math.min(40,VW/24),'#ffd166'); csBig('Saved in your bag · Hunger +'+dish.eat.h,cx,VH*0.9,20,'#fff'); }
    }); };
  const _ck=window.cook; window.cook=safe(function(i){ const before=S.stats.cooked; _ck(i); if(S.stats.cooked>before) playCook(RECIPES[i]); });

  // ---------- photo album on the phone + cutscene toggle ----------
  const _oph=window.openPhone;
  window.openPhone=function(tab){
    if(tab==='album'){ _oph('status'); const body=$('pbody'), tabs=body.querySelector('.tabs'); body.innerHTML=''; if(tabs){ tabs.querySelectorAll('button').forEach(b=>b.classList.remove('on')); body.appendChild(tabs); }
      const al=getAlbum(); body.insertAdjacentHTML('beforeend', al.length?`<div class="album">${al.map(p=>`<figure><img src="${p.img}" alt="${p.cap}"><figcaption>${p.cap}<small>${p.date}</small></figcaption></figure>`).join('')}</div>`:'<p class="muted">No photos yet. Visit a landmark and choose 📸 Take a photo.</p>'); addTab(true); return; }
    _oph(tab); addTab(false); };
  function addTab(on){ const tabs=$('pbody').querySelector('.tabs'); if(!tabs||tabs.querySelector('.albumtab')) return; const b=document.createElement('button'); b.className='albumtab'+(on?' on':''); b.textContent='📷 Album'; b.onclick=()=>openPhone('album'); tabs.appendChild(b); }
  const css=document.createElement('style'); css.textContent=`.album{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
    .album figure{margin:0;background:#fffdf7;padding:8px 8px 10px;border:2px solid #2a2622;border-radius:6px;box-shadow:0 3px 0 rgba(0,0,0,.5);transform:rotate(-1.5deg)}
    .album figure:nth-child(2n){transform:rotate(1.5deg)} .album img{width:100%;display:block;border-radius:2px}
    .album figcaption{font:700 14px "Segoe Print","Comic Sans MS",cursive;text-align:center;margin-top:6px}.album small{display:block;font:11px Corbel,sans-serif;color:#7b7266}`; document.head.appendChild(css);
  if(window.openPause){ const _op=window.openPause; window.openPause=function(){ _op(); const b=$('pbody'); if(b) b.insertAdjacentHTML('beforeend',`<button class="btn ghost" onclick="csToggle();openPause()">🎬 Cutscenes: ${csEnabled()?'On':'Off'}</button>`); }; }
})();

// ===== MRT ride: every station on the route line, plus a transfer cutscene =====
(function(){
  const ease=csEase, c01=v=>v<0?0:v>1?1:v;
  // full route as legs: [{line:'NS', stops:['TPY','ORC','DBG']}, {line:'NE', stops:['DBG','CNT']}]
  const SP={}, spos=s=>{ if(!SP[s]){ const b=buildings.find(x=>x.code===s); SP[s]=b?[b.door.x,b.door.y]:[0,0]; } return SP[s]; };
  const sdist=(x,y)=>{ const p=spos(x), q=spos(y); return Math.hypot(p[0]-q[0],p[1]-q[1]); };
  window.mrtLegs=function(a,b){ if(a===b) return [];
    // 1) if one line serves both stations, always ride it directly (no needless transfers)
    let best=null; for(const [k,l] of Object.entries(LINES)){ const i=l.st.indexOf(a), j=l.st.indexOf(b); if(i<0||j<0) continue;
      const stops=i<j?l.st.slice(i,j+1):l.st.slice(j,i+1).reverse(); let d=0; for(let n=1;n<stops.length;n++) d+=sdist(stops[n-1],stops[n]); if(!best||d<best.d) best={d,leg:{line:k,stops}}; }
    if(best) return [best.leg];
    // 2) otherwise: shortest real distance; every transfer costs extra, like walking between platforms
    const adj={}; for(const [k,l] of Object.entries(LINES)) for(let i=0;i<l.st.length-1;i++){ const x=l.st[i],y=l.st[i+1]; (adj[x]=adj[x]||[]).push([y,k]); (adj[y]=adj[y]||[]).push([x,k]); }
    const dist={}, prev={}, q=[[0,a,'']]; let end=null, it=0;
    while(q.length&&it++<6000){ let bi=0; for(let i=1;i<q.length;i++) if(q[i][0]<q[bi][0]) bi=i; const [c,s,l]=q.splice(bi,1)[0], key=s+'|'+l;
      if(dist[key]!==undefined) continue; dist[key]=c; if(s===b){ end=key; break; }
      for(const [n,nl] of adj[s]||[]){ const nk=n+'|'+nl; if(dist[nk]===undefined){ const nc=c+sdist(s,n)+(l&&l!==nl?45:0); if(!prev[nk]||prev[nk].c>nc){ prev[nk]={c:nc,from:key}; q.push([nc,n,nl]); } } } }
    if(!end) return null; const seq=[]; for(let k=end;k;k=prev[k]&&prev[k].from){ const [s,l]=k.split('|'); seq.unshift({s,l}); if(!prev[k]) break; }
    const legs=[]; for(let i=1;i<seq.length;i++){ const L=seq[i].l, last=legs[legs.length-1]; if(last&&last.line===L) last.stops.push(seq[i].s); else legs.push({line:L,stops:[seq[i-1].s,seq[i].s]}); }
    return legs; };
  // fares, travel time and the cutscene now all use the same route
  window.mrtRoute=function(a,b){ if(a===b) return {hops:0,transfers:0}; const L=mrtLegs(a,b); if(!L||!L.length) return null; return {hops:L.reduce((s,l)=>s+l.stops.length-1,0),transfers:L.length-1}; };
  const LN=k=>(LINES[k]||{n:'MRT',c:'#d42e12'});
  function carriage(t,line,arrived,stopName,stopCode,sway,d,prog){
    ctx.save(); ctx.translate(sway,0); ctx.fillStyle='#eef2f4'; ctx.fillRect(-10,0,VW+20,VH);
    const wx=VW*0.08, ww=VW*0.84, wy=VH*0.34, wh=VH*0.25;
    if(!arrived){ ctx.fillStyle='#262c33'; ctx.fillRect(wx,wy,ww,wh); d.off=(d.off||0)+(1-ease(prog)*0.6)*6;
      for(let i=0;i<5;i++){ const x=wx+((i*ww/5-d.off)%ww+ww)%ww; ctx.fillStyle='rgba(255,214,140,.55)'; ctx.fillRect(x,wy+wh*0.45,ww/10,5); } }
    else { const g=ctx.createLinearGradient(0,wy,0,wy+wh); g.addColorStop(0,'#dfe7ea'); g.addColorStop(1,'#c3ced3'); ctx.fillStyle=g; ctx.fillRect(wx,wy,ww,wh); ctx.fillStyle='#ffd600'; ctx.fillRect(wx,wy+wh-12,ww,6);
      const sw=Math.min(ww*0.6,420); ctx.fillStyle='#fff'; ctx.fillRect(VW/2-sw/2,wy+wh*0.2,sw,wh*0.45); ctx.fillStyle=line.c; ctx.fillRect(VW/2-sw/2,wy+wh*0.2,16,wh*0.45);
      ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.font=`800 ${Math.round(wh*0.17)}px Bahnschrift,sans-serif`; ctx.fillStyle='#222'; ctx.fillText(stopName,VW/2+8,wy+wh*0.37);
      ctx.font=`600 ${Math.round(wh*0.09)}px Bahnschrift,sans-serif`; ctx.fillStyle='#666'; ctx.fillText(stopCode,VW/2+8,wy+wh*0.54); }
    ctx.strokeStyle='#cfd8dc'; ctx.lineWidth=10; ctx.strokeRect(wx,wy,ww,wh); ctx.fillStyle='#cfd8dc'; ctx.fillRect(VW/2-5,wy,10,wh);
    ctx.fillStyle=line.c; ctx.fillRect(0,wy+wh+12,VW,10); ctx.fillStyle=shade(line.c,-0.15); ctx.fillRect(0,VH*0.72,VW,VH*0.08); ctx.fillStyle='#cfd8dc'; ctx.fillRect(0,VH*0.8,VW,VH*0.2);
    d.pax=d.pax||Array.from({length:4},()=>LOOKS()); d.pax.forEach((lk,i)=>{ const x=VW*[0.12,0.3,0.7,0.88][i]; csPerson(x,VH*0.8,VH/160,0,0,false,lk); if(i%2) csEmoji('📱',x+VH*0.035,VH*0.7,20); });
    ctx.fillStyle='#ffd600'; ctx.fillRect(VW*0.5-4,wy+wh+22,8,VH); csPerson(VW*0.56,VH*0.97,VH/90,0,0,false); ctx.restore(); }
  function display(top,big,col){ const dx=VW*0.2, dw=VW*0.6, dy=VH*0.05, dh=VH*0.1; ctx.fillStyle='#111'; csRR(dx,dy,dw,dh,10); ctx.fill(); ctx.strokeStyle='#555'; ctx.lineWidth=3; ctx.stroke();
    ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle=col; ctx.font=`700 ${Math.round(dh*0.24)}px Consolas,monospace`; ctx.fillText(top,VW/2,dy+dh*0.3);
    ctx.font=`700 ${Math.round(Math.min(dh*0.4,dw/Math.max(8,big.length)*1.6))}px Consolas,monospace`; ctx.fillText(big.toUpperCase(),VW/2,dy+dh*0.68); }
  // the whole line, with a dot for every station on it; your part of the trip is highlighted
  function routeBar(stops,line,code,pos){ let all=(LINES[code]&&LINES[code].st.slice())||stops.slice();
    let a=all.indexOf(stops[0]), b=all.indexOf(stops[stops.length-1]); if(a<0||b<0){ all=stops.slice(); a=0; b=all.length-1; }
    if(a>b){ all.reverse(); a=all.length-1-a; b=all.length-1-b; } // always travel left → right
    const y=VH*0.235, x0=VW*0.1, x1=VW*0.9, n=all.length, X=i=>x0+(x1-x0)*(n>1?i/(n-1):0.5), cur=a+pos, tx=X(0)+(X(n-1)-X(0))*(n>1?cur/(n-1):0);
    ctx.lineCap='round'; ctx.strokeStyle=shade(line.c,0.55); ctx.lineWidth=8; ctx.beginPath(); ctx.moveTo(X(0),y); ctx.lineTo(X(n-1),y); ctx.stroke();     // full line (pale)
    ctx.strokeStyle='#b0bec5'; ctx.beginPath(); ctx.moveTo(X(a),y); ctx.lineTo(X(b),y); ctx.stroke();                                                   // your trip
    ctx.strokeStyle=line.c; ctx.beginPath(); ctx.moveTo(X(a),y); ctx.lineTo(tx,y); ctx.stroke();                                                        // done so far
    const fs=Math.max(10,Math.min(15,(x1-x0)/Math.max(1,n-1)/7.5));
    all.forEach((s,i)=>{ const x=X(i), onTrip=i>=a&&i<=b, passed=onTrip&&cur>=i-0.02, end=i===a||i===b, r=end?11:onTrip?7.5:6;
      ctx.fillStyle=passed?line.c:'#fff'; ctx.globalAlpha=onTrip?1:0.75; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); ctx.strokeStyle=onTrip?'#222':'#8a949a'; ctx.lineWidth=end?3:2.5; ctx.stroke();
      const nxt=onTrip&&!passed&&Math.ceil(cur-0.02)===i; ctx.font=`${end||nxt?800:600} ${fs}px Bahnschrift,sans-serif`; ctx.fillStyle=nxt?line.c:!onTrip?'#9aa3a8':passed&&!end?'#8a949a':'#222';
      ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(STATIONS[s].n,x,y+(i%2&&n>4?-24:26)); ctx.globalAlpha=1; });
    csEmoji('🚆',tx,y-2,26); }
  function rideLeg(leg,isLast,nextLeg,mins,chain){ const line=LN(leg.line), stops=leg.stops, n=stops.length, dest=stops[n-1], perStop=0.9, RIDE=0.5+perStop*(n-1);
    playScene('mrt',RIDE+(isLast?1.8:1.5),(t,d)=>{ if(!d.k){ d.k=1; d.onSkip=()=>chain.skip=1; }
      const pos=Math.min(n-1,Math.max(0,(t-0.4)/perStop)), arrived=t>=RIDE, prog=pos/(n-1||1), seg=pos%1, near=arrived||seg>0.7||seg<0.05;
      carriage(t,line,arrived,STATIONS[dest].n,STATIONS[dest].code,arrived?0:Math.sin(t*1.6)*1.5,d,prog);
      const next=stops[Math.min(n-1,Math.floor(pos+0.02)+1)];
      if(!arrived) display('NEXT STOP',STATIONS[next].n,'#ff9b2a');
      else display(isLast?'▶ NOW ARRIVING ◀':'▶ NOW ARRIVING · CHANGE HERE ◀',STATIONS[dest].n,'#3ddc84');
      routeBar(stops,line,leg.line,arrived?n-1:pos);
      ctx.font='700 13px Bahnschrift,sans-serif'; ctx.fillStyle='#fff'; const lb=line.n+' ('+leg.line+')', lw=ctx.measureText(lb).width+20; ctx.fillStyle=line.c; csRR(VW*0.14,VH*0.165,lw,22,11); ctx.fill(); ctx.fillStyle='#fff'; ctx.textAlign='left'; ctx.fillText(lb,VW*0.14+10,VH*0.165+11);
      csOnce(d,'c1',t>0.1,()=>SFX.chime()); csOnce(d,'c2',arrived,()=>SFX.chime());
      for(let i=1;i<n-1;i++) csOnce(d,'s'+i,pos>=i,()=>SFX.beep(520));
      if(t>0.5&&!arrived) csBubble(VW*0.56,VH*0.97-VH/90*40,isLast?'Going to '+STATIONS[dest].n+'!':'Change at '+STATIONS[dest].n+'…',20,c01((t-0.5)*4));
      if(arrived){ ctx.globalAlpha=ease((t-RIDE)/0.4); csBig(isLast?'Arrived at '+STATIONS[dest].n+(mins?'  ·  '+mins+' min':''):'Transfer to the '+LN(nextLeg.line).n,VW/2,VH*0.88,Math.min(28,VW/30),'#fff'); ctx.globalAlpha=1; }
    },()=>{ if(chain.skip) return chain.done(); if(!isLast) playTransfer(dest,leg.line,nextLeg.line,chain); else chain.done(); }); }
  // ---------- transfer: walk through the interchange to the other line ----------
  window.playTransfer=function(st,fromL,toL,chain){ const A=LN(fromL), B=LN(toL), crowd=Array.from({length:6},()=>LOOKS());
    playScene('mrt-transfer',4.4,(t,d)=>{ if(!d.k){ d.k=1; d.onSkip=()=>chain.skip=1; }
      const g=ctx.createLinearGradient(0,0,0,VH); g.addColorStop(0,'#f4f1ea'); g.addColorStop(1,'#dcd6cb'); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH);
      for(let i=0;i<VW;i+=90) R(ctx,'rgba(0,0,0,.05)',i,VH*0.7,2,VH*0.3); R(ctx,'#c9c2b5',0,VH*0.7,VW,6);
      // ceiling signs
      const sy=VH*0.12, sw=Math.min(VW*0.42,520), sh=VH*0.11;
      [[VW*0.27,A,fromL,'⬅ Exit / '+A.n],[VW*0.73,B,toL,B.n+' ➡']].forEach(([x,l,code,txt],i)=>{ ctx.fillStyle='#1d2b33'; csRR(x-sw/2,sy,sw,sh,8); ctx.fill(); ctx.fillStyle=l.c; csRR(x-sw/2+10,sy+sh*0.22,46,sh*0.56,8); ctx.fill();
        ctx.font='800 16px Bahnschrift,sans-serif'; ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(code,x-sw/2+33,sy+sh/2);
        ctx.font=`700 ${Math.round(sh*0.26)}px Bahnschrift,sans-serif`; ctx.fillStyle=i?'#ffd166':'#cfd8dc'; ctx.textAlign='left'; ctx.fillText(txt,x-sw/2+66,sy+sh/2); });
      // big station name
      csBig(STATIONS[st].n+'  ·  '+STATIONS[st].code,VW/2,VH*0.32,Math.min(34,VW/28),'#fff');
      // escalator on the right
      ctx.fillStyle='#9aa6ad'; ctx.beginPath(); ctx.moveTo(VW*0.68,VH*0.7); ctx.lineTo(VW*0.92,VH*0.42); ctx.lineTo(VW*0.98,VH*0.42); ctx.lineTo(VW*0.74,VH*0.7); ctx.fill();
      ctx.strokeStyle='#5f6b72'; ctx.lineWidth=2; for(let i=0;i<12;i++){ const k=((i/12)+t*0.4)%1; ctx.beginPath(); ctx.moveTo(VW*0.68+k*VW*0.24,VH*0.7-k*VH*0.28); ctx.lineTo(VW*0.74+k*VW*0.24,VH*0.7-k*VH*0.28); ctx.stroke(); }
      // floor arrows in the new line's colour
      for(let i=0;i<6;i++){ const x=VW*(0.12+i*0.12)+((t*60)%(VW*0.12)); ctx.fillStyle=B.c; ctx.globalAlpha=0.55; ctx.beginPath(); ctx.moveTo(x,VH*0.86); ctx.lineTo(x+26,VH*0.88); ctx.lineTo(x,VH*0.9); ctx.fill(); ctx.globalAlpha=1; }
      crowd.forEach((lk,i)=>{ const x=((i*VW/6)+t*(i%2?40:-30)+VW)%VW; csPerson(x,VH*0.8,VH/140,i%2?3:2,t*8+i,true,lk); });
      // player walks from the left towards the escalator
      const w=ease(c01(t/3.6)), px=VW*0.08+w*VW*0.6, py=VH*0.95-Math.max(0,(w-0.92)/0.08)*VH*0.06;
      csPerson(px,py,VH/90,3,t*10,t<3.6);
      csOnce(d,'ch',t>0.1,()=>SFX.chime()); for(let i=0;i<7;i++) csOnce(d,'f'+i,t>0.3+i*0.45,()=>SFX.nom&&sfxTone(140,0.05,'triangle',0.05));
      if(t>0.4&&t<3.4) csBubble(px,py-VH/90*40,'Change to the '+B.n+'!',18,c01((t-0.4)*4));
      ctx.globalAlpha=c01((t-0.2)*3); csBig('🔁 Transfer: '+fromL+' → '+toL,VW/2,VH*0.6,Math.min(26,VW/32),'#fff'); ctx.globalAlpha=1;
    },()=>{ if(chain.skip) return chain.done(); chain.next(); }); };
  // ---------- run the whole trip ----------
  window.playTrain=function(from,to,mins){ const legs=mrtLegs(from,to); if(!legs||!legs.length) return;
    let i=0; const chain={skip:0,done(){},next(){ i++; go(); }};
    const go=()=>rideLeg(legs[i],i===legs.length-1,legs[i+1],mins,chain); go(); };
})();

// ===== WORK cutscenes: one themed scene per job, clock fast-forwards, pay ticks up =====
(function(){
  const ease=csEase, c01=v=>v<0?0:v>1?1:v, E=(e,x,y,s,r)=>csEmoji(e,x,y,s,r||0);
  const bg=(a,b)=>{ const g=ctx.createLinearGradient(0,0,0,VH); g.addColorStop(0,a); g.addColorStop(1,b); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH); };
  const counter=(c,top=VH*0.68)=>{ R(ctx,shade(c,-0.25),0,top,VW,10); R(ctx,c,0,top+10,VW,VH-top); };
  const pl=(x,y,s,anim,mv)=>csPerson(x,y,s,0,anim,mv);
  // each scene draws the workplace; returns the speech lines for that job
  const SC={
    kopi:{say:['Kopi O kosong, one!','Teh tarik coming up!','Kopi peng, less sweet?'],draw(t,cx,py,s){ bg('#7a4a2a','#c88a55'); for(let i=0;i<6;i++) R(ctx,'#5a3519',i*VW/6+10,VH*0.1,VW/6-20,VH*0.25);
      pl(cx,py,s,0,false); counter('#e9dfcc'); const k=Math.sin(t*5)*0.5+0.5, hy=VH*0.42-k*VH*0.12;
      E('☕',cx-VH*0.12,hy,VH*0.08); E('🥛',cx+VH*0.12,VH*0.62,VH*0.08); ctx.strokeStyle='rgba(205,150,90,.9)'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(cx-VH*0.1,hy+VH*0.03); ctx.quadraticCurveTo(cx,hy+VH*0.1,cx+VH*0.1,VH*0.6); ctx.stroke();
      for(let i=0;i<4;i++) E('🍞',VW*(0.15+i*0.23),VH*0.75,VH*0.05); }},
    cashier:{say:['Welcome to 7-Eleven!','Do you need a bag?','Tap your card here, thanks!'],sfx:(t,d)=>{ for(let i=0;i<12;i++) csOnce(d,'b'+i,t>0.6+i*0.3,()=>SFX.beep(1200)); },draw(t,cx,py,s){ bg('#f7f7f4','#e7e7e2');
      R(ctx,'#f58220',0,VH*0.08,VW,10); R(ctx,'#008163',0,VH*0.08+10,VW,10); R(ctx,'#ee2526',0,VH*0.08+20,VW,10);
      for(let r=0;r<3;r++) for(let i=0;i<10;i++) E(['🥤','🍙','🍫','🧃','🍜','🥪'][(i+r)%6],VW*(0.06+i*0.1),VH*(0.22+r*0.09),VH*0.045);
      pl(cx,py,s,0,false); counter('#cfd8dc'); R(ctx,'#2a2a2a',0,VH*0.72,VW,VH*0.06);
      for(let i=0;i<6;i++){ const x=((t*220+i*VW/5)%(VW+120))-60; E(['🍙','🥤','🍫','🧃','🥪','🍜'][i],x,VH*0.71,VH*0.06); }
      R(ctx,'#222',cx-30,VH*0.64,60,22); if(Math.floor(t*3.3)%2) R(ctx,'rgba(255,0,0,.8)',cx-40,VH*0.71,80,3); }},
    hawker:{say:['Char kway teow, extra chilli!','Number 23, your food ready!','Wok hei very important ah!'],sfx:(t,d)=>csOnce(d,'sz',true,()=>SFX.sizzle()),draw(t,cx,py,s){ bg('#e9dfcf','#d4c6ae');
      for(let i=0;i<8;i++) R(ctx,'rgba(255,255,255,.4)',i*VW/8,0,2,VH*0.6); pl(cx,py,s,0,false); counter('#9e9e9e');
      for(let i=0;i<9;i++){ ctx.fillStyle=`rgba(255,${120+i*12},40,.85)`; ctx.beginPath(); ctx.arc(cx-VH*0.1+i*VH*0.025,VH*0.66+Math.sin(t*20+i)*4,8,0,7); ctx.fill(); }
      ctx.save(); ctx.translate(cx,VH*0.6); ctx.rotate(Math.sin(t*7)*0.12); ctx.fillStyle='#2b2b2b'; ctx.beginPath(); ctx.ellipse(0,0,VH*0.14,VH*0.05,0,0,Math.PI); ctx.fill(); R(ctx,'#5d4037',VH*0.13,-6,VH*0.12,8); ctx.restore();
      const h=Math.abs(Math.sin(t*7))*VH*0.12; E('🍜',cx,VH*0.56-h,VH*0.07,t*4); for(let i=0;i<4;i++){ const k=(t*0.9+i/4)%1; ctx.fillStyle=`rgba(255,255,255,${0.5*(1-k)})`; ctx.beginPath(); ctx.arc(cx+(i-2)*24,VH*0.5-k*VH*0.3,12+k*20,0,7); ctx.fill(); } }},
    satay:{say:['Satay! Chicken, beef, mutton!','Ten sticks, peanut sauce extra!','Wah, the smoke very shiok!'],draw(t,cx,py,s){ bg('#1b1f3d','#3a3360');
      for(let i=0;i<10;i++){ R(ctx,'#ffd98a',VW*(0.05+i*0.1),VH*0.08,6,6); } pl(cx,py,s,0,false); counter('#3b3b3b',VH*0.66);
      R(ctx,'#111',cx-VH*0.28,VH*0.63,VH*0.56,VH*0.05); for(let i=0;i<14;i++){ ctx.fillStyle=`rgba(255,${80+(i%3)*50},20,.9)`; ctx.fillRect(cx-VH*0.27+i*VH*0.04,VH*0.66,VH*0.03,6); }
      for(let i=0;i<7;i++) E('🍢',cx-VH*0.24+i*VH*0.08,VH*0.6,VH*0.06,Math.sin(t*3+i)*0.3);
      for(let i=0;i<6;i++){ const k=(t*0.7+i/6)%1; ctx.fillStyle=`rgba(200,200,210,${0.45*(1-k)})`; ctx.beginPath(); ctx.arc(cx+(i-3)*30+Math.sin(t+i)*20,VH*0.55-k*VH*0.4,15+k*30,0,7); ctx.fill(); }
      E('🪭',cx+VH*0.2,VH*0.45,VH*0.08,Math.sin(t*12)*0.5); }},
    garden:{say:['These orchids look happy today!','Watering the Supertrees…','Shh, the plants are growing.'],draw(t,cx,py,s){ bg('#9fe0c4','#e6f7ec');
      [[0.12,300],[0.3,330],[0.75,20],[0.9,190]].forEach(([f,hue])=>{ const x=VW*f; ctx.fillStyle=`hsl(${hue},45%,35%)`; ctx.beginPath(); ctx.moveTo(x-10,VH*0.7); ctx.lineTo(x-4,VH*0.35); ctx.lineTo(x-60,VH*0.12); ctx.lineTo(x+60,VH*0.12); ctx.lineTo(x+4,VH*0.35); ctx.lineTo(x+10,VH*0.7); ctx.fill(); });
      R(ctx,'#6d4c41',0,VH*0.7,VW,VH*0.3); pl(cx,py,s,0,false);
      for(let i=0;i<5;i++){ const g=c01((t-0.5-i*0.7)/0.8); E(g<1?'🌱':'🌸',VW*(0.2+i*0.15),VH*0.78-g*12,VH*(0.05+g*0.03)); }
      const wx=VW*(0.2+((t*0.7)%1)*0.6); E('🚿',wx,VH*0.6,VH*0.07); for(let i=0;i<5;i++) E('💧',wx+(i-2)*8,VH*0.66+((t*3+i/5)%1)*VH*0.1,14); }},
    hotel:{say:['Fresh towels for room 4012!','Housekeeping!','Making a towel swan…'],draw(t,cx,py,s){ bg('#f1e9df','#e3d6c4'); R(ctx,'#fff',VW*0.6,VH*0.1,VW*0.3,VH*0.3); R(ctx,'#8fd3f4',VW*0.6+6,VH*0.1+6,VW*0.3-12,VH*0.3-12);
      pl(cx,py,s,0,false); const bx=VW*0.15, by=VH*0.6, bw=VW*0.7; R(ctx,'#6b4b2e',bx-10,by-30,20,VH*0.35); R(ctx,'#f6f4ee',bx,by,bw,VH*0.25);
      const k=ease(c01(t/3.5)); ctx.fillStyle='#e8d8f0'; ctx.beginPath(); ctx.moveTo(bx,by+VH*0.05); for(let x=0;x<=bw;x+=20) ctx.lineTo(bx+x,by+VH*0.05+Math.sin(x/30+t*3)*(1-k)*18); ctx.lineTo(bx+bw,by+VH*0.25); ctx.lineTo(bx,by+VH*0.25); ctx.fill();
      R(ctx,'#fff',bx+20,by+6,bw*0.25,VH*0.04); R(ctx,'#fff',bx+bw*0.7,by+6,bw*0.25,VH*0.04); if(t>3.6) E('🦢',VW/2,by+VH*0.08,VH*0.1); }},
    office:{say:['Replying to emails…','Meeting at 3pm, can?','Saving the spreadsheet…'],sfx:(t,d)=>{ for(let i=0;i<20;i++) csOnce(d,'k'+i,t>0.4+i*0.17,()=>sfxTone(1800+Math.random()*400,0.02,'square',0.02)); },draw(t,cx,py,s){ bg('#cfe3ef','#eef4f7');
      for(let i=0;i<8;i++){ const h=VH*(0.15+(i*37%5)*0.04); R(ctx,'#9fb6c4',VW*(0.05+i*0.12),VH*0.45-h,VW*0.08,h); } R(ctx,'#fff',0,VH*0.45,VW,4);
      pl(cx,py,s,t*30,false); counter('#8d6e63',VH*0.7); R(ctx,'#222',cx-VH*0.2,VH*0.42,VH*0.4,VH*0.25); R(ctx,'#e8f3ff',cx-VH*0.19,VH*0.43,VH*0.38,VH*0.22);
      for(let i=0;i<6;i++){ const h=(0.3+0.7*Math.abs(Math.sin(t*0.8+i)))*VH*0.15; R(ctx,['#1a73e8','#34a853','#fbbc05','#ea4335'][i%4],cx-VH*0.16+i*VH*0.055,VH*0.63-h,VH*0.04,h); }
      E('☕',cx+VH*0.32,VH*0.66,VH*0.06); E('⌨️',cx,VH*0.74,VH*0.07); }},
    guide:{say:['This painting is by Georgette Chen.','Please follow my flag!','The old Supreme Court, built 1939.'],draw(t,cx,py,s,d){ bg('#efe9dd','#e0d6c4');
      ['#c0392b','#2980b9','#27ae60'].forEach((c,i)=>{ const x=VW*(0.2+i*0.3); R(ctx,'#b8860b',x-VH*0.12,VH*0.12,VH*0.24,VH*0.2); R(ctx,c,x-VH*0.1,VH*0.14,VH*0.2,VH*0.16); E(['🌺','🏞️','🌅'][i],x,VH*0.22,VH*0.08); });
      R(ctx,'#cbbd9f',0,VH*0.72,VW,VH*0.28); d.tour=d.tour||Array.from({length:5},()=>LOOKS());
      d.tour.forEach((lk,i)=>csPerson(VW*(0.1+i*0.08)+Math.sin(t+i)*6,VH*0.9,VH/110,3,t*4,false,lk));
      pl(cx+VW*0.15,py,s,0,false); E('🚩',cx+VW*0.15+VH*0.06,py-VH*0.38,VH*0.07,Math.sin(t*3)*0.2); }},
    events:{say:['Testing, testing, one two three!','Lights up, stage left!','Concert starts in one hour!'],draw(t,cx,py,s){ bg('#0d0f1f','#24204a');
      for(let i=0;i<5;i++){ const a=Math.sin(t*1.5+i)*0.6; ctx.fillStyle=`hsla(${i*70+t*40},90%,60%,.25)`; ctx.beginPath(); ctx.moveTo(VW*(0.1+i*0.2),0); ctx.lineTo(VW*(0.1+i*0.2)+Math.sin(a)*VW*0.3-60,VH*0.7); ctx.lineTo(VW*(0.1+i*0.2)+Math.sin(a)*VW*0.3+60,VH*0.7); ctx.fill(); }
      R(ctx,'#333',0,VH*0.65,VW,VH*0.06); R(ctx,'#111',VW*0.05,VH*0.4,VH*0.14,VH*0.25); R(ctx,'#111',VW*0.95-VH*0.14,VH*0.4,VH*0.14,VH*0.25);
      pl(cx,py,s,t*8,false); E('📦',cx+VH*0.08,py-VH*0.22,VH*0.09); for(let i=0;i<14;i++) E('🙌',VW*(0.04+i*0.07),VH*0.95+Math.sin(t*5+i)*6,VH*0.05); }},
    jewelretail:{say:['Welcome, can I help you?','Restocking the plushies!','Enjoy the Rain Vortex!'],draw(t,cx,py,s){ bg('#bfe6f0','#e9f7ef');
      for(let i=0;i<VW;i+=10) R(ctx,`rgba(255,255,255,${0.2+0.2*Math.sin(i+t*6)})`,VW*0.75+Math.sin(i)*30,0,2,VH*0.6); ctx.fillStyle='#43a047'; for(let i=0;i<12;i++){ ctx.beginPath(); ctx.arc(i*VW/11,VH*0.12,40,0,7); ctx.fill(); }
      R(ctx,'#fff',VW*0.05,VH*0.3,VW*0.5,VH*0.35); for(let r=0;r<2;r++) for(let i=0;i<5;i++){ const on=t>0.6+(r*5+i)*0.3; if(on) E(['🧸','🎁','🧳','🕶️','🛍️'][i],VW*(0.1+i*0.09),VH*(0.4+r*0.15),VH*0.06); }
      pl(cx+VW*0.12,py,s,0,false); counter('#d7ccc8',VH*0.78); }},
    airport:{say:['Left a bit… stop!','SQ638 to Tokyo, parking now!','Chocks in, all clear!'],draw(t,cx,py,s){ bg('#9fd3ee','#e6f4fb'); R(ctx,'#5f6b72',0,VH*0.6,VW,VH*0.4); for(let i=0;i<8;i++) R(ctx,'#ffd600',i*VW/7,VH*0.8,VW/14,8);
      const px=VW*0.65-ease(c01(t/3.5))*VW*0.15; ctx.fillStyle='#f5f6f7'; ctx.beginPath(); ctx.ellipse(px,VH*0.45,VW*0.3,VH*0.1,0,0,7); ctx.fill(); ctx.fillStyle='#1b2b5b'; ctx.fillRect(px-VW*0.3,VH*0.48,VW*0.6,VH*0.03);
      for(let i=0;i<12;i++) R(ctx,'#2b4a78',px-VW*0.22+i*VW*0.035,VH*0.42,10,8); ctx.fillStyle='#1b2b5b'; ctx.beginPath(); ctx.arc(px-VW*0.29,VH*0.44,VH*0.03,0,7); ctx.fill();
      pl(VW*0.2,py,s,0,false); const a=Math.sin(t*6)*0.9; [-1,1].forEach(sd=>{ ctx.save(); ctx.translate(VW*0.2+sd*s*7,py-s*18); ctx.rotate(sd*(0.9+a*0.5)); R(ctx,'#ff6d00',-3,-s*16,6,s*16); ctx.restore(); }); }},
  };
  SC.resort={...SC.hotel,say:['Pool towels, anyone?','Welcome to Sentosa!','Sunscreen is by the bar!']}; SC.plq={...SC.office,say:['Running the data model…','The chart looks good!','Presenting at 4pm…']};
  window.playWork=function(jid,net){ const j=JOBS[jid], sc=SC[jid]||SC.office;
    playScene('work',5.6,(t,d)=>{ const cx=VW/2, py=VH*0.92, s=VH/95, p=c01(t/4.4);
      sc.draw(t,cx,py,s,d); if(sc.sfx) sc.sfx(t,d);
      const line=sc.say[Math.min(sc.say.length-1,Math.floor(t/1.5))]; if(t>0.3&&t<4.4) csBubble(sc===SC.guide?cx+VW*0.15:sc===SC.airport?VW*0.2:sc===SC.jewelretail?cx+VW*0.12:cx,py-s*42,line,19,c01((t-0.3)*4));
      // header: job + fast clock
      ctx.fillStyle='rgba(20,17,15,.72)'; csRR(VW*0.03,VH*0.085,Math.min(VW*0.94,560),56,12); ctx.fill();
      const m=j.start*60+p*j.len*60, ang=(m%60)/60*Math.PI*2, hr=(m/60%12)/12*Math.PI*2, kx=VW*0.03+30, ky=VH*0.085+28;
      ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(kx,ky,20,0,7); ctx.fill(); ctx.strokeStyle='#222'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(kx,ky); ctx.lineTo(kx+Math.sin(hr)*10,ky-Math.cos(hr)*10); ctx.moveTo(kx,ky); ctx.lineTo(kx+Math.sin(ang)*16,ky-Math.cos(ang)*16); ctx.stroke();
      ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillStyle='#ffd166'; ctx.font='800 17px Bahnschrift,sans-serif'; ctx.fillText(j.n,kx+30,ky-9);
      ctx.fillStyle='#fff'; ctx.font='600 14px Bahnschrift,sans-serif'; ctx.fillText(`${j.at} · ${clockStr(m)}  (${clockStr(j.start*60)} → ${clockStr((j.start+j.len)*60)})`,kx+30,ky+11);
      // pay counter
      const pay=net*ease(p); csBig('💵 +'+money(pay),VW-110,VH*0.13+28,24,'#b8f5c8');
      if(t>4.4){ csOnce(d,'j',true,()=>SFX.jingle()); csSparkles(cx,VH*0.42,VH*0.22,t,12); csBig('Shift complete!',cx,VH*0.4,Math.min(VH*0.09,VW/14),'#ffd166',Math.sin(t*4)*0.04); csBig('Take-home pay '+money(net),cx,VH*0.5,24,'#fff'); }
    }); };
  const _wk=window.work; window.work=safe(function(jid){ const hj=S.jobs[jid], n0=hj?hj.shifts:0, m0=S.money; _wk(jid); if(S.jobs[jid]&&S.jobs[jid].shifts>n0) playWork(jid,S.money-m0); });
})();

// ===== Singapore Airlines: fly from Changi to holiday destinations =====
(function(){
  const ease=csEase, c01=v=>v<0?0:v>1?1:v;
  // [id, city, flag, landmark, flight no., hours, trip days, economy return + hotel (SGD), mood, greeting, sky colours]
  const DEST=[['kul','Kuala Lumpur','🇲🇾','🏙️','SQ106',1.1,2,189,25,'Selamat datang!',['#7cc6f2','#fde3b0']],['bkk','Bangkok','🇹🇭','🛕','SQ708',2.4,3,329,35,'Sawasdee kha!',['#f7b267','#fde2b8']],
    ['dps','Bali','🇮🇩','🏝️','SQ938',2.7,3,389,45,'Selamat datang di Bali!',['#5ec8e6','#fff1c1']],['hkg','Hong Kong','🇭🇰','🌃','SQ890',3.9,3,529,35,'Welcome to Hong Kong!',['#2b2f63','#ff9e7a']],
    ['icn','Seoul','🇰🇷','🏯','SQ608',6.3,4,869,55,'Hwanyeong-hamnida!',['#9bc7ef','#f3e1f0']],['hnd','Tokyo','🇯🇵','🗼','SQ638',6.7,4,989,60,'Yōkoso!',['#a8d8f0','#ffd6e0']],
    ['syd','Sydney','🇦🇺','🌉','SQ221',7.8,5,1149,60,"G'day, mate!",['#53b3ea','#e8f6ff']],['ams','Amsterdam','🇳🇱','🌷','SQ324',13.4,6,1559,75,'Welkom in Amsterdam!',['#8fb8de','#f4e7c6']],
    ['lhr','London','🇬🇧','🎡','SQ322',14.1,6,1689,75,'Cheers, welcome to London!',['#a3b5c7','#e8e3d8']],['ewr','New York','🇺🇸','🗽','SQ22',18.8,7,2190,85,'Welcome to New York!',['#6fb1e6','#ffe3c2']]];
  const BIZ=3.2; DEST.forEach(([id,city])=>{ ITEMS['souv_'+id]={n:city+' souvenir snacks',i:'🎁',eat:{h:6,e:2,m:10}}; });
  window.openFlights=function(){ const st=(S.passport||[]).map(id=>(DEST.find(d=>d[0]===id)||[])[2]).join(' ');
    openPanel('✈️ Singapore Airlines · Changi',`<p class="muted">Holiday packages: return flight plus hotel. Time passes while you are away, and your rent is still taken every Monday, so leave enough money in the bank.</p>
      ${st?`<p><b>Passport stamps:</b> <span style="font-size:20px">${st}</span></p>`:''}`+
      DEST.map(([id,city,flag,lm,no,h,days,p,mood])=>`<div class="row"><span class="ico">${flag}</span><span class="grow"><b>${city}</b> ${lm}<small>${no} · ${h<2?Math.round(h*60)+' min':Math.round(h*10)/10+' h'} flight · ${days} days away · +${mood} mood</small></span>
        <button class="btn sm" onclick="buyFlight('${id}',0)">Economy ${money(p)}</button><button class="btn sm ghost" onclick="buyFlight('${id}',1)">Business ${money(Math.round(p*BIZ))}</button></div>`).join(''),'wide');
  };
  window.buyFlight=safe(function(id,biz){ const D=DEST.find(d=>d[0]===id); if(!D) return; const [,city,flag,lm,no,h,days,p,mood]=D, price=biz?Math.round(p*BIZ):p;
    if(S.driving&&window.exitCar) exitCar(true); if(!pay(price)) return; closePanel();
    playFlight(D,biz,()=>{ advance(days*1440,{sleep:true,indoor:true}); if(S.over) return; S.hunger=72; S.energy=biz?92:80; boost(0,0,mood+(biz?15:0));
      (S.passport=S.passport||[]).includes(id)||S.passport.push(id); ITEMS['souv_'+id]={n:city+' souvenir snacks',i:'🎁',eat:{h:6,e:2,m:10}}; addInv('souv_'+id,3);
      const t=buildings.find(b=>b.kind==='terminal'); if(t){ S.scene='city'; S.px=(t.door.x+0.5)*T; S.py=(t.door.y+0.9)*T; }
      toast(`🛬 Back in Singapore after ${days} days in ${city} ${flag}. Mood +${mood+(biz?15:0)}. You brought 3 souvenir snacks!`,'ok'); saveGame(); }); });
  function plane(x,y,s,rot){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(s,s);
    ctx.fillStyle='#b0b8bf'; ctx.beginPath(); ctx.moveTo(-10,2); ctx.lineTo(30,30); ctx.lineTo(44,30); ctx.lineTo(18,2); ctx.fill();                 // wing
    ctx.fillStyle='#f7f8f9'; ctx.beginPath(); ctx.ellipse(0,0,90,13,0,0,7); ctx.fill();                                                                // fuselage
    ctx.fillStyle='#1b2b5b'; ctx.fillRect(-88,4,170,4);                                                                                               // navy cheat line
    ctx.fillStyle='#1b2b5b'; ctx.beginPath(); ctx.moveTo(-70,-8); ctx.lineTo(-92,-46); ctx.lineTo(-76,-46); ctx.lineTo(-48,-8); ctx.fill();             // tail fin
    ctx.fillStyle='#f5b324'; ctx.beginPath(); ctx.moveTo(-78,-20); ctx.lineTo(-86,-40); ctx.lineTo(-80,-40); ctx.lineTo(-66,-18); ctx.fill();            // gold tail stripe
    ctx.fillStyle='#2b4a78'; for(let i=0;i<14;i++) ctx.fillRect(-50+i*9,-5,4,4); ctx.fillStyle='#1b2b5b'; ctx.beginPath(); ctx.ellipse(80,-2,8,6,0,0,7); ctx.fill();
    ctx.font='700 7px Bahnschrift,sans-serif'; ctx.fillStyle='#1b2b5b'; ctx.textAlign='center'; ctx.fillText('SINGAPORE AIRLINES',10,-6); ctx.fillStyle='#9aa'; ctx.fillRect(12,10,22,8); ctx.restore(); }
  window.playFlight=function(D,biz,end){ const [id,city,flag,lm,no,h,days,,mood,hello,sky]=D;
    playScene('flight',10,(t,d)=>{
      if(t<2){ // check-in hall at Changi
        const g=ctx.createLinearGradient(0,0,0,VH); g.addColorStop(0,'#efe9f3'); g.addColorStop(1,'#d9cfe2'); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH); R(ctx,'#5a2d82',0,VH*0.75,VW,VH*0.25);
        R(ctx,'#1b2b5b',VW*0.1,VH*0.3,VW*0.8,VH*0.12); ctx.font='800 22px Bahnschrift,sans-serif'; ctx.fillStyle='#f5b324'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('SINGAPORE AIRLINES · CHECK-IN ROW 5',VW/2,VH*0.36);
        R(ctx,'#111',VW*0.25,VH*0.08,VW*0.5,VH*0.16); ctx.font='700 '+Math.round(VH*0.035)+'px Consolas,monospace'; ctx.fillStyle='#ffd166'; ctx.fillText(`${no}  ${city.toUpperCase()}`,VW/2,VH*0.13); ctx.fillStyle=(t*2|0)%2?'#3ddc84':'#1a7f4a'; ctx.fillText('GATE A12 · BOARDING',VW/2,VH*0.19);
        R(ctx,'#e8e2d6',0,VH*0.5,VW,VH*0.25); csPerson(VW*0.15+t*VW*0.3,VH*0.9,VH/95,3,t*9,true); csEmoji('🧳',VW*0.15+t*VW*0.3+VH*0.07,VH*0.86,VH*0.07);
        csBubble(VW*0.15+t*VW*0.3,VH*0.9-VH/95*40,biz?'Business class, nice!':'Holiday time!',19,c01(t*4));
      } else if(t<4.6){ // take-off
        const k=(t-2)/2.6, g=ctx.createLinearGradient(0,0,0,VH); g.addColorStop(0,'#5ab4ec'); g.addColorStop(1,'#d9f0ff'); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH);
        ctx.fillStyle='rgba(60,80,100,.55)'; [[0.1,0.2],[0.18,0.32],[0.25,0.26],[0.62,0.36],[0.7,0.28],[0.78,0.4]].forEach(([x,hh])=>ctx.fillRect(VW*x-((k*VW*0.6)%VW),VH*(0.7-hh),VW*0.06,VH*hh));
        R(ctx,'#4d5359',0,VH*0.7,VW,VH*0.3); for(let i=0;i<10;i++) R(ctx,'#fff',((i*VW/8)-k*VW*1.5%(VW/8)*8+VW*2)%(VW+100)-50,VH*0.8,VW/16,6);
        const lift=Math.max(0,k-0.35)/0.65, px=VW*0.2+k*VW*0.55, py=VH*0.68-lift*lift*VH*0.55; plane(px,py,VH/260,-lift*0.28); csOnce(d,'to',true,()=>SFX.whoosh());
        csBig('Take-off from Changi ✈️',VW/2,VH*0.12,Math.min(30,VW/26),'#fff');
      } else if(t<6.8){ // cruising above the clouds
        const k=(t-4.6)/2.2; ctx.fillStyle='#4ba3e3'; ctx.fillRect(0,0,VW,VH); for(let i=0;i<12;i++){ const x=((i*180-t*120)%(VW+300)+VW+300)%(VW+300)-150; ctx.fillStyle='rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(x,VH*(0.6+(i%3)*0.12),120,32,0,0,7); ctx.fill(); }
        plane(VW*0.5,VH*0.42+Math.sin(t*2)*6,VH/240,0);
        const x0=VW*0.15, x1=VW*0.85, y=VH*0.16; ctx.strokeStyle='#fff'; ctx.lineWidth=5; ctx.setLineDash([10,10]); ctx.beginPath(); ctx.moveTo(x0,y); ctx.quadraticCurveTo(VW/2,y-60,x1,y); ctx.stroke(); ctx.setLineDash([]);
        const q=ease(k), bx=(1-q)*(1-q)*x0+2*(1-q)*q*VW/2+q*q*x1, by=(1-q)*(1-q)*y+2*(1-q)*q*(y-60)+q*q*y; csEmoji('✈️',bx,by,28); csBig('SIN',x0,y+26,18,'#fff'); csBig(id.toUpperCase(),x1,y+26,18,'#fff');
        csBig(`${no} · ${Math.round(h*10)/10} h · ${biz?'Business':'Economy'} class`,VW/2,VH*0.88,20,'#fff'); if(k>0.3) csEmoji(biz?'🥂':'🍱',VW*0.82,VH*0.7,VH*0.08);
      } else { // arrival
        const g=ctx.createLinearGradient(0,0,0,VH); g.addColorStop(0,sky[0]); g.addColorStop(1,sky[1]); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH);
        const a=ease((t-6.8)/0.6); csEmoji(lm,VW/2,VH*0.42,VH*0.34*a); csEmoji(flag,VW*0.15,VH*0.2,VH*0.12*a); csPerson(VW*0.72,VH*0.95,VH/85,0,0,false); csEmoji('🕶️',VW*0.72,VH*0.95-VH/85*25,VH*0.035);
        csBubble(VW*0.72,VH*0.95-VH/85*40,hello,20,c01((t-7)*4)); csBig('Welcome to '+city+'!',VW/2,VH*0.1,Math.min(40,VW/20),'#fff');
        if(t>=7.8&&!d.shot){ d.shot=1; try{ const c=document.createElement('canvas'); c.width=240; c.height=180; c.getContext('2d').drawImage(cv,0,VH*0.05*DPR,VW*DPR,VH*0.85*DPR,0,0,240,180);
            const al=getAlbum(); al.unshift({img:c.toDataURL('image/jpeg',0.72),cap:city+' '+flag,date:dateStr()}); localStorage.setItem('sg_album',JSON.stringify(al.slice(0,30))); }catch(e){} SFX.shutter(); }
        if(t>7.8&&t<8.2){ ctx.fillStyle=`rgba(255,255,255,${1-(t-7.8)/0.4})`; ctx.fillRect(0,0,VW,VH); }
        if(t>8.3){ csSparkles(VW/2,VH*0.42,VH*0.25,t,12); csBig(`${days} days of holiday · +${mood} mood · postcard saved 📷`,VW/2,VH*0.86,Math.min(22,VW/38),'#fff'); csOnce(d,'j',true,()=>SFX.jingle()); }
      }
    },end); };
  const _os=window.openSight; window.openSight=safe(function(b){ _os(b); if(b.kind==='terminal') $('pbody').insertAdjacentHTML('afterbegin',`<button class="btn" style="margin:0 0 10px" onclick="openFlights()">✈️ Buy a Singapore Airlines ticket</button>`); });
})();

// ===== map zoom option (Esc menu, or press Z) =====
(function(){
  const ZL=[1,1.35,1.7], ZN=['Normal','Big','Bigger']; let lvl=0; try{ lvl=Math.min(2,Math.max(0,+localStorage.getItem('sg_zoom')||0)); }catch(e){}
  const apply=()=>{ ZOOM=Math.max(1.4,Math.min(2.6,VH/(T*15)))*ZL[lvl]; };
  addEventListener('resize',apply); apply();
  window.cycleZoom=()=>{ lvl=(lvl+1)%3; try{ localStorage.setItem('sg_zoom',lvl); }catch(e){} apply(); toast('🔍 Map zoom: '+ZN[lvl],'ok'); };
  if(window.openPause){ const _op=window.openPause; window.openPause=function(){ _op(); const b=$('pbody'); if(b) b.insertAdjacentHTML('beforeend',`<button class="btn ghost" onclick="cycleZoom();openPause()">🔍 Map zoom: ${ZN[lvl]}</button>`); }; }
  const _ok=window.onKey; window.onKey=function(e){ if((e.key||'').toLowerCase()==='z' && S.started && !panelOpen && !storyOpen && !(window.csActive&&csActive())){ cycleZoom(); return; } return _ok(e); };
})();
