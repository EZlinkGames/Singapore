// ===== SINGAPORE : 7-Eleven stores (part A of extras) =====
(function(){
  // ---------- 7-Eleven catalogue (convenience-store prices, a bit above supermarket) ----------
  Object.assign(ITEMS,{
    onigiri:{n:'Tuna mayo onigiri',i:'🍙',eat:{h:14,e:2,m:2}},
    hotdog:{n:'Chicken hotdog bun',i:'🌭',eat:{h:18,e:2,m:3}},
    ready:{n:'Microwave nasi lemak',i:'🍱',eat:{h:34,e:5,m:4}},
    slurpee:{n:'Slurpee',i:'🧃',eat:{h:2,e:5,m:7}},
  });
  GROCERY.length=0;
  GROCERY.push(
    {n:'Tuna mayo onigiri',p:2.20,give:{onigiri:1},ready:1},
    {n:'Chicken hotdog bun',p:2.80,give:{hotdog:1},ready:1},
    {n:'Microwave nasi lemak',p:4.90,give:{ready:1},ready:1},
    {n:'Curry puff',p:1.60,give:{curry:1},ready:1},
    {n:'Slurpee (regular)',p:1.90,give:{slurpee:1},ready:1},
    {n:'Bananas (3 pcs)',p:1.95,give:{banana:3},ready:1},
    {n:'Jasmine rice 2kg',p:6.90,give:{rice:8}},
    {n:'Fresh eggs (10 pcs)',p:4.50,give:{egg:10}},
    {n:'Frozen chicken thigh 500g',p:6.50,give:{chicken:2}},
    {n:'Gardenia white bread',p:3.20,give:{bread:6}},
    {n:'Kaya spread 300g',p:4.20,give:{kaya:6}},
    {n:'Packed bok choy',p:2.20,give:{veg:2}},
    {n:'Tau kwa (2 pcs)',p:1.60,give:{tofu:2}},
    {n:'Instant noodles 5-pack',p:4.90,give:{noodles:5}},
    {n:'Milo 3-in-1 (10 sachets)',p:6.80,give:{milo:10}},
    {n:'Laksa paste 200g',p:3.90,give:{paste:3}},
    {n:'Yellow noodles 400g',p:1.95,give:{ynoodle:3}},
    {n:'Frozen prawns 250g',p:8.90,give:{prawn:3}},
    {n:'Chilli sauce 320g',p:2.90,give:{chilli:10}},
  );
  if(JOBS.cashier){ JOBS.cashier.n='7-Eleven Cashier'; JOBS.cashier.at='7-Eleven Toa Payoh Hub'; }
  const hub=buildings.find(b=>b.act==='shop'); if(hub) hub.name='7-Eleven · Toa Payoh Hub';

  // ---------- 7-Eleven logo + store art ----------
  window.sevenLogo=function(ctx,x,y,w,h){
    R(ctx,'rgba(0,0,0,.25)',x+2,y+2,w,h); R(ctx,'#fff',x,y,w,h);
    R(ctx,'#f58220',x+3,y+3,4,h-6); R(ctx,'#008163',x+7,y+3,4,h-6); R(ctx,'#ee2526',x+11,y+3,4,h-6);
    const tw=w-20; ctx.font=`900 ${h*0.62}px Bahnschrift, "Segoe UI", sans-serif`; const fs=Math.min(h*0.62, h*0.62*tw/Math.max(1,ctx.measureText('7-Eleven').width));
    label(ctx,'7-Eleven',x+17+tw/2,y+h/2+1,fs,'#008163','Bahnschrift, "Segoe UI", sans-serif','900');
  };
  ART.seven=(ctx,b,X,base,W,H)=>{ const top=base-H;
    R(ctx,'#cfcfc8',X-3,top-8,W+6,10);
    R(ctx,'#f7f7f4',X,top,W,H);
    R(ctx,'#f58220',X,top+6,W,5); R(ctx,'#008163',X,top+11,W,5); R(ctx,'#ee2526',X,top+16,W,5);
    sevenLogo(ctx,X+W/2-40,top-30,80,24);
    R(ctx,'#2f3a3f',X+6,top+25,W-12,H-25); R(ctx,'#fff7d6',X+8,top+27,W-16,H-29); // always lit: open 24 h
    for(let s=0;s<3;s++){ const sy=top+34+s*16; R(ctx,'#b9b2a3',X+12,sy+8,W-24,2);
      for(let i=0;i<(W-24)/7;i++) R(ctx,['#e74c3c','#3498db','#f1c40f','#2ecc71','#9b59b6','#e67e22'][(i+s*2)%6],X+13+i*7,sy,5,8); }
    R(ctx,'#bfe3ee',X+W/2-13,base-36,26,36); R(ctx,'#8fb9c7',X+W/2-1,base-36,2,36);
    sign(ctx,'OPEN 24 HRS',X+10,base-30,40,10,'#ee2526','#fff',7);
    if(NIGHT>0.3){ ctx.fillStyle='rgba(255,240,190,.22)'; ctx.fillRect(X-20,base-6,W+40,30); }
  };
  const _hub=ART.hub;
  ART.hub=(ctx,b,X,base,W,H)=>{ _hub(ctx,b,X,base,W,H); const top=base-H;
    R(ctx,'#ecebe6',X,top+H*0.5,W,32); R(ctx,'#f58220',X,top+H*0.5,W,4); R(ctx,'#008163',X,top+H*0.5+4,W,4); R(ctx,'#ee2526',X,top+H*0.5+8,W,4);
    sevenLogo(ctx,X+W*0.42,top+H*0.5+13,W*0.5,22); };

  // ---------- find free land and place new buildings ----------
  window.findSpot=function(cx,cy,w,d,maxR){
    const fits=(x,y)=>{ if(x<1||y<2||x+w>=MW-1||y+d+2>=MH) return false;
      for(let j=y-1;j<=y+d;j++) for(let i=x-1;i<=x+w;i++){ const k=gi(i,j); if(solid[k]) return false; const g=ground[k], inner=i>=x&&i<x+w&&j>=y&&j<y+d;
        if(inner && ![G.PLAZA,G.COURT,G.GRASS,G.PATH].includes(g)) return false; if(g===G.WATER) return false; }
      for(const b of buildings) if(x<b.x+b.w+1 && x+w+1>b.x && y<b.y+b.d+3 && y+d+2>b.y) return false;
      const dx=x+Math.floor(w/2), k2=gi(dx,y+d+1); if(solid[gi(dx,y+d)]||solid[k2]||ground[k2]===G.WATER) return false;
      return true; };
    for(let r=0;r<=maxR;r++) for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ if(Math.max(Math.abs(dx),Math.abs(dy))!==r) continue; if(fits(cx+dx,cy+dy)) return {x:cx+dx,y:cy+dy}; }
    return null; };
  window.placeBuilding=function(o){ const b=Object.assign({door:{x:o.x+Math.floor(o.w/2),y:o.y+o.d}},o); buildings.push(b);
    for(let j=b.y;j<b.y+b.d;j++) for(let i=b.x;i<b.x+b.w;i++) solid[gi(i,j)]=1;
    for(let i=npcs.length-1;i>=0;i--){ const n=npcs[i], tx=Math.floor(n.x/T), ty=Math.floor(n.y/T); if(tx>=b.x-1&&tx<=b.x+b.w&&ty>=b.y&&ty<=b.y+b.d) npcs.splice(i,1); }
    return b; };
  [['Orchard',98,6],['Dhoby Ghaut',100,40],['Bugis',172,20],['Chinatown',40,72],['Raffles Place',100,108],['Marina Centre',125,64],['Tanjong Pagar',50,122],['Toa Payoh Central',40,40],['Kampong Glam',150,52],['Little India',200,22],['Farrer Park',196,54],['Tampines',272,24],['Paya Lebar',244,40],['Changi',236,78],['Jewel',240,108],['Marine Parade',210,140],['Tiong Bahru',40,146],['HarbourFront',90,162],['Sentosa',110,184],['Kallang',200,118]]
    .forEach(([nm,x,y])=>{ const s=findSpot(x,y,4,3,14); if(s) placeBuilding({kind:'seven',name:'7-Eleven '+nm,x:s.x,y:s.y,w:4,d:3,h:3,act:'shop'}); });

  // ---------- shop screen ----------
  window.openShop=safe(function(b){
    const row=(g,i)=>{ const k=Object.keys(g.give)[0], it=ITEMS[k]; return `<div class="row"><span class="ico">${it.i}</span><span class="grow">${g.n}<small>${g.ready?'Ready to eat · Hunger +'+it.eat.h:'+'+g.give[k]+' '+it.n.toLowerCase()+' for cooking'}</small></span><b>${money(g.p)}</b><button class="btn sm" onclick="buyGrocery(${i})">Add</button></div>`; };
    const ready=GROCERY.map((g,i)=>g.ready?row(g,i):'').join(''), cook=GROCERY.map((g,i)=>g.ready?'':row(g,i)).join('');
    openPanel('🏪 '+b.name,`<p class="muted">Open 24 hours. Quick snacks, or ingredients to cook at home for less money.</p><h3 class="sec">🔥 Ready to eat</h3>${ready}<h3 class="sec">🍳 Groceries for cooking</h3>${cook}`+jobHTML(b.job,b));
  });
})();
