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
