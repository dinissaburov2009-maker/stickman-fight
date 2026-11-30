/* js/fighters-main-5.js — бойцы 24/25/26: ульты, ИИ, FIGHTERS[24..26] */
function scUltDraw(U){
 const S=U.s,O=U.o,d=U.dir,F=U.sf;if(!F)return;
 ctx.save();ctx.lineCap=ctx.lineJoin='round';
 for(const st of F.streaks){
  const q=st.l/st.m,dx=st.x1-st.x0,dy=st.y1-st.y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,sd=st.sd||1;
  ctx.globalAlpha=q*.92;
  for(let k=0;k<4;k++){
   const off=(k-1.5)*9*(.4+.6*q)+Math.sin(sd*7+k*3)*4,s0=k*.08,s1=1-k*.06;
   const x0=st.x0+dx*s0+nx*off,y0=st.y0+dy*s0+ny*off,x1=st.x0+dx*s1+nx*off*.4,y1=st.y0+dy*s1+ny*off*.4;
   ctx.strokeStyle=k===1?'#eaffea':(k===2?'#86efac':'#39ff14');
   ctx.lineWidth=(k===1?2.2:1.6)*q+.5;
   ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  }
  ctx.strokeStyle='rgba(57,255,20,.34)';ctx.lineWidth=14*q+2;
  ctx.beginPath();ctx.moveTo(st.x0,st.y0);ctx.lineTo(st.x1,st.y1);ctx.stroke();
  ctx.strokeStyle='#39ff14';ctx.lineWidth=3.2*q+1;
  ctx.beginPath();ctx.moveTo(st.x0,st.y0);
  for(let j=1;j<6;j++){const u=j/6,joff=Math.sin(sd*13+j*5.7+T*30)*14*Math.sin(u*Math.PI);ctx.lineTo(st.x0+dx*u+nx*joff,st.y0+dy*u+ny*joff)}
  ctx.lineTo(st.x1,st.y1);ctx.stroke();
  ctx.strokeStyle='#fff';ctx.lineWidth=1.4*q;ctx.stroke();
 }
 for(const sl of(F.slashes||[])){
  const q=sl.l/sl.m,p=1-q,r=sl.r*(.75+.4*p);
  ctx.save();ctx.translate(sl.x,sl.y);ctx.rotate(sl.ang);ctx.globalAlpha=q;
  ctx.fillStyle='rgba(57,255,20,.48)';
  ctx.beginPath();ctx.moveTo(-r,0);ctx.quadraticCurveTo(0,-14*q,r,0);ctx.quadraticCurveTo(0,14*q,-r,0);ctx.fill();
  ctx.fillStyle='#fff';
  ctx.beginPath();ctx.moveTo(-r*.85,0);ctx.quadraticCurveTo(0,-4.5*q,r*.85,0);ctx.quadraticCurveTo(0,4.5*q,-r*.85,0);ctx.fill();
  ctx.restore();
 }
 for(const fl of F.fl){
  const q=fl.l/fl.m,p=1-q,r=fl.r*(.5+1.35*ease(p));ctx.globalAlpha=q;
  ctx.strokeStyle='#39ff14';ctx.lineWidth=4.5*q+1;ctx.beginPath();ctx.arc(fl.x,fl.y,r,0,6.283);ctx.stroke();
  ctx.strokeStyle='#eaffea';ctx.lineWidth=2*q;ctx.beginPath();ctx.arc(fl.x,fl.y,r*.65,0,6.283);ctx.stroke();
  ctx.fillStyle='rgba(180,255,190,'+(.4*q)+')';ctx.beginPath();ctx.arc(fl.x,fl.y,fl.r*.42*q,0,6.283);ctx.fill();
  ctx.fillStyle='#fff';
  for(let a=0;a<4;a++){ctx.save();ctx.translate(fl.x,fl.y);ctx.rotate(a*.785+(fl.rot||0));const sr=fl.r*(a%2?.6:1.05)*q;ctx.beginPath();ctx.moveTo(-sr,0);ctx.lineTo(0,-2.6*q);ctx.lineTo(sr,0);ctx.lineTo(0,2.6*q);ctx.closePath();ctx.fill();ctx.restore()}
 }
 for(const p of(F.sp||[])){
  const q=p.l/p.m;ctx.globalAlpha=q;
  ctx.strokeStyle='rgba(57,255,20,.45)';ctx.lineWidth=p.w*2.1*q+.6;
  ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.035,p.y-p.vy*.035);ctx.stroke();
  ctx.strokeStyle=p.c;ctx.lineWidth=p.w*.9*q+.4;ctx.stroke();
 }
 for(const ar of(F.arcs||[])){
  const q=ar.l/ar.m;ctx.globalAlpha=q;
  for(const[c,w]of[['rgba(57,255,20,.48)',5*q],['#39ff14',2.4*q],['#eaffea',1*q]]){
   ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
   ar.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  }
 }
 if(S.scEyes>0&&(U.ph==='eyeGlow'||U.ph==='laser')){
  const eyes=[[S.cx+d*8,S.cy-3],[S.cx+d*4,S.cy+2]],k=Math.min(1.3,S.scEyes);
  if(U.ph==='laser'){
   const sg=Math.sign(Math.sin(O.rot))||d,TG=[[O.x+sg*34,FL-16],[O.x-sg*24,FL-10]],fl=1+.12*Math.sin(T*58),sh=.5+.5*Math.sin(T*18);
   const c1=`rgb(${Math.round(15+42*sh)},255,${Math.round(10+20*sh)})`,c2=`rgb(${Math.round(85+50*sh)},255,${Math.round(60+45*sh)})`;
   ctx.globalCompositeOperation='source-over';
   for(let ei=0;ei<2;ei++){
    const[ex,ey]=eyes[ei],[tx,ty]=TG[ei],gr=ctx.createLinearGradient(ex,ey,tx,ty),p0=(T*2.8+ei*.5)%1;
    gr.addColorStop(0,'#5cff3b');gr.addColorStop(Math.max(.02,p0*.9),'#18d810');gr.addColorStop(Math.min(.98,p0*.9+.08),'#b8ffaa');gr.addColorStop(1,'#39ff14');
    {const L0=Math.hypot(tx-ex,ty-ey)||1,ux=(tx-ex)/L0,uy=(ty-ey)/L0,px=-uy,py=ux;
     ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';
     ctx.globalAlpha=.13+.05*Math.sin(T*30+ei);ctx.strokeStyle='#39ff14';ctx.lineWidth=46*fl;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(tx,ty);ctx.stroke();
     ctx.lineWidth=1.8;ctx.globalAlpha=.85;ctx.strokeStyle='#9bff7e';ctx.beginPath();
     const sd=Math.floor(T*22)+ei*9;
     for(let j=0;j<6;j++){const h=Math.sin((sd+j*3.7)*12.9898)*43758.5453,u=.1+.8*(h-Math.floor(h)),sd2=j%2?1:-1,bx=ex+(tx-ex)*u,by=ey+(ty-ey)*u;let qx=bx,qy=by;ctx.moveTo(qx,qy);
      for(let s=1;s<=3;s++){const jj=Math.sin((sd+j*5+s*2.1)*78.233)*43758.5453,jv=jj-Math.floor(jj);qx+=px*sd2*(14+jv*16)+ux*(jv-.5)*14;qy+=py*sd2*(14+jv*16)+uy*(jv-.5)*14;ctx.lineTo(qx,qy)}}
     ctx.stroke();ctx.restore()}
    for(const[c,w]of[['rgba(20,210,16,.34)',27],[c1,14.5],[gr,7.5],['#d6ffcc',2.4+.7*Math.sin(T*46+ei)]]){
     ctx.globalAlpha=1;ctx.strokeStyle=c;ctx.lineWidth=w*fl;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(tx,ty);ctx.stroke();
    }
    const vx=tx-ex,vy=ty-ey,L=Math.hypot(vx,vy)||1,nx=-vy/L,ny=vx/L;
    ctx.strokeStyle='#39ff14';ctx.lineWidth=2.2;ctx.globalAlpha=.9;ctx.beginPath();
    for(let j=0;j<=14;j++){
     const u=j/14,off=Math.sin(u*20-T*46+ei*2.3)*Math.sin(u*Math.PI)*11;
     const px=ex+vx*u+nx*off,py=ey+vy*u+ny*off;j?ctx.lineTo(px,py):ctx.moveTo(px,py);
    }
    ctx.stroke();
    for(let p=0;p<3;p++){
     const u=(T*3.8+p/3+ei*.25)%1,gx=ex+vx*u,gy=ey+vy*u,gr2=6.5+2.8*Math.sin(T*35+p);
     ctx.globalAlpha=.9*Math.sin(u*Math.PI);ctx.fillStyle='#a8ff96';
     ctx.beginPath();ctx.ellipse(gx,gy,gr2*1.9,gr2*.35,Math.atan2(vy,vx),0,6.283);ctx.fill();
    }
   }
   ctx.globalAlpha=.75;ctx.strokeStyle='#8aff75';ctx.lineWidth=1.3;ctx.setLineDash([16,18]);ctx.lineDashOffset=-T*840;
   ctx.beginPath();ctx.moveTo(eyes[0][0],eyes[0][1]);ctx.lineTo(TG[0][0],TG[0][1]);ctx.stroke();ctx.setLineDash([]);
   for(let ti=0;ti<2;ti++){const tx=TG[ti][0],ir=(26+8*Math.sin(T*48+ti))*(ti?.8:1),ringU=(T*3.4+ti*.4)%1;
   ctx.globalAlpha=.7;ctx.fillStyle='#39ff14';ctx.beginPath();ctx.ellipse(tx,FL-4,ir*1.65,ir*.5,0,0,6.283);ctx.fill();
   ctx.globalAlpha=.95;ctx.fillStyle='#a8ff96';ctx.beginPath();ctx.ellipse(tx,FL-4,ir*.65,ir*.2,0,0,6.283);ctx.fill();
   ctx.globalAlpha=(1-ringU)*.85;ctx.strokeStyle=c2;ctx.lineWidth=3*(1-ringU)+1;
   ctx.beginPath();ctx.ellipse(tx,FL-4,(18+68*ringU)*1.45,(18+68*ringU)*.36,0,0,6.283);ctx.stroke()}
  }
  ctx.globalCompositeOperation='source-over';
  for(let ei=0;ei<2;ei++){
   const[ex,ey]=eyes[ei],r=(14+6*Math.sin(T*44+ei))*k;ctx.globalAlpha=.95;
   ctx.fillStyle='rgba(57,255,20,.68)';ctx.beginPath();ctx.arc(ex,ey,r,0,6.283);ctx.fill();
   ctx.fillStyle='#39ff14';
   for(const a of[0,1.5708,.785+T*4,2.356+T*4]){
    const sc=a%1.5708?.9:1.9;ctx.save();ctx.translate(ex,ey);ctx.rotate(a);
    ctx.beginPath();ctx.moveTo(-r*sc,0);ctx.lineTo(0,-2.6*k);ctx.lineTo(r*sc,0);ctx.lineTo(0,2.6*k);ctx.closePath();ctx.fill();ctx.restore();
   }
   ctx.fillStyle='#eaffea';ctx.beginPath();ctx.arc(ex,ey,2.2*k,0,6.283);ctx.fill();
  }
 }
 if(U.ph==='nuke'&&F.nuke){
  const u=clp(U.pt/1.35,0,1),nx=F.nuke.x,ny=F.nuke.y,al=clp((1-u)/.35,0,1);
  if(Q===2)ctx.globalCompositeOperation='lighter';
  const swR=80+740*ease(u);
  ctx.globalAlpha=.75*al;ctx.strokeStyle='#86efac';ctx.lineWidth=16*(1-u*.7);
  ctx.beginPath();ctx.ellipse(nx,ny-4,swR,swR*.16,0,0,6.283);ctx.stroke();
  ctx.strokeStyle='#fff';ctx.lineWidth=5*(1-u*.7);ctx.stroke();
  const stemH=440*ease(Math.min(1,u*1.7)),capY=ny-stemH,capR=48+220*ease(Math.min(1,u*1.4));
  ctx.globalAlpha=.8*al;ctx.fillStyle='rgba(34,197,94,.45)';
  ctx.beginPath();ctx.ellipse(nx,ny-20,capR*1.25,capR*.5,0,Math.PI,0);ctx.fill();
  ctx.fillStyle='rgba(74,222,128,.72)';ctx.fillRect(nx-capR*.22,capY,capR*.44,stemH);
  ctx.fillStyle='rgba(234,255,234,.75)';ctx.fillRect(nx-capR*.09,capY,capR*.18,stemH);
  ctx.fillStyle='rgba(22,163,74,.78)';ctx.beginPath();ctx.ellipse(nx,capY,capR,capR*.55,0,0,6.283);ctx.fill();
  ctx.fillStyle='rgba(74,222,128,.85)';ctx.beginPath();ctx.ellipse(nx,capY+6,capR*.76,capR*.4,0,0,6.283);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.88)';ctx.beginPath();ctx.ellipse(nx,capY+12,capR*.42,capR*.22,0,0,6.283);ctx.fill();
  ctx.strokeStyle='rgba(234,255,234,.7)';ctx.lineWidth=6*al;
  ctx.beginPath();ctx.ellipse(nx,ny-stemH*.55,capR*.75,capR*.16,0,0,6.283);ctx.stroke();
  if(u<.25){
   const fl=(1-u/.25)*.7;ctx.setTransform(1,0,0,1,0,0);
   ctx.fillStyle='rgba(220,255,220,'+fl+')';ctx.fillRect(0,0,W,H);
  }
 }
 ctx.restore()}
