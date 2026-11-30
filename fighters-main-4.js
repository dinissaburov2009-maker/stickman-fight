/* js/fighters-main-4.js — бойцы 24/25/26: способности, ульты (часть 1) */
let wthTr=[],tnSh=[];
const opp3=S=>S===F1?F2:F1,isInvuln=S=>S.sc3t>0;
function wthDash(S){
 if(!S||S.k!==24||over||paused||ULT.on||S.wthcd>0||(S.off&&S.off.ab1>0)||S.lt>0||S.stun>0)return 0;
 const O=opp3(S);if(!O)return 0;
 const d=O.x>=S.x?1:-1,x0=S.x,tx=clp(O.x+d*78,55,AW-55);
 S.wthcd=8;S.x=tx;S.y=Math.min(S.y,O.y);S.face=-d;S.dla=.35;
 wthTr.push({x0,x1:tx,y:O.y-50,l:.38,m:.38});
 spark(x0,O.y-50,14,'#c084fc');spark(tx,S.y-50,14,'#c084fc');
 fx.push({x:x0,y:O.y-50,r:22,l:.3,m:.3});fx.push({x:tx,y:S.y-50,r:24,l:.32,m:.32});
 const blk=!!O.blk;
 hurt(O,60,d,'stag','#c084fc',12);
 if(!blk)O.stun=Math.max(O.stun,.4);
 shake=Math.max(shake,blk?4:11);
 dlSfx('dash');return 1}
function tnSlam(S){
 if(!S||S.k!==25||over||paused||ULT.on||S.t1cd>0||S.t1w>0||(S.off&&S.off.ab1>0)||S.lt>0||S.stun>0)return 0;
 S.t1cd=9;S.t1w=.26;S.t1d=0;spark(S.hx,S.hy,8,'#d4d4d8');dlSfx('swing',1);return 1}
function tnShield(S){
 if(!S||S.k!==25||over||paused||ULT.on||S.shld>0||S.t2cd>0||(S.off&&S.off.ab2>0)||S.lt>0||S.stun>0)return 0;
 S.shld=5;spark(S.x,S.y-52,16,'#e4e4e7');fx.push({x:S.x,y:S.y-52,r:48,l:.35,m:.35});dlSfx('blk');return 1}
function tnShards(x,y,n){
 for(let i=0;i<n;i++)tnSh.push({x:x+rnd(-35,35),y:y-rnd(2,14),vx:rnd(-280,280),vy:-rnd(180,460),r:rnd(5,11),rot:rnd(0,6.28),rv:rnd(-12,12),l:rnd(.5,.85),m:.85})}
function tnUlt(dt,S,O,d){
 const U=ULT,F=U.cf||(U.cf={}),ph=U.ph,t=U.pt;
 if(over){endUlt();return}
 if(U.hs>0){U.hs-=dt;U.pt-=dt;return}
 const mid=(S.x+O.x)/2;
 if(ph==='in'){
  ucam(2.1,S.x+d*28,S.y-64);
  O.x+=(clp(O.x,180,AW-180)-O.x)*Math.min(1,dt*6);
  S.bigFist=1+2.8*ease(clp(t/.6,0,1));
  if(Math.random()<dt*40)spark(S.hx,S.hy,1,'#e4e4e7');
  if(t>=.65){F.sx=S.x;F.tx=clp(O.x-d*46,60,AW-60);ugo('leap')}
 }else if(ph==='leap'){
  const u=clp(t/.6,0,1);
  S.bigFist=3.8;
  S.x=F.sx+(F.tx-F.sx)*u;
  S.y=FL-210*4*u*(1-u);S.vy=0;
  ucam(1.65,mid,S.y-60);
  if(u>=1){
   S.y=FL;S.x=F.tx;
   hurt(O,125,d,'ult','#d4d4d8',16);
   shake=32;U.hs=.09;
   spark(O.x,FL-24,28,'#e4e4e7');spark(O.x,FL-24,14,'#ffd23a');
   fx.push({x:O.x,y:FL-10,r:55,l:.45,m:.45});
   tnShards(O.x,FL,22);
   for(let i=0;i<14;i++)parts.push({k:'f',x:O.x+rnd(-55,55),y:FL-rnd(4,16),vx:rnd(-170,170),vy:-rnd(20,90),l:.65,m:.65,r:rnd(8,16),c:i%2?'#a1a1aa':'#d4d4d8'});
   if(!over)launch(O,d,500,340,11,.42);
   ugo('end');
  }
 }else if(ph==='end'){
  S.bigFist=Math.max(1,3.8-2.8*ease(clp(t/.5,0,1)));
  ucam(1.6,(S.x+O.x)/2,FL-100);S.y=FL;
  O.x=clp(O.x+O.kv*dt,51,AW-51);O.kv*=Math.pow(O.kd,dt);O.rot+=O.rv*dt;
  if(t>=.8)endUlt();
 }}
