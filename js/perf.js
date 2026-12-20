// ===== SINGAPORE : performance (building image cache) =====
// Each building is drawn once into its own off-screen image and reused every frame.
// It is redrawn only when the lighting changes (day/night, lit windows) or the zoom changes.
// Animated buildings (Singapore Flyer, Merlion, clocks, light shows...) are still drawn live.
(function(){
  const LIVE=new Set(['flyer','ion','merlion','kopitiam','laupasat','cablecar','barrage','jewel','stadium','mustafa','terminal']);
  const TALL={mbs:1.12,ion:3.3,bugisj:3.4,hub:2.1,cathedral:2.4,chijmes:2.1,ngeeann:2.1,clarke:2.4,kopitiam:2,mrt:1.9,mosque:1.8,gardenhq:1.9,carshop:2.1,domes:2.1,esplanade:1.5,raffles:1.7,shophouse:1.5,dragon:1.6,hawkerc:1.6,lifeguard:1.3};
  const cache=new Map(); let budget=0;
  function nightKey(){ return (NIGHT>0.25?'n'+Math.floor(TIME/90):'d')+(NIGHT>0.3?'1':'0')+(NIGHT>0.5?'1':'0'); }
  window.drawBuildingArt=function(b,X,base,W,H){
    const fn=ART[b.kind]||ART.hdb;
    if(LIVE.has(b.kind)) return fn(ctx,b,X,base,W,H);
    const top=base-H*(TALL[b.kind]||1.25)-T*3.6, left=X-(b.kind==='mbs'?140:100), w=W+(b.kind==='mbs'?380:200), h=base+50-top;
    let sc=Math.min(DPR*ZOOM,3); if(w*h*sc*sc>4.5e6) sc=Math.sqrt(4.5e6/(w*h));
    const key=nightKey()+'|'+sc.toFixed(2)+'|'+(b.name||'');
    let c=cache.get(b);
    if(!c||c.key!==key){
      if(c && budget<=0){ ctx.drawImage(c.cv,c.left,c.top,c.w,c.h); return; } // over budget this frame: show the slightly old image
      if(!c){ c={cv:document.createElement('canvas')}; cache.set(b,c); }
      const pw=Math.ceil(w*sc), ph=Math.ceil(h*sc); if(c.cv.width!==pw||c.cv.height!==ph){ c.cv.width=pw; c.cv.height=ph; }
      const g=c.cv.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,pw,ph); g.setTransform(sc,0,0,sc,-left*sc,-top*sc);
      try{ fn(g,b,X,base,W,H); }catch(e){}
      Object.assign(c,{key,left,top,w,h}); budget--;
    }
    ctx.drawImage(c.cv,c.left,c.top,c.w,c.h);
    const fx=ART[b.kind+'Fx']; if(fx) try{ fx(ctx,b,X,base,W,H); }catch(e){}
  };
  // allow up to 8 building redraws per frame so night/day changes never cause a big stutter
  (function tick(){ budget=8; requestAnimationFrame(tick); })();
  // free memory for buildings far away from the player
  setInterval(()=>{ if(cache.size<70) return; for(const [b,c] of cache){ if(Math.abs(b.x*T-S.px)>2600||Math.abs(b.y*T-S.py)>2000) cache.delete(b); } },5000);
})();
