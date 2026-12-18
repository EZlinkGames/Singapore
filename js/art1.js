// ===== SINGAPORE : building art (part 1: helpers, heartland, heritage) =====
let NIGHT = 0, TIME = 360, RAIN = 0;
function shade(hex,amt){ let c=hex.replace('#',''); if(c.length===3)c=c.split('').map(x=>x+x).join(''); let r=parseInt(c.substr(0,2),16),g=parseInt(c.substr(2,2),16),b=parseInt(c.substr(4,2),16);
  const f=v=>Math.max(0,Math.min(255,Math.round(amt<0?v*(1+amt):v+(255-v)*amt))); return `rgb(${f(r)},${f(g)},${f(b)})`; }
function R(ctx,c,x,y,w,h){ ctx.fillStyle=c; ctx.fillRect(x,y,w,h); }
function lit(seed,p){ return NIGHT>0.25 && hash(seed,Math.floor(seed*7.3)+Math.floor(TIME/90))<p; }
function win(ctx,x,y,w,h,glass,seed,p=0.55,frame){
  if(frame){ R(ctx,frame,x-1,y-1,w+2,h+2); }
  if(lit(seed,p)){ R(ctx,'#ffd982',x,y,w,h); R(ctx,'rgba(255,240,190,.8)',x,y,w,h*0.35); }
  else { R(ctx,glass,x,y,w,h); R(ctx,'rgba(255,255,255,.22)',x,y,w*0.4,h); }
}
function grid(ctx,x,y,w,h,cols,rows,glass,seed,p,fr,mx=0.25,my=0.3){
  const cw=w/cols, rh=h/rows; for(let r=0;r<rows;r++)for(let c=0;c<cols;c++) win(ctx,x+c*cw+cw*mx/2,y+r*rh+rh*my/2,cw*(1-mx),rh*(1-my),glass,seed+r*31+c*7,p,fr);
}
function label(ctx,txt,x,y,size,col,font='Bahnschrift, "Segoe UI", sans-serif',weight='700'){ ctx.font=`${weight} ${size}px ${font}`; ctx.fillStyle=col; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,x,y); }
function sign(ctx,txt,x,y,w,h,bg,fg,size){ R(ctx,'rgba(0,0,0,.25)',x+2,y+2,w,h); R(ctx,bg,x,y,w,h); label(ctx,txt,x+w/2,y+h/2+1,size||h*0.62,fg); }
function shadowFor(ctx,X,base,W,H){ ctx.fillStyle='rgba(20,40,40,.22)'; ctx.beginPath(); ctx.moveTo(X,base); ctx.lineTo(X+W,base); ctx.lineTo(X+W+Math.min(H*0.35,140),base+Math.min(H*0.12,40)); ctx.lineTo(X+Math.min(H*0.35,140),base+Math.min(H*0.12,40)); ctx.fill(); }
function roofTop(ctx,X,y,W,d,c){ R(ctx,c,X,y,W,d); R(ctx,shade(c,-0.15),X,y+d-3,W,3); R(ctx,shade(c,0.25),X,y,W,2); }