function tkF3(dt){
 for(let i=wthTr.length-1;i>=0;i--){wthTr[i].l-=dt;if(wthTr[i].l<=0)wthTr.splice(i,1)}
 for(let i=tnSh.length-1;i>=0;i--){const s=tnSh[i];s.l-=dt;if(s.l<=0){tnSh.splice(i,1);continue}s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=1100*dt;s.rot+=s.rv*dt;if(s.y>FL){s.y=FL;s.vy*=-.35;s.vx*=.7}}
 if(ULT.on)return;
 for(const S of[F1,F2]){if(!S)continue;
  if(S.wthcd>0)S.wthcd=Math.max(0,S.wthcd-dt);
  if(S.dla!=null&&S.dla<1&&S.k===24)S.dla=Math.min(1,S.dla+dt*4.5);
  if(S.t1cd>0)S.t1cd=Math.max(0,S.t1cd-dt);
  if(S.t2cd>0)S.t2cd=Math.max(0,S.t2cd-dt);
  if(S.shld>0){S.shld-=dt;if(S.shld<=0){S.shld=0;S.t2cd=15}}
  if(S.t1w>0){S.t1w-=dt;if(S.y<FL-2)S.vy=Math.max(S.vy,900);
   if(S.t1w<=0&&!S.t1d){S.t1d=1;S.y=FL;S.vy=0;const O=opp3(S);
    shake=Math.max(shake,18);fx.push({x:S.x,y:FL-6,r:48,l:.38,m:.38});tnShards(S.x,FL,14);
    for(let i=0;i<10;i++)parts.push({k:'f',x:S.x+rnd(-45,45),y:FL-6,vx:rnd(-130,130),vy:-rnd(20,70),l:.5,m:.5,r:rnd(6,12),c:'#a1a1aa'});
    if(O&&!over&&Math.abs(O.x-S.x)<230&&O.y>FL-130){const blk=!!O.blk;hurt(O,70,O.x>=S.x?1:-1,'stag','#d4d4d8',14);if(!blk)O.stun=Math.max(O.stun,.5)}}
  }
 }
 scTick(dt);sc4Tick(dt)}
