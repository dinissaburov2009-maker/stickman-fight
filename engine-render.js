/* js/engine-render.js — эффекты шаров/арен, draw(), игровой цикл, эффекты выбранного бойца */
function bpos(S){const r=S.fc>0?S.fr:S.tr;return S.two?[S.hx+S.face*(r*.7+4),S.hy-r*.1]:[S.bx+S.face*r*.6,S.by-r*.3]}
function mkBGR(){const mk=(i,st)=>{const g=ctx.createRadialGradient(0,0,i,0,0,1);st.forEach(q=>g.addColorStop(q[0],q[1]));return g};
 BGR={flame:mk(0,[[0,'rgba(255,240,180,.9)'],[.25,'rgba(255,180,40,.75)'],[.6,'rgba(255,80,10,.45)'],[1,'rgba(180,20,0,0)']]),
 glow:mk(.3/2.9,[[0,'rgba(255,120,40,.7)'],[.5,'rgba(200,30,10,.4)'],[1,'rgba(80,0,0,0)']]),
 core:mk(0,[[0,'#ffe8a0'],[.25,'#ff9a20'],[.55,'#e02010'],[1,'#4a0500']])}}
function ball(x,y,r,d,tail,pw,kind){if(!BGR)mkBGR();
 const t=T,hi=QD[Q].bgd;ctx.save();ctx.translate(x,y);
 if(Q===2)ctx.globalCompositeOperation='lighter';
 if(kind===1){
  const fl=1+.15*Math.sin(t*22);
  ctx.save();ctx.scale(r*2.2,r*2.2);ctx.fillStyle=BGR.flame;ctx.beginPath();ctx.ellipse(0,0,1.1*fl/2.2,1.8*fl/2.2,0,0,6.283);ctx.fill();ctx.restore();
  ctx.fillStyle='#fff8c0';ctx.beginPath();ctx.ellipse(0,-r*.15,r*.35,r*.7,0,0,6.283);ctx.fill();
  if(tail&&hi){for(let i=0;i<4;i++){const a=(i/4)*6.28+t*3,rr=r*(.9+.4*Math.sin(t*18+i));ctx.fillStyle=i%2?'#ff9a2a':'#ff4a10';ctx.beginPath();ctx.arc(Math.cos(a)*rr*.6,-r*.3+Math.sin(a)*rr*.4,Math.max(1.5,r*.12),0,6.283);ctx.fill()}}
  if(!tail&&pw>=1){ctx.strokeStyle='rgba(255,200,80,.7)';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(0,0,r*1.5*(1+.1*Math.sin(t*12)),r*2.1,0,0,6.283);ctx.stroke()}
 }else{
  ctx.save();ctx.scale(r*2.9,r*2.9);ctx.fillStyle=BGR.glow;ctx.beginPath();ctx.arc(0,0,1,0,6.283);ctx.fill();ctx.restore();
  ctx.globalCompositeOperation='source-over';ctx.lineJoin='round';
  if(tail&&hi)for(let i=0;i<5;i++){const ly=(i-2)*r*.38,L=r*(2.9-Math.abs(i-2)*.45)*(1+.2*Math.sin(t*32+i*2));ctx.fillStyle=i%2?'#ff6a1a':'#c4180a';ctx.strokeStyle='rgba(40,0,0,.85)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,ly-r*.35);ctx.lineTo(-d*L,ly*1.1+Math.sin(t*38+i)*3);ctx.lineTo(0,ly+r*.35);ctx.closePath();ctx.fill();ctx.stroke()}
  ctx.strokeStyle='#2a0000';ctx.lineWidth=Math.max(2,r*.12);ctx.beginPath();
  if(hi){for(let i=0;i<=14;i++){const a=i/14*6.283,rr=r*((i%2?1.22:1)+.12*Math.sin(t*24+i*2.1));i?ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):ctx.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath()}else ctx.arc(0,0,r*1.12,0,6.283);
  ctx.save();ctx.scale(r*1.25,r*1.25);ctx.fillStyle=BGR.core;ctx.fill();ctx.restore();ctx.stroke();
  ctx.fillStyle='#fff6c8';ctx.beginPath();ctx.arc(-r*.12,-r*.1,r*.32,0,6.283);ctx.fill();
  if(hi){ctx.fillStyle='#ffb040';for(let i=0;i<5;i++){const a=t*(tail?8:5)+i*1.25,rr=r*(1.4+.18*Math.sin(t*11+i));ctx.beginPath();ctx.arc(Math.cos(a)*rr,Math.sin(a)*rr,Math.max(1.4,r*.09),0,6.283);ctx.fill()}}
  if(!tail&&pw>=1){ctx.strokeStyle='rgba(255,180,60,.85)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r*(1.75+.22*Math.sin(t*13)),0,6.283);ctx.stroke()}
 }
 ctx.restore()}
const AC={z:1,x:AW/2,y:AH/2},AR={bg:-1,pt:[],rk:[],db:[]},PT={x:null,sp:null,t:0};let AFL=0,AFC='#ff2a10';
function arInit(){AR.bg=BGID;AR.pt=[];AR.rk=[];AR.db=[];
 for(let i=0;i<36;i++)AR.pt.push({x:rnd(0,AW),y:rnd(0,FL),vx:rnd(-9,9),vy:BGID===1?rnd(8,22):BGID===2?-rnd(8,20):rnd(-6,6),s:rnd(1.4,3.2),ph:rnd(0,6.28)});
 if(BGID===2)for(let i=0;i<8;i++)AR.rk.push({x:100+i*190+rnd(-40,40),y:rnd(110,340),w:rnd(36,70),h:rnd(60,110),ph:rnd(0,6.28),sp:rnd(.8,1.5)})}
function arenaSlam(x){if(BGID!==1||Q<1)return;for(let i=0;i<10&&AR.db.length<40;i++)AR.db.push({x:x+rnd(-210,210),y:rnd(-60,20),vy:rnd(160,340),s:rnd(2,5),l:2})}
function acUpd(dt){
 if(AR.bg!==BGID)arInit();
 AFL=Math.max(0,AFL-dt*2.8);
 if(P&&E){const mx=(P.x+E.x)/2,dist=Math.abs(P.x-E.x)+Math.abs(P.y-E.y)*.5,f=Q>=1?clp((700-dist)/600,0,1):0,tz=1+.16*f,ty=AH/2+(FL-AH/2-120)*f*.5,k=Math.min(1,dt*6.5);
  AC.x+=(mx-AC.x)*k;AC.y+=(ty-AC.y)*k;AC.z+=(tz-AC.z)*Math.min(1,dt*4.5)}
 if(Q>=1){for(const p of AR.pt){p.x+=(p.vx+Math.sin(T*1.5+p.ph)*8)*dt;p.y+=p.vy*dt;if(p.y<0)p.y=FL;else if(p.y>FL)p.y=0;if(p.x<0)p.x=AW;else if(p.x>AW)p.x=0}
  for(let i=AR.db.length-1;i>=0;i--){const d=AR.db[i];d.y+=d.vy*dt;d.l-=dt;if(d.y>FL-4||d.l<=0)AR.db.splice(i,1)}}}
function arenaFx(){
 if(CMP||Q<1)return;
 const bg=BGID;ctx.save();
 if(bg===0&&Math.sin(T*3)>.3){ctx.fillStyle='#ff2a10';ctx.beginPath();ctx.arc(1312,198,5,0,6.283);ctx.fill()}
 if(bg===1&&Q>1){ctx.globalCompositeOperation='lighter';const rg=ctx.createLinearGradient(0,0,0,FL);rg.addColorStop(0,'rgba(255,190,110,.14)');rg.addColorStop(1,'rgba(255,140,60,0)');ctx.fillStyle=rg;
  for(let r=-1;r<=1;r++){const rx=AW/2+r*420;ctx.beginPath();ctx.moveTo(rx-50,0);ctx.lineTo(rx+100,0);ctx.lineTo(rx+350,FL);ctx.lineTo(rx+70,FL);ctx.fill()}ctx.globalCompositeOperation='source-over'}
 if(bg===2)for(const r of AR.rk){const ry=r.y+Math.sin(T*r.sp+r.ph)*16;ctx.fillStyle='#18092b';ctx.beginPath();ctx.moveTo(r.x,ry);ctx.lineTo(r.x+r.w/2,ry+r.h*.35);ctx.lineTo(r.x,ry+r.h);ctx.lineTo(r.x-r.w/2,ry+r.h*.35);ctx.closePath();ctx.fill();
  ctx.strokeStyle=AFL>.1?AFC:'#a855f7';ctx.globalAlpha=.45+AFL*.5;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1}
 ctx.fillStyle=bg===0?'#4a4250':bg===1?'#ffdca8':'#c084fc';
 for(const p of AR.pt){ctx.globalAlpha=Math.max(0,.3+Math.sin(T*3+p.ph)*.25);ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,6.283);ctx.fill()}
 if(bg===1&&AR.db.length){ctx.globalAlpha=1;ctx.fillStyle='#8a6a60';for(const d of AR.db)ctx.fillRect(d.x,d.y,d.s,d.s)}
 if(AFL>.02){if(Q>1)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=AFL*.16;ctx.fillStyle=AFC;ctx.fillRect(0,0,AW,FL)}
 ctx.restore()}
let AFG=null,AFGid=-1;
function arenaFg(){if(CMP||Q<2)return;if(!AFG||AFGid!==BGID){AFG=document.createElement('canvas');AFG.width=4;AFG.height=110;const x=AFG.getContext('2d'),g=x.createLinearGradient(0,0,0,110);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,BGID===2?'rgba(25,5,45,.55)':'rgba(5,2,10,.55)');x.fillStyle=g;x.fillRect(0,0,4,110);AFGid=BGID}ctx.drawImage(AFG,0,AH-110,AW,110)}
function mkPTS(){const o=document.createElement('canvas');o.width=180;o.height=76;const g=o.getContext('2d'),r=g.createRadialGradient(90,0,4,90,0,86);r.addColorStop(0,'rgba(255,255,255,.75)');r.addColorStop(.22,'rgba(255,200,50,.55)');r.addColorStop(.6,'rgba(255,200,50,.16)');r.addColorStop(1,'rgba(255,200,50,0)');g.fillStyle=r;g.fillRect(0,0,180,76);return o}
function playerMarker(cx,z,u){
 if(!P||over||document.body.classList.contains('spec'))return;
 const now=performance.now(),dt=Math.min(.05,(now-PT.t)/1000||.016);PT.t=now;
 if(!PT.sp)PT.sp=mkPTS();if(PT.x==null)PT.x=P.x;
 PT.x+=(P.x-PT.x)*Math.min(1,dt*18);
 const hv=(AW/2)/z,mg=42*u,lo=cx-hv+mg,hi=cx+hv-mg,offL=PT.x<lo,offR=PT.x>hi,X=clp(PT.x,lo,hi),air=Math.max(0,FL-P.y),af=Math.min(1,air/260),hx='#ffd23a';
 ctx.save();
 if(!offL&&!offR){
  if(Q>=1){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.9-af*.3;const gw=(160+af*50)*u;ctx.drawImage(PT.sp,X-gw/2,FL,gw,68*u);ctx.restore()}
  const bh=(38+af*16)*u,bg=ctx.createLinearGradient(X-bh,0,X+bh,0);bg.addColorStop(0,'rgba(255,210,58,0)');bg.addColorStop(.3,hx);bg.addColorStop(.5,'#fff');bg.addColorStop(.7,hx);bg.addColorStop(1,'rgba(255,210,58,0)');
  ctx.fillStyle=bg;ctx.fillRect(X-bh,FL-1.5*u,bh*2,3*u);
  if(Q>1&&air>45){const bm=ctx.createLinearGradient(0,FL,0,P.y);bm.addColorStop(0,'rgba(255,210,58,.22)');bm.addColorStop(1,'rgba(255,210,58,0)');ctx.fillStyle=bm;ctx.fillRect(X-1.5*u,P.y,3*u,FL-P.y)}}
 const ay=Math.min(AH-26*u,FL+11*u);
 ctx.globalAlpha=.85+Math.sin(T*6)*.15;ctx.fillStyle=hx;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.lineWidth=2.5*u;ctx.lineJoin='round';ctx.beginPath();
 if(offL){ctx.moveTo(X-14*u,ay+7*u);ctx.lineTo(X-4*u,ay+u);ctx.lineTo(X-4*u,ay+13*u)}
 else if(offR){ctx.moveTo(X+14*u,ay+7*u);ctx.lineTo(X+4*u,ay+u);ctx.lineTo(X+4*u,ay+13*u)}
 else{ctx.moveTo(X,ay);ctx.lineTo(X-7*u,ay+9*u);ctx.lineTo(X+7*u,ay+9*u)}
 ctx.closePath();ctx.stroke();ctx.fill();
 ctx.font='900 '+(10*u)+'px Orbitron,Rajdhani,sans-serif';ctx.textAlign='center';ctx.textBaseline='top';const youT=trC('YOU');ctx.strokeText(youT,X,ay+11*u);ctx.fillStyle='#fff';ctx.fillText(youT,X,ay+11*u);
 ctx.restore()}
