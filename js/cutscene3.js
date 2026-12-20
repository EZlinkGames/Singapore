// ===== SINGAPORE : calmer, easier-to-follow MRT ride cutscene =====
(function(){
  const ease=csEase, c01=v=>v<0?0:v>1?1:v;
  window.playTrain=function(from,to,mins){
    const line=Object.values(LINES).find(l=>l.st.includes(to)&&l.st.includes(from))||Object.values(LINES).find(l=>l.st.includes(to))||{c:'#d42e12',n:'MRT'};
    const pax=Array.from({length:4},()=>LOOKS()); const A=STATIONS[from].n, B=STATIONS[to].n, RIDE=3.4;
    playScene('mrt',5.4,(t,d)=>{
      const prog=c01((t-0.4)/(RIDE-0.4)), arrived=t>=RIDE, sway=arrived?0:Math.sin(t*1.6)*1.5;
      ctx.save(); ctx.translate(sway,0);
      // carriage wall
      ctx.fillStyle='#eef2f4'; ctx.fillRect(-10,0,VW+20,VH);
      // big window
      const wx=VW*0.08, ww=VW*0.84, wy=VH*0.3, wh=VH*0.28;
      if(!arrived){ ctx.fillStyle='#262c33'; ctx.fillRect(wx,wy,ww,wh); d.off=(d.off||0)+(1-ease(prog)*0.6)*6;
        for(let i=0;i<5;i++){ const x=wx+((i*ww/5 - d.off)%ww+ww)%ww; ctx.fillStyle='rgba(255,214,140,.55)'; ctx.fillRect(x,wy+wh*0.45,ww/10,5); } }
      else { const g=ctx.createLinearGradient(0,wy,0,wy+wh); g.addColorStop(0,'#dfe7ea'); g.addColorStop(1,'#c3ced3'); ctx.fillStyle=g; ctx.fillRect(wx,wy,ww,wh);
        ctx.fillStyle='#ffd600'; ctx.fillRect(wx,wy+wh-12,ww,6);
        const sw=Math.min(ww*0.6,420); ctx.fillStyle='#fff'; ctx.fillRect(VW/2-sw/2,wy+wh*0.22,sw,wh*0.42); ctx.fillStyle=line.c; ctx.fillRect(VW/2-sw/2,wy+wh*0.22,16,wh*0.42);
        ctx.font=`800 ${Math.round(wh*0.17)}px Bahnschrift, sans-serif`; ctx.fillStyle='#222'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(B,VW/2+8,wy+wh*0.38);
        ctx.font=`600 ${Math.round(wh*0.09)}px Bahnschrift, sans-serif`; ctx.fillStyle='#666'; ctx.fillText(STATIONS[to].code,VW/2+8,wy+wh*0.53); }
      ctx.strokeStyle='#cfd8dc'; ctx.lineWidth=10; ctx.strokeRect(wx,wy,ww,wh); ctx.fillStyle='#cfd8dc'; ctx.fillRect(VW/2-5,wy,10,wh);
      // line-colour stripe, seats and grab pole
      ctx.fillStyle=line.c; ctx.fillRect(0,wy+wh+12,VW,10);
      ctx.fillStyle=shade(line.c,-0.15); ctx.fillRect(0,VH*0.72,VW,VH*0.08); ctx.fillStyle='#cfd8dc'; ctx.fillRect(0,VH*0.8,VW,VH*0.2);
      pax.forEach((lk,i)=>{ const x=VW*[0.12,0.3,0.7,0.88][i]; csPerson(x,VH*0.8,VH/160,0,0,false,lk); if(i%2) csEmoji('📱',x+VH*0.035,VH*0.7,20); });
      ctx.fillStyle='#ffd600'; ctx.fillRect(VW*0.5-4,wy+wh+22,8,VH);
      csPerson(VW*0.56,VH*0.97,VH/90,0,0,false);
      ctx.restore();
      // ---- top info screen (static, easy to read) ----
      const dx=VW*0.2, dw=VW*0.6, dy=VH*0.08, dh=VH*0.1;
      ctx.fillStyle='#111'; csRR(dx,dy,dw,dh,10); ctx.fill(); ctx.strokeStyle='#555'; ctx.lineWidth=3; ctx.stroke();
      ctx.textAlign='center'; ctx.textBaseline='middle';
      if(!arrived){ ctx.font=`700 ${Math.round(dh*0.26)}px Consolas, monospace`; ctx.fillStyle='#ff9b2a'; ctx.fillText('NEXT STOP',VW/2,dy+dh*0.3);
        ctx.font=`700 ${Math.round(dh*0.4)}px Consolas, monospace`; ctx.fillText(B.toUpperCase(),VW/2,dy+dh*0.68); }
      else { const blink=Math.floor((t-RIDE)*2.5)%2===0; ctx.font=`700 ${Math.round(dh*0.26)}px Consolas, monospace`; ctx.fillStyle='#3ddc84'; ctx.fillText(blink?'▶ NOW ARRIVING ◀':'NOW ARRIVING',VW/2,dy+dh*0.3);
        ctx.font=`700 ${Math.round(dh*0.42)}px Consolas, monospace`; ctx.fillStyle='#3ddc84'; ctx.fillText(B.toUpperCase(),VW/2,dy+dh*0.68); }
      // ---- simple route bar: From ●──🚆──● To ----
      const ry=VH*0.235, rx0=VW*0.24, rx1=VW*0.76;
      ctx.strokeStyle='#b0bec5'; ctx.lineWidth=8; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(rx0,ry); ctx.lineTo(rx1,ry); ctx.stroke();
      ctx.strokeStyle=line.c; ctx.beginPath(); ctx.moveTo(rx0,ry); ctx.lineTo(rx0+(rx1-rx0)*prog,ry); ctx.stroke();
      [[rx0,A,prog>0],[rx1,B,arrived]].forEach(([x,n,on])=>{ ctx.fillStyle=on?line.c:'#fff'; ctx.beginPath(); ctx.arc(x,ry,11,0,7); ctx.fill(); ctx.strokeStyle='#222'; ctx.lineWidth=3; ctx.stroke();
        ctx.font='700 15px Bahnschrift, sans-serif'; ctx.fillStyle='#222'; ctx.textAlign='center'; ctx.fillText(n,x,ry+26); });
      csEmoji('🚆',rx0+(rx1-rx0)*prog,ry-2,26);
      // one friendly line of dialogue, then the arrival caption
      csOnce(d,'c1',t>0.1,()=>SFX.chime()); csOnce(d,'c2',arrived,()=>SFX.chime());
      if(t>0.5&&t<RIDE-0.3) csBubble(VW*0.56,VH*0.97-VH/90*40,'Next stop: '+B+'!',20,c01((t-0.5)*4));
      if(arrived){ const p=ease((t-RIDE)/0.4); ctx.globalAlpha=p; csBig('Arrived at '+B+(mins?'  ·  '+mins+' min':''),VW/2,VH*0.88,Math.min(28,VW/30),'#fff'); ctx.globalAlpha=1; }
    });
  };
})();