function tnUltPose(S,o,U){
 const l=(a,b,k)=>a+(b-a)*k;
 if(U.ph==='in'){const k=ease(clp(U.pt/.55,0,1));return[l(.48,-.75,k),l(1.38,-.95,k),l(-.32,1.25,k),l(.18,1.65,k),.48,-.36,.42,.28,-.14*k]}
 if(U.ph==='leap'){const u=clp(U.pt/.6,0,1);
  if(u<.55){const k=ease(u/.55);return[l(-.75,2.65,k),l(-.95,2.85,k),l(1.25,-1.35,k),l(1.65,-1.65,k),.82,-.42,.92,.62,-.15]}
  const k=ease((u-.55)/.45);return[l(2.65,1.30,k),l(2.85,1.38,k),l(-1.35,-1.45,k),l(-1.65,-1.75,k),.62,-.50,.45,.32,l(-.15,.30,k)]}
 if(U.ph==='end'){const k=ease(clp(U.pt/.45,0,1));return[l(1.30,.48,k),l(1.38,1.38,k),l(-1.45,-.32,k),l(-1.75,.18,k),.42,-.34,.34,.22,l(.30,.09,k)]}
 return o}
function scLightning(S){
 if(S.dla!=null&&S.dla<.05)return;
 const al=S.dla!=null&&S.dla<1?S.dla:1;
 ctx.save();
 const sn=Q?8:4;
 for(let i=0;i<sn;i++){
  const ph=(T*.58+i/sn)%1,sx=S.x+Math.sin(i*2.4+T*1.1)*(30+i*2.5),sy=S.y-6-ph*126,sz=2.4+(i%3)*.9,sa=al*Math.sin(ph*Math.PI)*.92;
  ctx.globalAlpha=sa*.32;ctx.fillStyle='#39ff14';
  ctx.beginPath();ctx.arc(sx,sy,sz*2.1,0,6.283);ctx.fill();
  ctx.globalAlpha=sa;ctx.fillStyle='#c8ffd0';
  ctx.beginPath();ctx.moveTo(sx,sy-sz*1.3);ctx.lineTo(sx+sz,sy);ctx.lineTo(sx,sy+sz*1.3);ctx.lineTo(sx-sz,sy);ctx.closePath();ctx.fill();
 }
 if(!S.rot){
  const sd=Math.floor(T*18),R=i=>{const v=Math.sin(sd*12.9898+i*78.233+(S.seed||0)*19.7)*43758.5453;return v-Math.floor(v)};
  ctx.lineJoin='round';ctx.lineCap='round';ctx.globalAlpha=al;
  for(let b=0;b<3;b++){
   if(R(b*7+99)>.52)continue;
   let x=S.x+(R(b)-.5)*64,y=S.y-18-R(b+9)*82;
   const pts=[[x,y]];
   for(let j=0;j<5;j++){x+=(R(b*5+j+20)-.5)*18;y+=(R(b*5+j+40)-.35)*14;pts.push([x,y])}
   for(const[c,w]of[['rgba(57,255,20,.25)',7],['rgba(57,255,20,.6)',3.4],['#39ff14',1.8],['#f0fff2',1.1]]){
    ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
    pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
   }
  }
 }
 ctx.restore()}
function scHeal(S){
 if(!S||S.k!==26||over||paused||ULT.on||S.scHealUsed||(S.off&&S.off.ab1>0)||S.lt>0||S.stun>0||S.sc3t>0)return 0;
 S.scHealUsed=true;S.scHealFx=.7;
 const add=Math.round(Math.min(S.mhp-S.hp,S.mhp*.5));
 S.hp=Math.min(S.mhp,S.hp+S.mhp*.5);
 spark(S.x,S.y-50,24,'#39ff14');spark(S.x,S.y-50,10,'#eaffea');
 fx.push({x:S.x,y:S.y-50,r:36,l:.45,m:.45});
 txt.push({x:S.x,y:S.y-125,l:1.1,m:1.1,s:add>0?'+'+add+' HP':'MAX HP'});
 dlSfx('coin');return 1}
function scTelekinesis(S){
 if(!S||S.k!==26||over||paused||ULT.on||S.sc2cd>0||S.scTk>0||S.sc3t>0||(S.off&&S.off.ab2>0)||S.lt>0||S.stun>0)return 0;
 const O=opp3(S);if(!O||O.hp<=0)return 0;
 cancel(O);O.lt=0;O.rot=0;O.atk=0;O.blk=0;O.vy=0;
 S.face=O.x>=S.x?1:-1;S.scTk=4;O.tkBound=4;O.tkVx=0;O.tkVy=-380;O.tkWcd=0;O.tkLastW=0;
 O.y=Math.min(O.y,FL-90);
 spark(S.hx,S.hy,12,'#39ff14');spark(O.x,O.y-50,18,'#39ff14');
 fx.push({x:O.x,y:O.y-50,r:28,l:.35,m:.35});dlSfx('dash');return 1}
function scEndTk(S,O,force){
 if(S&&(S.scTk>0||force)){S.scTk=0;S.sc2cd=15}
 if(O&&O.tkBound>0){O.tkBound=0;if(O.hp>0){O.rot=0;O.kv=(O.tkVx||0)*.35;O.vy=Math.min(200,(O.tkVy||0)*.35)}O.tkVx=O.tkVy=0}}
function scTpSmash(S){
 if(!S||S.k!==26||over||paused||ULT.on||S.sc3cd>0||S.sc3t>0||S.scTk>0||(S.off&&S.off.ab3>0)||S.lt>0||S.stun>0)return 0;
 const O=opp3(S);if(!O||O.hp<=0)return 0;
 S.sc3cd=10;S.sc3t=.001;S.sc3ph='out';S.sc3hit=0;S.sc3bk=-(O.face||1);S.vy=0;S.lt=0;S.stun=0;
 spark(S.x,S.y-50,18,'#39ff14');dlSfx('dash');return 1}
