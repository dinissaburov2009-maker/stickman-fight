/* js/fighters-main-1.js — бойцы 0/1/2: общие хелперы, механики (шипы, пауки, молнии, ульты) */
let hkb=[],hkg=[],hkn=[],VS=[],unums=[],VPA=null,sps=[],dlSpks=[],coBolts=[];
const RED='#ff4a3a';
const HKAB={0:[['blade','BLADE'],['fire','FIREBALL'],['spk','SPIKES'],['dl4','GROUND SPIKES'],['ult','ULTIMATE']],1:[['fire','FIREBALL'],['breath','BREATH'],['laser','LASER'],['ult','ULTIMATE'],['ab4','LIGHTNING']],2:[['punch','PUNCH']],3:[['dis','ABILITY DISABLE'],['wpn','RANDOM WEAPON'],['elec','ELECTROKINESIS'],['ult','ULTIMATE'],['ab4','PANEL']],4:[['pig','PIG'],['ult','ULTIMATE']],5:[['ab1','ICE SHARD'],['ab2','FROST NOVA'],['punch','PUNCH']],6:[['ab1','ACID ORB'],['ab2','TOXIC GEYSER'],['punch','PUNCH']],7:[['ab1','VOLT BOLT'],['ab2','THUNDER'],['ab3','STATIC DASH']],8:[['ab1','VOID WAVE'],['ab2','SHADOW BLINK'],['ab3','VOID BARRAGE']],24:[['ab1','SHADOW DASH']],25:[['ab1','FLOOR SLAM'],['ab2','HOLO SHIELD'],['ult','ULTIMATE']],26:[['ab1','HEAL'],['ab2','TELEKINESIS'],['ab3','TELEPORT SMASH'],['ab4','EYE LASERS'],['ult','ULTIMATE']]};
for(const i of[9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,27,28,29,30,31])HKAB[i]=[['ab1','ABILITY 1'],['ab2','ABILITY 2'],['ult','ULTIMATE']];
function dlSfx(n,a){window.SFX?.[n]?.(a)}
function hkBin(x,y,n,c){n=Math.ceil(n*Math.max(.4,QD[Q].pm));for(let i=0;i<n&&hkb.length<(ULT.on?90:150);i++){const l=.55+Math.random()*.5;hkb.push({x:x+rnd(-8,8),y:y+rnd(-8,8),vx:rnd(-25,25),vy:-rnd(40,130),l,m:l,ch:Math.random()<.5?'0':'1',c})}}
function hkFlash(x,y,r,col){hkg.push({x,y,r:r||46,l:.35,m:.35,c:col?1:0})}
function hkTele(x,y){hkBin(x,y-50,26);hkg.push({x,y:y-50,r:64,l:.45,m:.45,c:1});spark(x,y-50,10,'#19c8ff')}
function hkNum(x,y,s){hkn.push({x,y,l:1.1,m:1.1,s})}
function rbin(x,y,r){if(hkb.length>=(ULT.on?90:150))return;const l=.5+Math.random()*.5;hkb.push({x:x+rnd(-r,r),y:y+rnd(-r*.8,r*.8),vx:rnd(-18,18),vy:-rnd(20,70),l,m:l,ch:Math.random()<.5?'0':'1',c:'#ff5a4a'})}
function redFlash(x,y,r){hkg.push({x,y,r,l:.35,m:.35,rd:1})}
function cdX(S,id,k,fr,lab,bd){S.off&&S.off[k]>0?cdSet(id,1,'OFF',''):cdSet(id,fr,lab,bd)}
function cdBlk(S){cdSet('bBlock',(S.gbrk||0)/2.5,S.gbrk>0?Math.ceil(S.gbrk):'','');$('#bBlock').classList.toggle('off',S.gbrk>0)}
function cdFire(S){cdX(S,'bFire','fire',S.fcd/CD.fireCd,S.fcd>0?Math.ceil(S.fcd):'',S.fcd>0?'':S.fcnt)}
if(!window.cdUI?.f1){const o=window.cdUI;window.cdUI=function(){const S=F1;if(S&&S.mhp)FH(S.k,'cdUI',S);o?.()};window.cdUI.f1=1}
function castFire(S){if(over||(S.off&&S.off.fire>0)||S.dl4w>0||S.dl4h>0||S.th>0||S.sm>0||S.lt>0||S.stun>0||S.br||S.lz||(S.k===1&&S.py<=.6)||!(S.fcnt>0))return 0;S.fc=0;S.th=.3;S.thf=0;S.tr=24;S.two=!(S.bt||S.g>.3);if(--S.fcnt<=0)S.fcd=CD.fireCd;return 1}
function coHold(S,k){const L=k==='lz';if(over||(S.off&&S.off[L?'laser':'breath']>0)||(L?(S.lzC>0||S.lzE<=0):(S.brC>0||S.brE<=0||S.py<=.6)))return 0;if(S.ctl){const a=S.ai||(S.ai={t:0,act:'move',jt:0});a.act=L?'laser':'breath';a.t=L?S.lzE:S.brE}else{if(S.hold&&S.hold!==k)btn[S.hold]=0;btn[k]=1;S.hold=k}return 1}
function dlSpikes(S){
 if(!S||over||paused||ULT.on||S.k!==0||S.skcd>0||(S.off&&S.off.spk>0)||S.lt>0||S.stun>0)return;
 const O=S===F1?F2:F1,d=O.x>=S.x?1:-1;S.face=d;S.skcd=CD.dlSpk;S.skc=.6;
 for(let i=0;i<3;i++){const x=clp(S.x+d*(66+i*46),60,AW-60),y=S.y-225+i*44;
  sps.push({o:S,t:O,d,i,x,y,y0:y,fy:FL-32-i*30,age:-i*.14,a:Math.PI/2,sc:0,ph:Math.random()*6,fl:0});
  redFlash(x,y,52);hkBin(x,y,10,RED)}
 hkBin(S.hx,S.hy,6,RED);hkBin(S.bx,S.by,6,RED);spark(S.hx,S.hy,8,'#ff2a10');spark(S.bx,S.by,8,'#ff2a10');shake=Math.max(shake,3);dlSfx('swing',1)}