tkF3.reset=()=>{wthTr.length=tnSh.length=0};
function drF3(){
 for(const tr of wthTr){const a=tr.l/tr.m;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='#c084fc';ctx.lineWidth=14*a;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(tr.x0,tr.y);ctx.lineTo(tr.x1,tr.y);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=4*a;ctx.stroke();ctx.restore()}
 for(const s of tnSh){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.rot);ctx.globalAlpha=Math.min(1,s.l/.25);ctx.fillStyle='#52525b';ctx.strokeStyle='#e4e4e7';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-s.r,-s.r*.5);ctx.lineTo(s.r*.8,-s.r*.8);ctx.lineTo(s.r,s.r*.6);ctx.lineTo(-s.r*.4,s.r);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
 sc4Draw()}
function tnAi(S,O,dt){
 const a=S.ai||(S.ai={t:0,act:'move',jt:0,bt:0}),dx=O.x-S.x,adx=Math.abs(dx),dir=dx>0?1:-1,b={hit:0,fi:0,lz:0,br:0,jmp:0,blk:0};
 if(S.uc>=100&&!(S.off&&S.off.ult>0)&&!ULT.req&&!ULT.on&&!over&&Math.random()<dt*1.5){ULT.req=[S,O];return{mx:0,b}}
 if(S.atk<=0&&!(S.lt>0)&&!(S.stun>0))S.face=dir;
 if(a.bt>0){a.bt-=dt;b.blk=1;return{mx:0,b}}
 a.t-=dt;
 if(a.t<=0){
  a.t=.22+Math.random()*.25;a.act='move';const r=Math.random(),off=S.off||{};
  if(O.atk>0&&adx<115&&S.shld<=0&&r<.22){a.bt=.25;b.blk=1;return{mx:0,b}}
  if(S.shld<=0&&S.t2cd<=0&&!(off.ab2>0)&&adx<320&&r<.48)tnShield(S);
  else if(adx<205&&S.t1cd<=0&&!(off.ab1>0)&&r<.68)tnSlam(S);
  else if(adx<82)a.act='melee';
 }
 let mx=0;
 if(S.t1w>0)mx=0;
 else if(a.act==='melee'||adx<68){b.hit=1;if(adx>64)mx=dir}
 else if(adx>80)mx=dir;
 if(a.jt>0)a.jt-=dt;
 else if(S.y>=FL-2&&((O.y<FL-85&&Math.random()<dt*2)||(Math.random()<dt*.25))){b.jmp=1;a.jt=.5+Math.random()*.4}
 return{mx,b}}