function draw(){
 if(!STAT)buildStat();
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0b0710';ctx.fillRect(0,0,W,H);
 let z=AC.z+.3*Z,qx=AC.x+(CX-AC.x)*Z,qy=AC.y+(CY-AC.y)*Z;if(CAM.on){z=CAM.z;qx=CAM.x;qy=CAM.y}z*=1+IMP*.035;const cx=Math.max((AW/2)/z,Math.min(AW-(AW/2)/z,qx)),cy=Math.max((AH/2)/z,Math.min(AH-(AH/2)/z,qy)),k=SC*z,sx=(Math.random()-.5)*shake,sy=(Math.random()-.5)*shake;
 ctx.setTransform(k,0,0,k,OX+(AW/2)*SC-cx*k+sx*SC,OY+(AH/2)*SC-cy*k+sy*SC);
 ctx.save();ctx.beginPath();ctx.rect(-12,-12,AW+24,AH+24);ctx.clip();
 ctx.drawImage(STAT,-12,-12,AW+24,AH+24);arenaFx();drawBloodDecals();shadow(E);shadow(P);
 drawF(E);drawF(P);for(const S of[E,P])fFx(S);
 for(const f of fbs)ball(f.x,f.y,f.r,f.d,1,0,f.k===1?1:0);
 for(const w of wv){ctx.save();ctx.translate(w.x,w.y);ctx.scale(w.d,1);
  if(Q>0){ctx.save();if(Q>1)ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,42,16,.45)';ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(0,-62);ctx.quadraticCurveTo(50,0,0,62);ctx.quadraticCurveTo(26,0,0,-62);ctx.stroke();ctx.restore()}
  ctx.fillStyle='#0c0206';ctx.strokeStyle='#ff2a10';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(0,-62);ctx.quadraticCurveTo(50,0,0,62);ctx.quadraticCurveTo(26,0,0,-62);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#ffd8c0';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(4,-54);ctx.quadraticCurveTo(44,0,4,54);ctx.stroke();
  ctx.restore()}
 // Сначала дым/пыль (обычное смешивание)
 for(const p of parts){if(p.k!=='sm')continue;const q=p.l/p.m;ctx.globalAlpha=q*.85;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill()}
 // Затем яркие светящиеся частицы, искры-иглы, звёзды и слэши
 ctx.save();ctx.lineCap='round';
 for(const p of parts){
  if(p.k==='sm'||p.k==='f'||p.k==='s')continue;const q=p.l/p.m;
  if(p.k==='in'){const r=p.r*q;ctx.fillStyle=p.c;ctx.globalAlpha=1-q*.4;ctx.beginPath();ctx.arc((p.o||P).hx+Math.cos(p.a)*r,(p.o||P).hy+Math.sin(p.a)*r,4,0,6.283);ctx.fill()}
  else if(p.k==='f'){ctx.save();if(Q>0)ctx.globalCompositeOperation='lighter';ctx.fillStyle=p.c;ctx.globalAlpha=q*.85;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1.6-q*.8),0,6.283);ctx.fill();ctx.restore()}
  else if(p.k==='bs'){ctx.globalAlpha=q;ctx.fillStyle='#0a0a0c';ctx.strokeStyle='#ff2a10';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(.9+q*.3),0,6.283);ctx.fill();ctx.stroke()}
  else if(p.k==='st'){
   const len=p.r*(.35+.75*q),th=Math.max(1.2,len*.16*q);
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);if(Q>0)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=q;
   ctx.fillStyle=p.c||'#ffd23a';
   for(let a=0;a<2;a++){ctx.beginPath();ctx.moveTo(-len,0);ctx.lineTo(0,-th);ctx.lineTo(len,0);ctx.lineTo(0,th);ctx.closePath();ctx.fill();ctx.rotate(1.5708)}
   ctx.fillStyle='#fff';const l2=len*.55,t2=th*.55;
   for(let a=0;a<2;a++){ctx.beginPath();ctx.moveTo(-l2,0);ctx.lineTo(0,-t2);ctx.lineTo(l2,0);ctx.lineTo(0,t2);ctx.closePath();ctx.fill();ctx.rotate(1.5708)}
   ctx.restore();
  }else if(p.k==='sl'){
   const len=p.r*(1.15-.35*q),w=Math.max(1.5,6*q);
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.ang);if(Q>0)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=q;
   ctx.fillStyle=p.c||'#ffd23a';ctx.beginPath();ctx.moveTo(-len,0);ctx.quadraticCurveTo(0,-w,len,0);ctx.quadraticCurveTo(0,w,-len,0);ctx.fill();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-len*.75,0);ctx.quadraticCurveTo(0,-w*.4,len*.75,0);ctx.quadraticCurveTo(0,w*.4,-len*.75,0);ctx.fill();
   ctx.restore();
  }else{continue}
 }
 // Пакетные проходы: один режим смешивания на весь проход (без save/restore на каждую частицу)
 ctx.lineCap='round';if(Q>0)ctx.globalCompositeOperation='lighter';
 for(const p of parts){if(p.k!=='f')continue;const q=p.l/p.m;ctx.fillStyle=p.c;ctx.globalAlpha=q*.85;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1.6-q*.8),0,6.283);ctx.fill()}
 const sk=Q>0?.026:.016,sw=Q>0?2.1:1.4;
 for(const p of parts){
  if(p.k==='sm'||p.k==='f'||p.k==='in'||p.k==='bs'||p.k==='st'||p.k==='sl')continue;
  const q=p.l/p.m,pw=p.w||1.8,tx=p.x-p.vx*sk,ty=p.y-p.vy*sk;
  ctx.globalAlpha=Math.min(1,q*1.25);ctx.strokeStyle=p.c||'#ff2a10';ctx.lineWidth=pw*sw*q+.6;
  ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(p.x,p.y);ctx.stroke();
  if(Q>0){ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(.7,pw*.75*q);ctx.stroke()}}
 ctx.restore();
 ctx.globalAlpha=1;
 ultDraw();drawFxTop();
 ctx.save();if(Q>0)ctx.globalCompositeOperation='lighter';
 for(const e of fx){const q=e.l/e.m,r=e.r*(1.15+2.35*(1-q));ctx.globalAlpha=q*.9;ctx.strokeStyle=e.c||'#ffaa3c';ctx.lineWidth=Math.max(1,6*q);ctx.beginPath();ctx.arc(e.x,e.y,r,0,6.283);ctx.stroke();
  if(Q>0){ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(.6,2*q);ctx.stroke()}}
 ctx.restore();
 arenaFg();playerMarker(cx,z,clp(1/k,1,2.2));
 if(txt.length){ctx.font="900 32px 'Cinzel Decorative',Georgia,serif";ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='#000';ctx.fillStyle='#ffd23a';for(const t of txt){ctx.globalAlpha=Math.min(1,t.l/t.m*2);ctx.strokeText(t.s,t.x,t.y);ctx.fillText(t.s,t.x,t.y)}ctx.globalAlpha=1}
 if(dmgs.length){ctx.textAlign='center';ctx.lineJoin='round';for(const d of dmgs){const q=d.l/d.m;ctx.globalAlpha=Math.min(1,q*2.2);ctx.font=(d.big?'900 28px':'800 22px')+' Orbitron,Rajdhani,system-ui';ctx.lineWidth=4.5;ctx.strokeStyle='#000';ctx.fillStyle=d.c;ctx.strokeText(d.s,d.x,d.y);ctx.fillText(d.s,d.x,d.y)}ctx.globalAlpha=1}
 ctx.restore();
 if(Z>.02){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(140,0,0,${.16*Z})`;ctx.fillRect(0,0,W,H)}ultVig();bloomPass()}
let lim=0;
function loop(t){requestAnimationFrame(loop);const iv=1000/FPS,d=t-lim;if(d<iv-4)return;lim=d>=iv?t-(d%iv):t;const el=(t-last)/1000;last=t;const rdt=Math.min(.05,el);
 if(!run||innerHeight>innerWidth||paused)return;
 if(SL>0)SL-=rdt;TS+=((SL>0?SLs:1)-TS)*Math.min(1,rdt*14);Z+=((SL>0?1:0)-Z)*Math.min(1,rdt*6);
 upd(rdt);camUpd(rdt);IMP*=Math.pow(.004,rdt);BLK*=Math.pow(.03,rdt);draw();hudTick?.(rdt);cdUI?.();ultUI?.()}
function chosen(dt){
 if(P.k!==1)return;
 P.pyo=1;P.py+=(1-P.py)*Math.min(1,dt*6);
 const ok=!over&&!(P.lt>0)&&P.stun<=0&&P.fc<=0&&P.th<=0&&P.atk<=0;
 if(P.lzC>0){P.lzC-=dt;if(P.lzC<=0){P.lzC=0;P.lzE=CD.laserT}}
 if(P.brC>0){P.brC-=dt;if(P.brC<=0){P.brC=0;P.brE=CD.breathT}}
 const pLz=P.lz,pBr=P.br;
 const wl=ok&&!(P.off.laser>0)&&(btn.lz||K.i)&&P.lzC<=0&&P.lzE>0,wb=ok&&!wl&&!(P.off.breath>0)&&(btn.br||K.u)&&P.brC<=0&&P.brE>0&&P.py>.6;
 P.lz=wl?1:0;P.br=wb?1:0;
 if(wl){P.lzE-=dt;if(P.lzE<=0){P.lzE=0;P.lzC=CD.laserCd}}else if(pLz&&P.lzC<=0){P.lzE=0;P.lzC=CD.laserCd}
 if(wb){P.brE-=dt;if(P.brE<=0){P.brE=0;P.brC=CD.breathCd}}else if(pBr&&P.brC<=0){P.brE=0;P.brC=CD.breathCd}
 if(wb){const n=Math.round(5*QD[Q].pm)+2;for(let i=0;i<n&&parts.length<260;i++)parts.push({k:'f',x:P.cx+P.face*16,y:P.cy+6,vx:P.face*(500+Math.random()*340),vy:(Math.random()-.5)*160-20,l:.44,m:.44,r:9+Math.random()*10,c:['#ffd23a','#ff8a1f','#ff4a10','#fff3b0'][Math.random()*4|0]})}
 if(E.burn>0&&!over){E.burn-=dt;if(parts.length<260&&Math.random()<.6*QD[Q].pm)parts.push({k:'f',x:E.x+(Math.random()-.5)*24,y:E.y-30-Math.random()*60,vx:0,vy:-50,l:.45,m:.45,r:3+Math.random()*4,c:Math.random()<.5?'#ff8a1f':'#ffd23a'})}
 if(P.py>.6&&parts.length<260&&Math.random()<.5*QD[Q].pm)parts.push({k:'f',x:P.x+(Math.random()-.5)*30,y:P.y-30-Math.random()*70,vx:0,vy:-40,l:.5,m:.5,r:2+Math.random()*3,c:'#ffb02a'});
 P.lh=0;
 if(wl){P.la=(()=>{const ex=P.cx+P.face*7,ey=P.cy-1,dx=(E.x-ex)*P.face;return dx>20?Math.max(-.5,Math.min(.9,Math.atan2(E.y-55-ey,dx))):.1})();
  const ex=P.cx+P.face*7,ey=P.cy-1;
  const ux=P.face*Math.cos(P.la),uy=Math.sin(P.la);let L=2000;if(ux)L=Math.min(L,((ux>0?AW:0)-ex)/ux);if(uy>0)L=Math.min(L,(FL-ey)/uy);if(uy<0)L=Math.min(L,-ey/uy);
  const rx=E.x-ex,ry=E.y-55-ey,pr=rx*ux+ry*uy,pd=Math.abs(rx*uy-ry*ux);if(pr>0&&pd<26&&pr<L){L=pr-Math.sqrt(676-pd*pd);P.lh=1}
  P.lx=ex;P.ly=ey;P.ll=Math.max(20,L);P.ux=ux;P.uy=uy;if((P.sk=(P.sk||0)+1)%2===0)spark(ex+ux*P.ll,ey+uy*P.ll,P.lh?4:1,Math.random()<.5?'#ffd23a':'#ff3a22')}
 let bh=0;if(wb){const dx=(E.x-P.x)*P.face;bh=dx>-10&&dx<400&&Math.abs(E.y-55-P.cy-8)<160?1:0}
 if(wl&&P.lh){P.dacc+=DMG.laser*dt;P.dk=1}else if(bh){P.dacc+=DMG.breath*dt;P.dk=2}
 P.tk-=dt;
 if(P.dacc>0&&!over&&(P.tk<=0||!(wl||wb))){P.tk=.1;const d=P.dacc;P.dacc=0;
  if(P.dk===2){hurt(E,d,P.face,'soft','#ff7a1a',2);E.burn=Math.max(E.burn,2.5)}
  else{hurt(E,d,P.face,'soft','#ff2a1a',2);if(E.slow<=0)txt.push({x:E.x,y:E.y-135,l:1,m:1,s:trC('SLOWED')});E.slow=1.2;fx.push({x:P.lx+P.ux*P.ll,y:P.ly+P.uy*P.ll,r:9,l:.22,m:.22})}}}
function mkGS(){const mk=(sz,st)=>{const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d'),r=g.createRadialGradient(sz/2,sz/2,0,sz/2,sz/2,sz/2);st.forEach(q=>r.addColorStop(q[0],q[1]));g.fillStyle=r;g.fillRect(0,0,sz,sz);return c};
 GS={muzzle:mk(64,[[0,'rgba(255,255,255,.95)'],[.4,'rgba(255,60,30,.7)'],[1,'rgba(255,30,10,0)']]),
 hit:mk(64,[[0,'#fff'],[.35,'rgba(255,200,80,.85)'],[1,'rgba(255,40,10,0)']]),
 palm:mk(64,[[0,'rgba(255,255,255,.95)'],[1,'rgba(255,220,60,0)']])}}
function hflame(x,y,k){if(k<.02)return;if(!GS)mkGS();ctx.save();ctx.translate(x,y);if(Q===2)ctx.globalCompositeOperation='lighter';const R=13*k;
 for(let i=0;i<3;i++){const a=(i-1)*.55,h=R*(2.3-Math.abs(i-1)*.6)*(1+.25*Math.sin(T*30+i*2.1)),sx=Math.sin(a)*R*1.2;ctx.fillStyle=i===1?'#ffcc1a':'#ff8a1f';ctx.beginPath();ctx.moveTo(-R*.6,0);ctx.quadraticCurveTo(-R*.3+sx,-h*.6,sx,-h);ctx.quadraticCurveTo(R*.3+sx,-h*.5,R*.6,0);ctx.closePath();ctx.fill()}
 ctx.drawImage(GS.palm,-R*1.2,-R*1.5,R*2.4,R*2.4);ctx.restore()}
function chosenFx(){hflame(P.hx,P.hy,P.py);hflame(P.bx,P.by,P.py);
 if(!P.lz)return;if(!GS)mkGS();
 const hi=QD[Q].bgd,fl=1+.12*Math.sin(T*70),ux=P.ux,uy=P.uy,ex=P.lx+ux*P.ll,ey=P.ly+uy*P.ll;
 const B=[-1,1].map(s=>[P.lx-uy*s*4.5,P.ly+ux*s*4.5,ex-uy*s*1.5,ey+ux*s*1.5]);
 const path=()=>{ctx.beginPath();for(const b of B){ctx.moveTo(b[0],b[1]);ctx.lineTo(b[2],b[3])}};
 ctx.save();ctx.lineCap='round';if(hi>1)ctx.globalCompositeOperation='lighter';
 const lay=hi?[['rgba(255,30,10,.18)',24],['rgba(255,30,10,.4)',13],['#ff2a1a',6],['#ffd0c0',2.6]]:[['#ff2a1a',6],['#fff',2]];
 for(const[c,w]of lay){ctx.strokeStyle=c;ctx.lineWidth=w*fl;path();ctx.stroke()}
 if(hi){ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2;ctx.setLineDash([16,22]);ctx.lineDashOffset=-T*520;path();ctx.stroke();ctx.setLineDash([])}
 const m=18*fl;ctx.drawImage(GS.muzzle,P.lx-m,P.ly-m,m*2,m*2);
 if(P.lh){const r=(22+8*Math.sin(T*50))*(hi?1.2:1),rr=r*1.6;ctx.drawImage(GS.hit,ex-rr,ey-rr,rr*2,rr*2);
  if(hi){ctx.strokeStyle='#ffe9a0';ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<8;i++){const a=T*9+i*.785,l1=r*(.8+.5*Math.sin(T*40+i*3));ctx.moveTo(ex+Math.cos(a)*r*.5,ey+Math.sin(a)*r*.5);ctx.lineTo(ex+Math.cos(a)*(r*.5+l1),ey+Math.sin(a)*(r*.5+l1))}ctx.stroke();
   ctx.strokeStyle='rgba(255,120,60,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(ex,ey,r*(1+.6*((T*6)%1)),0,6.283);ctx.stroke()}}
 ctx.restore()}
function drawF(S){if(FH(S.k,'draw',S))return;const c=CHS[S.k];BAND=c.band;man(S,c.col,S.k===2||S.k===4,S.k===2?9:S.k===4?8:10)}
function fFx(S){
 if(S.k===1){const p=P;P=S;chosenFx();P=p}
 if(S.ring>0){const r=1-S.ring/.6;ctx.strokeStyle=`rgba(255,42,16,${1-r})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(S.hx,S.hy,10+r*70,0,6.283);ctx.stroke();ctx.fillStyle=`rgba(255,200,180,${(1-r)*.7})`;ctx.beginPath();ctx.arc(S.hx,S.hy,16*(1-r),0,6.283);ctx.fill()}
 if(S.fc>0){const j=S.fr>=46?(Math.random()-.5)*3:0,b=bpos(S);ball(b[0]+j,b[1]+j,S.fr,S.face,0,S.fr/S.cap,S.k===1?1:0)}
 if(S.k===0&&QD[Q].pm>.2&&parts.length<220&&Math.random()<.35*QD[Q].pm){
  const pts=[[S.hx,S.hy],[S.bx,S.by]];
  for(const[px,py] of pts){if(Math.random()<.5)parts.push({k:'bs',x:px+(Math.random()-.5)*10,y:py+(Math.random()-.5)*8,vx:(Math.random()-.5)*40,vy:-30-Math.random()*50,l:.35+Math.random()*.25,m:.5,r:1.5+Math.random()*1.8})}};FH(S.k,'fx',S)}