function spkUpd(dt){
 for(let i=sps.length-1;i>=0;i--){const s=sps[i],t=s.t;s.age+=dt;
  if(s.age<0)continue;
  if(s.age<.55){const u=s.age/.55;s.sc=ease(Math.min(1,u*1.4));s.a=Math.PI/2;s.y=s.y0+Math.sin(T*9+s.ph)*3;
   if(Math.random()<dt*45)hkBin(s.x+rnd(-26,26),s.y+rnd(-48,48),1,RED)}
  else if(s.age<.85){const u=ease((s.age-.55)/.3),aim=s.d>0?0:Math.PI;s.sc=1;s.a=Math.PI/2+(aim-Math.PI/2)*u;s.y=s.y0+(s.fy-s.y0)*u;
   if(Math.random()<dt*60)hkBin(s.x+rnd(-30,30),s.y+rnd(-20,20),1,RED)}
  else{if(!s.fl){s.fl=1;s.a=s.d>0?0:Math.PI;s.y=s.fy;redFlash(s.x,s.y,56);shake=Math.max(shake,3)}
   s.x+=s.d*1250*dt;
   if(Math.random()<dt*80)hkBin(s.x-s.d*55,s.y+rnd(-14,14),1,RED);
   if(Math.random()<dt*50)spark(s.x-s.d*50,s.y+rnd(-8,8),1,'#ff2a10');
   const hx=s.x+s.d*40,h=!over&&Math.abs(hx-t.x)<28&&s.y>=t.y-100&&s.y<=t.y+6;
   if(h){hurt(t,DMG.dlSp,s.d,'stag','#ff2a10',12);hkBin(t.x,t.y-60,12,RED);redFlash(t.x,s.y,60);fx.push({x:t.x,y:s.y,r:20,l:.3,m:.3});sps.splice(i,1);continue}
   if(s.x<-80||s.x>AW+80)sps.splice(i,1)}}}
function dlGroundSpikes(S){
 if(!S||S.k!==0||!S.has4||over||paused||ULT.on||S.dl4cd>0||S.dl4w>0||S.dl4h>0||(S.off&&S.off.dl4>0)||S.lt>0||S.stun>0)return;
 const O=S===F1?F2:F1,d=O&&O.x<S.x?-1:1;
 S.face=d;S.dl4cd=CD.dl4;S.dl4w=.34;S.dl4h=0;S.dl4dir=d;S.atk=0;S.blk=0;S.fc=0;S.th=0;
 redFlash(S.hx,S.hy,44);redFlash(S.bx,S.by,44);
 spark(S.hx,S.hy,10,'#ff2a10');spark(S.bx,S.by,10,'#ff2a10');
 hkBin(S.hx,S.hy,6,RED);hkBin(S.bx,S.by,6,RED);dlSfx('swing',1)}