function scEyeLasers(S){
 if(!S||S.k!==26||!S.has4||over||paused||ULT.on||S.sc4cd>0||!(S.sc4E>0)||S.sc4t>0||S.scTk>0||S.sc3t>0||(S.off&&S.off.ab4>0)||S.lt>0||S.stun>0)return 0;
 const O=opp3(S);if(O)S.face=O.x>=S.x?1:-1;
 if(S.ctl)S.sc4ai=1.2+Math.random()*1.4;
 S.sc4t=1;S.scEyes=1.35;S.atk=0;S.blk=0;S.sc4acc=0;S.sc4tk=.08;S.sc4lh=0;
 spark(S.cx+S.face*6,S.cy-2,14,'#39ff14');dlSfx('ult');return 1}
function scClr(S,O){
 for(const f of[S,O]){if(!f)continue;const g=f===S?O:S;
  if(f.scTk>0){f.scTk=0;f.sc2cd=15}
  if(g&&g.tkBound>0){g.tkBound=0;g.tkVx=g.tkVy=0;g.rot=0;g.kv=0;g.vy=0}
  f.sc3t=0;if(f.sc4t>0)f.sc4cd=CD.sc4;f.sc4t=f.sc4acc=f.sc4lh=f.scEyes=f.sc4ai=0;f.sc4E=3.0}}
function scTick(dt){
 for(const S of[F1,F2]){if(!S)continue;
  if(S.sc2cd>0)S.sc2cd=Math.max(0,S.sc2cd-dt);
  if(S.sc3cd>0)S.sc3cd=Math.max(0,S.sc3cd-dt);
  if(S.scHealFx>0){S.scHealFx=Math.max(0,S.scHealFx-dt);if(Math.random()<dt*40&&parts.length<240)parts.push({k:'f',x:S.x+rnd(-22,22),y:S.y-rnd(6,60),vx:0,vy:-95,l:.45,m:.45,r:4,c:'#39ff14'})}
  if(S.scTk>0){
   const O=opp3(S);S.scTk-=dt;
   if(!O||over||ULT.on||S.lt>0||S.stun>0||O.hp<=0||(S.off&&S.off.ab2>0)||S.scTk<=0){scEndTk(S,O,1);continue}
   O.tkBound=S.scTk;S.face=O.x>=S.x?1:-1;
   if(O.tkLastW===-1&&O.x>220)O.tkLastW=0;
   if(O.tkLastW===1&&O.x<AW-220)O.tkLastW=0;
   let ix=0,iy=0;
   if(!S.ctl){ix=Math.max(-1,Math.min(1,jx+(K.d?1:0)-(K.a?1:0)));iy=Math.max(-1,Math.min(1,jy+(K.s?1:0)-(K.w?1:0)))}
   else{const wdir=O.x<AW/2?-1:1;ix=(O.tkLastW===wdir||O.tkWcd>0)?-wdir:wdir;iy=((FL-155)-O.y)*.01}
   O.tkVx+=(ix*1250-O.tkVx)*Math.min(1,dt*8.5);
   O.tkVy+=(iy*1050-O.tkVy)*Math.min(1,dt*8.5);
   O.x+=O.tkVx*dt;O.y+=O.tkVy*dt;
   O.stun=.25;O.atk=0;O.blk=0;O.vy=0;O.lt=0;
   O.rot=Math.max(-.45,Math.min(.45,O.tkVx*.00035));
   if(O.tkWcd>0)O.tkWcd-=dt;
   if(O.x<=51||O.x>=AW-51){
    const hitL=O.x<=51,wdir=hitL?-1:1;O.x=hitL?51:AW-51;
    if(O.tkLastW!==wdir&&O.tkWcd<=0&&((hitL&&O.tkVx<-460)||(!hitL&&O.tkVx>460))){
     O.tkWcd=.3;O.tkLastW=wdir;hurt(O,200,wdir,'soft','#39ff14',14);
     shake=Math.max(shake,22);spark(O.x,O.y-55,24,'#39ff14');spark(O.x,O.y-55,10,'#fff');
     fx.push({x:O.x,y:O.y-55,r:40,l:.38,m:.38,c:'#39ff14'});if(Q>0&&parts.length<280)parts.push({k:'st',x:O.x,y:O.y-55,r:52,rot:Math.random()*3,l:.18,m:.18,c:'#39ff14'});
     dlSfx('boom');O.tkVx=-wdir*420;
    }else O.tkVx=0;
   }
   if(O.y<172){O.y=172;O.tkVy=Math.max(0,O.tkVy)}
   if(O.y>FL){O.y=FL;O.tkVy=Math.min(0,O.tkVy)}
   if(Math.random()<dt*35&&parts.length<240)parts.push({k:'s',x:O.x+rnd(-18,18),y:O.y-rnd(20,85),vx:rnd(-40,40),vy:rnd(-40,40),l:.3,m:.3,c:'#39ff14'});
  }
  if(S.sc3t>0){
   const O=opp3(S);S.sc3t+=dt;S.vy=0;S.lt=0;S.stun=0;
   if(!O||over||ULT.on){S.sc3t=0;S.dla=1;continue}
   if(S.sc3ph==='out'){
    S.dla=1-clp(S.sc3t/.12,0,1);
    if(S.sc3t>=.12){
     S.sc3bk=-(O.face||1);S.x=clp(O.x+S.sc3bk*62,55,AW-55);S.y=Math.min(FL-52,O.y-42);
     S.face=O.x>=S.x?1:-1;S.dla=1;S.sc3ph='charge';S.sc3t=.001;
     O.stun=Math.max(O.stun,.25);O.blk=0;O.cbblink=0;O.t1w=0;cancel(O);O.kv=0;
     spark(S.x,S.y-50,20,'#39ff14');fx.push({x:S.x,y:S.y-50,r:26,l:.3,m:.3});
    }
   }else if(S.sc3ph==='charge'){
    O.stun=Math.max(O.stun,.25);O.blk=0;O.cbblink=0;O.t1w=0;cancel(O);O.kv=0;
    S.x=clp(O.x+(S.sc3bk||-1)*62,55,AW-55);S.y=Math.min(FL-52,O.y-42);S.face=O.x>=S.x?1:-1;
    if(Math.random()<dt*50)spark(S.hx,S.hy,1,'#39ff14');
    if(S.sc3t>=.30){S.sc3ph='smash';S.sc3t=.001;dlSfx('swing',1)}
   }else if(S.sc3ph==='smash'){
    if(!S.sc3hit){
     O.stun=Math.max(O.stun,.2);O.blk=0;O.cbblink=0;O.t1w=0;cancel(O);O.kv=0;
     S.x=clp(O.x+(S.sc3bk||-1)*62,55,AW-55);S.y=Math.min(FL-52,O.y-42);S.face=O.x>=S.x?1:-1;
    }
    if(!S.sc3hit&&S.sc3t>=.08){
     S.sc3hit=1;O.blk=0;cancel(O);
     hurt(O,400,S.face,'soft','#39ff14',18);
     if(!over){O.y=FL;O.vy=0;O.lt=5;O.gt=-.35;O.rot=S.face*1.48;O.rv=0;O.kv=S.face*120}
     shake=Math.max(shake,26);
     spark(O.x,O.y-60,28,'#39ff14');spark(O.x,FL-4,16,'#b8a8a0');
     dust(O.x,FL-2,8);fx.push({x:O.x,y:FL-10,r:52,l:.42,m:.42,c:'#39ff14'});if(Q>0&&parts.length<280)parts.push({k:'st',x:O.x,y:O.y-50,r:62,rot:Math.random()*3,l:.2,m:.2,c:'#39ff14'});
     dlSfx('boom');
    }
    if(S.sc3t>=.18){S.sc3ph='drop';S.sc3t=.001}
   }else if(S.sc3ph==='drop'){
    S.y=Math.min(FL,S.y+450*dt);
    if(S.sc3t>=.16){S.y=FL;S.sc3t=0}
   }
  }
 }}
