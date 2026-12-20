// ===== SINGAPORE : building art (part 3: expansion districts) =====
ART.hawkerc=(ctx,b,X,base,W,H)=>{ const top=base-H, rc=b.roof||'#8c3b2a';
  ctx.fillStyle=rc; ctx.beginPath(); ctx.moveTo(X-8,top+8); ctx.lineTo(X+10,top-T*1.4); ctx.lineTo(X+W-10,top-T*1.4); ctx.lineTo(X+W+8,top+8); ctx.fill();
  R(ctx,shade(rc,-0.2),X+W*0.2,top-T*1.4-10,W*0.6,12);
  R(ctx,'#e8e1d2',X,top+6,W,H-6); sign(ctx,b.name.toUpperCase(),X+W*0.08,top+8,W*0.84,16,b.sc||'#2a4d8f','#fff',Math.min(11,W/22));
  const sc=['#e53935','#fb8c00','#43a047','#1e88e5','#8e24aa','#00897b','#f4511e']; const n=Math.max(3,Math.round(W/80));
  for(let s=0;s<n;s++){ const sx=X+8+s*(W-16)/n, sw=(W-16)/n-4; R(ctx,'#cfc8b8',sx,top+30,sw,H-36); R(ctx,sc[s%7],sx,top+30,sw,10); R(ctx,'#fff',sx+3,top+44,sw-6,6); R(ctx,'#5d4037',sx+2,base-14,sw-4,10); }
  for(let p=0;p<=n;p++) R(ctx,'#5c5c5c',X+p*(W-6)/n,top+6,6,H-6); };
ART.vivo=(ctx,b,X,base,W,H)=>{ const top=base-H;
  R(ctx,'#dfe6e8',X,top,W,H); grid(ctx,X+6,top+10,W-12,H*0.5,16,2,'#7fb2c6',b.x,0.7,'#c9d2d6',0.1,0.2);
  ctx.fillStyle='#f7f9fa'; ctx.beginPath(); ctx.moveTo(X-10,top+4); for(let i=0;i<=W+20;i+=10) ctx.lineTo(X-10+i,top-18-Math.sin(i/70)*16); ctx.lineTo(X+W+10,top+4); ctx.fill();
  ctx.strokeStyle='#b8c4c8'; ctx.lineWidth=2; ctx.beginPath(); for(let i=0;i<=W+20;i+=10){ const y=top-18-Math.sin(i/70)*16; i?ctx.lineTo(X-10+i,y):ctx.moveTo(X-10,y); } ctx.stroke();
  sign(ctx,'VivoCity',X+W/2-60,top+H*0.62,120,22,'#e84393','#fff',15);
  R(ctx,'#2e3b42',X+W*0.35,base-T*1.2,W*0.3,T*1.2); R(ctx,NIGHT>0.3?'#ffe7a8':'#c5e1ea',X+W*0.36,base-T*1.1,W*0.28,T*1.1); };
ART.cablecar=(ctx,b,X,base,W,H)=>{ const top=base-H;
  ctx.fillStyle='#4f8a3c'; ctx.beginPath(); ctx.moveTo(X-20,base); ctx.quadraticCurveTo(X+W/2,top-60,X+W+20,base); ctx.fill(); // Mount Faber hill
  R(ctx,'#e8e8e4',X+W*0.3,top-30,W*0.4,50); R(ctx,'#c8102e',X+W*0.3,top-36,W*0.4,8); label(ctx,'CABLE CAR',X+W/2,top-10,9,'#333');
  const sx=X+W*0.7, sy=top-24; ctx.strokeStyle='#333'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(sx+620,sy+520); ctx.stroke();
  for(let i=0;i<6;i++){ const t=((performance.now()/40000)+i/6)%1, gx=sx+t*620, gy=sy+t*520; R(ctx,'#555',gx,gy,1.5,10); R(ctx,['#e74c3c','#3498db','#f1c40f','#2ecc71','#9b59b6','#e67e22'][i],gx-7,gy+10,14,11); R(ctx,'#bfe3ee',gx-5,gy+12,10,5); } };