function dlStep(S,dt){
 if(S.skcd>0)S.skcd=Math.max(0,S.skcd-dt);
 if(S.skc>0){S.skc=Math.max(0,S.skc-dt);if(Math.random()<dt*55)hkBin(S.hx,S.hy,1,RED);if(Math.random()<dt*55)hkBin(S.bx,S.by,1,RED)}
 if(S.dl4cd>0)S.dl4cd=Math.max(0,S.dl4cd-dt);
 if(S.dl4w>0){
  if(S.lt>0||S.stun>0||over){S.dl4w=0;return}
  S.dl4w-=dt;
  if(Math.random()<dt*45&&parts.length<240){
   parts.push({k:'bs',x:S.hx+rnd(-8,8),y:S.hy+rnd(-8,8),vx:rnd(-50,50),vy:-rnd(20,70),l:.3,m:.3,r:2.2});
   parts.push({k:'bs',x:S.bx+rnd(-8,8),y:S.by+rnd(-8,8),vx:rnd(-50,50),vy:-rnd(20,70),l:.3,m:.3,r:2.2})}
  if(S.dl4w<=0){
   S.dl4w=0;S.dl4h=.36;
   const O=S===F1?F2:F1,d=S.dl4dir||S.face,px=clp(S.x+d*22,55,AW-55);
   shake=Math.max(shake,18);redFlash(px,FL-10,72);
   fx.push({x:px,y:FL-4,r:36,l:.38,m:.38});
   spark(px,FL-6,24,'#ff2a10');
   for(let k=0;k<10&&parts.length<240;k++)parts.push({k:'bs',x:px+rnd(-18,18),y:FL-4,vx:rnd(-160,160),vy:-rnd(120,300),l:.45,m:.45,r:rnd(2,4)});
   dlSfx('boom');
   const dist=O?Math.abs(O.x-S.x):320,cnt=Math.max(3,Math.min(12,Math.round(dist/70)+1)),step=Math.max(58,Math.min(76,(dist+40)/cnt)),wave={hit:0};
   for(let i=0;i<cnt;i++){
    const sx=clp(S.x+d*(74+i*step),55,AW-55),mh=124+(i%3)*14+Math.random()*14;
    dlSpks.push({o:S,t:O,d,x:sx,w:22+(i%2)*4,mh,h:0,age:-i*.048,wave,er:0,tilt:d*(.06+(i%2)*.05)})}}}
 if(S.dl4h>0){
  S.dl4h=Math.max(0,S.dl4h-dt);
  if(Math.random()<dt*35&&parts.length<240)parts.push({k:'bs',x:S.x+(S.dl4dir||S.face)*22+rnd(-18,18),y:FL-4,vx:rnd(-70,70),vy:-rnd(60,150),l:.35,m:.35,r:2.2})}}
function dlSpkUpd(dt){
 for(let i=dlSpks.length-1;i>=0;i--){
  const sp=dlSpks[i],O=sp.t;sp.age+=dt;
  if(sp.age<0)continue;
  if(!sp.er){
   sp.er=1;redFlash(sp.x,FL-12,50);spark(sp.x,FL-4,12,'#ff2a10');dust(sp.x,FL-2,3,'rgba(30,12,16,.55)');if(Q>0)tnShards(sp.x,FL,4);
   for(let k=0;k<5&&parts.length<240;k++)parts.push({k:'bs',x:sp.x+rnd(-12,12),y:FL-4,vx:rnd(-110,110),vy:-rnd(120,260),l:.4,m:.4,r:rnd(2,3.6)});
   shake=Math.max(shake,5);dlSfx('hit',0)}
  if(sp.age<.09)sp.h=sp.mh*ease(sp.age/.09);
  else if(sp.age<.45){
   sp.h=sp.mh;
   if(Math.random()<dt*22&&parts.length<240)parts.push({k:'s',x:sp.x+rnd(-14,14),y:FL-rnd(12,sp.h),vx:rnd(-45,45),vy:-rnd(40,120),l:.3,m:.3,c:'#ff2a10'})}
  else if(sp.age<.65)sp.h=sp.mh*(1-ease((sp.age-.45)/.2));
  else{dlSpks.splice(i,1);continue}
  if(sp.age<.46&&sp.h>sp.mh*.45&&!sp.wave.hit&&!over&&O&&Math.abs(O.x-sp.x)<sp.w+18&&O.y>FL-sp.h-14){
   sp.wave.hit=1;hurt(O,200,sp.d,'pop','#ff2a10',18);
   redFlash(sp.x,O.y-50,72);spark(O.x,O.y-50,26,'#ff2a10');
   fx.push({x:O.x,y:O.y-50,r:34,l:.38,m:.38});if(Q>0&&parts.length<280)parts.push({k:'st',x:O.x,y:O.y-50,r:48,rot:Math.random()*3,l:.18,m:.18,c:'#ff2a10'});shake=Math.max(shake,22)}}}