function sc4Tick(dt){
 for(const S of[F1,F2]){if(!S||S.k!==26)continue;
  if(S.sc4E==null)S.sc4E=3.0;
  const O=opp3(S),ok=!over&&!ULT.on&&S.has4&&!(S.off&&S.off.ab4>0)&&!(S.lt>0)&&S.stun<=0&&S.scTk<=0&&S.sc3t<=0;
  if(S.sc4cd>0){S.sc4cd-=dt;if(S.sc4cd<=0){S.sc4cd=0;S.sc4E=3.0}}
  if(S.ctl&&S.sc4ai>0)S.sc4ai=Math.max(0,S.sc4ai-dt);
  const held=S.ctl?(S.sc4ai>0):(S===P&&!S.ctl&&!!(btn.sc4||K.f||K.v));
  const was=S.sc4t>0;
  const wl=ok&&held&&S.sc4cd<=0&&S.sc4E>0;
  S.sc4t=wl?1:0;
  if(wl){
   if(!was){if(O)S.face=O.x>=S.x?1:-1;S.atk=0;S.blk=0;S.sc4acc=0;S.sc4tk=.08;spark(S.cx+S.face*6,S.cy-2,12,'#39ff14');dlSfx('ult')}
   S.sc4E-=dt;S.scEyes=1.35;
   if(O&&Math.abs(O.x-S.x)>18)S.face=O.x>=S.x?1:-1;
   const ex=S.cx+S.face*7,ey=S.cy-1,dx=O?(O.x-ex)*S.face:100;
   S.sc4la=dx>12?Math.max(-.65,Math.min(.95,Math.atan2((O.y-55)-ey,dx))):.05;
   const ux=S.face*Math.cos(S.sc4la),uy=Math.sin(S.sc4la);
   let L=2000;if(ux)L=Math.min(L,((ux>0?AW:0)-ex)/ux);if(uy>0)L=Math.min(L,(FL-ey)/uy);if(uy<0)L=Math.min(L,-ey/uy);
   S.sc4lh=0;
   if(O&&!over){const rx=O.x-ex,ry=O.y-55-ey,pr=rx*ux+ry*uy,pd=Math.abs(rx*uy-ry*ux);if(pr>0&&pd<30&&pr<L){L=pr-Math.sqrt(900-pd*pd);S.sc4lh=1}}
   S.sc4lx=ex;S.sc4ly=ey;S.sc4ll=Math.max(20,L);S.sc4ux=ux;S.sc4uy=uy;
   if((S.sc4sk=(S.sc4sk||0)+1)%2===0)spark(ex+ux*S.sc4ll,ey+uy*S.sc4ll,S.sc4lh?5:3,Math.random()<.3?'#eaffea':'#39ff14');
   if(S.sc4lh&&!over)S.sc4acc+=250*dt;
   S.sc4tk-=dt;
   if(S.sc4acc>0&&!over&&(S.sc4tk<=0||!S.sc4lh)){
    S.sc4tk=.1;const d=S.sc4acc;S.sc4acc=0;
    hurt(O,d,S.face,'soft','#39ff14',4);shake=Math.max(shake,3.5);
   }
   dlSfx('beam',1);
   if(S.sc4E<=0){S.sc4E=0;S.sc4t=0;S.sc4cd=CD.sc4;S.scEyes=0;S.sc4ai=0}
  }else if(was){
   // При отжиме кнопки или сбитии -> луч сразу гаснет и уходит в КД!
   if(S.sc4acc>0&&!over&&O){hurt(O,S.sc4acc,S.face,'soft','#39ff14',4);S.sc4acc=0}
   S.sc4lh=0;S.scEyes=0;S.sc4ai=0;
   if(S.sc4cd<=0){S.sc4E=0;S.sc4cd=CD.sc4}
  }
 }}