ART.barrage=(ctx,b,X,base,W,H)=>{ const top=base-H;
  R(ctx,'#cfd6d6',X,top+10,W,H-10); grid(ctx,X+6,top+16,W-12,H-24,12,1,'#7fb2c6',77,0.6);
  ctx.fillStyle='#6fbf4a'; ctx.beginPath(); ctx.moveTo(X-6,top+12); ctx.quadraticCurveTo(X+W/2,top-40,X+W+6,top+12); ctx.fill();
  for(let i=0;i<3;i++){ const kx=X+W*(0.25+i*0.25)+Math.sin(performance.now()/700+i)*8, ky=top-110-i*20; ctx.strokeStyle='rgba(60,60,60,.6)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(X+W*(0.2+i*0.25),top-14); ctx.lineTo(kx,ky); ctx.stroke();
    ctx.fillStyle=['#e74c3c','#f1c40f','#3498db'][i]; ctx.beginPath(); ctx.moveTo(kx,ky-10); ctx.lineTo(kx+8,ky); ctx.lineTo(kx,ky+10); ctx.lineTo(kx-8,ky); ctx.fill(); } };
ART.rws=(ctx,b,X,base,W,H)=>{ const tw=W/4-8;
  ['#e9c46a','#f4a261','#e76f51','#2a9d8f'].forEach((c,i)=>{ const tx=X+4+i*(W/4), th=H*(0.8+(i%2)*0.25); R(ctx,c,tx,base-th,tw,th); for(let r=0;r<th/10;r++) R(ctx,lit(i*90+r,0.5)?'#ffe39a':'rgba(40,40,60,.35)',tx+4,base-th+6+r*10,tw-8,4); R(ctx,shade(c,-0.25),tx+tw-5,base-th,5,th); });
  R(ctx,'#e8e4da',X-6,base-T*1.2,W+12,T*1.2); sign(ctx,'RESORTS WORLD SENTOSA',X+W/2-80,base-T*1.2-6,160,14,'#1d3557','#ffd166',9); };
ART.fort=(ctx,b,X,base,W,H)=>{ const top=base-H;
  R(ctx,'#9a9180',X,top,W,H); for(let i=0;i<W;i+=12) R(ctx,'#9a9180',X+i,top-8,7,8); for(let j=8;j<H;j+=10) for(let i=(j/10%2)*8;i<W;i+=16) R(ctx,'rgba(0,0,0,.1)',X+i,top+j,14,1);
  R(ctx,'#3b2f2a',X+W/2-12,base-28,24,28); ctx.fillStyle='#3b2f2a'; ctx.beginPath(); ctx.arc(X+W/2,base-28,12,Math.PI,0); ctx.fill();
  R(ctx,'#2b2b2b',X+W*0.75,top-14,26,6); ctx.fillStyle='#2b2b2b'; ctx.beginPath(); ctx.arc(X+W*0.75,top-10,6,0,7); ctx.fill();
  R(ctx,'#777',X+12,top-50,2,42); R(ctx,'#c8102e',X+14,top-50,18,6); R(ctx,'#fff',X+14,top-44,18,6); };
ART.beachbar=(ctx,b,X,base,W,H)=>{ const top=base-H;
  R(ctx,'#a1887f',X-6,base-10,W+12,10); for(let p=0;p<4;p++) R(ctx,'#6d4c41',X+p*(W-6)/3,top+10,6,H-10);
  ctx.fillStyle='#d4b06a'; ctx.beginPath(); ctx.moveTo(X-14,top+16); ctx.lineTo(X+W/2,top-T); ctx.lineTo(X+W+14,top+16); ctx.fill();
  for(let i=0;i<W+28;i+=6) R(ctx,'#b8924c',X-14+i,top+12,3,6);
  sign(ctx,b.name.toUpperCase(),X+W/2-W*0.4,top+18,W*0.8,12,'#00838f','#fff',8);
  ['#e74c3c','#3498db','#f1c40f'].forEach((c,i)=>{ ctx.fillStyle=c; ctx.beginPath(); ctx.ellipse(X+W+8+i*7,base-22,3,18,0.1,0,7); ctx.fill(); }); };