let COP=null,YGL=null;
function mkCoSprites(){const mk=(sz,st)=>{const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d'),r=g.createRadialGradient(sz/2,sz/2,0,sz/2,sz/2,sz/2);st.forEach(s=>r.addColorStop(s[0],s[1]));g.fillStyle=r;g.fillRect(0,0,sz,sz);return c};
 COP=mk(128,[[0,'rgba(74,84,120,.95)'],[.5,'rgba(40,46,76,.82)'],[1,'rgba(22,26,48,0)']]);
 YGL=mk(128,[[0,'rgba(255,255,238,.95)'],[.28,'rgba(255,228,100,.62)'],[.62,'rgba(150,140,255,.24)'],[1,'rgba(120,120,255,0)']])}
function boltPts(x0,y0,x1,y1,disp,depth,out){
 if(depth<=0){out.push([x1,y1]);return}
 const mx=(x0+x1)/2+rnd(-disp,disp),my=(y0+y1)/2+rnd(-disp*.25,disp*.25);
 boltPts(x0,y0,mx,my,disp*.58,depth-1,out);boltPts(mx,my,x1,y1,disp*.58,depth-1,out)}
function mkBolt(x,y1,hit){
 const y0=112,main=[[x,y0]];boltPts(x,y0,x,y1,52,5,main);
 const br=[],n=main.length;
 for(let i=0;i<4;i++){
  const k=2+Math.floor(Math.random()*(n-6)),p=main[k],sd=Math.random()<.5?-1:1,ex=p[0]+sd*rnd(45,115),ey=Math.min(FL,p[1]+rnd(40,110)),o=[[p[0],p[1]]];
  boltPts(p[0],p[1],ex,ey,20,3,o);br.push(o)}
 return{x,y0,y1,l:.36,m:.36,pts:main,br,hit,sd:Math.random()*99}}
function coJag(x0,y0,x1,y1,seed,n,amp){
 const R=i=>{const v=Math.sin(seed*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)},p=[[x0,y0]],dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
 for(let j=1;j<n;j++){const u=j/n,o=(R(j)-.5)*2*amp*Math.sin(u*Math.PI);p.push([x0+dx*u+nx*o,y0+dy*u+ny*o])}
 p.push([x1,y1]);return p}
function coLightning(S){
 if(!S||S.k!==1||!S.has4||over||paused||ULT.on||S.co4cd>0||S.co4t>0||(S.off&&S.off.ab4>0)||S.lt>0||S.stun>0||S.lz||S.br)return;
 const O=S===F1?F2:F1;if(!O||O.hp<=0)return;
 S.face=O.x>=S.x?1:-1;S.atk=0;S.blk=0;S.lz=0;S.br=0;
 S.co4t=1.9;S.co4lock=1.65;S.co4n=0;S.co4cx=clp(O.x,90,AW-90);
 spark(S.hx,S.hy,10,'#ffd23a');spark(S.bx,S.by,10,'#ffd23a');dlSfx('elec')}
function coStep(S,dt){
 const O=S===F1?F2:F1;
 if(S.coFl>0)S.coFl=Math.max(0,S.coFl-dt*3.2);
 if(S.co4cd>0)S.co4cd=Math.max(0,S.co4cd-dt);
 if(S.co4t>0){
  if(over||S.lt>0||S.stun>0||(S.off&&S.off.ab4>0)){S.co4t=0;S.co4lock=0;S.co4cd=CD.co4;return}
  S.co4t-=dt;
  if(S.co4lock>0)S.co4lock=Math.max(0,S.co4lock-dt);
  if(O)S.co4cx=clp(S.co4cx+(O.x-S.co4cx)*Math.min(1,dt*7),90,AW-90);
  if(S.co4lock>0&&Math.random()<dt*45&&parts.length<240){
   for(const p of[[S.hx,S.hy],[S.bx,S.by]])parts.push({k:'s',x:p[0]+rnd(-10,10),y:p[1]+rnd(-10,10),vx:rnd(-60,60),vy:rnd(-90,30),l:.2,m:.2,c:Math.random()<.35?'#fff':'#ffd23a'})}
  const el=1.9-S.co4t,TIMES=[.35,.72,1.09,1.46];
  if(S.co4n<4&&el>=TIMES[S.co4n]){
   S.co4n++;
   const x=S.co4cx,hit=O&&!over&&Math.abs(O.x-x)<95&&!(O.sc3t>0),y1=hit?O.y-46:FL;
   coBolts.push(mkBolt(x,y1,hit));S.coFl=1;
   if(hit){hurt(O,40,O.x>=S.x?1:-1,'stag','#ffd23a',8);spark(O.x,O.y-50,18,'#ffd23a');spark(O.x,O.y-50,8,'#fff');spark(O.x,O.y-50,6,'#9aa8ff');fx.push({x:O.x,y:O.y-50,r:34,l:.3,m:.3})}
   else{spark(x,FL-6,14,'#ffd23a');dust(x,FL-2,4,'rgba(40,30,20,.5)');fx.push({x,y:FL-2,r:24,l:.28,m:.28,c:'#ffd23a'})}if(Q>0&&parts.length<280)parts.push({k:'st',x,y:y1,r:38,rot:Math.random()*3,l:.16,m:.16,c:'#ffd23a'});
   shake=Math.max(shake,11);dlSfx('elec')}
  if(S.co4t<=0){S.co4t=0;S.co4lock=0;S.co4cd=CD.co4}}}
function tkF1(dt){
 for(let i=hkb.length-1;i>=0;i--){const p=hkb[i];p.l-=dt;if(p.l<=0){hkb.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt}
 for(let i=hkg.length-1;i>=0;i--){hkg[i].l-=dt;if(hkg[i].l<=0)hkg.splice(i,1)}
 for(let i=hkn.length-1;i>=0;i--){const n=hkn[i];n.l-=dt;n.y-=40*dt;if(n.l<=0)hkn.splice(i,1)}
 spUpd(dt);
 for(const S of[F1,F2]){if(!S)continue;
  if(S.k===0)S.skk+=((S.skc>0?1:0)-S.skk)*Math.min(1,dt*14);
  if(S.hold&&(over||ULT.on||(S.hold==='lz'?(S.lzC>0||S.lzE<=0):(S.brC>0||S.brE<=0)))){btn[S.hold]=0;S.hold=0}}
 if(ULT.on)return;
 for(const S of[F1,F2]){if(!S)continue;if(S.k===0)dlStep(S,dt);else if(S.k===1)coStep(S,dt)}
 spkUpd(dt);dlSpkUpd(dt);
 for(let i=coBolts.length-1;i>=0;i--){coBolts[i].l-=dt;if(coBolts[i].l<=0)coBolts.splice(i,1)}}
tkF1.reset=()=>{hkb.length=hkg.length=hkn.length=VS.length=unums.length=sps.length=dlSpks.length=coBolts.length=0;for(const f of[F1,F2])if(f){f.dl4w=f.dl4h=f.co4t=f.co4lock=f.skc=0}};
function dlSpidersAway(){for(const v of VS){if(v.st!=='away'){v.st='away';v.t=0;v.vx=v.side*rnd(380,700);v.vy=-rnd(120,420)}}}
function spawnSpiders(S,O){
 const side=O.x<AW/2?1:-1,hwN=W/(2*SC*CAM.z),hwT=W/(2*SC*CAM.tz),cN=camCx(CAM.x,CAM.z),cT=camCx(CAM.tx,CAM.tz);
 const edge=side>0?Math.max(cN+hwN,cT+hwT):Math.min(cN-hwN,cT-hwT);
 const OX=[10,-22,24,-14,3],OY=[66,52,34,18,42],SYs=[FL-250,FL-170,FL-85,FL-30,FL-205];VS=[];
 for(let i=0;i<5;i++){const sx=edge+side*(70+i*16),sy=SYs[i]+rnd(-14,14),tx=O.x+OX[i],ty=O.y-OY[i],dist=Math.hypot(tx-sx,ty-sy);
  VS.push({st:'wait',dl:i*.09,t:0,x:sx,y:sy,px:sx,py:sy,sx,sy,tx,ty,d:clp(dist/AW,.55,1.2)+i*.02,arc:rnd(25,70),ang:side>0?-Math.PI/2:Math.PI/2,ph:rnd(0,6.28),tg:O,ox:OX[i],oy:OY[i],side,al:1,vx:0,vy:0})}}
function spUpd(dt){
 for(let i=VS.length-1;i>=0;i--){const s=VS[i];s.t+=dt;
  if(s.st!=='wait'&&Math.random()<dt*(s.st==='bite'?16:10))rbin(s.x,s.y,40);
  if(s.st==='wait'){if(s.t>=s.dl){s.st='fly';s.t=0}continue}
  if(s.st==='fly'){const u=Math.min(1,s.t/s.d),e=u*(.4+.6*u);s.px=s.x;s.py=s.y;
   s.x=s.sx+(s.tx-s.sx)*e;s.y=s.sy+(s.ty-s.sy)*e-Math.sin(u*Math.PI)*s.arc;
   const dx=s.x-s.px,dy=s.y-s.py;if(dx*dx+dy*dy>.01)s.ang=Math.atan2(dx,-dy);
   if(u>=1){s.st='bite';s.t=0;s.ang=Math.atan2(-s.ox,-(s.oy-55))+rnd(-.35,.35)}}
  else if(s.st==='bite'){s.x=s.tg.x+s.ox;s.y=s.tg.y-s.oy+Math.sin(T*38+s.ph)*1.6}
  else{s.vx*=1+dt*1.8;s.vy*=1+dt*1.8;s.x+=s.vx*dt;s.y+=s.vy*dt;s.ang=Math.atan2(s.vx,-s.vy);s.al=Math.max(0,1-s.t/1.1);if(s.t>1.2)VS.splice(i,1)}}
 for(let i=unums.length-1;i>=0;i--){const n=unums[i];n.l-=dt;n.y-=34*dt;if(n.l<=0)unums.splice(i,1)}}
function dlSt(D,x,y,ex,ey,l,w){if(D.st.length<34)D.st.push({x,y,ex,ey,l,m:l,w})}
function dlRot(S,p){const r=S.rot||0,c=Math.cos(r),s=Math.sin(r),px=S.x,py=S.y-50,dx=p[0]-px,dy=p[1]-py;return[px+dx*c-dy*s,py+dx*s+dy*c]}
function dlGeo(S,q){const f=S.face,L=21,A=a=>[f*Math.sin(a),Math.cos(a)],
 t4=A(q[4]),k4=A(q[4]-q[6]),t5=A(q[5]),k5=A(q[5]-q[7]),
 lf=[(t4[0]+k4[0])*L,(t4[1]+k4[1])*L],lb=[(t5[0]+k5[0])*L,(t5[1]+k5[1])*L],
 hx=S.x,hy=S.y-Math.max(lf[1],lb[1]),th=q[8]*f,cs=Math.cos(th),sn=Math.sin(th),
 R=(x,y)=>[hx+x*cs-y*sn,hy+x*sn+y*cs],
 hand=(u,fo)=>{const a=A(u),b=A(fo);return R((a[0]+b[0])*17,-34+(a[1]+b[1])*17)};
 return{sh:R(0,-34),hF:hand(q[0],q[1]),hB:hand(q[2],q[3]),ftF:R(lf[0],lf[1]),ftB:R(lb[0],lb[1])}}
function dlCarry(S,q,D){const g=dlGeo(S,q),Gx=(g.hF[0]+g.hB[0])/2,Gy=(g.hF[1]+g.hB[1])/2,vx=Gx-g.sh[0],vy=Gy-g.sh[1],L=Math.hypot(vx,vy)||1,ux=vx/L,uy=vy/L;
 let th=Math.atan2(-ux,uy);if(D.thp!=null){while(th-D.thp>Math.PI)th-=6.283;while(th-D.thp<-Math.PI)th+=6.283}D.thp=th;
 return{x:Gx+ux*22,y:Gy+uy*22,th,uy}}
function dlPlace(O,c){let cy=c.y;const bot=cy+58*Math.abs(c.uy),lim=FL+20;if(bot>lim){const dd=bot-lim;cy-=dd;if(dd>4&&Math.random()<.6)spark(c.x,FL-2,1,'#b8a8a0')}O.x=c.x;O.y=cy+50;O.rot=c.th}
function dlSetO(O,D){O.x=D.cx;O.y=D.cy+50;O.rot=D.th;O.vy=D.vy}
function dlCrack(U,x,y,floor){const rays=[],n=floor?9:7;for(let i=0;i<n;i++){let a=floor?rnd(.05,3.1):(.2+.75*i/(n-1))*Math.PI+rnd(-.08,.08),r=0;const pts=[[0,0]];for(let s=0;s<4;s++){r+=rnd(22,44);a+=rnd(-.22,.22);pts.push([Math.cos(a)*r*(floor?1.5:1),Math.sin(a)*r*(floor?.32:1)])}rays.push(pts)}return{x,y,t0:U.t,rays}}
function dlDebris(x,y,n,up){for(let i=0;i<n&&parts.length<110;i++)parts.push({k:'bs',x:x+rnd(-40,40),y:y+rnd(-6,6),vx:rnd(-190,190),vy:up?-rnd(120,420):rnd(10,150),l:rnd(.5,.9),m:.9,r:rnd(2.2,5)})}
function dlKickAnchor(S,U,d,cx,cy){const sx=S.x,sy=S.y,sr=S.rot,ph=U.ph,pt=U.pt;
 S.x=0;S.y=0;S.rot=d*.95;U.ph='kick';U.pt=.2;
 const f=dlRot(S,dlGeo(S,dlLP(S,null,U)).ftF);
 S.x=sx;S.y=sy;S.rot=sr;U.ph=ph;U.pt=pt;
 return[clp(cx-f[0],60,AW-60),cy-f[1]]}
function dlSeat(){const s=Math.sin(T*34)*.05;return[2.8+s,3.15-s,2.55-s,2.95+s,1.5,1.28,.05,-.1,.32]}
function dlFlail(){const w=T*17,s=Math.sin;return[.55+.8*s(w),.35+.7*s(w+1.1),-.25+.8*s(w+2.2),.15+.7*s(w+3.3),.3+.5*s(w+.7),-.3+.5*s(w+3.9),.4+.45*Math.abs(s(w+.3)),.4+.45*Math.abs(s(w+2)),.1+.15*s(w*.5)]}
function dlDive(){const s=Math.sin(T*40)*.12;return[3.05+s,3.1-s,2.9-s,3.05+s,.1+s,-.12-s,.15,.25,0]}
function dlSplay(){const s=Math.sin(T*38)*.1;return[2.7+s,2.95-s,-2.7-s,-2.95+s,.75+s,-.75-s,.12,.12,0]}
function dlLimp(){const w=T*9,s=Math.sin;return[2.6+.3*s(w),2.9+.3*s(w+1),-2.3+.3*s(w+2),-2.7+.3*s(w+3),.5+.3*s(w+4),-.5+.3*s(w+5),.5+.2*s(w+1),.6+.2*s(w+2),-.15+.1*s(w)]}
function dlSlam(){const w=T*30,s=Math.sin;return[1.5+.5*s(w),1.1+.4*s(w+1),-1.3+.5*s(w+2),-.9+.4*s(w+3),.9+.3*s(w+4),-.8+.3*s(w+5),.3,.4,.1]}
function dlLying(){const s=Math.sin(T*3)*.03;return[1.8+s,2.1,-1.4,-1.8,.5,-.4,.2,.3,.05]}
function dlLP(S,o,U){const D=U.df,ph=U.ph,t=U.pt,l=(a,b,k)=>a+(b-a)*k,car=(p,ln,k4,k6,k5,k7)=>[p+ln,p+ln-.05,p+ln+.05,p+ln,k4,k5,k6,k7,ln];
 switch(ph){
  case'rush':{const p=T*46,s=Math.sin(p),c=Math.sin(p+Math.PI),kn=Math.max(0,Math.sin(p+1.6)),kb=Math.max(0,-Math.sin(p+1.6));return[-1+.4*s,-.6+.3*s,1.2+.4*c,1.5+.3*c,1.05*s,1.05*c,.55+.7*kn,.55+.7*kb,.6]}
  case'grab':{const p=l(1,1.45,ease(clp((t-.1)/.35,0,1))),ln=.22;return car(p,ln,.8,1.1,-.5,.9)}
  case'wind':{const e=ease(clp(t/.42,0,1)),p=l(1.45,-1.15,e),ln=.22-.7*e;return car(p,ln,l(.8,1.3,e),l(1.1,1.55,e),-.55,1)}
  case'throw':{const u=clp(t/.24,0,1),e=Math.pow(u,1.5),p=l(-1.15,2.95,e),ln=-.48+.95*e;return car(p,ln,l(1.3,.3,e),l(1.55,.25,e),l(-.55,-.3,e),l(1,.45,e))}
  case'rise':case'ceil':{const u=clp(t/.2,0,1),s=Math.sin(T*9)*.05;return[l(2.95,3.35,u)+s,l(2.9,3.45,u),l(2.95,3.05,u)-s,l(2.9,3.25,u),.55,-.45,.45,.55,l(.47,.32,u)]}
  case'hover':{const s=Math.sin(T*7);return[1.55+.12*s,1.7,-1.5-.12*s,-1.7,.35+s*.05,-.2-s*.05,.5,.6,.05]}
  case'kick':case'slam':{const e=ph==='slam'?1:ease(clp(t/.2,0,1));return[l(1.5,2.7,e),l(1.7,2.9,e),l(-1.5,-2.3,e),l(-1.7,-2.6,e),l(1.35,.15,e),l(-.1,-.35,e),l(1.7,0,e),l(.7,.5,e),l(.1,-.2,e)]}
  default:return o}}
function dlOP(S,o,U){const D=U.df,ph=U.ph,t=U.pt;
 switch(ph){
  case'rush':return dlSeat();
  case'grab':{const k=ease(clp((t-.1)/.32,0,1)),a=dlSeat(),b=dlFlail(),r=[];for(let i=0;i<9;i++)r[i]=a[i]+(b[i]-a[i])*k;return r}
  case'wind':case'throw':return dlFlail();
  case'rise':return dlDive();
  case'ceil':return dlSplay();
  case'fall':case'hover':case'kick':return dlLimp();
  case'slam':return dlSlam();
  default:return D.land?dlLying():dlSlam()}}
function dlBegin(S,O,d){const U=ULT;dlSpidersAway();U.man=1;U.pk=999;U.ck=10;O.nof=1;
 const ox1=clp(O.x,150,AW-150);
 U.df={hard:1,fin:1,sx:S.x,ox0:O.x,ox1,ex:ox1+d*34,thp:null,st:[],fl:[],cr:[],tr:[],cx:0,cy:0,th:0,th0:0,y0:0,vx:0,vy:0,rv:0,da:1,land:0,lvx:0,lvy:0,ovx:0};
 ugo('rush')}
function dlUpd(dt,S,O,d){const U=ULT,dist=Math.abs(S.x-O.x),mid=(S.x+O.x)/2,wz=clp(AW/(dist+330),1,1.6);
 if(U.df&&U.df.fin){dlFin(dt,S,O,d);return}
 if(U.ph==='in'){ucam(2.6,S.x+d*18,S.y-62);if(U.pt>=.55)ugo('press')}
 else if(U.ph==='press'){ucam(2.7,S.x+d*22,S.y-62);
  if(!U.g1&&U.pt>=.5){U.g1=1;U.gl=1;U.bg=.45;spark(S.hx,S.hy,8,'#ff2a10')}
  if(!U.g2&&U.pt>=1){U.g2=1;U.gl=1;U.bg=.75;spark(S.hx,S.hy,10,'#ff2a10')}
  if(!U.g3&&U.pt>=1.3){U.g3=1;U.gl=1;U.bg=1;shake=Math.max(shake,5);spark(S.hx,S.hy,18,'#ff6a4d')}
  if(U.pt>=1.55)ugo('point')}
 else if(U.ph==='point'){ucam(wz,mid,S.y-70);if(U.pt>=.7){U.gl=1;shake=Math.max(shake,4);spawnSpiders(S,O);ugo('fly')}}
 else if(U.ph==='fly'){ucam(wz,mid,S.y-70);if((VS.length&&VS.every(v=>v.st==='bite'))||U.pt>4)ugo('bite')}
 else if(U.ph==='bite'){ucam(1.9,O.x+(S.x-O.x)*.3,O.y-70);O.stun=.3;O.jit=3;U.acc+=dt;
  const bs=VS.filter(v=>v.st==='bite');
  while(U.acc>=.1&&!over&&U.n<20){U.acc-=.1;U.n++;const sp=bs[U.n%(bs.length||1)];
   hurt(O,13,d,'ult','#ff2a10',3);O.flash=.04;
   if(unums.length<40)unums.push({x:(sp?sp.x:O.x)+rnd(-16,16),y:(sp?sp.y:O.y-60)+rnd(-22,2),l:.7,m:.7,s:Array.from({length:5},()=>Math.random()<.5?'0':'1').join('')})}
  if(over)endUlt();else if(U.n>=20)dlBegin(S,O,d)}}