function sc4Draw(){
 for(const S of[F1,F2]){if(!S||S.k!==26)continue;
  if(!(S.sc4t>0))continue;
  const d=S.face,eyes=[[S.cx+d*8,S.cy-3],[S.cx+d*4,S.cy+2]],k=Math.min(1.35,S.scEyes||1);
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  if(S.sc4t>0&&S.sc4ll>0){
   const ex0=S.sc4lx+S.sc4ux*S.sc4ll,ey0=S.sc4ly+S.sc4uy*S.sc4ll,fl=1+.12*Math.sin(T*62);
   if(Q===2)ctx.globalCompositeOperation='lighter';
   for(let ei=0;ei<2;ei++){
    const[bx,by]=eyes[ei],tx=ex0,ty=ey0+(ei?4:-4),gr=ctx.createLinearGradient(bx,by,tx,ty),p0=(T*3.2+ei*.5)%1;
    gr.addColorStop(0,'#7dff5c');gr.addColorStop(Math.max(.02,p0*.9),'#19d812');gr.addColorStop(Math.min(.98,p0*.9+.08),'#d6ffd0');gr.addColorStop(1,'#39ff14');
    for(const[c,w]of[['rgba(57,255,20,.26)',24],['rgba(57,255,20,.58)',12],[gr,5.5],['#eaffea',1.9+.5*Math.sin(T*48+ei)]]){
     ctx.strokeStyle=c;ctx.lineWidth=w*fl;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(tx,ty);ctx.stroke();
    }
    const vx=tx-bx,vy=ty-by,L=Math.hypot(vx,vy)||1,nx=-vy/L,ny=vx/L;
    ctx.strokeStyle='#86efac';ctx.lineWidth=1.8;ctx.globalAlpha=.85;ctx.beginPath();
    for(let j=0;j<=14;j++){const u=j/14,off=Math.sin(u*20-T*48+ei*2.2)*Math.sin(u*Math.PI)*8;const px=bx+vx*u+nx*off,py=by+vy*u+ny*off;j?ctx.lineTo(px,py):ctx.moveTo(px,py)}
    ctx.stroke();ctx.globalAlpha=1;
    for(let p=0;p<3;p++){
     const u=(T*4+p/3+ei*.25)%1,gx=bx+vx*u,gy=by+vy*u,gr2=4.5+2*Math.sin(T*35+p);
     ctx.globalAlpha=.9*Math.sin(u*Math.PI);ctx.fillStyle='#c8ffc0';
     ctx.beginPath();ctx.ellipse(gx,gy,gr2*2,gr2*.38,Math.atan2(vy,vx),0,6.283);ctx.fill();
    }
    ctx.globalAlpha=1;
   }
   const ir=24+8*Math.sin(T*52),ru=(T*3.6)%1;
   ctx.fillStyle='rgba(57,255,20,.65)';ctx.beginPath();ctx.arc(ex0,ey0,ir*1.3,0,6.283);ctx.fill();
   ctx.fillStyle='#eaffea';ctx.beginPath();ctx.arc(ex0,ey0,ir*.45,0,6.283);ctx.fill();
   ctx.globalAlpha=1-ru;ctx.strokeStyle='#86efac';ctx.lineWidth=3*(1-ru)+1;ctx.beginPath();ctx.arc(ex0,ey0,14+52*ru,0,6.283);ctx.stroke();
   ctx.globalAlpha=1;
  }
  for(let ei=0;ei<2;ei++){
   const[ex,ey]=eyes[ei],r=(11+5*Math.sin(T*44+ei))*k;
   ctx.fillStyle='rgba(57,255,20,.62)';ctx.beginPath();ctx.arc(ex,ey,r,0,6.283);ctx.fill();
   ctx.fillStyle='#39ff14';
   for(const a of[0,1.5708,.785+T*4,2.356+T*4]){const sc=a%1.5708?.85:1.65;ctx.save();ctx.translate(ex,ey);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-r*sc,0);ctx.lineTo(0,-2.4*k);ctx.lineTo(r*sc,0);ctx.lineTo(0,2.4*k);ctx.closePath();ctx.fill();ctx.restore()}
   ctx.fillStyle='#eaffea';ctx.beginPath();ctx.arc(ex,ey,2.2*k,0,6.283);ctx.fill();
  }
  ctx.restore();
 }}
