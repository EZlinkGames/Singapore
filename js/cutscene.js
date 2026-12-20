// ===== SINGAPORE : cutscene engine + photo & aircon cutscenes =====
(function(){
  let cs=null, csOn=true; try{ csOn=localStorage.getItem('sg_cs')!=='0'; }catch(e){}
  window.csActive=()=>!!cs;
  window.csEnabled=()=>csOn; window.csToggle=()=>{ csOn=!csOn; try{ localStorage.setItem('sg_cs',csOn?'1':'0'); }catch(e){} };
  const _ui=window.uiOpen; window.uiOpen=function(){ return _ui()||!!cs; };
  window.playScene=function(name,dur,draw,end){ if(!csOn){ if(end) end(); return; }
    cs={name,t0:performance.now(),dur,draw,end,d:{}}; document.body.classList.add('cs'); for(const k in keys) keys[k]=false; };
  function finish(){ const c=cs; cs=null; document.body.classList.remove('cs'); if(c&&c.end) try{ c.end(); }catch(e){ console.error(e); } }
  window.csSkip=()=>{ if(!cs) return; if(performance.now()-cs.t0<250) return; if(cs.d.onSkip) try{ cs.d.onSkip(); }catch(e){} finish(); };
  const _rc=window.renderCity, _rh=window.renderHome;
  window.renderCity=function(now){ if(cs) return drawCS(); return _rc(now); };
  window.renderHome=function(now){ if(cs) return drawCS(); return _rh(now); };
  function drawCS(){ const t=(performance.now()-cs.t0)/1000; ctx.setTransform(DPR,0,0,DPR,0,0); ctx.globalAlpha=1;
    try{ cs.draw(t,cs.d); }catch(e){ console.error('Cutscene error',e); finish(); return; }
    ctx.setTransform(DPR,0,0,DPR,0,0); ctx.globalAlpha=1;
    const bar=VH*0.07*ease(t/0.35); ctx.fillStyle='#14110f'; ctx.fillRect(0,0,VW,bar); ctx.fillRect(0,VH-bar,VW,bar);
    ctx.font='600 13px Corbel, "Segoe UI", sans-serif'; ctx.fillStyle='rgba(255,255,255,.75)'; ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText('E · Space · click · A to skip',VW-18,VH-bar/2);
    if(cs && t>=cs.dur) finish(); }
  // skip with keyboard / click
  const _ok=window.onKey; window.onKey=function(e){ if(cs){ const k=(e.key||'').toLowerCase(); if(['e',' ','enter','escape'].includes(k)){ e.preventDefault&&e.preventDefault(); csSkip(); } return; } return _ok(e); };
  document.addEventListener('mousedown',e=>{ if(cs){ e.preventDefault(); e.stopPropagation(); csSkip(); } },true);
  const css=document.createElement('style'); css.textContent='body.cs .hud,body.cs .panel,body.cs #story{visibility:hidden!important}'; document.head.appendChild(css);

  // ---------- shared drawing helpers ----------
  const ease=window.csEase=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,3);
  const clamp01=v=>v<0?0:v>1?1:v;
  const rr=window.csRR=(x,y,w,h,r)=>{ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); };
  window.csBubble=(x,y,txt,size=22,pop=1,bg='#fffdf5')=>{ if(pop<=0) return; ctx.save(); ctx.translate(x,y); const s=pop<1?0.6+0.55*Math.sin(pop*Math.PI*0.75)/0.92:1; ctx.scale(s,s);
    ctx.font=`700 ${size}px Corbel, "Segoe UI", sans-serif`; const w=ctx.measureText(txt).width+size*1.3, h=size*1.9;
    ctx.fillStyle='rgba(0,0,0,.22)'; rr(-w/2+4,-h+4,w,h,h/2); ctx.fill(); ctx.fillStyle=bg; rr(-w/2,-h,w,h,h/2); ctx.fill(); ctx.strokeStyle='#2a2622'; ctx.lineWidth=3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-8,-2); ctx.lineTo(0,12); ctx.lineTo(8,-2); ctx.fill(); ctx.fillStyle='#2a2622'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,0,-h/2); ctx.restore(); };
  window.csBig=(txt,x,y,size,col='#fff',rot=0)=>{ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.font=`900 ${size}px Bahnschrift, "Segoe UI", sans-serif`; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.lineJoin='round'; ctx.lineWidth=size/6; ctx.strokeStyle='#2a2622'; ctx.strokeText(txt,0,0); ctx.fillStyle=col; ctx.fillText(txt,0,0); ctx.restore(); };
  window.csEmoji=(e,x,y,size,rot=0)=>{ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.font=`${size}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(e,0,0); ctx.restore(); };
  window.csPerson=(x,y,s,dir,anim,moving,look)=>{ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); drawPerson(0,0,dir,anim,look||PLOOK,moving); ctx.restore(); };
  window.csSparkles=(cx,cy,r,t,n=10,col='#ffd166')=>{ for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+t*0.8, d=r*(0.8+0.25*Math.sin(t*3+i)), s=6+4*Math.sin(t*5+i*2);
    const x=cx+Math.cos(a)*d, y=cy+Math.sin(a)*d; ctx.fillStyle=col; ctx.beginPath(); for(let k=0;k<8;k++){ const rr2=k%2?s*0.35:s; const aa=k/8*Math.PI*2; k?ctx.lineTo(x+Math.cos(aa)*rr2,y+Math.sin(aa)*rr2):ctx.moveTo(x+rr2,y); } ctx.fill(); } };
  window.csOnce=(d,key,cond,fn)=>{ if(cond&&!d[key]){ d[key]=1; try{ fn(); }catch(e){} } };
  // ---------- sound effects (synthesised, no files needed) ----------
  let ac=null; const A=()=>{ try{ if(!ac) ac=new (window.AudioContext||window.webkitAudioContext)(); if(ac.state==='suspended') ac.resume(); }catch(e){ ac=null; } return ac; };
  window.sfxTone=(f,d,type='sine',vol=0.12,when=0)=>{ const a=A(); if(!a) return; const o=a.createOscillator(), g=a.createGain(), t=a.currentTime+when; o.type=type; o.frequency.setValueAtTime(f,t);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+0.01); g.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t+d+0.05); };
  window.sfxNoise=(d,vol=0.2,freq=3000,when=0,type='bandpass')=>{ const a=A(); if(!a) return; const n=Math.floor(a.sampleRate*d), buf=a.createBuffer(1,n,a.sampleRate), ch=buf.getChannelData(0);
    for(let i=0;i<n;i++) ch[i]=(Math.random()*2-1)*(1-i/n); const s=a.createBufferSource(); s.buffer=buf; const f=a.createBiquadFilter(); f.type=type; f.frequency.value=freq; const g=a.createGain(); g.gain.value=vol;
    s.connect(f); f.connect(g); g.connect(a.destination); s.start(a.currentTime+when); };
  const SFX=window.SFX={ shutter:()=>{ sfxNoise(0.06,0.5,2600); sfxNoise(0.07,0.35,1300,0.08); }, beep:(f=880)=>sfxTone(f,0.12,'square',0.05), pop:()=>sfxTone(660,0.12,'triangle',0.12),
    whoosh:()=>sfxNoise(0.7,0.18,700,0,'lowpass'), sparkle:()=>{ [1319,1568,2093].forEach((f,i)=>sfxTone(f,0.25,'sine',0.06,i*0.07)); },
    nom:()=>sfxTone(180+Math.random()*60,0.09,'square',0.06), sizzle:()=>{ for(let i=0;i<4;i++) sfxNoise(0.6,0.05,6000,i*0.5,'highpass'); },
    chime:()=>{ [[740,0],[587,0.22],[494,0.44]].forEach(([f,w])=>sfxTone(f,0.35,'sine',0.1,w)); }, birds:()=>{ for(let i=0;i<5;i++) sfxTone(2600+Math.random()*800,0.07,'sine',0.05,i*0.12); },
    jingle:()=>{ [523,659,784,1047].forEach((f,i)=>sfxTone(f,0.2,'triangle',0.08,i*0.09)); } };

  // ---------- sky by time of day ----------
  window.csSky=()=>{ const m=S.min; if(m<6*60||m>=20*60) return ['#141a3a','#3a3f6b']; if(m<7.5*60) return ['#f39c6b','#fcd9a8']; if(m>=18.5*60) return ['#e8775b','#f7c59f']; return ['#69c3f0','#d8f1ff']; };
  function skyFill(){ const [a,b]=csSky(), g=ctx.createLinearGradient(0,0,0,VH); g.addColorStop(0,a); g.addColorStop(1,b); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH);
    if(S.min<6*60||S.min>=20*60){ for(let i=0;i<60;i++){ ctx.fillStyle=`rgba(255,255,255,${0.4+0.4*Math.sin(performance.now()/500+i)})`; ctx.fillRect((i*97)%VW,(i*53)%(VH*0.5),2,2); } } }

  // ---------- PHOTO cutscene ----------
  const VISF={ion:3.1,ngeeann:2,cathedral:2.3,chijmes:2,mosque:1.6,flyer:1.5,mariamman:1.15,shophouse:1.4,clarke:2.3,buddha:1.15,maxwell:1.5,raffles:1.6,mbs:1.15,tower:1.1,pinnacle:1.05,laupasat:2.6,
    merlion:1.4,artscience:1.6,domes:2,gallery:1.4,fullerton:1.5,esplanade:1.4,police:1.3,gardenhq:4.5,dragon:1.6,stadium:2,jewel:1.9,terminal:6,cablecar:3,barrage:4,fort:2.2,lifeguard:1.4,rws:1.15,beachbar:2.2,vivo:1.5,mustafa:1.2};
  let album=[]; try{ album=JSON.parse(localStorage.getItem('sg_album'))||[]; }catch(e){}
  window.getAlbum=()=>album;
  function saveShot(canvas,caption){ try{ const c=document.createElement('canvas'); c.width=240; c.height=180; c.getContext('2d').drawImage(canvas,0,0,240,180);
      album.unshift({img:c.toDataURL('image/jpeg',0.72),cap:caption,date:dateStr()+' · '+clockStr()}); album=album.slice(0,30); localStorage.setItem('sg_album',JSON.stringify(album)); }catch(e){ console.error('Album save failed',e); } }
  function drawLandmark(b,k,zoomBoost){ const W=b.w*T, H=b.h*T, vis=H*(VISF[b.kind]||1.4)+T*2.5;
    const z=Math.min(VW*0.78/(W+160), VH*0.6/vis)*(1+zoomBoost); const baseY=VH*0.8;
    ctx.setTransform(DPR*z,0,0,DPR*z,(VW/2)*DPR,baseY*DPR);
    R(ctx,'#d8cfbe',-VW/z,0,VW*2/z,VH/z); R(ctx,'#c2b9a8',-VW/z,0,VW*2/z,5);
    if(k==='merlion'||k==='mbs'||k==='artscience'||k==='esplanade'){ R(ctx,'#2f84ad',-VW/z,8,VW*2/z,VH/z); for(let i=0;i<40;i++) R(ctx,'rgba(255,255,255,.25)',-VW/z+((i*137+performance.now()/30)%(VW*2/z)),14+(i*7)%40,14,2); }
    if(k==='gardens'||k==='domes') [[-W*0.9,1.1,300],[-W*0.45,1.3,330],[W*1.1,1.2,20],[W*1.6,0.9,190]].forEach(([lx,s,hue])=>drawProp(ctx,{t:'supertree',x:(lx-T/2)/T,y:-1,s,hue}));
    if(['merlion','raffles','fullerton','mbs','beachbar','lifeguard','fort'].includes(k)) [-W/2-90,W/2+70].forEach(lx=>drawProp(ctx,{t:'palm',x:(lx-T/2)/T,y:-1,s:1}));
    (ART[b.kind]||ART.hdb)(ctx,b,-W/2,0,W,H);
    ctx.setTransform(DPR,0,0,DPR,0,0); }
  window.playPhoto=function(b,key){ const name=b.name.split('·')[0].trim();
    playScene('photo',7.2,(t,d)=>{
      skyFill(); drawLandmark(b,key,0.05*ease(t/7));
      // player walks in and poses in the foreground
      const s=VH/115, wi=ease((t-0.2)/1.2), px=VW*1.12-wi*VW*0.42, py=VH*0.97, posing=t>1.4;
      csPerson(px,py,s,posing?0:2,t*9,!posing&&t<1.4);
      if(posing){ ctx.save(); ctx.translate(px,py); ctx.scale(s,s); R(ctx,PLOOK.skin,6,-33,2.4,12); R(ctx,PLOOK.skin,5.5,-38,1.5,6); R(ctx,PLOOK.skin,8,-38,1.5,6); ctx.restore(); }
      if(t>1.3&&t<3.2){ // viewfinder
        ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.lineWidth=4; const m=VH*0.12, L=40;
        [[m,m,1,1],[VW-m,m,-1,1],[m,VH-m,1,-1],[VW-m,VH-m,-1,-1]].forEach(([x,y,sx,sy])=>{ ctx.beginPath(); ctx.moveTo(x,y+sy*L); ctx.lineTo(x,y); ctx.lineTo(x+sx*L,y); ctx.stroke(); });
        ctx.fillStyle=(t*2|0)%2?'#e53935':'rgba(229,57,53,.3)'; ctx.beginPath(); ctx.arc(m+18,m+60,7,0,7); ctx.fill();
        ctx.font='700 15px Bahnschrift,sans-serif'; ctx.fillStyle='#fff'; ctx.textAlign='left'; ctx.fillText('PHOTO · '+name.toUpperCase(),m+34,m+61); }
      const cd=t<1.6?0:t<2.2?3:t<2.8?2:t<3.3?1:0;
      csOnce(d,'c3',cd===3,()=>SFX.beep(660)); csOnce(d,'c2',cd===2,()=>SFX.beep(660)); csOnce(d,'c1',cd===1,()=>SFX.beep(990));
      if(cd) csBig(String(cd),VW/2,VH*0.42,VH*0.2,'#ffd166',Math.sin(t*6)*0.05);
      if(t>1.5&&t<3.3) csBubble(px,py-s*42,cd===1?'Cheese! ✌️':'Say cheese!',20,clamp01((t-1.5)*4));
      if(t>=3.3 && !d.shot){ d.shot=document.createElement('canvas'); d.shot.width=480; d.shot.height=360; const sh=VH*0.8, sw=Math.min(VW,sh*4/3), sx=(VW-sw)/2, sy=VH*0.1;
        d.shot.getContext('2d').drawImage(cv,sx*DPR,sy*DPR,sw*DPR,sh*DPR,0,0,480,360); SFX.shutter(); saveShot(d.shot,name); }
      if(t>=3.3&&t<4.0){ ctx.fillStyle=`rgba(255,255,255,${1-(t-3.3)/0.7})`; ctx.fillRect(0,0,VW,VH); }
      if(t>=3.8 && d.shot){ const p=ease((t-3.8)/0.7); ctx.fillStyle=`rgba(20,17,15,${0.45*p})`; ctx.fillRect(0,0,VW,VH);
        const ph=Math.min(VH*0.5,VW*0.45*0.75), pw=ph*4/3, fw=pw+36, fh=ph+100, cx=VW/2, cy=VH*0.5+(1-p)*VH*0.8;
        ctx.save(); ctx.translate(cx,cy); ctx.rotate(-0.06+0.02*Math.sin(t*1.5));
        ctx.fillStyle='rgba(0,0,0,.3)'; ctx.fillRect(-fw/2+8,-fh/2+10,fw,fh); ctx.fillStyle='#fffdf7'; ctx.fillRect(-fw/2,-fh/2,fw,fh);
        ctx.drawImage(d.shot,-pw/2,-fh/2+18,pw,ph); ctx.fillStyle='rgba(255,255,255,.08)'; ctx.fillRect(-pw/2,-fh/2+18,pw,ph);
        ctx.font='700 26px "Segoe Print","Comic Sans MS",cursive'; ctx.fillStyle='#2a2622'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(name+' ✨',0,fh/2-56);
        ctx.font='15px "Segoe Print","Comic Sans MS",cursive'; ctx.fillStyle='#7b7266'; ctx.fillText(dateStr()+' · '+clockStr(),0,fh/2-26);
        R(ctx,'rgba(255,230,120,.75)',-40,-fh/2-12,80,26); ctx.restore();
        csOnce(d,'sp',p>0.9,()=>SFX.sparkle()); if(p>0.9){ csSparkles(cx,cy,Math.max(fw,fh)*0.62,t,12); csBig('+10 mood  ·  saved to your album 📷',VW/2,VH*0.9,22,'#fff'); } }
    });
  };
  const _ph=window.photo;
  window.photo=safe(function(k){ if(S.sights[k]) return; const b=buildings.find(x=>x.sight===k); _ph(k); if(b) playPhoto(b,k); });

  // ---------- AIRCON cutscene ----------
  window.playAircon=function(placeName,end){
    playScene('aircon',5.6,(t,d)=>{ const cx=VW/2, py=VH*0.9, s=VH/95;
      const hot=t<2.0, open=ease((t-1.8)/0.7);
      if(t<2.6){ const g=ctx.createLinearGradient(0,0,0,VH); g.addColorStop(0,'#ff9a3c'); g.addColorStop(1,'#ffd58a'); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH);
        const sx=VW*0.82, sy=VH*0.2; ctx.save(); ctx.translate(sx,sy); ctx.rotate(t*0.6); ctx.fillStyle='rgba(255,240,150,.6)'; for(let i=0;i<12;i++){ ctx.rotate(Math.PI/6); ctx.fillRect(VH*0.09,-5,VH*0.07,10); } ctx.restore();
        ctx.fillStyle='#fff3a0'; ctx.beginPath(); ctx.arc(sx,sy,VH*0.08,0,7); ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=3; for(let j=0;j<6;j++){ ctx.beginPath(); for(let x=0;x<=VW;x+=20){ const y=VH*(0.3+j*0.1)+Math.sin(x/60+t*4+j)*8; x?ctx.lineTo(x,y):ctx.moveTo(x,y); } ctx.stroke(); } }
      if(t>=1.8){ // cool mall interior, revealed by sliding doors
        ctx.save(); if(t<2.6){ ctx.beginPath(); ctx.rect(cx-VW/2*open,0,VW*open,VH); ctx.clip(); }
        const g=ctx.createLinearGradient(0,0,0,VH); g.addColorStop(0,'#a8e2ff'); g.addColorStop(1,'#eef9ff'); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH);
        R(ctx,'#dfe9ee',0,VH*0.62,VW,VH*0.38); for(let i=0;i<VW;i+=80) R(ctx,'rgba(255,255,255,.6)',i,VH*0.62,40,VH*0.38);
        for(let i=0;i<5;i++){ const x=VW*(0.1+i*0.2); R(ctx,'#ffffff',x-50,VH*0.2,100,VH*0.3); R(ctx,['#e84393','#0984e3','#00b894','#fdcb6e','#6c5ce7'][i],x-50,VH*0.2,100,14); }
        R(ctx,'#cfd8dc',VW*0.3,VH*0.08,VW*0.4,22); for(let i=0;i<10;i++) R(ctx,'#90a4ae',VW*0.31+i*VW*0.039,VH*0.08+6,VW*0.03,10);
        ctx.strokeStyle='rgba(255,255,255,.85)'; ctx.lineWidth=3; for(let j=0;j<5;j++){ const x0=VW*0.33+j*VW*0.085; ctx.beginPath(); for(let y=VH*0.1;y<VH*0.55;y+=12){ const x=x0+Math.sin(y/30-t*6+j)*14; y===VH*0.1?ctx.moveTo(x,y):ctx.lineTo(x,y); } ctx.stroke(); }
        for(let i=0;i<40;i++){ const x=(i*131+Math.sin(t+i)*40)%VW, y=((i*71)+t*60*(1+i%3))%VH; csEmoji('❄',x,y,12+(i%3)*6,t+i); }
        ctx.restore(); }
      if(t>=1.8&&t<2.6){ // glass doors
        const dw=VW/2*(1-open); ctx.fillStyle='rgba(180,225,240,.55)'; ctx.fillRect(0,0,dw,VH); ctx.fillRect(VW-dw,0,dw,VH); ctx.fillStyle='#5f6f78'; ctx.fillRect(dw-8,0,8,VH); ctx.fillRect(VW-dw,0,8,VH); }
      csOnce(d,'wh',t>1.8,()=>SFX.whoosh());
      // player
      const shiver=t>2.6&&t<3.4?Math.sin(t*70)*4:0, hop=t>3.4?Math.abs(Math.sin((t-3.4)*7))*12*Math.max(0,1-(t-3.4)/1.5):0;
      csPerson(cx+shiver,py-hop,s,0,t*6,false);
      if(hot){ for(let i=0;i<5;i++){ const ph=((t*1.6+i*0.2)%1), x=cx+(i-2)*s*4, y=py-s*30+ph*s*24; ctx.fillStyle=`rgba(80,170,255,${1-ph})`; ctx.beginPath(); ctx.moveTo(x,y-6); ctx.quadraticCurveTo(x+5,y+3,x,y+5); ctx.quadraticCurveTo(x-5,y+3,x,y-6); ctx.fill(); } }
      // thermometer
      const temp=t<2.4?33:Math.max(22,33-(t-2.4)*9), tx=VW*0.1, ty=VH*0.25, th=VH*0.42;
      R(ctx,'#fff',tx-14,ty,28,th); ctx.strokeStyle='#2a2622'; ctx.lineWidth=3; ctx.strokeRect(tx-14,ty,28,th); const f=(temp-15)/25;
      R(ctx,temp>28?'#e53935':'#1e88e5',tx-8,ty+th*(1-f),16,th*f); ctx.fillStyle=temp>28?'#e53935':'#1e88e5'; ctx.beginPath(); ctx.arc(tx,ty+th+16,22,0,7); ctx.fill(); ctx.stroke();
      csBig(Math.round(temp)+'°C',tx,ty-30,30,temp>28?'#ffcf70':'#bde4ff');
      if(t>0.4&&t<1.9) csBubble(cx,py-s*40,'Wah… so hot today 🥵',22,clamp01((t-0.4)*4));
      if(t>3.4) { csBubble(cx,py-s*40-hop,'Ahhh… aircon. Shiok! ❄️',24,clamp01((t-3.4)*4),'#eaf7ff'); csOnce(d,'sp',true,()=>SFX.sparkle()); }
      if(t>4.0){ csBig(placeName?placeName+'  ·  +6 mood':'+6 mood',VW/2,VH*0.16,26,'#fff'); }
    },end);
  };
  window.airconWalk=safe(function(){ const st=$('panel').dataset.store, nm=st&&window.STORES&&STORES[st]?STORES[st].title:''; advance(30,{indoor:true}); boost(0,2,6);
    playAircon(nm,()=>toast('❄️ 30 minutes in the aircon. Mood +6','ok')); if(!csEnabled()) toast('❄️ Ahh, aircon. Mood +6'); });
})();