const ART = {};
// ---------- HDB slab block ----------
ART.hdb = (ctx,b,X,base,W,H)=>{
  const floors=Math.max(4,Math.round(b.h*1.25)), voidH=T*1.15, top=base-H, rd=T*1.3, fh=(H-voidH-10)/floors;
  roofTop(ctx,X,top-rd,W,rd,'#b8b2a6');
  // water tank + lift motor room
  R(ctx,'#9e978a',X+W*0.3,top-rd-14,W*0.14,22); R(ctx,'#d9d2c3',X+W*0.3,top-rd-14,W*0.14,4);
  R(ctx,'#cfc6b4',X+W*0.62,top-rd-8,30,16);
  R(ctx,b.c,X,top,W,H-voidH);
  R(ctx,shade(b.c,0.3),X,top,W,8);
  // corridor floors
  for(let f=0;f<floors;f++){
    const fy=top+10+f*fh;
    R(ctx,shade(b.c,-0.35),X+6,fy+2,W-12,fh*0.62); // recessed corridor shadow
    // unit doors & windows along corridor
    for(let u=0;u<W/44;u++){ const ux=X+12+u*44; if(ux>X+W-30)break;
      R(ctx,'#7b5e3b',ux,fy+fh*0.18,8,fh*0.44); R(ctx,'#5a4a3a',ux+1,fy+fh*0.2,6,2);
      win(ctx,ux+14,fy+fh*0.2,16,fh*0.25,'#4f6f7c',b.x*100+f*13+u,0.6);
      R(ctx,'#e7dfc9',ux+12,fy+fh*0.48,20,2);
      if(hash(u+b.x,f+b.y)<0.28){ // potted plants on corridor
        R(ctx,'#2e7d32',ux+34,fy+fh*0.38,5,fh*0.2); }
    }
    // parapet band
    R(ctx,shade(b.c,0.12),X,fy+fh*0.62,W,fh*0.38);
    R(ctx,b.acc,X,fy+fh*0.62,W,2);
    if(f%3===0) R(ctx,shade(b.acc,0.2),X,fy+fh*0.88,W,fh*0.12);
    // laundry poles with clothes
    for(let u=0;u<W/88;u++){ if(hash(u*3+b.x,f*5)<0.45){ const lx=X+30+u*88+((f*17)%30); R(ctx,'#cfcfcf',lx,fy+fh*0.7,28,1.5);
      ['#e74c3c','#3498db','#f1c40f','#ecf0f1','#9b59b6','#1abc9c'].forEach((cc,i)=>{ if(hash(lx,i+f)<0.6) R(ctx,cc,lx+2+i*4.5,fy+fh*0.7+1,3.5,fh*0.28); }); } }
  }
  // lift core with block number
  const cx=X+W*0.42; R(ctx,b.acc,cx,top-6,W*0.1,H-voidH+6); R(ctx,shade(b.acc,-0.2),cx+W*0.1-4,top-6,4,H-voidH+6);
  for(let f=0;f<floors;f+=2) R(ctx,'rgba(255,255,255,.35)',cx+4,top+14+f*fh,W*0.1-8,3);
  label(ctx,b.no,cx+W*0.05,top+12,Math.min(20,W*0.05),'#fff');
  // staircase ends
  R(ctx,shade(b.c,-0.08),X,top,14,H-voidH); R(ctx,shade(b.c,-0.08),X+W-14,top,14,H-voidH);
  for(let f=0;f<floors;f++){ R(ctx,'rgba(0,0,0,.25)',X+3,top+14+f*fh,8,fh*0.5); R(ctx,'rgba(0,0,0,.25)',X+W-11,top+14+f*fh,8,fh*0.5); }
  // void deck
  R(ctx,'#5d5a54',X,base-voidH,W,voidH); R(ctx,'#3c3a36',X,base-voidH,W,6);
  for(let p=0;p<=W/48;p++){ const px=X+4+p*48; if(px>X+W-12)break; R(ctx,'#d8d0bf',px,base-voidH+6,10,voidH-6); R(ctx,'#b5ac99',px+7,base-voidH+6,3,voidH-6); }
  // letterboxes / notice board
  R(ctx,'#b0763c',X+W*0.42+4,base-voidH+12,30,14); R(ctx,'#2c3e50',X+W*0.42+40,base-voidH+12,18,10);
  if(b.act==='home'){ sign(ctx,'YOUR BLOCK',b.door.x*T-30,base-voidH+8,60,13,'#ffd166','#2b2b2b',9); }
  label(ctx,'BLK '+b.no,X+W*0.2,base-voidH+16,12,'#f5f0e6');
};
// ---------- Toa Payoh Hub ----------
ART.hub = (ctx,b,X,base,W,H)=>{
  const top=base-H, rd=T*1.6;
  // tall tower at left
  const tw=W*0.24, th=H*1.9; R(ctx,'#e5e1d8',X+8,base-th,tw,th); grid(ctx,X+14,base-th+30,tw-12,th-H-30,4,9,'#5b7d8c',7,0.5); R(ctx,'#bdb6aa',X+8,base-th-10,tw,10);
  label(ctx,'TOA PAYOH',X+8+tw/2,base-th+14,11,'#4a4a4a'); label(ctx,'HUB',X+8+tw/2,base-th+26,11,'#c0392b');
  roofTop(ctx,X,top-rd,W,rd,'#a8a49b');
  R(ctx,'#ecebe6',X,top,W,H); grid(ctx,X+6,top+8,W-12,H*0.42,10,2,'#6f99ad',3,0.6,'#c9c9c9',0.08,0.2);
  R(ctx,'#2b5aa6',X,top+H*0.5,W,6);
  // FairPrice sign
  const sw=W*0.62, sx=X+W*0.36; R(ctx,'#fff',sx,top+H*0.56,sw,22); R(ctx,'#e1261c',sx,top+H*0.56,8,22);
  label(ctx,'FairPrice',sx+sw/2+4,top+H*0.56+12,15,'#1f4fa3','"Segoe UI", sans-serif','800');
  // shopfront
  R(ctx,'#3a4b55',X+6,base-T*1.3,W-12,T*1.3); grid(ctx,X+10,base-T*1.25,W-20,T*1.1,8,1,'#a9cfd9',9,0.9,null,0.06,0.1);
  R(ctx,'#ffffff',X+W/2-22,base-T*1.2,44,T*1.2); R(ctx,'#9fc9d6',X+W/2-20,base-T*1.15,40,T*1.15);
  // trolleys
  for(let i=0;i<3;i++){ R(ctx,'#b0b0b0',X+20+i*12,base-16,10,10); R(ctx,'#e1261c',X+20+i*12,base-18,10,3); }
};
// ---------- Kopitiam ----------
ART.kopitiam = (ctx,b,X,base,W,H)=>{
  const top=base-H, rd=T*2.4;
  // clay tile pitched roof
  for(let i=0;i<rd;i+=5){ R(ctx,i%10?'#b94a2e':'#a63d24',X-6,top-rd+i,W+12,5); }
  R(ctx,'#7a2c1a',X-6,top-3,W+12,5);
  R(ctx,'#3a6b4b',X,top+2,W,H-2); // green pillars backdrop
  R(ctx,'#e9e2cd',X+4,top+4,W-8,H-6);
  // red signboard with chinese
  R(ctx,'#b71c1c',X+W*0.15,top+5,W*0.7,22); R(ctx,'#ffcc33',X+W*0.15,top+5,W*0.7,2); R(ctx,'#ffcc33',X+W*0.15,top+25,W*0.7,2);
  label(ctx,'咖啡店  KOPITIAM',X+W/2,top+16,13,'#ffe082','"Microsoft YaHei", "Segoe UI", sans-serif','800');
  // stalls at back
  const stallC=['#ef5350','#42a5f5','#66bb6a','#ffa726','#ab47bc'];
  for(let s=0;s<5;s++){ const sx=X+10+s*(W-20)/5; R(ctx,'#d7ccc8',sx,top+32,(W-20)/5-4,22); R(ctx,stallC[s],sx,top+32,(W-20)/5-4,8); }
  // pillars
  for(let p=0;p<=4;p++) R(ctx,'#2e5d3e',X+p*(W-8)/4,top+4,8,H-4);
  // marble tables & stools
  for(let t=0;t<4;t++){ const tx=X+24+t*(W-48)/3.3, ty=base-28; R(ctx,'rgba(0,0,0,.2)',tx-8,ty+12,20,4); R(ctx,'#f5f5f5',tx-8,ty,18,8); R(ctx,'#9e9e9e',tx,ty+8,3,8);
    R(ctx,'#e53935',tx-14,ty+8,5,6); R(ctx,'#1e88e5',tx+14,ty+8,5,6); }
  // ceiling fan
  const a=TIME*2; R(ctx,'#555',X+W/2-1,top+30,2,4); R(ctx,'#666',X+W/2-12*Math.cos(a),top+34,24*Math.abs(Math.cos(a))+2,2);
};
// ---------- MRT entrance ----------
ART.mrt = (ctx,b,X,base,W,H)=>{
  const top=base-H;
  R(ctx,'#8a9399',X,top+10,W,H-10);
  // glass curved canopy
  ctx.fillStyle='rgba(170,215,230,.85)'; ctx.beginPath(); ctx.moveTo(X-4,top+18); ctx.quadraticCurveTo(X+W/2,top-26,X+W+4,top+18); ctx.lineTo(X+W+4,top+24); ctx.lineTo(X-4,top+24); ctx.fill();
  ctx.strokeStyle='#4e5a60'; ctx.lineWidth=2; for(let i=0;i<=6;i++){ const xx=X-4+i*(W+8)/6; ctx.beginPath(); ctx.moveTo(xx,top+24); ctx.lineTo(xx,top+18-Math.sin(i/6*Math.PI)*30); ctx.stroke(); }
  R(ctx,'#3c464c',X-4,top+22,W+8,5);
  // escalator opening
  R(ctx,'#1d2327',X+W*0.18,top+30,W*0.64,H-30); for(let i=0;i<6;i++) R(ctx,'#4b555b',X+W*0.2,top+34+i*8,W*0.6,2);
  R(ctx,'#c9d3d8',X+W*0.18,top+30,4,H-30); R(ctx,'#c9d3d8',X+W*0.82-4,top+30,4,H-30);
  // MRT logo pillar + name
  R(ctx,'#fff',X+2,top+28,22,22); ctx.fillStyle='#d42e12'; ctx.beginPath(); ctx.moveTo(X+5,top+31); ctx.lineTo(X+21,top+31); ctx.lineTo(X+13,top+39); ctx.fill(); ctx.beginPath(); ctx.moveTo(X+5,top+47); ctx.lineTo(X+21,top+47); ctx.lineTo(X+13,top+39); ctx.fill();
  const lines=Object.entries(LINES).filter(([k,l])=>l.st.includes(b.code));
  R(ctx,'#ffffff',X+W*0.18,top+4,W*0.64,15); label(ctx,STATIONS[b.code].n.toUpperCase(),X+W/2,top+12,9.5,'#222');
  lines.forEach(([k,l],i)=>{ R(ctx,l.c,X+W*0.18+i*15,top-6,14,10); label(ctx,k,X+W*0.18+i*15+7,top-1,7,'#fff'); });
};
// ---------- Dragon playground ----------
ART.dragon = (ctx,b,X,base,W,H)=>{
  R(ctx,'#e6c98f',X,base-b.d*T*0.9,W,b.d*T*0.9); // sandpit
  for(let i=0;i<30;i++) R(ctx,'#d4b378',X+hash(i,1)*W,base-b.d*T*0.9+hash(i,2)*b.d*T*0.8,3,2);
  // body arches
  const mos=(x,y,w,h)=>{ for(let j=0;j<h;j+=4)for(let i=0;i<w;i+=4){ const v=hash(x+i,y+j); R(ctx,v<0.33?'#d9472b':v<0.66?'#f3b33d':'#f7e27a',x+i,y+j,4,4);} };
  for(let s=0;s<3;s++){ const ax=X+W*0.25+s*W*0.2; mos(ax,base-62,24,46); R(ctx,'#c9c3b8',ax+3,base-56,18,40); for(let r=0;r<5;r++) R(ctx,'#e8e8e8',ax+5,base-52+r*8,14,2); }
  // head
  mos(X+6,base-80,46,52); R(ctx,'#2e2e2e',X+14,base-66,6,6); R(ctx,'#fff',X+15,base-65,2,2); R(ctx,'#c0392b',X+4,base-44,18,6);
  for(let i=0;i<4;i++) R(ctx,'#f1c40f',X+18+i*8,base-88,4,10);
  // tail
  mos(X+W-34,base-40,26,26);
};
// ---------- Shophouse row ----------
ART.shophouse = (ctx,b,X,base,W,H)=>{
  const top=base-H*1.25, uw=3*T, n=Math.max(1,Math.round(W/uw)), u=W/n, rd=T*1.5;
  for(let i=0;i<n;i++){
    const ux=X+i*u, c=b.pal[i%b.pal.length], seed=b.x*13+i;
    // roof (terracotta pitched with ridge)
    ctx.fillStyle='#b5532f'; ctx.beginPath(); ctx.moveTo(ux-2,top); ctx.lineTo(ux+3,top-rd); ctx.lineTo(ux+u-3,top-rd); ctx.lineTo(ux+u+2,top); ctx.fill();
    for(let k=4;k<rd;k+=5){ R(ctx,'rgba(0,0,0,.12)',ux+2,top-k,u-4,1.5); }
    R(ctx,'#e6dccb',ux+u-4,top-rd-4,6,rd+6); // party wall
    // facade
    R(ctx,c,ux,top,u,base-top);
    R(ctx,shade(c,0.35),ux,top,u,7); // cornice
    for(let k=0;k<u;k+=8) R(ctx,shade(c,-0.25),ux+k,top+7,4,3);
    // upper floor: 3 louvred windows
    const wy=top+14, wh=H*0.36;
    for(let k=0;k<3;k++){ const wx=ux+10+k*(u-20)/3; const ww=(u-20)/3-6;
      R(ctx,'#fff8e7',wx-2,wy-2,ww+4,wh+4);
      ctx.fillStyle=hash(seed,k)<0.5?'#2e7d5b':'#1d6a8a'; ctx.fillRect(wx,wy,ww,wh);
      for(let l=3;l<wh;l+=4) R(ctx,'rgba(0,0,0,.25)',wx,wy+l,ww,1.3);
      R(ctx,shade(c,-0.2),wx+ww/2-1,wy,2,wh);
      ctx.fillStyle='#fff8e7'; ctx.beginPath(); ctx.arc(wx+ww/2,wy,ww/2,Math.PI,0); ctx.fill();
      ctx.fillStyle=lit(seed+k,0.6)?'#ffd98a':'#6d8e9c'; ctx.beginPath(); ctx.arc(wx+ww/2,wy,ww/2-2,Math.PI,0); ctx.fill(); }
    // pilasters and plaster ornament
    R(ctx,'#fff8e7',ux,top+7,4,base-top-7); R(ctx,shade(c,0.2),ux+u*0.5-2,top+wh+18,4,6);
    for(let k=0;k<6;k++) R(ctx,['#2d98da','#eb3b5a','#20bf6b','#f7b731'][k%4],ux+8+k*((u-16)/6),top+wh+18,(u-16)/6-2,5); // Peranakan tiles
    // five-foot way arcade
    const ay=top+wh+26; R(ctx,shade(c,-0.45),ux+4,ay,u-4,base-ay);
    ctx.fillStyle=shade(c,0.1); ctx.beginPath(); ctx.moveTo(ux+4,ay); ctx.lineTo(ux+u,ay); ctx.lineTo(ux+u,ay+8); ctx.quadraticCurveTo(ux+u/2+2,ay-2,ux+4,ay+8); ctx.fill();
    // shopfront and signboard
    R(ctx,'#2b1d12',ux+12,ay+10,u-24,base-ay-10); R(ctx,lit(seed,0.8)||NIGHT<0.3?'#f4d58d':'#a57d48',ux+14,ay+12,u-28,base-ay-14);
    for(let k=0;k<4;k++) R(ctx,'rgba(80,50,20,.55)',ux+14+k*(u-28)/4,ay+12,2,base-ay-14);
    const names=['福','興','記','祥','發','源','香','茶','金'];
    sign(ctx,names[(seed)%9]+names[(seed*3+1)%9]+'  '+['KOPI','TEA','GOLD','HERBS','TAILOR','BAK KUT','DIM SUM','BOOKS','TOYS'][seed%9],ux+u*0.12,ay-14,u*0.76,11,'#1d1d1d','#f5c542',8);
    // red lanterns
    if(b.name!=='Haji Lane' && b.name!=='Arab Street'){ for(let k=0;k<2;k++){ const lx=ux+u*0.3+k*u*0.4; R(ctx,'#333',lx,ay+1,1,5); ctx.fillStyle='#e53935'; ctx.beginPath(); ctx.ellipse(lx,ay+10,5,6,0,0,7); ctx.fill(); R(ctx,'#f5c542',lx-3,ay+15,6,2); if(NIGHT>0.3){ ctx.fillStyle='rgba(255,90,60,.25)'; ctx.beginPath(); ctx.arc(lx,ay+10,14,0,7); ctx.fill(); } } }
    else { for(let k=0;k<3;k++) R(ctx,['#ff7675','#55efc4','#ffeaa7','#a29bfe'][(i+k)%4],ux+10+k*12,ay+6,8,12); }
  }
  R(ctx,'rgba(0,0,0,.18)',X,base-3,W,3);
};