function wthAi(S,O,dt){
 const a=S.ai||(S.ai={t:0,act:'move',jt:0,bt:0}),dx=O.x-S.x,adx=Math.abs(dx),dir=dx>0?1:-1,b={hit:0,fi:0,lz:0,br:0,jmp:0,blk:0};
 if(S.atk<=0&&!(S.lt>0)&&!(S.stun>0))S.face=dir;
 if(a.bt>0){a.bt-=dt;b.blk=1;return{mx:0,b}}
 a.t-=dt;
 if(a.t<=0){
  a.t=.22+Math.random()*.25;a.act='move';const r=Math.random(),off=S.off||{};
  if(O.atk>0&&adx<115&&r<.22){a.bt=.25;b.blk=1;return{mx:0,b}}
  if(adx>100&&adx<560&&S.wthcd<=0&&!(off.ab1>0)&&r<.65)wthDash(S);
  else if(adx<76)a.act='melee';
 }
 let mx=0;
 if(a.act==='melee'||adx<68){b.hit=1;if(adx>64)mx=dir}
 else if(adx>80)mx=dir;
 if(a.jt>0)a.jt-=dt;
 else if(S.y>=FL-2&&((O.y<FL-85&&Math.random()<dt*2)||(Math.random()<dt*.25))){b.jmp=1;a.jt=.5+Math.random()*.4}
 return{mx,b}}