ART.lifeguard=(ctx,b,X,base,W,H)=>{ const cx=X+W/2;
  R(ctx,'#8d6e63',cx-14,base-50,3,50); R(ctx,'#8d6e63',cx+11,base-50,3,50); R(ctx,'#fff',cx-18,base-70,36,22); R(ctx,'#e53935',cx-18,base-70,36,6);
  ctx.fillStyle='#e53935'; ctx.beginPath(); ctx.moveTo(cx-22,base-70); ctx.lineTo(cx,base-86); ctx.lineTo(cx+22,base-70); ctx.fill();
  R(ctx,'#666',cx+20,base-104,2,40); R(ctx,'#e53935',cx+22,base-104,14,5); R(ctx,'#ffd600',cx+22,base-99,14,5); };
ART.mustafa=(ctx,b,X,base,W,H)=>{ const top=base-H;
  R(ctx,'#e8dcc4',X,top,W,H); grid(ctx,X+8,top+28,W-16,H-60,12,5,'#6d8e9c',b.x+3,0.7,null,0.2,0.35);
  sign(ctx,'MUSTAFA CENTRE',X+W/2-90,top+6,180,18,'#0b3d91','#ffd166',12);
  for(let i=0;i<W;i+=14) R(ctx,`hsl(${(i*7+performance.now()/20)%360},80%,60%)`,X+i,top+26,8,3);
  sign(ctx,'OPEN 24 HOURS',X+12,base-40,70,12,'#c8102e','#fff',8); R(ctx,'#2e3b42',X+W*0.4,base-T*1.2,W*0.25,T*1.2); R(ctx,'#ffe7a8',X+W*0.41,base-T*1.1,W*0.23,T*1.1); };
ART.stadium=(ctx,b,X,base,W,H)=>{
  R(ctx,'#bfc5c8',X,base-T*1.2,W,T*1.2); for(let i=0;i<W;i+=24) R(ctx,'#8e979b',X+i,base-T*1.2,4,T*1.2);
  const cx=X+W/2, rx=W*0.55, ry=H*1.7; ctx.fillStyle='#e3e8ea'; ctx.beginPath(); ctx.ellipse(cx,base-T*1.2,rx,ry,0,Math.PI,0); ctx.fill();
  ctx.strokeStyle='#a7b0b4'; ctx.lineWidth=2; for(let i=1;i<10;i++){ ctx.beginPath(); ctx.ellipse(cx,base-T*1.2,rx*i/10,ry,0,Math.PI,0); ctx.stroke(); }
  ctx.fillStyle='rgba(120,170,200,.55)'; ctx.beginPath(); ctx.ellipse(cx,base-T*1.2-ry*0.55,rx*0.38,ry*0.28,0,0,7); ctx.fill();
  if(NIGHT>0.3){ ctx.fillStyle=`hsla(${(performance.now()/30)%360},90%,65%,.35)`; ctx.beginPath(); ctx.ellipse(cx,base-T*1.2,rx,ry,0,Math.PI,0); ctx.fill(); }
  sign(ctx,'NATIONAL STADIUM',cx-70,base-T*1.2+4,140,13,'#c8102e','#fff',9); };
ART.civicmod=(ctx,b,X,base,W,H)=>{ const top=base-H;
  R(ctx,'#e9eeee',X,top,W,H); grid(ctx,X+6,top+10,W-12,H-40,Math.max(4,Math.round(W/28)),Math.max(1,Math.round(H/50)),'#86b9c9',b.x*3,0.6,'#cfd8dc',0.08,0.18);
  R(ctx,'#3f8a40',X-4,top-10,W+8,12); for(let i=0;i<W;i+=12){ ctx.fillStyle='#57a952'; ctx.beginPath(); ctx.arc(X+i+6,top-10,6,Math.PI,0); ctx.fill(); }
  sign(ctx,b.name.toUpperCase(),X+W*0.1,base-38,W*0.8,13,'#22313a','#e5eef2',Math.min(9,W/20));
  R(ctx,'#2e3b42',X+W*0.4,base-22,W*0.2,22); R(ctx,'#bfe3ee',X+W*0.41,base-20,W*0.18,20); };
