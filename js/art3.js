// ===== SINGAPORE : art part 3 (Lau Pa Sat rebuild, satay street) =====
function satayOpen(){ return TIME>=19*60 || TIME<60; }
ART.laupasat = (ctx,b,X,base,W,H)=>{
  const D=b.d*T, cx=X+W/2, rx=W/2, ry=D*0.46, wallH=H*0.62, cyG=base-ry, cyR=cyG-wallH;
  const ang=k=>(k*45+22.5)*Math.PI/180;
  const P=(k,cy,s=1,lift=0)=>[cx+Math.cos(ang(k))*rx*s, cy+Math.sin(ang(k))*ry*s-lift];
  const poly=(pts,fill)=>{ ctx.fillStyle=fill; ctx.beginPath(); pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.closePath(); ctx.fill(); };
  const lerp=(a,b2,t)=>[a[0]+(b2[0]-a[0])*t,a[1]+(b2[1]-a[1])*t];
  const night=NIGHT>0.3;
  // plaza ring & octagonal ground shadow
  poly([0,1,2,3,4,5,6,7].map(k=>P(k,cyG,1.04)),'rgba(60,50,40,.18)');
  // ---- front walls with Victorian cast-iron arches ----
  for(let k=0;k<8;k++){ const mid=ang(k)+Math.PI/8; if(Math.sin(mid)<=0.05) continue;
    const g0=P(k,cyG), g1=P(k+1,cyG), r0=P(k,cyR), r1=P(k+1,cyR); const lightF=0.12*Math.cos(mid);
    poly([g0,g1,r1,r0],shade('#ece4d0',lightF));
    const isFront = Math.abs(Math.cos(mid))<0.3; const n=isFront?5:4;
    for(let a=0;a<n;a++){ const t0=(a+0.12)/n, t1=(a+0.88)/n;
      const b0=lerp(g0,g1,t0), b1=lerp(g0,g1,t1), u0=lerp(r0,r1,t0), u1=lerp(r0,r1,t1);
      const archTop=[(u0[0]+u1[0])/2,(u0[1]+u1[1])/2+wallH*0.18];
      ctx.fillStyle = night? (hash(k,a)<0.85?'#ffcf7a':'#e9a85a') : '#4b3a2c';
      ctx.beginPath(); ctx.moveTo(b0[0],b0[1]); ctx.lineTo(u0[0],u0[1]+wallH*0.35); ctx.quadraticCurveTo(archTop[0],archTop[1]-wallH*0.22,u1[0],u1[1]+wallH*0.35); ctx.lineTo(b1[0],b1[1]); ctx.closePath(); ctx.fill();
      // filigree spandrels
      ctx.strokeStyle='#2f6f7c'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.arc(archTop[0],archTop[1]-wallH*0.02,4,0,7); ctx.stroke();
      // hanging fans / people silhouettes inside
      if(!night && hash(a,k+9)<0.6) R(ctx,'#2c2219',(b0[0]+b1[0])/2-2,b0[1]-14+(b1[1]-b0[1])/2,4,10);
    }
    // cast-iron columns at each edge corner
    ctx.strokeStyle='#2f6f7c'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(g0[0],g0[1]); ctx.lineTo(r0[0],r0[1]); ctx.moveTo(g1[0],g1[1]); ctx.lineTo(r1[0],r1[1]); ctx.stroke();
    // cornice band
    ctx.strokeStyle='#c9bfa6'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(r0[0],r0[1]+3); ctx.lineTo(r1[0],r1[1]+3); ctx.stroke();
    if(isFront){ // main entrance + sign
      const m=lerp(r0,r1,0.5); sign(ctx,'LAU PA SAT  老巴刹',m[0]-62,m[1]+6,124,15,'#2f6f7c','#fff6d6',10);
      label(ctx,'TELOK AYER MARKET · 1894',m[0],m[1]+30,7,'#6b5f45','Constantia, Georgia, serif','700'); }
  }
  // ---- tiered octagonal roof ----
  const roofTier=(cy,s0,s1,lift,base0,c)=>{ const order=[5,6,4,7,3,0,2,1];
    for(const k of order){ const mid=ang(k)+Math.PI/8; const o0=P(k,cy,s0,base0), o1=P(k+1,cy,s0,base0), i1=P(k+1,cy,s1,base0+lift), i0=P(k,cy,s1,base0+lift);
      poly([o0,o1,i1,i0],shade(c,0.16*Math.cos(mid-0.8)+(Math.sin(mid)>0?0:-0.1)));
      ctx.strokeStyle='rgba(30,40,45,.35)'; ctx.lineWidth=1; for(let t=0.2;t<1;t+=0.2){ const a1=lerp(o0,o1,t), a2=lerp(i0,i1,t); ctx.beginPath(); ctx.moveTo(a1[0],a1[1]); ctx.lineTo(a2[0],a2[1]); ctx.stroke(); } } };
  roofTier(cyR,1.06,0.6,36,0,'#7c939b');
  // clerestory ring with louvres
  for(let k=0;k<8;k++){ const mid=ang(k)+Math.PI/8; if(Math.sin(mid)<=0) continue; const a0=P(k,cyR,0.6,36), a1=P(k+1,cyR,0.6,36);
    poly([a0,a1,[a1[0],a1[1]-20],[a0[0],a0[1]-20]],'#e7dfcb'); for(let t=0.15;t<0.9;t+=0.17){ const q=lerp(a0,a1,t); R(ctx,night?'#ffd98a':'#3d5a62',q[0]-3,q[1]-16,6,12); } }
  roofTier(cyR,0.64,0.3,26,56,'#8aa1a8');
  // ---- central clock tower ----
  const tb=cyR-82, tw=30;
  R(ctx,'#ece4d0',cx-tw/2,tb-64,tw,70); R(ctx,'#d6ccb4',cx+tw/2-6,tb-64,6,70); R(ctx,'#c9bfa6',cx-tw/2-3,tb-66,tw+6,5);
  ctx.fillStyle='#fffdf4'; ctx.beginPath(); ctx.arc(cx-2,tb-38,10,0,7); ctx.fill(); ctx.strokeStyle='#2b2b2b'; ctx.lineWidth=1.6; ctx.stroke();
  const hr=(TIME/60)%12/12*Math.PI*2, mn=(TIME%60)/60*Math.PI*2; ctx.beginPath(); ctx.moveTo(cx-2,tb-38); ctx.lineTo(cx-2+Math.sin(hr)*5,tb-38-Math.cos(hr)*5); ctx.moveTo(cx-2,tb-38); ctx.lineTo(cx-2+Math.sin(mn)*8,tb-38-Math.cos(mn)*8); ctx.stroke();
  for(let i=0;i<3;i++) R(ctx,night?'#ffd98a':'#3d5a62',cx-tw/2+5+i*8,tb-20,5,12);
  ctx.fillStyle='#6f878f'; ctx.beginPath(); ctx.moveTo(cx-tw/2-4,tb-66); ctx.lineTo(cx,tb-108); ctx.lineTo(cx+tw/2+4,tb-66); ctx.fill();
  R(ctx,'#c9a227',cx-1,tb-122,2,16); ctx.fillStyle='#c9a227'; ctx.beginPath(); ctx.arc(cx,tb-123,3,0,7); ctx.fill();
  // fairy lights along front eaves at night
  if(night){ for(let k=0;k<8;k++){ const mid=ang(k)+Math.PI/8; if(Math.sin(mid)<=0) continue; const r0=P(k,cyR,1.06), r1=P(k+1,cyR,1.06);
    for(let t=0;t<1;t+=0.08){ const q=lerp(r0,r1,t); ctx.fillStyle=`hsl(${45+((t*100+TIME*3)%30)},100%,${70+Math.sin(TIME+t*20)*10}%)`; ctx.beginPath(); ctx.arc(q[0],q[1]+2,1.8,0,7); ctx.fill(); } } }
};
ART.satay = (ctx,b,X,base,W,H)=>{
  const open=satayOpen(), y0=base-46;
  R(ctx,'rgba(0,0,0,.2)',X+2,base-4,W,6);
  // stainless steel cart
  R(ctx,'#b9c2c7',X+2,base-24,W-4,22); R(ctx,'#dfe5e8',X+2,base-24,W-4,4); R(ctx,'#8c969b',X+2,base-6,W-4,3);
  R(ctx,'#333',X+8,base-3,6,4); R(ctx,'#333',X+W-14,base-3,6,4);
  if(!open){ // covered with tarp, stools stacked
    R(ctx,'#2f5fa8',X,base-34,W,14); for(let i=0;i<W;i+=8) R(ctx,'rgba(255,255,255,.12)',X+i,base-34,3,14);
    for(let i=0;i<4;i++) R(ctx,'#d93025',X+W-12,base-30-i*4,10,3); label(ctx,'Opens 7 PM',X+W/2,base-14,7,'#2b2b2b'); return; }
  // canopy + lightbox
  R(ctx,'#555',X+3,y0,2,22); R(ctx,'#555',X+W-5,y0,2,22);
  R(ctx,'#c62828',X-2,y0-6,W+4,10); for(let i=0;i<W+4;i+=8) R(ctx,'#f5f5f5',X-2+i,y0-6,4,10);
  R(ctx,'#fff6d6',X+6,y0+5,W-12,11); label(ctx,'SATAY '+(b.no||'').replace('Stall ',''),X+W/2,y0+11,8,'#b71c1c');
  // glowing charcoal grill with sticks
  R(ctx,'#3a2a22',X+6,base-28,W-12,6); for(let i=0;i<10;i++){ R(ctx,`rgba(255,${90+((i*37+TIME*10)%80)},20,.9)`,X+8+i*((W-16)/10),base-27,3,3); R(ctx,'#8d5a2b',X+8+i*((W-16)/10),base-32,2,6); }
  // smoke
  for(let i=0;i<6;i++){ const t=((performance.now()/1400+i/6)%1); ctx.fillStyle=`rgba(230,230,230,${0.35*(1-t)})`; ctx.beginPath(); ctx.arc(X+W/2+Math.sin(t*6+i)*8,base-34-t*50,5+t*9,0,7); ctx.fill(); }
  // warm light pool
  const g=ctx.createRadialGradient(X+W/2,base-10,4,X+W/2,base,70); g.addColorStop(0,'rgba(255,190,110,.35)'); g.addColorStop(1,'rgba(255,190,110,0)'); ctx.fillStyle=g; ctx.fillRect(X-50,base-60,W+100,110);
};
// tables & stools spill onto Boon Tat Street at night (decorative, drawn under people)
function drawSatayStreet(ctx){
  if(!satayOpen()) return;
  for(let i=0;i<5;i++){ const x=(86+i*2.4)*T, y=116.6*T; R(ctx,'rgba(0,0,0,.18)',x+2,y+10,26,4); R(ctx,'#f4f4f4',x,y,26,10); R(ctx,'#9e9e9e',x+12,y+10,2,6);
    R(ctx,'#e53935',x-7,y+8,6,6); R(ctx,'#1e88e5',x+27,y+8,6,6); R(ctx,'#43a047',x+10,y+17,6,5); }
  sign(ctx,'BOON TAT STREET',84*T,113.9*T+14,90,11,'#1b5e20','#fff',7);
}
