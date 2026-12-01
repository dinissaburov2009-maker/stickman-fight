/* js/fx-slash.js — дуги ударов, эффекты убийства и попаданий ульты, кинозаставка ульты.
   Вызовы: draw() → drawSlashFx, hurt() → killFx/ultHitFx, startUlt() → ultIntroFx, ultVig() → ultOverlay. */
let UT=null;   // состояние заставки ульты

function crescent(R,a0,a1,prog,col,alpha,thick,flat){
 const h=a0+(a1-a0)*ease(prog),t=a0+(a1-a0)*ease(Math.max(0,prog-.6)),ccw=a1<a0,m=(t+h)/2,ri=R*(1-thick*2);
 ctx.save();if(flat)ctx.scale(1,flat);
 ctx.beginPath();ctx.moveTo(Math.cos(t)*R,Math.sin(t)*R);ctx.arc(0,0,R,t,h,ccw);ctx.quadraticCurveTo(Math.cos(m)*ri,Math.sin(m)*ri,Math.cos(t)*R,Math.sin(t)*R);
 ctx.globalAlpha=alpha*.8;ctx.fillStyle=col;ctx.fill();
 ctx.globalAlpha=alpha;ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,R,t,h,ccw);ctx.stroke();ctx.restore()}

function slashFx(S){
 if(!(S.atk>0)||!S.dur||S.lt>0||S.stun>0)return;
 const pr=1-S.atk/S.dur;if(pr<.14||pr>.8)return;
 const prog=clp((pr-.14)/.5,0,1),al=Math.sin(Math.PI*clp((pr-.14)/.66,0,1))*.9,f=S.face,t=S.atkt;
 const col=S.glint||(CHS[S.k]&&CHS[S.k].cc)||'#ffffff';
 const ax=S.cx!=null?S.cx:S.x,ay=(S.cy!=null?S.cy:S.y-94)+22;
 const base=S.bk?150*BLADE_SCALE+10:72+(S.k===3&&S.wt>0?32:0);
 ctx.save();if(Q>0)ctx.globalCompositeOperation='lighter';
 ctx.translate(ax+f*6,ay);ctx.scale(f,1);
 if(t==='L'){                                                       // выпад: линии скорости
  for(let i=0;i<4;i++){ctx.globalAlpha=al*(.7-i*.12);ctx.strokeStyle=i?col:'#fff';ctx.lineWidth=3-i*.4;ctx.beginPath();ctx.moveTo(-70-i*26,i*9-10);ctx.lineTo(base+30+prog*60,i*9-10);ctx.stroke()}}
 else if(t==='D')crescent(98,-.55,.45,prog,col,al,.2,.42);
 else if(t==='U')crescent(base+82,.9,-2.2,prog,col,al,.17);
 else if(t==='R')crescent(base*1.15+10,-2.6,.9,prog,col,al,.17);
 else if(S.c3)crescent(base*1.3+8,-2.4,1,prog,'#ff2a10',al,.17);
 else{const v=S.av%3;
  if(v===0)crescent(base+10,-2,.55,prog,col,al,.15);
  else if(v===1)crescent(base+10,1,-1.15,prog,col,al,.15);
  else crescent(base+18,-.75,.75,prog,col,al,.14)}
 ctx.restore()}

function drawSlashFx(){ctx.save();for(const S of[F1,F2])if(S)slashFx(S);ctx.restore()}
function drawFxTop(){drawSlashFx();drawBloodTop()}

/* смерть: хитстоп, тряска, кольцо, фонтан крови */
function killFx(b,dir){
 HS=Math.max(HS,.16);shake=Math.max(shake,18);fx.push({x:b.x,y:b.y-60,r:34,l:.5,m:.5,c:'#ffffff'});
 bloodDeath(b,dir)}

/* попадание ультой: вспышка, искры, тряска */
function ultHitFx(b,q){
 const c=(UT&&UT.col)||'#ff2a10';
 AFL=Math.max(AFL,.22);AFC=c;shake=Math.max(shake,6+Math.min(10,q*.12));spark(b.x,b.y-60,10,c)}

/* старт ульты: ударная волна + подготовка заставки */
function ultIntroFx(S,O){
 const c=(CHS[S.k]&&CHS[S.k].cc)||'#ff2a10';
 UT={name:(CHS[S.k]&&CHS[S.k].name)||'',col:c,ang:Array.from({length:30},()=>Math.random()*6.283)};
 shake=Math.max(shake,16);spark(S.x,S.y-60,38,c);
 for(let i=0;i<3;i++)fx.push({x:S.x,y:S.y-60,r:20+i*16,l:.55+i*.12,m:.55+i*.12,c})}

/* экранный слой ульты: чёрные полосы, линии скорости, название */
function ultOverlay(){
 const k=ULT.k;if(k<.01||!UT)return;
 ctx.setTransform(1,0,0,1,0,0);
 const bh=H*.1*ease(Math.min(1,k)),t=ULT.t||0;
 ctx.fillStyle='#000';ctx.globalAlpha=1;ctx.fillRect(0,0,W,bh);ctx.fillRect(0,H-bh,W,bh);
 if(ULT.on&&t<.8){
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(1,H*.003);ctx.globalAlpha=(1-t/.8)*.5;
  const cx=W/2,cy=H/2,r0=Math.min(W,H)*.28,r1=Math.max(W,H)*.75;
  for(const a of UT.ang){ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.stroke()}ctx.restore()}
 if(ULT.on&&t<2.2){
  const al=clp(t/.25,0,1)*clp((2.1-t)/.45,0,1),sl=(1-ease(clp(t/.35,0,1)))*W*.12,fs=Math.round(H*.058);
  ctx.save();ctx.globalAlpha=al;ctx.textAlign='center';ctx.lineJoin='round';
  ctx.font=`800 ${Math.round(fs*.42)}px Rajdhani,system-ui,sans-serif`;ctx.lineWidth=4;ctx.strokeStyle='#000';ctx.fillStyle='#fff';
  ctx.strokeText('ULTIMATE',W/2-sl,bh+fs*.95);ctx.fillText('ULTIMATE',W/2-sl,bh+fs*.95);
  ctx.font=`900 ${fs}px 'Cinzel Decorative',Georgia,serif`;ctx.lineWidth=Math.max(4,fs*.12);ctx.strokeStyle='#000';ctx.fillStyle=UT.col;
  ctx.strokeText(UT.name,W/2+sl,bh+fs*2.05);ctx.fillText(UT.name,W/2+sl,bh+fs*2.05);ctx.restore()}}
