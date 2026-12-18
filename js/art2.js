// ===== SINGAPORE : building art (part 2: civic & icons) =====
function colonnade(ctx,x,y,w,h,n,col,shadow){ for(let i=0;i<n;i++){ const cx=x+i*(w/(n-1||1))-4; R(ctx,col,cx,y,8,h); R(ctx,shadow,cx+5,y,3,h); R(ctx,shade(col,0.2),cx-2,y,12,3); R(ctx,shade(col,0.2),cx-2,y+h-3,12,3);} }
function dome(ctx,cx,cy,r,c,hl){ ctx.fillStyle=c; ctx.beginPath(); ctx.arc(cx,cy,r,Math.PI,0); ctx.fill(); ctx.fillStyle=hl; ctx.beginPath(); ctx.ellipse(cx-r*0.35,cy-r*0.55,r*0.18,r*0.3,-0.5,0,7); ctx.fill(); }
function glassTower(ctx,x,base,w,h,c,seed,opts={}){
  R(ctx,c,x,base-h,w,h); const g=ctx.createLinearGradient(x,0,x+w,0); g.addColorStop(0,'rgba(255,255,255,.25)'); g.addColorStop(0.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.18)'); ctx.fillStyle=g; ctx.fillRect(x,base-h,w,h);
  const rows=Math.floor(h/9); for(let r=0;r<rows;r++){ R(ctx,'rgba(20,40,60,.22)',x,base-h+r*9+6,w,2); for(let c2=0;c2<w/8;c2++) if(lit(seed+r*17+c2,0.4)) R(ctx,'#ffe39a',x+c2*8+1,base-h+r*9+1,6,5); }
  for(let c2=8;c2<w;c2+=8) R(ctx,'rgba(255,255,255,.1)',x+c2,base-h,1,h);
}
ART.ion = (ctx,b,X,base,W,H)=>{
  // Orchard Residences tower behind
  glassTower(ctx,X+W*0.55,base-H*0.6,W*0.3,H*2.4,'#5d7a8c',41); R(ctx,'#cfd8dc',X+W*0.55,base-H*3,W*0.3,8);
  // curved podium
  ctx.fillStyle='#9bb7c4'; ctx.beginPath(); ctx.moveTo(X,base); ctx.lineTo(X,base-H*0.75); ctx.quadraticCurveTo(X+W*0.5,base-H*1.25,X+W,base-H*0.75); ctx.lineTo(X+W,base); ctx.fill();
  ctx.save(); ctx.clip(); for(let i=0;i<W;i+=14) R(ctx,'rgba(255,255,255,.18)',X+i,base-H*1.3,2,H*1.3); for(let j=0;j<H*1.3;j+=12) R(ctx,'rgba(40,60,80,.2)',X,base-j,W,1.5); ctx.restore();
  // media wall
  const mw=W*0.5, mx=X+W*0.25, my=base-H*0.82; const hue=(TIME*3)%360;
  const gg=ctx.createLinearGradient(mx,0,mx+mw,0); gg.addColorStop(0,`hsl(${hue},80%,55%)`); gg.addColorStop(1,`hsl(${(hue+90)%360},80%,55%)`); ctx.fillStyle=gg; ctx.fillRect(mx,my,mw,H*0.3);
  label(ctx,'ION orchard',mx+mw/2,my+H*0.15,18,'#fff','Constantia, Georgia, serif','700');
  R(ctx,'#2e3b42',X+W*0.3,base-T*1.4,W*0.4,T*1.4); R(ctx,NIGHT>0.3?'#ffe7a8':'#c5e1ea',X+W*0.32,base-T*1.3,W*0.36,T*1.3);
};
ART.ngeeann = (ctx,b,X,base,W,H)=>{
  const g='#8e3b35', tw=W*0.22;
  [X+W*0.1,X+W*0.68].forEach((tx,i)=>{ R(ctx,g,tx,base-H*1.9,tw,H*1.9); for(let r=0;r<16;r++) R(ctx,'#3d2a2a',tx+6,base-H*1.9+14+r*(H*1.6/16),tw-12,5); R(ctx,shade(g,-0.3),tx+tw-6,base-H*1.9,6,H*1.9); R(ctx,'#c9a24a',tx,base-H*1.9,tw,6); });
  R(ctx,'#a2493f',X,base-H,W,H); R(ctx,shade('#a2493f',0.15),X,base-H,W,10);
  for(let i=0;i<10;i++) R(ctx,'#5a2724',X+12+i*(W-24)/10,base-H+20,(W-24)/10-8,H*0.45);
  sign(ctx,'NGEE ANN CITY',X+W/2-80,base-H+H*0.62,160,18,'#2b2b2b','#e6c36a',12);
  sign(ctx,'TAKASHIMAYA',X+W*0.2,base-34,90,14,'#fff','#8e1b1b',10);
  R(ctx,'#3b2d2b',X+W*0.45,base-T*1.3,W*0.2,T*1.3);
};
ART.bugisj = (ctx,b,X,base,W,H)=>{
  // InterContinental tower behind + conserved shophouses under a glass-roofed street
  glassTower(ctx,X+W*0.62,base-H,W*0.3,H*2.2,'#a99a86',211); R(ctx,'#8f816d',X+W*0.62,base-H*3.2-6,W*0.3,8);
  ART.shophouse(ctx,{x:b.x,name:'Bugis',pal:['#f6e0b5','#eea990','#aa6f73','#a39193','#66545e']},X,base,W,H*0.8);
  ctx.fillStyle='rgba(190,225,240,.55)'; ctx.beginPath(); ctx.moveTo(X-6,base-H*1.05); ctx.lineTo(X+W/2,base-H*1.6); ctx.lineTo(X+W+6,base-H*1.05); ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=1; for(let i=0;i<=10;i++){ ctx.beginPath(); ctx.moveTo(X+i*W/10,base-H*1.05); ctx.lineTo(X+W/2,base-H*1.6); ctx.stroke(); }
  sign(ctx,'BUGIS JUNCTION',X+W/2-60,base-H*1.05-4,120,14,'#c0392b','#fff',10);
};
ART.cathedral = (ctx,b,X,base,W,H)=>{
  const top=base-H; ctx.fillStyle='#6f7d86'; ctx.beginPath(); ctx.moveTo(X-4,top+8); ctx.lineTo(X+W*0.15,top-T*1.6); ctx.lineTo(X+W*0.85,top-T*1.6); ctx.lineTo(X+W+4,top+8); ctx.fill();
  R(ctx,'#f4f2ec',X,top+6,W,H-6);
  for(let i=0;i<5;i++){ const wx=X+18+i*(W-36)/4.4; ctx.fillStyle=lit(i+3,0.9)?'#ffd27a':'#6a7f9a'; ctx.beginPath(); ctx.moveTo(wx,top+H*0.75); ctx.lineTo(wx,top+H*0.35); ctx.lineTo(wx+6,top+H*0.22); ctx.lineTo(wx+12,top+H*0.35); ctx.lineTo(wx+12,top+H*0.75); ctx.fill(); R(ctx,'#e0ddd4',wx+12,top+10,4,H-10); }
  // spire
  const sx=X+W/2-14; R(ctx,'#f4f2ec',sx,top-H*0.9,28,H*0.9+10); ctx.fillStyle='#f4f2ec'; ctx.beginPath(); ctx.moveTo(sx-2,top-H*0.9); ctx.lineTo(sx+14,top-H*2.1); ctx.lineTo(sx+30,top-H*0.9); ctx.fill();
  R(ctx,'#c9c5bb',sx+20,top-H*0.9,8,H*0.9); R(ctx,'#5a6a8a',sx+9,top-H*0.6,10,22); R(ctx,'#5a3d2b',X+W/2-9,base-30,18,30);
};
ART.raffles = (ctx,b,X,base,W,H)=>{
  const top=base-H; // red hipped roof
  ctx.fillStyle='#b54a32'; ctx.beginPath(); ctx.moveTo(X-8,top+6); ctx.lineTo(X+22,top-T*1.8); ctx.lineTo(X+W-22,top-T*1.8); ctx.lineTo(X+W+8,top+6); ctx.fill();
  for(let i=0;i<T*1.8;i+=5) R(ctx,'rgba(0,0,0,.1)',X+10,top-i,W-20,1.4);
  R(ctx,'#fbfaf5',X,top+4,W,H-4);
  for(let f=0;f<2;f++){ const fy=top+10+f*(H*0.45); for(let i=0;i<14;i++){ const ax=X+10+i*(W-20)/14; ctx.fillStyle=lit(i+f*20+b.x,0.7)?'#ffdd99':'#6d5844'; ctx.beginPath(); ctx.moveTo(ax+3,fy+H*0.35); ctx.lineTo(ax+3,fy+8); ctx.arc(ax+(W-20)/28,fy+8,(W-20)/28-3,Math.PI,0); ctx.lineTo(ax+(W-20)/14-3,fy+H*0.35); ctx.fill(); } R(ctx,'#e8e2d2',X,fy+H*0.36,W,4); }
  // central portico w pediment
  const px=X+W*0.38, pw=W*0.24; ctx.fillStyle='#fbfaf5'; ctx.beginPath(); ctx.moveTo(px-6,top+6); ctx.lineTo(px+pw/2,top-T*1.1); ctx.lineTo(px+pw+6,top+6); ctx.fill();
  label(ctx,'RAFFLES HOTEL',px+pw/2,top-6,9,'#1c3b2c','Constantia, Georgia, serif');
  R(ctx,'#ece6d6',px,top+6,pw,H-6); colonnade(ctx,px+8,top+H*0.5,pw-16,H*0.5,4,'#ffffff','#d9d3c3');
  R(ctx,'#0f3d2a',px+pw/2-10,base-28,20,28);
};
ART.chijmes = (ctx,b,X,base,W,H)=>{
  const top=base-H; R(ctx,'#5d6d7a',X,top-12,W,14); R(ctx,'#f5f3ea',X,top,W,H);
  for(let i=0;i<8;i++){ const wx=X+10+i*(W-20)/8; ctx.fillStyle='#3e5878'; ctx.beginPath(); ctx.moveTo(wx,top+H*0.85); ctx.lineTo(wx,top+H*0.3); ctx.lineTo(wx+7,top+H*0.15); ctx.lineTo(wx+14,top+H*0.3); ctx.lineTo(wx+14,top+H*0.85); ctx.fill();
    ctx.fillStyle=['#e74c3c','#3498db','#f1c40f'][i%3]; ctx.globalAlpha=0.5; ctx.fillRect(wx+3,top+H*0.35,8,10); ctx.globalAlpha=1; }
  const sx=X+W*0.72; R(ctx,'#f5f3ea',sx,top-H*1.2,20,H*1.2); ctx.fillStyle='#f5f3ea'; ctx.beginPath(); ctx.moveTo(sx-3,top-H*1.2); ctx.lineTo(sx+10,top-H*1.9); ctx.lineTo(sx+23,top-H*1.2); ctx.fill(); R(ctx,'#cdbb8a',sx+5,top-H, 10,10);
};
ART.gallery = (ctx,b,X,base,W,H)=>{
  const top=base-H, half=W*0.52;
  // Supreme Court (left) with dome
  R(ctx,'#e4dccb',X,top,half,H); dome(ctx,X+half/2,top-14,T*1.4,'#7f9a8f','rgba(255,255,255,.3)'); R(ctx,'#e4dccb',X+half/2-T*1.5,top-16,T*3,16);
  colonnade(ctx,X+16,top+H*0.25,half-32,H*0.75,8,'#f4efe3','#cfc6b2');
  // City Hall (right) with Corinthian colonnade
  R(ctx,'#ece6d8',X+half,top+6,W-half,H-6); R(ctx,'#d8cfbe',X+half,top+6,W-half,10);
  colonnade(ctx,X+half+14,top+H*0.22,W-half-28,H*0.7,14,'#f8f4ea','#d4cbb8');
  // gold veil canopy on the roof
  ctx.fillStyle='rgba(212,170,80,.9)'; ctx.beginPath(); ctx.moveTo(X+half-30,top-4); ctx.lineTo(X+half+60,top-T*1.2); ctx.lineTo(X+W-20,top-T*1.1); ctx.lineTo(X+W-40,top); ctx.fill();
  ctx.strokeStyle='rgba(120,90,30,.6)'; ctx.lineWidth=1; for(let i=0;i<12;i++){ ctx.beginPath(); ctx.moveTo(X+half-20+i*14,top-2); ctx.lineTo(X+half+50+i*12,top-T*1.15); ctx.stroke(); }
  sign(ctx,'NATIONAL GALLERY SINGAPORE',X+half+20,base-22,W-half-40,14,'#1b1b1b','#e8c77a',9);
  R(ctx,'#3d3a33',X+half/2-12,base-30,24,30);
};
ART.police = (ctx,b,X,base,W,H)=>{
  const top=base-H, cols=['#e74c3c','#e67e22','#f1c40f','#27ae60','#2980b9','#8e44ad'];
  R(ctx,'#7d8a8f',X,top-10,W,12); R(ctx,'#f3efe6',X,top,W,H);
  for(let r=0;r<4;r++) for(let c=0;c<22;c++){ const wx=X+8+c*(W-16)/22, wy=top+8+r*(H-30)/4; R(ctx,'#e0dbcf',wx-1,wy-1,(W-16)/22-1,(H-30)/4-3); R(ctx,cols[(c+r)%6],wx,wy,(W-16)/22-4,(H-30)/4-6); R(ctx,'rgba(255,255,255,.3)',wx,wy,2,(H-30)/4-6); }
  R(ctx,'#cfc7b6',X,base-22,W,22); for(let i=0;i<12;i++) R(ctx,'#a49b88',X+6+i*(W-12)/12,base-20,(W-12)/12-6,20);
};
ART.clarke = (ctx,b,X,base,W,H)=>{
  ART.shophouse(ctx,b,X,base,W,H);
  ctx.fillStyle='rgba(200,230,255,.45)'; ctx.beginPath(); ctx.moveTo(X-6,base-H*1.3); ctx.quadraticCurveTo(X+W/2,base-H*2.2,X+W+6,base-H*1.3); ctx.lineTo(X+W+6,base-H*1.2); ctx.lineTo(X-6,base-H*1.2); ctx.fill();
};
ART.mosque = (ctx,b,X,base,W,H)=>{
  const top=base-H*0.55;
  R(ctx,'#e8d6a8',X,top,W,base-top); for(let i=0;i<9;i++){ const ax=X+10+i*(W-20)/9; ctx.fillStyle='#6b4f2b'; ctx.beginPath(); ctx.moveTo(ax,base-4); ctx.lineTo(ax,top+24); ctx.arc(ax+(W-20)/18,top+24,(W-20)/18-2,Math.PI,0); ctx.lineTo(ax+(W-20)/9-4,base-4); ctx.fill(); }
  for(let i=0;i<W;i+=10){ R(ctx,'#e8d6a8',X+i,top-8,6,8); }
  // drum with bottle-end band
  const cx=X+W/2, dr=W*0.24; R(ctx,'#e3cf9c',cx-dr,top-34,dr*2,34); for(let i=0;i<dr*2;i+=5) R(ctx,'#3a3022',cx-dr+i,top-26,3,10);
  // golden onion dome
  ctx.fillStyle='#d9a521'; ctx.beginPath(); ctx.moveTo(cx-dr,top-34); ctx.bezierCurveTo(cx-dr*1.15,top-34-dr*1.4,cx-8,top-34-dr*1.6,cx,top-34-dr*2); ctx.bezierCurveTo(cx+8,top-34-dr*1.6,cx+dr*1.15,top-34-dr*1.4,cx+dr,top-34); ctx.fill();
  ctx.fillStyle='rgba(255,240,170,.5)'; ctx.beginPath(); ctx.ellipse(cx-dr*0.4,top-34-dr*0.8,dr*0.15,dr*0.4,-0.3,0,7); ctx.fill();
  R(ctx,'#d9a521',cx-1,top-34-dr*2-14,2,14); ctx.fillStyle='#d9a521'; ctx.beginPath(); ctx.arc(cx+2,top-34-dr*2-16,5,0.6,5.6); ctx.fill();
  // minarets
  [X+6,X+W-22].forEach(mx=>{ R(ctx,'#ece0bd',mx,top-H*0.7,16,H*0.7+(base-top)); R(ctx,'#cbb98d',mx+11,top-H*0.7,5,H*0.7); R(ctx,'#e8d6a8',mx-3,top-H*0.7,22,6);
    ctx.fillStyle='#d9a521'; ctx.beginPath(); ctx.moveTo(mx-1,top-H*0.7); ctx.quadraticCurveTo(mx+8,top-H*0.7-30,mx+8,top-H*0.7-30); ctx.quadraticCurveTo(mx+8,top-H*0.7-30,mx+17,top-H*0.7); ctx.fill(); });
};
ART.esplanade = (ctx,b,X,base,W,H)=>{
  R(ctx,'#5f6f78',X,base-T,W,T); grid(ctx,X+4,base-T+4,W-8,T-8,12,1,'#a7c4cf',91,0.8);
  const durian=(cx,cy,rx,ry)=>{ ctx.save(); ctx.fillStyle='#9aa3a6'; ctx.beginPath(); ctx.ellipse(cx,cy,rx,ry,0,Math.PI,0); ctx.fill(); ctx.clip();
    for(let j=0;j<ry;j+=9) for(let i=-rx;i<rx;i+=9){ const ox=(j/9)%2?4.5:0; ctx.fillStyle=NIGHT>0.3?'rgba(255,210,140,.7)':'#c3cacb'; ctx.beginPath(); ctx.moveTo(cx+i+ox,cy-j); ctx.lineTo(cx+i+ox+4,cy-j-8); ctx.lineTo(cx+i+ox+8,cy-j); ctx.fill(); }
    ctx.restore(); };
  durian(X+W*0.3,base-T+2,W*0.27,H*1.25); durian(X+W*0.74,base-T+2,W*0.22,H*0.95);
};
ART.flyer = (ctx,b,X,base,W,H)=>{
  R(ctx,'#d8dfe2',X-T,base-T*1.6,W+2*T,T*1.6); grid(ctx,X-T+4,base-T*1.5,W+2*T-8,T*1.2,10,1,'#7fb2c6',55,0.8);
  const r=H*0.45, cx=X+W/2, cy=base-T*1.6-r-T*1.5;
  ctx.strokeStyle='#c7ced2'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(cx-r*0.55,base-T*1.6); ctx.lineTo(cx,cy); ctx.lineTo(cx+r*0.55,base-T*1.6); ctx.stroke();
  ctx.lineWidth=4; ctx.strokeStyle='#e4e9eb'; ctx.beginPath(); ctx.arc(cx,cy,r,0,7); ctx.stroke(); ctx.lineWidth=2; ctx.beginPath(); ctx.arc(cx,cy,r-8,0,7); ctx.stroke();
  const rot=TIME/30*Math.PI*2/60*4; ctx.lineWidth=0.8; ctx.strokeStyle='rgba(200,210,215,.8)';
  for(let i=0;i<28;i++){ const a=rot+i/28*Math.PI*2; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r); ctx.stroke(); }
  for(let i=0;i<28;i++){ const a=rot+i/28*Math.PI*2, px=cx+Math.cos(a)*(r+8), py=cy+Math.sin(a)*(r+8); ctx.fillStyle=NIGHT>0.3?'#bfe6ff':'#9ec9db'; ctx.beginPath(); ctx.ellipse(px,py,7,4.5,0,0,7); ctx.fill(); ctx.strokeStyle='#eee'; ctx.lineWidth=1; ctx.stroke(); }
  ctx.fillStyle='#b0b8bc'; ctx.beginPath(); ctx.arc(cx,cy,7,0,7); ctx.fill();
  if(NIGHT>0.3){ ctx.strokeStyle=`hsla(${(TIME*4)%360},90%,65%,.6)`; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(cx,cy,r,0,7); ctx.stroke(); }
};
ART.buddha = (ctx,b,X,base,W,H)=>{
  const tiers=4; let y=base; const red='#9e1b1b';
  R(ctx,'#d9c8a0',X,base-12,W,12); for(let i=0;i<W;i+=12) R(ctx,'#b59a65',X+i,base-12,8,12);
  for(let t=0;t<tiers;t++){ const inset=t*W*0.1, w=W-inset*2, x=X+inset, h=H/tiers*0.6;
    y-=h; R(ctx,red,x+6,y,w-12,h); for(let i=0;i<6;i++) R(ctx,lit(t*9+i+b.x,0.9)?'#ffcf73':'#3f0d0d',x+14+i*(w-28)/6,y+5,(w-28)/6-6,h-10);
    R(ctx,'#c9a227',x+6,y+h-4,w-12,3);
    // upturned eave roof
    const rh=H/tiers*0.4; y-=rh; ctx.fillStyle='#3a3530'; ctx.beginPath(); ctx.moveTo(x-12,y+rh+2); ctx.quadraticCurveTo(x+4,y+rh-4,x+16,y); ctx.lineTo(x+w-16,y); ctx.quadraticCurveTo(x+w-4,y+rh-4,x+w+12,y+rh+2); ctx.fill();
    R(ctx,'#c9a227',x-12,y+rh,w+24,2); R(ctx,'#c9a227',x+16,y,w-32,2);
  }
  R(ctx,'#c9a227',X+W/2-3,y-16,6,16); ctx.fillStyle='#e0b83a'; ctx.beginPath(); ctx.arc(X+W/2,y-18,5,0,7); ctx.fill();
};
ART.mariamman = (ctx,b,X,base,W,H)=>{
  // compound wall with cows
  R(ctx,'#f2ede1',X,base-T*1.3,W,T*1.3); for(let i=0;i<5;i++){ R(ctx,'#e6dfcf',X+6+i*W/5,base-T*1.3-8,18,8); R(ctx,'#fff',X+8+i*W/5,base-T*1.3-14,10,8); }
  // gopuram
  const gw=W*0.55, gx=X+(W-gw)/2, tiers=6; let y=base-T*1.3;
  R(ctx,'#cbb89a',gx,y-T,gw,T); R(ctx,'#4a2d1f',gx+gw/2-10,y-T+4,20,T-4);
  y-=T; const cols=['#e74c3c','#27ae60','#3498db','#f39c12','#9b59b6','#1abc9c','#ecf0f1','#f1c40f'];
  for(let t=0;t<tiers;t++){ const w=gw*(1-t*0.12), x=gx+(gw-w)/2, h=(H-T*2.3)/tiers;
    R(ctx,'#e7dcc5',x,y-h,w,h); R(ctx,'#b8432f',x,y-3,w,3);
    for(let i=0;i<Math.floor(w/9);i++){ const fx=x+3+i*9; R(ctx,cols[(i+t*3)%8],fx,y-h+3,6,h-8); R(ctx,'#f3d2b5',fx+1,y-h+3,4,3); }
    y-=h; }
  ctx.fillStyle='#e7dcc5'; ctx.beginPath(); ctx.ellipse(gx+gw/2,y,gw*0.3,10,0,Math.PI,0); ctx.fill();
  for(let i=0;i<5;i++) R(ctx,'#d4a017',gx+gw*0.25+i*gw*0.12,y-20,3,12);
};
ART.pinnacle = (ctx,b,X,base,W,H)=>{
  const n=7, tw=W/n-8;
  for(let i=0;i<n;i++){ const tx=X+4+i*(W/n), th=H*(i%2?0.97:1), off=(i%3)*4;
    R(ctx,'#cfd2d0',tx,base-th-off,tw,th+off); R(ctx,'#a9adab',tx+tw-6,base-th-off,6,th+off);
    for(let r=0;r<th/8;r++){ R(ctx,'#3f4a52',tx+3,base-th-off+4+r*8,tw-10,3); if(lit(i*101+r,0.4)) R(ctx,'#ffd98a',tx+4+((r*7)%Math.max(1,tw-16)),base-th-off+4+r*8,6,3); } }
  [0.5,0.98].forEach(l=>{ const sy=base-H*l; R(ctx,'#e9ebe9',X,sy-6,W,8); R(ctx,'#2e7d32',X,sy-9,W,3); });
};
ART.maxwell = (ctx,b,X,base,W,H)=>{
  const top=base-H; ctx.fillStyle='#8c3b2a'; ctx.beginPath(); ctx.moveTo(X-8,top+8); ctx.lineTo(X+10,top-T*1.4); ctx.lineTo(X+W-10,top-T*1.4); ctx.lineTo(X+W+8,top+8); ctx.fill();
  R(ctx,'#6d2a1d',X+W*0.2,top-T*1.4-10,W*0.6,12); // raised ventilation roof
  R(ctx,'#e8e1d2',X,top+6,W,H-6); sign(ctx,'MAXWELL FOOD CENTRE',X+W/2-90,top+8,180,16,'#2a4d8f','#fff',11);
  const sc=['#e53935','#fb8c00','#43a047','#1e88e5','#8e24aa','#00897b','#f4511e'];
  for(let s=0;s<7;s++){ const sx=X+8+s*(W-16)/7; R(ctx,'#cfc8b8',sx,top+30,(W-16)/7-4,H-36); R(ctx,sc[s],sx,top+30,(W-16)/7-4,10); R(ctx,'#fff',sx+3,top+44,(W-16)/7-10,6); R(ctx,'#5d4037',sx+2,base-14,(W-16)/7-8,10); }
  for(let p=0;p<=7;p++) R(ctx,'#5c5c5c',X+p*(W-6)/7,top+6,6,H-6);
};
ART.fullerton = (ctx,b,X,base,W,H)=>{
  const top=base-H; R(ctx,'#cfc5ad',X,top-12,W,14); R(ctx,'#e8dfca',X,top,W,H);
  colonnade(ctx,X+14,top+H*0.2,W-28,H*0.62,18,'#f3ecdb','#c8bd9f');
  R(ctx,'#d5caaf',X,top+H*0.15,W,8); R(ctx,'#d5caaf',X,base-H*0.18,W,H*0.18);
  R(ctx,'#e8dfca',X+W/2-30,top-36,60,26); R(ctx,'#8a8a8a',X+W/2-1,top-70,2,36); R(ctx,'#e53935',X+W/2+1,top-70,16,6); R(ctx,'#fff',X+W/2+1,top-64,16,5);
  label(ctx,'THE FULLERTON',X+W/2,top+H*0.1,10,'#6b5f45','Constantia, Georgia, serif');
  if(NIGHT>0.3){ ctx.fillStyle='rgba(255,210,120,.18)'; ctx.fillRect(X,top-12,W,H+12); }
};
ART.tower = (ctx,b,X,base,W,H)=>{
  R(ctx,'#4a5a63',X-4,base-T,W+8,T); grid(ctx,X,base-T+4,W,T-8,6,1,'#9cc4d2',b.x,0.8);
  glassTower(ctx,X,base-T,W,H-T,b.c,b.x*7);
  if(b.style==='uob'){ R(ctx,shade(b.c,-0.2),X+W*0.1,base-H-24,W*0.8,24); R(ctx,shade(b.c,0.1),X+W*0.25,base-H-46,W*0.5,22); R(ctx,'#2e4b5e',X+W*0.4,base-H-62,W*0.2,16); }
  if(b.style==='orp'){ R(ctx,shade(b.c,-0.25),X+W*0.15,base-H-30,W*0.7,30); R(ctx,'#c9d6dd',X+W*0.47,base-H-70,3,40); }
  if(b.style==='rep'){ ctx.fillStyle=shade(b.c,-0.1); ctx.beginPath(); ctx.moveTo(X,base-H); ctx.lineTo(X+W*0.5,base-H-40); ctx.lineTo(X+W,base-H); ctx.fill(); }
  if(NIGHT>0.3){ R(ctx,'#ff2d2d',X+W/2-2,base-H-72+((TIME|0)%2),4,4); }
  sign(ctx,b.name.toUpperCase(),X+2,base-T-14,W-4,11,'#22313a','#e5eef2',7);
};
ART.laupasat = (ctx,b,X,base,W,H)=>{
  const cx=X+W/2, top=base-H;
  // octagon roof
  ctx.fillStyle='#7d8c94'; ctx.beginPath(); ctx.moveTo(X,top+6); ctx.lineTo(X+W*0.2,top-T*1.4); ctx.lineTo(X+W*0.8,top-T*1.4); ctx.lineTo(X+W,top+6); ctx.fill();
  ctx.fillStyle='#93a3ab'; ctx.beginPath(); ctx.moveTo(X+W*0.2,top-T*1.4); ctx.lineTo(cx,top-T*2.4); ctx.lineTo(X+W*0.8,top-T*1.4); ctx.fill();
  R(ctx,'#e7e1d3',X+4,top+6,W-8,H-6);
  // cast-iron filigree arches
  for(let i=0;i<8;i++){ const ax=X+8+i*(W-16)/8, aw=(W-16)/8-4; R(ctx,'#3a6b78',ax,top+12,aw,H-12); ctx.fillStyle='#f0ead9'; ctx.beginPath(); ctx.arc(ax+aw/2,top+20,aw/2-2,Math.PI,0); ctx.fill();
    for(let k=0;k<3;k++) R(ctx,'#3a6b78',ax+aw/2-1,top+12+k*6,2,4); R(ctx,NIGHT>0.3?'#ffd98a':'#cdbfa0',ax+3,top+28,aw-6,H-34); }
  // clock tower
  R(ctx,'#e7e1d3',cx-16,top-T*3.8,32,T*1.6); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(cx,top-T*3,10,0,7); ctx.fill(); ctx.strokeStyle='#333'; ctx.lineWidth=1.5;
  const hr=(TIME/60)%12/12*Math.PI*2, mn=(TIME%60)/60*Math.PI*2; ctx.beginPath(); ctx.moveTo(cx,top-T*3); ctx.lineTo(cx+Math.sin(hr)*5,top-T*3-Math.cos(hr)*5); ctx.moveTo(cx,top-T*3); ctx.lineTo(cx+Math.sin(mn)*8,top-T*3-Math.cos(mn)*8); ctx.stroke();
  ctx.fillStyle='#7d8c94'; ctx.beginPath(); ctx.moveTo(cx-20,top-T*3.8); ctx.lineTo(cx,top-T*4.6); ctx.lineTo(cx+20,top-T*3.8); ctx.fill();
  sign(ctx,'LAU PA SAT · 老巴刹',cx-60,base-20,120,13,'#3a6b78','#fff',9);
};
ART.mbfc = (ctx,b,X,base,W,H)=>{
  [[0,0.95,'#5c7f93'],[0.36,1,'#6c90a3'],[0.7,0.78,'#5f8296']].forEach(([o,h,c],i)=>glassTower(ctx,X+W*o,base-T*1.4,W*0.3,H*h-T*1.4,c,300+i*50));
  R(ctx,'#3e4f58',X,base-T*1.4,W,T*1.4); grid(ctx,X+4,base-T*1.3,W-8,T*1.1,10,1,'#a6cbd8',77,0.8);
  sign(ctx,'MARINA BAY FINANCIAL CENTRE',X+W/2-80,base-T*1.4-16,160,12,'#1e2a30','#d8e6ec',8);
};
ART.merlion = (ctx,b,X,base,W,H)=>{
  R(ctx,'#c2bba9',X-4,base-18,W+8,18); R(ctx,'#ddd6c4',X-4,base-18,W+8,4);
  const cx=X+W/2;
  ctx.fillStyle='#f1efe9'; ctx.beginPath(); ctx.moveTo(cx-14,base-18); ctx.quadraticCurveTo(cx-22,base-60,cx-6,base-90); ctx.lineTo(cx+12,base-92); ctx.quadraticCurveTo(cx+24,base-60,cx+16,base-18); ctx.fill();
  for(let i=0;i<6;i++){ ctx.strokeStyle='rgba(150,150,140,.5)'; ctx.beginPath(); ctx.arc(cx+(i%2)*6-3,base-26-i*9,5,0,Math.PI); ctx.stroke(); }
  // head & mane
  ctx.fillStyle='#ebe7dd'; ctx.beginPath(); ctx.arc(cx+2,base-100,18,0,7); ctx.fill(); for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; ctx.beginPath(); ctx.arc(cx+2+Math.cos(a)*17,base-100+Math.sin(a)*17,6,0,7); ctx.fill(); }
  R(ctx,'#333',cx+8,base-106,3,3); R(ctx,'#b7b1a3',cx+12,base-96,8,4);
  // water jet into the bay (east)
  ctx.strokeStyle='rgba(200,235,255,.85)'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(cx+18,base-94); ctx.quadraticCurveTo(cx+70,base-110,cx+110,base-10); ctx.stroke();
  for(let i=0;i<6;i++){ const t=((TIME*8+i*17)%100)/100; R(ctx,'rgba(255,255,255,.8)',cx+18+t*92,base-94+(t*t*84)-t*20,3,3); }
};
ART.artscience = (ctx,b,X,base,W,H)=>{
  const cx=X+W/2; R(ctx,'#bfc6c8',cx-10,base-20,20,20);
  for(let i=0;i<10;i++){ const a=Math.PI*(0.1+i*0.08); ctx.fillStyle=i%2?'#f3f4f2':'#e1e4e2'; ctx.beginPath(); ctx.moveTo(cx,base-18); ctx.quadraticCurveTo(cx+Math.cos(a)*-70,base-30-Math.sin(a)*60,cx-Math.cos(a)*80,base-28-Math.sin(a)*110); ctx.quadraticCurveTo(cx+Math.cos(a)*-40,base-30-Math.sin(a)*40,cx,base-18); ctx.fill(); }
};
ART.mbs = (ctx,b,X,base,W,H)=>{
  const tw=W*0.22, gap=(W-tw*3)/2;
  R(ctx,'#cfd5d6',X-T,base-T*1.4,W+T*2,T*1.4); grid(ctx,X-T+6,base-T*1.3,W+T*2-12,T*1.1,16,1,'#93bccb',13,0.9);
  sign(ctx,'MARINA BAY SANDS',X+W/2-70,base-T*1.4-14,140,12,'#1d2b33','#e5d29a',9);
  for(let t=0;t<3;t++){ const tx=X+t*(tw+gap);
    // two leaning legs per tower
    R(ctx,'#d9dfe0',tx,base-H,tw*0.48,H-T*1.4); ctx.fillStyle='#c4ccce'; ctx.beginPath(); ctx.moveTo(tx+tw*0.52,base-T*1.4); ctx.lineTo(tx+tw*0.62,base-H*0.45); ctx.lineTo(tx+tw,base-H); ctx.lineTo(tx+tw,base-T*1.4); ctx.fill();
    ctx.fillStyle='#e3e8e9'; ctx.fillRect(tx+tw*0.52,base-H,tw*0.48,H*0.55);
    for(let r=0;r<(H-T*1.4)/7;r++){ const ry=base-H+6+r*7; R(ctx,'rgba(60,90,110,.45)',tx+2,ry,tw*0.44,2.4); if(ry<base-H*0.45) R(ctx,'rgba(60,90,110,.45)',tx+tw*0.54,ry,tw*0.44,2.4);
      if(lit(t*500+r,0.45)) R(ctx,'#ffe1a0',tx+2+(r*13)%Math.max(1,tw*0.4),ry,6,2.4); }
  }
  // SkyPark ship
  const sy=base-H-18; ctx.fillStyle='#e9eef0'; ctx.beginPath(); ctx.moveTo(X-10,sy+4); ctx.lineTo(X+W+T*2.2,sy-2); ctx.lineTo(X+W+T*2.5,sy+8); ctx.lineTo(X+W+T*1.6,sy+20); ctx.lineTo(X-6,sy+20); ctx.fill();
  R(ctx,'#4fb3d9',X+W*0.62,sy+2,W*0.36,4); for(let i=0;i<12;i++) R(ctx,'#2e7d32',X+i*W/12,sy-2,6,6);
  if(NIGHT>0.5){ ctx.strokeStyle='rgba(120,255,140,.25)'; ctx.lineWidth=2; for(let i=0;i<4;i++){ const a=TIME/20+i; ctx.beginPath(); ctx.moveTo(X+W*0.5,sy); ctx.lineTo(X+W*0.5+Math.cos(a)*400,sy-300+Math.sin(a)*100); ctx.stroke(); } }
};
ART.domes = (ctx,b,X,base,W,H)=>{
  const shell=(cx,rx,ry)=>{ ctx.fillStyle='rgba(180,220,230,.7)'; ctx.beginPath(); ctx.ellipse(cx,base,rx,ry,0,Math.PI,0); ctx.fill(); ctx.strokeStyle='#e6eef0'; ctx.lineWidth=1.2;
    for(let i=1;i<8;i++){ ctx.beginPath(); ctx.ellipse(cx,base,rx*i/8,ry,0,Math.PI,0); ctx.stroke(); } for(let j=1;j<4;j++){ ctx.beginPath(); ctx.ellipse(cx,base,rx,ry*j/4,0,Math.PI,0); ctx.stroke(); }
    ctx.fillStyle='rgba(60,150,80,.5)'; ctx.beginPath(); ctx.ellipse(cx,base,rx*0.7,ry*0.35,0,Math.PI,0); ctx.fill(); };
  shell(X+W*0.32,W*0.32,H*1.6); shell(X+W*0.78,W*0.22,H*1.9);
  ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(X+W*0.78,base-H*1.5); ctx.lineTo(X+W*0.78,base-10); ctx.stroke(); // waterfall
};
ART.gardenhq = (ctx,b,X,base,W,H)=>{
  R(ctx,'#2e7d32',X-6,base-H-10,W+12,12); R(ctx,'#e6ece6',X,base-H,W,H); grid(ctx,X+6,base-H+6,W-12,H-12,8,1,'#93c5c9',61,0.8);
  sign(ctx,'GARDENS BY THE BAY',X+W/2-56,base-H-26,112,13,'#2e7d32','#fff',8);
};
// ---------- props ----------
function drawProp(ctx,p){
  const x=p.x*T+T/2, y=(p.y+1)*T;
  if(p.t==='rain'){ const s=p.s; R(ctx,'rgba(0,0,0,.18)',x-26*s,y-6,58*s,10); R(ctx,'#5d4632',x-3,y-30*s,7,30*s); ctx.fillStyle='#2f6b33'; ctx.beginPath(); ctx.ellipse(x,y-40*s,34*s,20*s,0,0,7); ctx.fill(); ctx.fillStyle='#3f8a40'; ctx.beginPath(); ctx.ellipse(x-8*s,y-46*s,24*s,13*s,0,0,7); ctx.fill(); ctx.fillStyle='#57a952'; ctx.beginPath(); ctx.ellipse(x-12*s,y-50*s,12*s,6*s,0,0,7); ctx.fill(); }
  else if(p.t==='palm'){ R(ctx,'rgba(0,0,0,.18)',x-12,y-5,26,7); ctx.strokeStyle='#8a6a48'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(x,y-2); ctx.quadraticCurveTo(x+6,y-30,x+2,y-58); ctx.stroke();
    ctx.strokeStyle='#2f8f3a'; ctx.lineWidth=4; for(let i=0;i<7;i++){ const a=i/7*Math.PI*2+Math.sin(TIME/20)*0.05; ctx.beginPath(); ctx.moveTo(x+2,y-58); ctx.quadraticCurveTo(x+2+Math.cos(a)*16,y-68+Math.sin(a)*4,x+2+Math.cos(a)*26,y-52+Math.sin(a)*8); ctx.stroke(); } }
  else if(p.t==='lamp'){ R(ctx,'#4a5257',x-1.5,y-44,3,40); R(ctx,'#4a5257',x-1.5,y-44,12,3); R(ctx,'#ddd',x+6,y-42,7,3); R(ctx,'#3a4246',x-3,y-6,6,4);
    if(NIGHT>0.3){ const g=ctx.createRadialGradient(x+9,y-30,2,x+9,y-10,60); g.addColorStop(0,`rgba(255,220,150,${0.45*NIGHT})`); g.addColorStop(1,'rgba(255,220,150,0)'); ctx.fillStyle=g; ctx.fillRect(x-60,y-80,140,110); } }
  else if(p.t==='busstop'){ R(ctx,'rgba(0,0,0,.2)',x-16,y-4,64,6); R(ctx,'#6f7a7f',x-14,y-36,3,34); R(ctx,'#6f7a7f',x+40,y-36,3,34); R(ctx,'#2e8b57',x-18,y-40,64,6); R(ctx,'#bcd',x-12,y-32,50,20); R(ctx,'#8d6e63',x-10,y-12,48,4);
    R(ctx,'#fff',x+44,y-50,12,10); R(ctx,'#2e8b57',x+44,y-50,12,3); }
  else if(p.t==='supertree'){ const s=p.s, h=150*s; R(ctx,'rgba(0,0,0,.2)',x-20,y-6,42,9);
    ctx.fillStyle=`hsl(${p.hue},45%,${30+NIGHT*15}%)`; ctx.beginPath(); ctx.moveTo(x-10,y); ctx.lineTo(x-4,y-h*0.55); ctx.lineTo(x-42*s,y-h); ctx.lineTo(x+42*s,y-h); ctx.lineTo(x+4,y-h*0.55); ctx.lineTo(x+10,y); ctx.fill();
    ctx.strokeStyle='rgba(40,120,50,.8)'; ctx.lineWidth=2; for(let i=0;i<12;i++){ const yy=y-i*h/12; ctx.beginPath(); ctx.moveTo(x-6-(i>6?(i-6)*6*s:0),yy); ctx.lineTo(x+6+(i>6?(i-6)*6*s:0),yy-6); ctx.stroke(); }
    ctx.fillStyle=`hsl(${p.hue},55%,${40+NIGHT*25}%)`; ctx.beginPath(); ctx.ellipse(x,y-h,44*s,10*s,0,0,7); ctx.fill();
    if(NIGHT>0.4){ const show=(TIME>=1185&&TIME<1200)||(TIME>=1245&&TIME<1260); for(let i=0;i<14;i++){ const a=i/14*Math.PI*2+(show?TIME:0); ctx.fillStyle=show?`hsl(${(TIME*20+i*25)%360},100%,70%)`:`hsla(${p.hue},100%,75%,.9)`; ctx.beginPath(); ctx.arc(x+Math.cos(a)*40*s,y-h+Math.sin(a)*8*s,2.5,0,7); ctx.fill(); }
      const g=ctx.createRadialGradient(x,y-h,4,x,y-h,80*s); g.addColorStop(0,`hsla(${p.hue},100%,70%,.35)`); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(x-90*s,y-h-80*s,180*s,160*s); } }
}