function scUlt(dt,S,O,d){
 const U=ULT,F=U.sf||(U.sf={streaks:[],slashes:[],fl:[],sp:[],arcs:[],n:0}),ph=U.ph,t=U.pt;
 if(over){endUlt();return}
 if(U.hs>0){U.hs-=dt;U.pt-=dt;return}
 F.slashes=F.slashes||[];F.sp=F.sp||[];F.arcs=F.arcs||[];F.streaks=F.streaks||[];F.fl=F.fl||[];
 const spk=(x,y,n,sp,up)=>{for(let i=0;i<n&&F.sp.length<180;i++){const a=rnd(0,6.283),v=rnd(sp*.35,sp),l=rnd(.2,.48);F.sp.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(up||0),l,m:l,w:rnd(1.8,3.8),c:Math.random()<.24?'#eaffea':'#39ff14'})}};
 const arc=(x,y,r,n)=>{for(let i=0;i<n&&F.arcs.length<30;i++){let px=x,py=y,a=rnd(0,6.283);const pts=[[px,py]];for(let j=0;j<5;j++){a+=rnd(-.95,.95);px+=Math.cos(a)*r*.32;py+=Math.sin(a)*r*.32;pts.push([px,py])}F.arcs.push({pts,l:rnd(.08,.16),m:.16})}};
 for(let i=F.streaks.length-1;i>=0;i--){F.streaks[i].l-=dt;if(F.streaks[i].l<=0)F.streaks.splice(i,1)}
 for(let i=F.slashes.length-1;i>=0;i--){F.slashes[i].l-=dt;if(F.slashes[i].l<=0)F.slashes.splice(i,1)}
 for(let i=F.fl.length-1;i>=0;i--){F.fl[i].l-=dt;if(F.fl[i].l<=0)F.fl.splice(i,1)}
 for(let i=F.sp.length-1;i>=0;i--){const p=F.sp[i];p.l-=dt;if(p.l<=0){F.sp.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.pow(.1,dt);p.vy+=420*dt}
 for(let i=F.arcs.length-1;i>=0;i--){F.arcs[i].l-=dt;if(F.arcs[i].l<=0)F.arcs.splice(i,1)}
 if(ph==='in'){
  ucam(2.2,S.x+d*20,S.y-64);O.x+=(clp(O.x,180,AW-180)-O.x)*Math.min(1,dt*6);
  S.dla=1-clp((t-.22)/.14,0,1);
  if(Math.random()<dt*75){spk(S.x+rnd(-22,22),S.y-rnd(15,95),2,240,90);spark(S.x+rnd(-22,22),S.y-rnd(15,95),1,'#39ff14')}
  if(Math.random()<dt*22)arc(S.x,S.y-50,48,1);
  if(t>=.36){
   const px=S.x,py=S.y;
   spk(px,py-50,24,460,50);arc(px,py-50,62,2);dlSfx('dash');
   S.x=clp(O.x-d*54,85,AW-85);S.y=FL;S.face=d;O.face=-d;S.dla=0;
   F.streaks.push({x0:px,y0:py-50,x1:S.x,y1:S.y-50,l:.26,m:.26,sd:Math.random()*99});
   F.fl.push({x:px,y:py-50,r:38,l:.24,m:.24,rot:rnd(0,3)});
   F.fl.push({x:S.x,y:S.y-50,r:48,l:.28,m:.28,rot:rnd(0,3)});
   spk(S.x,S.y-50,28,520,60);arc(S.x,S.y-50,70,3);F.ox0=O.x;F.oy0=O.y;ugo('tpGrab');
  }
 }else if(ph==='tpGrab'){
  O.stun=.3;S.dla=clp(t/.1,0,1);
  ucam(2.15,(S.x+O.x)/2,S.y-70);
  if(t<.26){const k=ease(clp(t/.22,0,1));O.y=F.oy0-18*k;O.x=S.x+d*46}
  else{const k=ease(clp((t-.26)/.16,0,1));O.y=F.oy0-18-80*k;O.rot=d*.6*k}
  if(t>=.42){
   F.oy1=O.y;F.tx=clp(O.x,220,AW-220);F.ty=375;
   F.fl.push({x:O.x,y:O.y-40,r:56,l:.28,m:.28,rot:rnd(0,3)});
   F.streaks.push({x0:O.x,y0:O.y-30,x1:F.tx,y1:F.ty-50,l:.28,m:.28,sd:Math.random()*99});
   spk(O.x,O.y-40,24,560,180);arc(O.x,O.y-40,75,3);dlSfx('swing',1);ugo('throwUp');
  }
 }else if(ph==='throwUp'){
  O.stun=.3;const u=clp(t/.48,0,1),e=1-Math.pow(1-u,2.4);
  O.x=F.ox0+(F.tx-F.ox0)*e;O.y=F.oy1+(F.ty-F.oy1)*e;O.rot=d*6.283*1.2*u;
  ucam(1.45,O.x,Math.min(FL-120,O.y));
  if(Math.random()<dt*65)spk(O.x+rnd(-12,12),O.y-30+rnd(-12,12),2,220,0);
  if(u>=1){F.sx0=S.x;F.sy0=S.y;F.ax=O.x;F.ay=375;F.fl.push({x:S.x,y:S.y-48,r:44,l:.22,m:.22,rot:0});ugo('flyUp')}
 }else if(ph==='flyUp'){
  O.stun=.3;O.y=F.ay+Math.sin(T*12)*5;O.rot+=d*2*dt;
  const u=clp(t/.2,0,1),e=ease(u),tx=F.ax-d*75,ty=F.ay,px=S.x,py=S.y;
  S.x=F.sx0+(tx-F.sx0)*e;S.y=F.sy0+(ty-F.sy0)*e;S.dla=1-clp((u-.35)/.65,0,1);
  F.streaks.push({x0:px,y0:py-48,x1:S.x,y1:S.y-48,l:.18,m:.18,sd:Math.random()*99});
  if(Math.random()<dt*85)spk(S.x,S.y-45,2,280,0);
  ucam(1.55,F.ax,F.ay-40);
  if(u>=1){S.dla=0;F.n=0;F.ovx=0;F.ovy=0;F.orv=0;F.fl.push({x:S.x,y:S.y-48,r:52,l:.26,m:.26,rot:0});spk(S.x,S.y-48,22,480,0);arc(S.x,S.y-48,68,2);dlSfx('dash');ugo('barrage')}
 }else if(ph==='barrage'){
  O.stun=.3;S.dla=0;S.atk=0;
  O.x+=F.ovx*dt;O.y+=F.ovy*dt;O.rot+=F.orv*dt;
  F.ovx+=(F.ax-O.x)*14*dt;F.ovy+=(F.ay-O.y)*14*dt;
  F.ovx*=Math.pow(.04,dt);F.ovy*=Math.pow(.04,dt);F.orv*=Math.pow(.18,dt);
  O.x=clp(O.x,140,AW-140);O.y=clp(O.y,210,FL-80);
  if(Math.random()<dt*95)spk(O.x+rnd(-32,32),O.y-50+rnd(-32,32),2,320,0);
  if(Math.random()<dt*26)arc(O.x,O.y-50,64,1);
  const ANG=[0,3.14,.7,-2.4,-.6,2.5,.2,-2.9,1.1,-2.0];
  const st=Math.min(10,Math.floor(t/.14)+1);
  if(st>F.n&&F.n<10){
   const px=S.x,py=S.y,ang=ANG[F.n];F.n++;
   S.x=clp(O.x+Math.cos(ang)*140,60,AW-60);S.y=clp(O.y+Math.sin(ang)*96,175,FL-10);
   S.face=O.x>=S.x?1:-1;
   F.streaks.push({x0:px,y0:py-48,x1:O.x+rnd(-12,12),y1:O.y-48+rnd(-12,12),l:.26,m:.26,sd:Math.random()*99});
   F.streaks.push({x0:O.x,y0:O.y-48,x1:S.x,y1:S.y-48,l:.28,m:.28,sd:Math.random()*99});
   F.slashes.push({x:O.x+rnd(-14,14),y:O.y-50+rnd(-14,14),ang:Math.atan2(S.y-py,S.x-px),r:88,l:.24,m:.24});
   F.slashes.push({x:O.x+rnd(-10,10),y:O.y-50+rnd(-10,10),ang:ang+Math.PI/2,r:64,l:.2,m:.2});
   F.fl.push({x:O.x,y:O.y-50,r:54,l:.26,m:.26,rot:rnd(0,3)});
   spk(O.x,O.y-50,24,720,0);arc(O.x,O.y-50,95,3);
   spark(O.x,O.y-50,14,'#39ff14');
   hurt(O,80,S.face,'ult','#39ff14',9);
   F.ovx=S.face*rnd(320,500);F.ovy=Math.sin(ang)*-320+rnd(-180,180);F.orv=S.face*rnd(9,16);
   O.jit=4;shake=Math.max(shake,10);dlSfx('hit',1);
   if(over){endUlt();return}
  }
  ucam(1.65+.06*Math.sin(t*5),(F.ax+O.x)*.5,(F.ay+O.y)*.5-40);
  if(t>=1.54&&F.n>=10){
   O.jit=0;const px=S.x,py=S.y,nx=clp(F.ax-d*240,100,AW-100);
   F.streaks.push({x0:px,y0:py-48,x1:nx,y1:262,l:.3,m:.3,sd:Math.random()*99});
   S.x=nx;S.y=310;S.face=d;S.dla=0;
   F.fl.push({x:S.x,y:S.y-48,r:62,l:.3,m:.3,rot:0});
   spk(S.x,S.y-48,30,580,40);arc(S.x,S.y-48,84,3);
   O.x=F.ax;O.y=385;O.rot=0;dlSfx('dash');ugo('eyeGlow');
  }
 }else if(ph==='eyeGlow'){
  O.stun=.3;O.y=385+Math.sin(T*8)*4;
  S.dla=clp(t/.18,0,1);S.y=310+Math.sin(T*5)*5;
  S.scEyes=ease(clp(t/.45,0,1));
  if(Math.random()<dt*80){const ax=S.x+rnd(-85,85),ay=S.y-75+rnd(-65,65);F.sp.push({x:ax,y:ay,vx:(S.x-ax)*4.5,vy:(S.y-75-ay)*4.5,l:.22,m:.22,w:2.2,c:'#39ff14'})}
  if(Math.random()<dt*22)arc(S.x,S.y-76,48,1);
  ucam(2.35,S.x+d*16,S.y-76);
  if(t>=.6){S.dla=1;F.oyL=O.y;F.slammed=0;U.acc=0;F.lticks=0;F.fl.push({x:S.cx,y:S.cy,r:54,l:.26,m:.26,rot:0});arc(S.cx,S.cy,64,2);dlSfx('ult');ugo('laser')}
 }else if(ph==='laser'){
  S.dla=1;S.scEyes=1.3;O.stun=.3;O.jit=3.5;
  S.y=310+Math.sin(T*6)*4;
  const su=clp(t/.09,0,1);
  O.y=F.oyL+(FL-F.oyL)*su;
  if(su>=1&&!F.slammed){
   F.slammed=1;O.nof=0;F.lx=O.x;F.hx=clp(O.x-d*340,90,AW-90);O.y=FL;O.rot=d*1.48;shake=28;
   spk(O.x,FL-6,36,780,260);arc(O.x,FL-10,110,4);
   fx.push({x:O.x,y:FL-6,r:56,l:.45,m:.45});dlSfx('boom');
  }
  if(Math.random()<dt*110)spk(O.x+rnd(-22,22),FL-6,3,660,260);
  if(Math.random()<dt*30)arc(O.x,FL-10,75,1);
  const lk=()=>{if(F.slammed&&F.lx!=null){O.x=F.lx;O.kv=0;O.rv=0;O.vy=0;O.rot=d*1.48;O.y=FL;O.gt=0;O.nof=0}};
  lk();
  if(F.slammed&&F.hx!=null)S.x+=(F.hx-S.x)*Math.min(1,dt*5);
  U.acc+=dt;
  while(U.acc>=.1&&!over&&F.lticks<30){
   U.acc-=.1;F.lticks++;
   hurt(O,30,d,'ult','#39ff14',6);O.flash=.04;lk();
   spark(O.x+rnd(-18,18),FL-8,4,'#39ff14');
  }
  lk();
  if(F.slammed){
   const sg=Math.sign(Math.sin(O.rot))||d,ey=S.cy-3;
   for(let ei=0;ei<2;ei++){
    const ex=S.cx+d*(ei?4:8),tx=O.x+sg*(ei?-24:34),ty=FL-(ei?10:16);
    if(Math.random()<dt*70&&F.sp.length<170){const u=Math.random(),px=ex+(tx-ex)*u,py=ey+(ty-ey)*u,a=Math.random()*6.283,v=rnd(70,190);F.sp.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,l:rnd(.25,.5),m:.5,w:rnd(2,3.6),c:Math.random()<.3?'#eaffea':'#39ff14'})}
    if(Math.random()<dt*46&&F.sp.length<170)F.sp.push({x:tx+rnd(-26,26),y:ty,vx:rnd(-70,70),vy:rnd(-330,-120),l:rnd(.3,.55),m:.55,w:rnd(2,3.4),c:'#7dff5c'});
   }
   if(Math.random()<dt*34)arc(O.x+sg*rnd(-30,50),FL-14,70,1);
  }
  shake=Math.max(shake,6);dlSfx('beam',1);
  ucam(1.4,(S.x+O.x)/2,430);
  if(over){endUlt();return}
  if(t>=3.0){O.jit=0;F.nuke={x:O.x,y:FL};spk(O.x,FL-16,52,980,420);arc(O.x,FL-20,160,6);shake=36;dlSfx('boom');ugo('nuke')}
 }else if(ph==='nuke'){
  if(t<.5&&Math.random()<dt*70)spk(O.x+rnd(-90,90),FL-rnd(10,120),2,580,240);
  if(t<.4&&Math.random()<dt*24)arc(O.x+rnd(-50,50),FL-40,120,1);
  S.scEyes=Math.max(0,1-t*4);
  if(S.y<FL){S.y=Math.min(FL,S.y+420*dt)}
  O.y=FL;O.rot=d*1.48;
  ucam(1.05,AW/2,AH/2);
  if(t>=1.35)endUlt();
 }}
function scUltPose(S,o,U){
 const ph=U.ph,t=U.pt,l=(a,b,k)=>a+(b-a)*k;
 if(ph==='in'){const k=ease(clp(t/.3,0,1));return[l(.25,-.6,k),l(.58,-.9,k),l(-.25,.8,k),l(-.11,1.1,k),.38,-.34,.3,.24,.12*k]}
 if(ph==='tpGrab'){if(t<.26)return[1.55,1.6,-.3,-.2,.32,-.28,.22,.16,.15];const k=ease(clp((t-.26)/.16,0,1));return[1.55+1.45*k,1.6+1.4*k,-.4,-.3,.4,-.32,.25,.2,.15-.35*k]}
 if(ph==='throwUp')return[3.0,3.05,-.5,-.4,.42,-.34,.26,.22,-.2];
 if(ph==='flyUp')return[-.6,-.8,-.8,-1,.32,-.28,.16,.14,.42];
 if(ph==='eyeGlow'||ph==='laser')return[-.2,-.3,.2,.3,.18,-.22,.14,.18,-.05];
 return o}