ART.jewel=(ctx,b,X,base,W,H)=>{ const cx=X+W/2, rx=W*0.6, ry=H*1.5;
  R(ctx,'#cfd8dc',X-T,base-T,W+2*T,T);
  ctx.fillStyle='rgba(170,215,230,.75)'; ctx.beginPath(); ctx.ellipse(cx,base-T,rx,ry,0,Math.PI,0); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx,base-T,rx,ry,0,Math.PI,0); ctx.clip(); ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=1;
  for(let i=-rx;i<rx;i+=16){ ctx.beginPath(); ctx.moveTo(cx+i,base); ctx.lineTo(cx+i+ry*0.6,base-ry-T); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx+i,base); ctx.lineTo(cx+i-ry*0.6,base-ry-T); ctx.stroke(); }
  ctx.fillStyle='rgba(60,150,80,.75)'; ctx.beginPath(); ctx.ellipse(cx,base-T,rx*0.85,ry*0.35,0,Math.PI,0); ctx.fill(); ctx.restore();
  const t=performance.now()/120; for(let i=0;i<8;i++) R(ctx,'rgba(230,245,255,.9)',cx-8+i*2,base-T-ry+6,1.5,ry-10);
  for(let i=0;i<10;i++) R(ctx,'rgba(255,255,255,.8)',cx-9+((i*7+t)%18),base-T-ry+((i*31+t*8)%(ry-10)),2,4);
  sign(ctx,'JEWEL',cx-26,base-T+6,52,13,'#1d2b33','#e5d29a',10); };
ART.terminal=(ctx,b,X,base,W,H)=>{ const top=base-H;
  R(ctx,'#d6dde0',X,top,W,H); grid(ctx,X+6,top+14,W-12,H-24,20,1,'#86b9c9',b.x*5,0.8,null,0.05,0.12);
  ctx.fillStyle='#f3f6f7'; ctx.beginPath(); ctx.moveTo(X-10,top+6); for(let i=0;i<=W+20;i+=20) ctx.lineTo(X-10+i,top-6-Math.abs(Math.sin(i/60))*10); ctx.lineTo(X+W+10,top+6); ctx.fill();
  sign(ctx,'CHANGI AIRPORT · TERMINAL 3',X+W/2-110,top+H*0.45,220,15,'#5a2d82','#fff',10);
  const tx=X+W-30; R(ctx,'#c9d1d4',tx,top-150,14,150); R(ctx,'#4e6470',tx-14,top-178,42,28); R(ctx,'#9fd3ee',tx-10,top-172,34,12); if(NIGHT>0.3) R(ctx,(performance.now()/500|0)%2?'#ff2d2d':'#550000',tx+5,top-186,4,4);
  // plane tails behind the terminal
  [['#1f3c88',0.15],['#f0b323',0.35],['#e4002b',0.55]].forEach(([c,f])=>{ const px=X+W*f; ctx.fillStyle=c; ctx.beginPath(); ctx.moveTo(px,top-4); ctx.lineTo(px+10,top-44); ctx.lineTo(px+22,top-44); ctx.lineTo(px+28,top-4); ctx.fill(); }); };