function scAi(S,O,dt){
 const a=S.ai||(S.ai={t:0,act:'move',jt:0,bt:0}),dx=O.x-S.x,adx=Math.abs(dx),dir=dx>0?1:-1,b={hit:0,fi:0,lz:0,br:0,jmp:0,blk:0};
 if(S.uc>=100&&!(S.off&&S.off.ult>0)&&!ULT.req&&!ULT.on&&!over&&Math.random()<dt*1.6){ULT.req=[S,O];return{mx:0,b}}
 if(S.atk<=0&&!(S.lt>0)&&!(S.stun>0))S.face=dir;
 if(S.scTk>0||S.sc3t>0||S.sc4t>0)return{mx:0,b};
 if(a.bt>0){a.bt-=dt;b.blk=1;return{mx:0,b}}
 a.t-=dt;
 if(a.t<=0){
  a.t=.2+Math.random()*.22;a.act='move';const r=Math.random(),off=S.off||{};
  if(S.hp<=S.mhp*.55&&!S.scHealUsed&&!(off.ab1>0)){scHeal(S);return{mx:0,b}}
  if(O.atk>0&&adx<115&&r<.28){a.bt=.25;b.blk=1;return{mx:0,b}}
  if(S.has4&&S.sc4cd<=0&&S.sc4E>0&&!(off.ab4>0)&&adx>95&&r<.38)scEyeLasers(S);
  else if(S.sc2cd<=0&&!(off.ab2>0)&&r<.5)scTelekinesis(S);
  else if(S.sc3cd<=0&&!(off.ab3>0)&&adx>95&&r<.72)scTpSmash(S);
  else if(adx<78)a.act='melee';
 }
 let mx=0;
 if(a.act==='melee'||adx<68){b.hit=1;if(adx>64)mx=dir}
 else if(adx>82)mx=dir;
 if(a.jt>0)a.jt-=dt;
 else if(S.y>=FL-2&&((O.y<FL-85&&Math.random()<dt*2.4)||(Math.random()<dt*.32))){b.jmp=1;a.jt=.45+Math.random()*.4}
 return{mx,b}}
fwChain('phys',(S,dt)=>{if(S.tkBound>0){S.flash-=dt;return 1}});
fwChain('enemyAI',dt=>{if(E.tkBound>0){E.atk=0;E.mv*=Math.pow(.01,dt);E.vy=0;return 1}});
fwChain('ai',(S,O,dt)=>{if(S.tkBound>0)return{mx:0,b:{}}});
fwChain('noUlt',S=>S.tkBound>0||S.sc3t>0?1:0);
fwChain('ultStart',(S,O)=>{scClr(S,O)});
fwChain('fx',S=>{
 if(!(S.tkBound>0))return;
 ctx.save();ctx.translate(S.x,S.y-52);ctx.rotate(S.rot||0);
 const pulse=.85+.15*Math.sin(T*20);
 for(const[ang,ry]of[[.32,12],[-.32,12],[0,16]]){
  ctx.save();ctx.rotate(ang);
  ctx.strokeStyle='rgba(22,163,74,.55)';ctx.lineWidth=7*pulse;ctx.beginPath();ctx.ellipse(0,0,28,ry,0,0,6.283);ctx.stroke();
  ctx.strokeStyle='#39ff14';ctx.lineWidth=3.2;ctx.setLineDash([7,5]);ctx.lineDashOffset=T*90*(ang>=0?1:-1);ctx.stroke();
  ctx.strokeStyle='#eaffea';ctx.lineWidth=1.2;ctx.stroke();
  ctx.restore();
 }
 ctx.restore()});
