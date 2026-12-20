// ===== SINGAPORE : detailed Marina Bay Sands =====
(function(){
  const day=()=>NIGHT<=0.3;
  function glassGrad(g,x,top,w,h){ const gr=g.createLinearGradient(x,top,x+w*0.6,top+h);
    if(day()){ gr.addColorStop(0,'#bfe6fb'); gr.addColorStop(0.25,'#6fb8e3'); gr.addColorStop(0.6,'#2f7fb8'); gr.addColorStop(1,'#1f5c8c'); }
    else { gr.addColorStop(0,'#2b4a78'); gr.addColorStop(0.5,'#18325a'); gr.addColorStop(1,'#0f2140'); }
    return gr; }
  // one tower leg with floor slabs, mullions, reflections and lit windows
  function leg(g,pts,top,base,seed,tint){
    const xs=pts.map(p=>p[0]), minX=Math.min(...xs), maxX=Math.max(...xs);
    g.save(); g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.clip();
    g.fillStyle=glassGrad(g,minX,top,maxX-minX,base-top); g.fillRect(minX,top,maxX-minX,base-top);
    if(tint){ g.fillStyle=tint; g.fillRect(minX,top,maxX-minX,base-top); }
    // diagonal sky reflections
    if(day()){ g.fillStyle='rgba(255,255,255,.22)'; for(let k=0;k<3;k++){ const y0=top+(base-top)*(0.12+k*0.33); g.beginPath(); g.moveTo(minX,y0); g.lineTo(maxX,y0-60); g.lineTo(maxX,y0-30); g.lineTo(minX,y0+40); g.fill(); } }
    // floor slabs (55 storeys) and balcony lines
    const fl=(base-top)/55;
    for(let f=0;f<55;f++){ const y=top+f*fl; g.fillStyle=day()?'rgba(235,246,252,.55)':'rgba(140,170,210,.35)'; g.fillRect(minX,y,maxX-minX,1.4);
      if(!day()){ for(let c=0;c<(maxX-minX)/7;c++){ if(hash(seed+f*31,c)<0.42){ g.fillStyle=hash(c,seed+f)<0.15?'#cfe8ff':'#ffd98a'; g.fillRect(minX+c*7+1,y+2,5,fl-3); } } } }
    g.fillStyle=day()?'rgba(20,60,95,.18)':'rgba(0,0,0,.25)'; for(let x=minX;x<maxX;x+=7) g.fillRect(x,top,0.8,base-top);
    g.restore();
    g.strokeStyle=day()?'rgba(230,242,250,.9)':'rgba(120,160,210,.6)'; g.lineWidth=1.4; g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.stroke(); }

  ART.mbs=(g,b,X,base,W,H)=>{
    const podH=T*1.6, tw=W*0.24, gap=(W-tw*3)/2, top=base-H, tb=base-podH;
    // ---- Shoppes podium: glass with wave roof ----
    g.fillStyle=day()?'#dfe8ec':'#2c3a48'; g.fillRect(X-T*1.4,tb,W+T*2.8,podH);
    for(let i=0;i<(W+T*2.8)/14;i++){ const x=X-T*1.4+i*14; g.fillStyle=lit(b.x*7+i,0.85)?'#ffe3a3':day()?'#9cc9db':'#3f5b74'; g.fillRect(x+2,tb+12,10,podH-20); }
    g.fillStyle=day()?'#f4f7f8':'#53657a'; g.beginPath(); g.moveTo(X-T*1.6,tb+8); for(let i=0;i<=W+T*3.2;i+=16) g.lineTo(X-T*1.6+i,tb-4-Math.sin(i/48)*5); g.lineTo(X+W+T*1.6,tb+8); g.fill();
    g.fillStyle=day()?'#b9c6cc':'#1d2833'; g.fillRect(X-T*1.4,base-6,W+T*2.8,6);
    // ---- three towers ----
    for(let t=0;t<3;t++){ const x=X+t*(tw+gap), mid=x+tw*0.5, join=top+(base-top)*0.42, s=b.x*100+t*977;
      // atrium between the legs (warm glow at night)
      g.fillStyle=day()?'#9fc6da':'#3a2f3f'; g.beginPath(); g.moveTo(mid-2,tb); g.lineTo(mid,join); g.lineTo(mid+tw*0.16,tb); g.fill();
      if(!day()){ g.fillStyle='rgba(255,190,110,.35)'; g.beginPath(); g.moveTo(mid-2,tb); g.lineTo(mid,join); g.lineTo(mid+tw*0.16,tb); g.fill(); }
      // west leg (straight) and east leg (curving out at the bottom, the famous lean)
      leg(g,[[x,top],[mid-1,top],[mid-1,tb],[x,tb]],top,tb,s,null);
      leg(g,[[mid+1,top],[x+tw,top],[x+tw+3,top+(tb-top)*0.35],[x+tw+tw*0.2,tb],[mid+tw*0.2,tb],[mid+1,join]],top,tb,s+7,'rgba(10,40,80,.12)');
      // core seam and roof edge
      g.fillStyle=day()?'rgba(255,255,255,.85)':'rgba(170,200,235,.6)'; g.fillRect(mid-1,top,2,join-top);
      // tower number crown lights
      g.fillStyle=day()?'#e9f2f6':'#8fb3d9'; g.fillRect(x-2,top-6,tw+6,6);
      if(t===0){ g.fillStyle=day()?'rgba(255,255,255,.95)':'#ffe3a3'; g.font='700 11px Bahnschrift, sans-serif'; g.textAlign='center'; g.textBaseline='middle';
        g.save(); g.translate(x+tw*0.25,top+60); g.rotate(-Math.PI/2); g.fillText('MARINA BAY SANDS',-40,0); g.restore(); }
    }
    // ---- SkyPark: ship-shaped deck across all three towers, cantilevering to the right ----
    const sy=top-24, sx0=X-T*0.9, sx1=X+W+T*2.7;
    g.fillStyle='rgba(0,0,0,.18)'; g.beginPath(); g.moveTo(sx0+6,sy+26); g.lineTo(sx1-10,sy+22); g.lineTo(sx1-30,sy+32); g.lineTo(sx0+10,sy+32); g.fill();
    g.fillStyle=day()?'#c7d2d8':'#3d4d5f'; g.beginPath(); g.moveTo(sx0,sy+8); g.lineTo(sx1,sy+4); g.lineTo(sx1-34,sy+24); g.lineTo(sx0+14,sy+26); g.closePath(); g.fill(); // hull underside
    g.fillStyle=day()?'#f6f9fa':'#7a8ea3'; g.beginPath(); g.moveTo(sx0-6,sy); g.lineTo(sx1+12,sy-6); g.lineTo(sx1,sy+5); g.lineTo(sx0,sy+10); g.closePath(); g.fill();       // deck edge
    g.strokeStyle=day()?'#9fb1ba':'#22303d'; g.lineWidth=1; for(let i=0;i<14;i++){ const x=sx0+20+i*(sx1-sx0-50)/14; g.beginPath(); g.moveTo(x,sy+9); g.lineTo(x+8,sy+24); g.stroke(); }
    // infinity pool along the left half (facing the city)
    const pg=g.createLinearGradient(sx0,0,sx0+W*0.55,0); pg.addColorStop(0,'#38c6f4'); pg.addColorStop(0.5,'#7fe3ff'); pg.addColorStop(1,'#1fa8dc');
    g.fillStyle=pg; g.beginPath(); g.moveTo(sx0-2,sy-2); g.lineTo(sx0+W*0.55,sy-5); g.lineTo(sx0+W*0.55,sy+1); g.lineTo(sx0,sy+4); g.fill();
    g.fillStyle='rgba(255,255,255,.7)'; for(let i=0;i<10;i++) g.fillRect(sx0+10+i*W*0.05,sy-3-(i*0.25),10,1);
    // palms, umbrellas and gardens on the deck
    for(let i=0;i<9;i++){ const px=sx0+W*0.6+i*(sx1-sx0-W*0.65)/9, py=sy-6-((px-sx0)/(sx1-sx0))*5;
      g.fillStyle='#6d5a44'; g.fillRect(px,py-12,2,12); g.fillStyle=day()?'#2e8b46':'#1f5a33'; g.beginPath(); g.ellipse(px+1,py-13,7,4,0,0,7); g.fill(); }
    ['#e74c3c','#f1c40f','#ffffff','#e74c3c','#3498db'].forEach((c,i)=>{ const ux=sx0+16+i*W*0.1, uy=sy-4-i*0.5; g.fillStyle='#777'; g.fillRect(ux,uy-8,1,8); g.fillStyle=c; g.beginPath(); g.arc(ux,uy-8,5,Math.PI,0); g.fill(); });
    // observation deck at the cantilever tip
    g.fillStyle=day()?'#e9eef0':'#5c6f82'; g.fillRect(sx1-70,sy-12,58,6); g.fillStyle=day()?'#9bb':'#ffd98a'; for(let i=0;i<6;i++) g.fillRect(sx1-66+i*9,sy-11,4,4);
    if(!day()){ g.fillStyle='rgba(120,200,255,.35)'; g.fillRect(sx0,sy+8,sx1-sx0,3); }
    // podium sign
    R(g,'rgba(0,0,0,.25)',X+W/2-92,tb-22,188,18); R(g,day()?'#1d2b33':'#0d151b',X+W/2-94,tb-24,188,18);
    label(g,'MARINA BAY SANDS',X+W/2,tb-15,12,'#e5d29a','Constantia, Georgia, serif');
  };
  // night light show (Spectra) drawn live on top of the saved image
  ART.mbsFx=(g,b,X,base,W,H)=>{ if(NIGHT<0.5) return; const sy=base-H-24, t=performance.now()/1000, show=(S.min>=20*60&&S.min<20*60+15)||(S.min>=21*60&&S.min<21*60+15);
    g.save(); g.globalCompositeOperation='lighter'; const n=show?10:4;
    for(let i=0;i<n;i++){ const a=-Math.PI/2+Math.sin(t*0.6+i*1.7)*0.9, len=900, ox=X+W*(0.1+0.8*i/(n-1||1));
      g.strokeStyle=show?`hsla(${(t*60+i*36)%360},95%,65%,.35)`:'rgba(140,255,170,.22)'; g.lineWidth=show?4:2; g.beginPath(); g.moveTo(ox,sy); g.lineTo(ox+Math.cos(a)*len,sy+Math.sin(a)*len); g.stroke(); }
    if(show){ for(let i=0;i<6;i++){ const ph=(t*0.8+i/6)%1; g.fillStyle=`hsla(${(i*60+t*40)%360},90%,70%,${0.35*(1-ph)})`; g.beginPath(); g.ellipse(X+W*0.5,base+90,40+ph*220,12+ph*50,0,0,7); g.fill(); } }
    g.restore(); };
})();