// ===== detailed Marina Bay Sands (blue glass, leaning legs, SkyPark, Spectra lasers) =====
(function(){
  const day=()=>NIGHT<=0.3;
  function glassGrad(g,x,top,w,h){ const gr=g.createLinearGradient(x,top,x+w*0.6,top+h);
    if(day()){ gr.addColorStop(0,'#bfe6fb'); gr.addColorStop(0.25,'#6fb8e3'); gr.addColorStop(0.6,'#2f7fb8'); gr.addColorStop(1,'#1f5c8c'); }
    else { gr.addColorStop(0,'#2b4a78'); gr.addColorStop(0.5,'#18325a'); gr.addColorStop(1,'#0f2140'); } return gr; }
  function leg(g,pts,top,base,seed,tint){ const xs=pts.map(p=>p[0]), minX=Math.min(...xs), maxX=Math.max(...xs);
    g.save(); g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.clip();
    g.fillStyle=glassGrad(g,minX,top,maxX-minX,base-top); g.fillRect(minX,top,maxX-minX,base-top); if(tint){ g.fillStyle=tint; g.fillRect(minX,top,maxX-minX,base-top); }
    if(day()){ g.fillStyle='rgba(255,255,255,.22)'; for(let k=0;k<3;k++){ const y0=top+(base-top)*(0.12+k*0.33); g.beginPath(); g.moveTo(minX,y0); g.lineTo(maxX,y0-60); g.lineTo(maxX,y0-30); g.lineTo(minX,y0+40); g.fill(); } }
    const fl=(base-top)/55;
    for(let f=0;f<55;f++){ const y=top+f*fl; g.fillStyle=day()?'rgba(235,246,252,.55)':'rgba(140,170,210,.35)'; g.fillRect(minX,y,maxX-minX,1.4);
      if(!day()) for(let c=0;c<(maxX-minX)/7;c++) if(hash(seed+f*31,c)<0.42){ g.fillStyle=hash(c,seed+f)<0.15?'#cfe8ff':'#ffd98a'; g.fillRect(minX+c*7+1,y+2,5,fl-3); } }
    g.fillStyle=day()?'rgba(20,60,95,.18)':'rgba(0,0,0,.25)'; for(let x=minX;x<maxX;x+=7) g.fillRect(x,top,0.8,base-top); g.restore();
    g.strokeStyle=day()?'rgba(230,242,250,.9)':'rgba(120,160,210,.6)'; g.lineWidth=1.4; g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.stroke(); }
  ART.mbs=(g,b,X,base,W,H)=>{ const podH=T*1.6, tw=W*0.24, gap=(W-tw*3)/2, top=base-H, tb=base-podH;
    g.fillStyle=day()?'#dfe8ec':'#2c3a48'; g.fillRect(X-T*1.4,tb,W+T*2.8,podH);
    for(let i=0;i<(W+T*2.8)/14;i++){ const x=X-T*1.4+i*14; g.fillStyle=lit(b.x*7+i,0.85)?'#ffe3a3':day()?'#9cc9db':'#3f5b74'; g.fillRect(x+2,tb+12,10,podH-20); }
    g.fillStyle=day()?'#f4f7f8':'#53657a'; g.beginPath(); g.moveTo(X-T*1.6,tb+8); for(let i=0;i<=W+T*3.2;i+=16) g.lineTo(X-T*1.6+i,tb-4-Math.sin(i/48)*5); g.lineTo(X+W+T*1.6,tb+8); g.fill();
    g.fillStyle=day()?'#b9c6cc':'#1d2833'; g.fillRect(X-T*1.4,base-6,W+T*2.8,6);
    for(let t=0;t<3;t++){ const x=X+t*(tw+gap), mid=x+tw*0.5, join=top+(base-top)*0.42, s=b.x*100+t*977;
      g.fillStyle=day()?'#9fc6da':'#3a2f3f'; g.beginPath(); g.moveTo(mid-2,tb); g.lineTo(mid,join); g.lineTo(mid+tw*0.16,tb); g.fill();
      if(!day()){ g.fillStyle='rgba(255,190,110,.35)'; g.beginPath(); g.moveTo(mid-2,tb); g.lineTo(mid,join); g.lineTo(mid+tw*0.16,tb); g.fill(); }
      leg(g,[[x,top],[mid-1,top],[mid-1,tb],[x,tb]],top,tb,s,null);
      leg(g,[[mid+1,top],[x+tw,top],[x+tw+3,top+(tb-top)*0.35],[x+tw+tw*0.2,tb],[mid+tw*0.2,tb],[mid+1,join]],top,tb,s+7,'rgba(10,40,80,.12)');
      g.fillStyle=day()?'rgba(255,255,255,.85)':'rgba(170,200,235,.6)'; g.fillRect(mid-1,top,2,join-top); g.fillStyle=day()?'#e9f2f6':'#8fb3d9'; g.fillRect(x-2,top-6,tw+6,6);
      if(t===0){ g.fillStyle=day()?'rgba(255,255,255,.95)':'#ffe3a3'; g.font='700 11px Bahnschrift, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.save(); g.translate(x+tw*0.25,top+60); g.rotate(-Math.PI/2); g.fillText('MARINA BAY SANDS',-40,0); g.restore(); } }
    const sy=top-24, sx0=X-T*0.9, sx1=X+W+T*2.7;
    g.fillStyle='rgba(0,0,0,.18)'; g.beginPath(); g.moveTo(sx0+6,sy+26); g.lineTo(sx1-10,sy+22); g.lineTo(sx1-30,sy+32); g.lineTo(sx0+10,sy+32); g.fill();
    g.fillStyle=day()?'#c7d2d8':'#3d4d5f'; g.beginPath(); g.moveTo(sx0,sy+8); g.lineTo(sx1,sy+4); g.lineTo(sx1-34,sy+24); g.lineTo(sx0+14,sy+26); g.closePath(); g.fill();
    g.fillStyle=day()?'#f6f9fa':'#7a8ea3'; g.beginPath(); g.moveTo(sx0-6,sy); g.lineTo(sx1+12,sy-6); g.lineTo(sx1,sy+5); g.lineTo(sx0,sy+10); g.closePath(); g.fill();
    g.strokeStyle=day()?'#9fb1ba':'#22303d'; g.lineWidth=1; for(let i=0;i<14;i++){ const x=sx0+20+i*(sx1-sx0-50)/14; g.beginPath(); g.moveTo(x,sy+9); g.lineTo(x+8,sy+24); g.stroke(); }
    const pg=g.createLinearGradient(sx0,0,sx0+W*0.55,0); pg.addColorStop(0,'#38c6f4'); pg.addColorStop(0.5,'#7fe3ff'); pg.addColorStop(1,'#1fa8dc');
    g.fillStyle=pg; g.beginPath(); g.moveTo(sx0-2,sy-2); g.lineTo(sx0+W*0.55,sy-5); g.lineTo(sx0+W*0.55,sy+1); g.lineTo(sx0,sy+4); g.fill();
    g.fillStyle='rgba(255,255,255,.7)'; for(let i=0;i<10;i++) g.fillRect(sx0+10+i*W*0.05,sy-3-(i*0.25),10,1);
    for(let i=0;i<9;i++){ const px=sx0+W*0.6+i*(sx1-sx0-W*0.65)/9, py=sy-6-((px-sx0)/(sx1-sx0))*5; g.fillStyle='#6d5a44'; g.fillRect(px,py-12,2,12); g.fillStyle=day()?'#2e8b46':'#1f5a33'; g.beginPath(); g.ellipse(px+1,py-13,7,4,0,0,7); g.fill(); }
    ['#e74c3c','#f1c40f','#ffffff','#e74c3c','#3498db'].forEach((c,i)=>{ const ux=sx0+16+i*W*0.1, uy=sy-4-i*0.5; g.fillStyle='#777'; g.fillRect(ux,uy-8,1,8); g.fillStyle=c; g.beginPath(); g.arc(ux,uy-8,5,Math.PI,0); g.fill(); });
    g.fillStyle=day()?'#e9eef0':'#5c6f82'; g.fillRect(sx1-70,sy-12,58,6); g.fillStyle=day()?'#9bb':'#ffd98a'; for(let i=0;i<6;i++) g.fillRect(sx1-66+i*9,sy-11,4,4);
    if(!day()){ g.fillStyle='rgba(120,200,255,.35)'; g.fillRect(sx0,sy+8,sx1-sx0,3); }
    R(g,'rgba(0,0,0,.25)',X+W/2-92,tb-22,188,18); R(g,day()?'#1d2b33':'#0d151b',X+W/2-94,tb-24,188,18); label(g,'MARINA BAY SANDS',X+W/2,tb-15,12,'#e5d29a','Constantia, Georgia, serif'); };
  ART.mbsFx=(g,b,X,base,W,H)=>{ if(NIGHT<0.5) return; const sy=base-H-24, t=performance.now()/1000, show=(S.min>=20*60&&S.min<20*60+15)||(S.min>=21*60&&S.min<21*60+15);
    g.save(); g.globalCompositeOperation='lighter'; const n=show?10:4;
    for(let i=0;i<n;i++){ const a=-Math.PI/2+Math.sin(t*0.6+i*1.7)*0.9, ox=X+W*(0.1+0.8*i/(n-1||1)); g.strokeStyle=show?`hsla(${(t*60+i*36)%360},95%,65%,.35)`:'rgba(140,255,170,.22)'; g.lineWidth=show?4:2; g.beginPath(); g.moveTo(ox,sy); g.lineTo(ox+Math.cos(a)*900,sy+Math.sin(a)*900); g.stroke(); }
    if(show) for(let i=0;i<6;i++){ const ph=(t*0.8+i/6)%1; g.fillStyle=`hsla(${(i*60+t*40)%360},90%,70%,${0.35*(1-ph)})`; g.beginPath(); g.ellipse(X+W*0.5,base+90,40+ph*220,12+ph*50,0,0,7); g.fill(); }
    g.restore(); };
})();