FIGHTERS[24]={
 start(S){S.wthcd=0;S.shld=0;S.dla=1},
 cast(S,O,n){if(n===1)return wthDash(S)},
 cdUI(S){cdX(S,'bWth','ab1',(S.wthcd||0)/8,S.wthcd>0?Math.ceil(S.wthcd):'','');cdBlk(S)},
 draw(S){BAND=0;man(S,CHS[24].col,false,9.5);return 1},
 head(S,f,hy){
  ctx.save();ctx.translate(0,hy);ctx.scale(f,1);ctx.lineCap=ctx.lineJoin='round';
  ctx.fillStyle='#2e1065';ctx.strokeStyle='#c084fc';ctx.lineWidth=2.4;
  ctx.beginPath();ctx.moveTo(-19,12);ctx.quadraticCurveTo(-18,-22,4,-22);ctx.quadraticCurveTo(18,-18,16,-2);ctx.lineTo(12,12);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#0b021a';ctx.beginPath();ctx.arc(3,0,10,0,6.283);ctx.fill();
  ctx.fillStyle='#e9d5ff';ctx.beginPath();ctx.ellipse(7,-2,4.5,2.3,0,0,6.283);ctx.fill();
  ctx.restore()},
 gear(S,f,aF,aB,SY){
  ctx.save();ctx.lineCap=ctx.lineJoin='round';
  const wv=Math.sin(T*8)*6,drag=(S.mv||0)*14;
  ctx.fillStyle='rgba(76,29,149,.88)';ctx.strokeStyle='#c084fc';ctx.lineWidth=2.4;
  ctx.beginPath();ctx.moveTo(f*5,SY-4);ctx.quadraticCurveTo(-f*(22+drag),SY+14,-f*(34+drag),18+wv);ctx.lineTo(-f*(14+drag*.5),24-wv*.5);ctx.lineTo(-f*2,2);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#5b21b6';ctx.beginPath();ctx.ellipse(0,SY-2,12,5,0,0,6.283);ctx.fill();ctx.stroke();
  ctx.restore()},
 ai(S,O,dt){return wthAi(S,O,dt)}};
FIGHTERS[25]={
 start(S){S.t1cd=S.t2cd=S.t1w=S.t1d=S.shld=0;S.bigFist=1},
 cast(S,O,n){if(n===1)return tnSlam(S);if(n===2)return tnShield(S)},
 cdUI(S){
  cdX(S,'bT1','ab1',(S.t1cd||0)/9,S.t1cd>0?Math.ceil(S.t1cd):'','');
  cdX(S,'bT2','ab2',(S.t2cd||0)/15,S.t2cd>0?Math.ceil(S.t2cd):'',S.shld>0?S.shld.toFixed(1):'');
  $('#bT2')?.classList.toggle('on',S.shld>0);cdBlk(S)},
 draw(S){BAND=0;man(S,CHS[25].col,true,15);return 1},
 head(S,f,hy){
  ctx.save();ctx.translate(0,hy);ctx.scale(f,1);ctx.lineCap=ctx.lineJoin='round';
  ctx.fillStyle='#52525b';ctx.strokeStyle='#e4e4e7';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.arc(0,0,15,Math.PI*.85,Math.PI*2.15);ctx.lineTo(14,8);ctx.lineTo(-14,8);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#18181b';ctx.fillRect(1,-4,14,6);ctx.strokeRect(1,-4,14,6);
  ctx.fillStyle='#f4f4f5';ctx.fillRect(5,-2,8,2.5);
  ctx.restore()},
 gear(S,f,aF,aB,SY){
  ctx.save();ctx.lineCap=ctx.lineJoin='round';
  ctx.fillStyle='#52525b';ctx.strokeStyle='#e4e4e7';ctx.lineWidth=2.6;
  ctx.beginPath();ctx.roundRect(-13,SY-4,26,30,6);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(-f*5,SY-2,12,0,6.283);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(f*5,SY-2,10,0,6.283);ctx.fill();ctx.stroke();
  const fs=S.bigFist||1;
  ctx.beginPath();ctx.arc(aB[2],aB[3],9,0,6.283);ctx.fill();ctx.stroke();
  ctx.save();ctx.translate(aF[2],aF[3]);ctx.scale(fs,fs);
  ctx.fillStyle=fs>1.2?'#a1a1aa':'#52525b';ctx.strokeStyle=fs>1.2?'#fff':'#e4e4e7';ctx.lineWidth=2.6;
  ctx.beginPath();ctx.arc(0,0,10,0,6.283);ctx.fill();ctx.stroke();
  ctx.restore();
  ctx.restore()},
 pose(S,r){
  if(S.t1w>0&&!ULT.on&&!(S.lt>0)&&!(S.stun>0)){const k=ease(1-S.t1w/.26);r[0]=2.6-k*1.2;r[1]=2.7-k*1.1;r[2]=2.4-k*1.1;r[3]=2.5-k;r[8]=-.18+k*.42}
  return r},
 fx(S){
  if(!(S.shld>0))return;
  ctx.save();ctx.translate(S.x,S.y-50);
  const pulse=.88+.12*Math.sin(T*12);
  ctx.fillStyle='rgba(161,161,170,.18)';ctx.strokeStyle='rgba(228,228,231,'+(pulse*.85)+')';ctx.lineWidth=3;
  ctx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;i?ctx.lineTo(Math.cos(a)*54,Math.sin(a)*64):ctx.moveTo(Math.cos(a)*54,Math.sin(a)*64)}ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-40,-20+((T*60)%50));ctx.lineTo(40,-20+((T*60)%50));ctx.stroke();
  ctx.restore()},
 ai(S,O,dt){return tnAi(S,O,dt)},
 ultStart(S,O){const U=ULT;U.cf={};U.hs=0;S.bigFist=1;S.shld=0},
 ultUpd:tnUlt,
 ultPose(S,o,U){if(S===U.s)return tnUltPose(S,o,U)},
 ultEnd(U){if(U.s){U.s.bigFist=1;U.s.y=FL}},
 ultReset(){wthTr.length=tnSh.length=0;for(const f of[F1,F2])if(f){f.bigFist=1;f.shld=0}}};
FIGHTERS[26]={
 keepQ:1,
 start(S){S.scHealUsed=false;S.scHealFx=0;S.sc2cd=0;S.scTk=0;S.sc3cd=0;S.sc3t=0;S.sc3ph='';S.sc3hit=0;S.sc4cd=0;S.sc4t=0;S.sc4E=3.0;S.sc4ai=0;S.sc4acc=0;S.sc4tk=.1;S.sc4lh=0;S.tkBound=0;S.tkVx=0;S.tkVy=0;S.tkWcd=0;S.scEyes=0;S.nof=0},
 cast(S,O,n){
  if(n===1)return scHeal(S);
  if(n===2)return scTelekinesis(S);
  if(n===3)return scTpSmash(S);
  if(n===4)return scEyeLasers(S)},
 cdUI(S){
  const o=S.off||{};
  if(o.ab1>0)cdSet('bSc1',1,'OFF','');else if(S.scHealUsed)cdSet('bSc1',1,'USED','');else cdSet('bSc1',0,'','1');
  cdX(S,'bSc2','ab2',(S.sc2cd||0)/15,S.sc2cd>0?Math.ceil(S.sc2cd):'',S.scTk>0?S.scTk.toFixed(1):'');
  $('#bSc2')?.classList.toggle('on',S.scTk>0);
  cdX(S,'bSc3','ab3',(S.sc3cd||0)/10,S.sc3cd>0?Math.ceil(S.sc3cd):'','');
  if(S.has4){
   cdX(S,'bSc4','ab4',(S.sc4cd||0)/CD.sc4,S.sc4cd>0?Math.ceil(S.sc4cd):'',S.sc4cd<=0&&S.sc4E<2.95?S.sc4E.toFixed(1):'');
   $('#bSc4')?.classList.toggle('on',S.sc4t>0)}
  cdBlk(S)},
 hurt(b,dmg,dir,kt){if(isInvuln(b)&&kt!=='ult')return 1},
 phys(S,dt){if(S.sc3t>0){S.flash-=dt;S.y=clp(S.y,172,FL);S.x=clp(S.x,51,AW-51);return 1}},
 draw(S){BAND=0;man(S,CHS[26].col,false,10.5);scLightning(S);return 1},
 head(S,f,hy){
  if(!(S.scEyes>0))return;
  ctx.save();ctx.translate(0,hy);ctx.scale(f,1);
  const k=S.scEyes;
  for(const[ex,ey]of[[7,-2],[3,2]]){
   ctx.fillStyle='rgba(57,255,20,'+(.55*k)+')';ctx.beginPath();ctx.arc(ex,ey,6.5*k,0,6.283);ctx.fill();
   ctx.fillStyle='#eaffea';ctx.beginPath();ctx.arc(ex,ey,2.5*k,0,6.283);ctx.fill();
  }
  ctx.restore()},
 pose(S,r){
  if(ULT.on||S.lt>0||S.stun>0)return r;
  if(S.sc4t>0){const w=Math.sin(T*18)*.03;r[0]=-.15+w;r[1]=-.25;r[2]=.15-w;r[3]=.25;r[8]=-.04}
  else if(S.scTk>0){r[0]=1.57;r[1]=1.57;r[8]=.08}
  else if(S.sc3t>0){
   if(S.sc3ph==='charge'){const k=ease(clp(S.sc3t/.25,0,1));r[0]=2.6*k+.3*(1-k);r[1]=2.8*k+.6*(1-k);r[2]=2.3*k;r[3]=2.5*k;r[8]=-.22*k}
   else if(S.sc3ph==='smash'){const k=ease(clp(S.sc3t/.12,0,1));r[0]=2.6-2.2*k;r[1]=2.8-1.9*k;r[2]=2.3-2.0*k;r[3]=2.5-1.7*k;r[8]=-.22+.65*k}
  }else if(S.scHealFx>0){const k=Math.sin(Math.PI*clp(S.scHealFx/.7,0,1));r[0]+=2.1*k;r[1]+=2.2*k;r[2]-=2.1*k;r[3]-=2.2*k}
  return r},
 fx(S){
  if(S.scTk>0){
   ctx.save();ctx.lineCap='round';
   ctx.fillStyle='rgba(57,255,20,.65)';ctx.beginPath();ctx.arc(S.hx,S.hy,12+Math.sin(T*24)*3,0,6.283);ctx.fill();
   ctx.fillStyle='#eaffea';ctx.beginPath();ctx.arc(S.hx,S.hy,5,0,6.283);ctx.fill();
   const O=opp3(S);
   if(O&&O.tkBound>0){
    ctx.strokeStyle='rgba(57,255,20,.32)';ctx.lineWidth=3.5;ctx.setLineDash([12,10]);ctx.lineDashOffset=-T*260;
    ctx.beginPath();ctx.moveTo(S.hx,S.hy);ctx.lineTo(O.x,O.y-52);ctx.stroke();ctx.setLineDash([]);
   }
   ctx.restore();
  }
  if(S.sc3t>0&&S.sc3ph==='charge'){
   const r=12+10*ease(clp(S.sc3t/.3,0,1));
   ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';
   for(const[px,py]of[[S.hx,S.hy],[S.bx,S.by]]){
    ctx.fillStyle='rgba(57,255,20,.6)';ctx.beginPath();ctx.arc(px,py,r*1.6,0,6.283);ctx.fill();
    ctx.fillStyle='#86efac';ctx.beginPath();ctx.arc(px,py,r*.85,0,6.283);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px,py,r*.4,0,6.283);ctx.fill();
   }
   ctx.restore();
  }},
 ai(S,O,dt){return scAi(S,O,dt)},
 ultStart(S,O){const U=ULT;U.man=1;U.hs=0;S.scEyes=0;S.dla=1;O.nof=1;U.sf={streaks:[],slashes:[],fl:[],sp:[],arcs:[],n:0}},
 ultUpd:scUlt,
 ultPose(S,o,U){
  if(S===U.s)return scUltPose(S,o,U);
  if(U.ph==='throwUp'||U.ph==='barrage')return dlFlail();
  if(U.ph==='laser'||U.ph==='nuke')return dlSlam()},
 ultDraw(U){scUltDraw(U)},
 ultEnd(U){
  const S=U.s,O=U.o;
  if(S){S.scEyes=0;S.rot=0;S.y=FL;S.vy=0;S.dla=1;S.atk=0}
  if(O){O.nof=0;if(O.rot)O.rot=Math.round(O.rot/6.283)*6.283;if(O.y<FL-1||O.hp<=0){O.lt=5;O.gt=0}}},
 ultReset(){for(const f of[F1,F2])if(f){f.scEyes=0;f.tkBound=0;f.scTk=0;f.sc3t=0;f.nof=0;f.sc4t=0;f.sc4E=3.0;f.sc4ai=0;f.sc4acc=0;f.sc4lh=0}}};
WORLD_TICKERS.push(tkF3);
WORLD_DRAWERS.push(drF3);
