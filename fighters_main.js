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
function dlFin(dt,S,O,d){
 const U=ULT,D=U.df,ph=U.ph,t=U.pt;O.stun=.3;
 if(U.dh>0){U.dh-=dt;U.pt-=dt;return}
 for(const a of[D.st,D.fl,D.tr])for(let i=a.length-1;i>=0;i--){a[i].l-=dt;if(a[i].l<=0)a.splice(i,1)}
 const mid=(S.x+O.x)/2;
 if(ph==='rush'){
  const u=clp(t/.26,0,1),e=1-Math.pow(1-u,2.4),px=S.x;S.x=D.sx+(D.ex-D.sx)*e;O.x=D.ox0+(D.ox1-D.ox0)*ease(u);S.face=u<.8?d:-d;O.jit=2;
  if(Math.abs(S.x-px)>.5){for(let i=0;i<2;i++){const y=S.y-rnd(6,98),x=S.x-d*rnd(0,30);dlSt(D,x,y,x-d*rnd(70,150),y,.2,rnd(1.5,3.5))}if(Math.random()<.6)spark(S.x,FL-3,1,'#b8a8a0')}
  ucam(1.9,(S.x+O.x)/2,S.y-62);
  if(u>=1){S.face=-d;D.fl.push({x:S.x,y:S.y-45,r:42,l:.25,m:.25});shake=Math.max(shake,4);ugo('grab')}}
 else if(ph==='grab'){S.face=-d;O.jit=1.5;
  const c=dlCarry(S,dlLP(S,null,U),D),k=ease(clp((t-.1)/.32,0,1));
  O.x=D.ox1+(c.x-D.ox1)*k;O.y=FL+((c.y+50)-FL)*k;O.rot=c.th*k;
  if(!D.g1&&t>=.12){D.g1=1;spark(c.x,c.y,8,'#ff2a10');D.fl.push({x:c.x,y:c.y,r:34,l:.2,m:.2})}
  ucam(2.2,mid,S.y-62);if(t>=.45)ugo('wind')}
 else if(ph==='wind'){S.face=-d;const c=dlCarry(S,dlLP(S,null,U),D);dlPlace(O,c);O.jit=1.2;D.tr.push({x:c.x,y:c.y,l:.18,m:.18});
  if(!D.w1&&t>=.2&&c.uy>.55&&O.y>FL-20){D.w1=1;shake=Math.max(shake,6);spark(O.x,FL-2,8,'#b8a8a0')}
  ucam(2.0,S.x-d*20,S.y-70);if(t>=.42)ugo('throw')}
 else if(ph==='throw'){S.face=-d;const c=dlCarry(S,dlLP(S,null,U),D);dlPlace(O,c);D.tr.push({x:c.x,y:c.y,l:.18,m:.18});O.jit=0;
  ucam(1.2,D.ox1,312);
  if(t>=.24){D.cx=O.x;D.cy=O.y-50;D.th=D.th0=O.rot;D.y0=D.cy;D.vx=-d*40;D.vy=-2700;
   D.fl.push({x:(S.hx+S.bx)/2,y:(S.hy+S.by)/2,r:50,l:.25,m:.25});spark(S.hx,S.hy,10,'#ff2a10');shake=Math.max(shake,9);ugo('rise')}}
 else if(ph==='rise'){S.face=-d;D.cx=clp(D.cx+D.vx*dt,70,AW-70);D.cy+=D.vy*dt;
  const u=clp((D.y0-D.cy)/(D.y0-58),0,1);D.th=D.th0+(d*6.283-D.th0)*ease(u);dlSetO(O,D);
  dlSt(D,D.cx+rnd(-14,14),D.cy+30,D.cx+rnd(-14,14),D.cy+30+rnd(80,170),.16,rnd(1.5,3));
  ucam(1.2,D.cx,312);
  if(D.cy<=58){D.cy=58;D.vy=0;D.th=d*6.283;dlSetO(O,D);hurt(O,65,d,'ult','#ff2a10',6);
   shake=Math.max(shake,24);D.fl.push({x:D.cx,y:14,r:100,l:.3,m:.3});fx.push({x:D.cx,y:14,r:26,l:.45,m:.45});
   D.cr.push(dlCrack(U,D.cx,0,0));dlDebris(D.cx,18,10,0);spark(D.cx,22,16,'#ff6a4d');spark(D.cx,22,6,'#fff');
   U.dh=.1;ugo('ceil')}}
 else if(ph==='ceil'){S.face=-d;D.cy=58;dlSetO(O,D);O.jit=3;
  if(t>.06){S.dla=1-clp((t-.06)/.14,0,1);
   if(!D.v1){D.v1=1;D.fl.push({x:S.x,y:S.y-50,r:60,l:.25,m:.25});fx.push({x:S.x,y:S.y-50,r:20,l:.35,m:.35});
    for(let i=0;i<8;i++){const x=S.x+rnd(-18,18),y=S.y-rnd(0,100);dlSt(D,x,y,x-d*rnd(10,40),y+rnd(120,240),.22,rnd(1.5,3))}
    for(let i=0;i<5;i++)rbin(S.x,S.y-50,30)}}
  if(Math.random()<dt*28)dlDebris(D.cx,20,1,0);
  ucam(1.2,D.cx,312);
  if(t>=.34){D.vy=40;S.dla=0;ugo('fall')}}
 else if(ph==='fall'){D.vy+=1500*dt;D.cy+=D.vy*dt;D.th+=d*2.6*dt;dlSetO(O,D);S.dla=0;
  ucam(1.35,D.cx,Math.max(330,D.cy));
  if(t>=.2){S.face=-d;D.da=0;S.rot=0;const Tc=.46,cyc=Math.min(D.cy+D.vy*Tc+.5*1500*Tc*Tc+6,FL-80),an=dlKickAnchor(S,U,d,D.cx+d*6,cyc);D.an=an;S.x=an[0];S.y=an[1];const lx=S.x,ly=S.y-50;
   D.fl.push({x:lx,y:ly,r:70,l:.3,m:.3});fx.push({x:lx,y:ly,r:22,l:.4,m:.4});
   for(let i=0;i<7;i++){const sx=lx+d*rnd(110,260),sy=ly-rnd(70,220);dlSt(D,sx,sy,lx+d*rnd(0,22),ly+rnd(-22,22),.3,rnd(1.5,3))}
   shake=Math.max(shake,5);ugo('hover')}}
 else if(ph==='hover'){D.da=Math.min(1,D.da+dt*9);S.dla=D.da;
  D.vy+=1500*dt;D.cy+=D.vy*dt;D.th+=d*2.2*dt;dlSetO(O,D);
  S.face=-d;S.x=D.an[0];S.y=D.an[1]+Math.sin(T*7)*2;S.rot=d*.75*ease(clp(t/.12,0,1));
  ucam(1.45,(D.cx+D.an[0])/2,(D.cy+D.an[1])/2-20);
  if(t>=.26)ugo('kick')}
 else if(ph==='kick'){S.dla=1;
  D.vy+=1500*dt;D.cy+=D.vy*dt;D.th+=d*2*dt;dlSetO(O,D);
  const u=clp(t/.2,0,1),e=ease(u);S.face=-d;S.rot=d*(.75+.2*e);
  S.x=D.an[0];S.y=D.an[1];
  ucam(1.9,(D.cx+D.an[0])/2,D.cy-20);
  if(u>=1){const cx=D.cx+d*6,cy=D.cy;hurt(O,78,d,'ult','#ff2a10',6);
   D.fl.push({x:cx,y:cy,r:115,l:.3,m:.3});fx.push({x:cx,y:cy,r:24,l:.45,m:.45});fx.push({x:cx,y:cy,r:12,l:.3,m:.3});
   for(let i=0;i<9;i++){const a=i/9*6.283+rnd(-.2,.2),r=rnd(60,120);dlSt(D,cx,cy,cx+Math.cos(a)*r,cy+Math.sin(a)*r,.25,2.5)}
   spark(cx,cy,20,'#ff3a24');spark(cx,cy,8,'#fff');shake=Math.max(shake,28);
   D.vx=-d*340;D.vy=2800;D.rv=-d*10;D.lvx=d*110;D.lvy=-70;U.dh=.05;ugo('slam')}}
 else if(ph==='slam'){S.dla=1;
  D.cx=clp(D.cx+D.vx*dt,70,AW-70);D.cy+=D.vy*dt;D.th+=D.rv*dt;dlSetO(O,D);
  S.rot=d*.95*(1-.7*clp(t/.3,0,1));S.x+=D.lvx*dt;S.y+=D.lvy*dt;D.lvx*=Math.pow(.2,dt);D.lvy*=Math.pow(.3,dt);
  {const x=D.cx+rnd(-10,10),y=D.cy-rnd(20,60);dlSt(D,x,y,x,y-rnd(90,180),.18,rnd(1.5,3))}
  ucam(1.5,D.cx,FL-200);
  if(D.cy+55*Math.abs(Math.cos(D.th))+6>=FL){
   U.sc=1;O.x=D.cx;O.y=FL;O.vy=-620;D.ovx=-d*260;D.rv*=.5;S.vy=0;
   shake=Math.max(shake,32);D.fl.push({x:D.cx,y:FL-10,r:130,l:.3,m:.3});fx.push({x:D.cx,y:FL-6,r:30,l:.5,m:.5});fx.push({x:D.cx,y:FL-6,r:14,l:.35,m:.35});
   D.cr.push(dlCrack(U,D.cx,FL+4,1));dlDebris(D.cx,FL-6,14,1);spark(D.cx,FL-6,14,'#ff3a24');spark(D.cx,FL-4,12,'#b8a8a0');
   U.dh=.07;ugo('post')}}
 else if(ph==='post'){S.dla=1;O.jit=0;
  D.ovx*=Math.pow(.15,dt);O.vy+=1500*dt;O.y+=O.vy*dt;O.x=clp(O.x+D.ovx*dt,60,AW-60);
  if(O.y>=FL){O.y=FL;if(O.vy>300){O.vy*=-.3;D.rv*=.5;spark(O.x,FL-4,8,'#9a9aa6');shake=Math.max(shake,8)}else{O.vy=0;D.rv=0;D.land=1;O.nof=0}}
  if(D.land){const b=Math.round(O.rot/6.283)*6.283-d*1.45;O.rot+=(b-O.rot)*Math.min(1,dt*10)}else O.rot+=D.rv*dt;
  S.vy=(S.vy||0)+1100*dt;S.y=Math.min(FL,S.y+S.vy*dt);if(S.y>=FL){S.y=FL;S.vy=0}
  S.x+=D.lvx*dt;D.lvx*=Math.pow(.1,dt);S.rot*=Math.pow(.01,dt);if(Math.abs(S.rot)<.01)S.rot=0;
  ucam(1.6,(S.x+O.x)/2,FL-130);
  if(t>=.9)endUlt()}}
function dlEnd(U){const S=U.s,O=U.o,d=U.dir;dlSpidersAway();
 if(S){S.dla=1;S.rot=0}
 if(O){O.nof=0;if(U.df&&U.df.fin){if(O.rot)O.rot=Math.round(O.rot/6.283)*6.283;
   if(O.y<FL-1||O.hp<=0){O.lt=5;O.rv=O.hp<=0?d*5:0;O.gt=0}
   else if(O.hp>0){O.lt=5;O.gt=0}}}
 U.sc=1;U.man=0;U.dh=0;U.df=null;U.pk=11;U.ck=4.2}
function coUpd(dt,S,O,d){const U=ULT,dist=Math.abs(O.x-S.x),mid=(S.x+O.x)/2;U.wk=U.ph==='walk'?1:0;
 if(U.ph==='in'){ucam(1.6,S.x+d*60,S.y-65);if(U.pt>=.5){const D=Math.max(0,dist-240);U.x0=S.x;U.D=D;U.Tw=D>2?clp(D/110,1.2,5):0;ugo('walk')}}
 else if(U.ph==='walk'){const u=U.Tw>0?Math.min(1,U.pt/U.Tw):1,nx=U.x0+d*U.D*ease(u);S.ph+=Math.abs(nx-S.x)*.06;S.x=nx;ucam(1.6,S.x+d*70,S.y-65);if(u>=1)ugo('burst')}
 else if(U.ph==='burst'){ucam(1.75,mid,S.y-70);S.py=1+2.3*ease(clp(U.pt/.6,0,1));U.ek=ease(clp((U.pt-.3)/.5,0,1));if(U.pt>=.8)ugo('fire')}
 else if(U.ph==='fire'){ucam(1.8,mid,S.y-70);U.fk=Math.min(1,U.fk+dt*5);U.ek=1;S.py=3.3+.15*Math.sin(T*30);O.stun=.3;O.jit=2.5;shake=Math.max(shake,2.5);U.acc+=dt;
  while(U.acc>=.1&&!over){U.acc-=.1;hurt(O,6,d,'ult','#ff7a1a',3);O.flash=.04;spark(O.x-d*10,O.y-58,2,Math.random()<.5?'#ffd23a':'#ff3a22')}
  if(parts.length<120&&Math.random()<.55*QD[Q].pm)parts.push({k:'f',x:O.x+rnd(-14,14),y:O.y-rnd(15,95),vx:rnd(-20,20),vy:-60,l:.45,m:.45,r:rnd(3,7),c:Math.random()<.5?'#ff8a1f':'#ffd23a'});
  if(U.pt>=4)ugo('fade')}
 else if(U.ph==='fade'){ucam(1.8,mid,S.y-70);U.fk=U.ek=Math.max(0,1-U.pt/.5);S.py=1+2.3*U.fk;if(U.pt>=.5)endUlt()}}
function mkVP(){VPA={
 body:new Path2D('M447 215C520 215 545 300 540 380C535 450 510 490 500 540L508 585L488 615L470 598L450 665L430 620L408 650L395 585L385 530C370 480 350 440 350 370C350 290 385 215 447 215Z'),
 legs:new Path2D('M355 418C260 430 205 500 225 560C240 620 290 660 320 680M540 425C620 440 665 500 655 560C645 620 600 660 566 680'),
 wings:new Path2D('M178 68L378 250M755 95L535 268M178 68C45 300 10 600 172 845M755 95C850 300 880 600 693 845')}}
function drawVira(x,y,ang,sz,ph,al){
 if(!VPA)mkVP();const s=sz/900;
 ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);ctx.translate(-450,-450);ctx.globalAlpha=al;ctx.lineCap=ctx.lineJoin='round';
 ctx.fillStyle='rgba(180,20,30,.32)';ctx.beginPath();ctx.ellipse(450,420,95,120,0,0,6.283);ctx.fill();
 const wp=1+.1*Math.sin(T*28+ph);
 ctx.strokeStyle='#ff3a48';ctx.lineWidth=32;
 ctx.save();ctx.translate(450,0);ctx.scale(wp,1);ctx.translate(-450,0);ctx.stroke(VPA.wings);ctx.restore();
 ctx.strokeStyle='#c42838';ctx.lineWidth=34;ctx.stroke(VPA.legs);
 ctx.fillStyle='#9a181c';ctx.lineWidth=36;ctx.fill(VPA.body);ctx.strokeStyle='#ff4a52';ctx.stroke(VPA.body);
 ctx.fillStyle='#ff6a5a';ctx.beginPath();ctx.ellipse(450,280,38,32,0,0,6.283);ctx.fill();
 ctx.fillStyle='#fff';ctx.globalAlpha=al*.7;ctx.beginPath();ctx.arc(435,270,7,0,6.283);ctx.arc(465,270,7,0,6.283);ctx.fill();
 ctx.globalAlpha=al;
 ctx.restore()}
function ultDL(U){const S=U.s;if(!GS)mkGS();const gx=S.hx-S.face*6,gy=S.hy,base=U.bg*(.55+.25*Math.sin(T*14));
 if(base>.02){const r=12+8*U.bg;ctx.globalAlpha=base;ctx.drawImage(GS.muzzle,gx-r*1.5,gy-r*1.5,r*3,r*3);ctx.globalAlpha=1}
 if(U.gl>.02){const q=1-U.gl;ctx.strokeStyle=`rgba(255,60,40,${U.gl})`;ctx.lineWidth=3*U.gl+1;ctx.beginPath();ctx.arc(gx,gy,6+34*q,0,6.283);ctx.stroke();
  const r=16+10*U.gl;ctx.globalAlpha=U.gl;ctx.drawImage(GS.hit,gx-r,gy-r,r*2,r*2);ctx.globalAlpha=1}}
function dlFxDraw(U){const D=U.df;if(!D)return;if(!GS)mkGS();
 ctx.save();ctx.lineCap=ctx.lineJoin='round';
 for(const c of D.cr){const g=clp((U.t-c.t0)/.14,0,1);
  for(const pass of[0,1]){ctx.strokeStyle=pass?'#ff4a2a':'#0a0408';ctx.lineWidth=pass?1.6:4.2;ctx.beginPath();
   for(const pts of c.rays){const n=Math.max(1,Math.ceil((pts.length-1)*g));ctx.moveTo(c.x+pts[0][0],c.y+pts[0][1]);for(let i=1;i<=n;i++)ctx.lineTo(c.x+pts[i][0],c.y+pts[i][1])}ctx.stroke()}}
 for(let i=1;i<D.tr.length;i++){const a=D.tr[i-1],b=D.tr[i],q=clp(b.l/b.m,0,1);ctx.globalAlpha=q*.7;ctx.strokeStyle='#ff3a24';ctx.lineWidth=12*q+1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
 for(const s of D.st){const q=s.l/s.m;ctx.globalAlpha=q*.8;ctx.strokeStyle='#ff3a24';ctx.lineWidth=s.w*2.2;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.ex,s.ey);ctx.stroke();ctx.globalAlpha=q;ctx.strokeStyle='#ffe0d0';ctx.lineWidth=s.w*.7;ctx.stroke()}
 for(const p of D.fl){const q=p.l/p.m,r=p.r*(1.5-q*.5);ctx.globalAlpha=q;ctx.drawImage(GS.hit,p.x-r,p.y-r,r*2,r*2)}
 ctx.restore();ctx.globalAlpha=1}
function ultCO(U){const S=U.s,O=U.o,d=U.dir;if(!GS)mkGS();
 const hi=QD[Q].bgd,fl=1+.12*Math.sin(T*70),eyes=[[S.cx+d*8,S.cy-3],[S.cx+d*4,S.cy+2]];
 if(U.ek>.01)for(const[x,y]of eyes){const r=(7+8*U.ek)*(1+.2*Math.sin(T*50));ctx.drawImage(GS.muzzle,x-r*1.6,y-r*1.6,r*3.2,r*3.2);ctx.fillStyle='#ff2a1a';ctx.beginPath();ctx.arc(x,y,2.2,0,6.283);ctx.fill()}
 if(U.fk<=.01)return;
 const k=U.fk,tx=O.x-d*12;
 ctx.save();ctx.lineCap='round';if(hi>1)ctx.globalCompositeOperation='lighter';
 const lay=hi?[['rgba(255,30,10,.2)',30],['rgba(255,30,10,.45)',17],['#ff2a1a',8],['#ffd8c8',3.4]]:[['#ff2a1a',8],['#fff',3]];
 eyes.forEach(([x,y],i)=>{const ty=O.y-(i?50:66);
  for(const[c,w]of lay){ctx.strokeStyle=c;ctx.lineWidth=w*fl*k;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(tx,ty);ctx.stroke()}
  const r=(24+8*Math.sin(T*50+i))*k;ctx.drawImage(GS.hit,tx-r*1.6,ty-r*1.6,r*3.2,r*3.2)});
 ctx.restore();
 ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';
 const tx2=O.x-d*18,ty2=O.y-48;
 [[S.hx,S.hy],[S.bx,S.by]].forEach(([x0,y0],h)=>{const vx=tx2-x0,vy=ty2-y0,L=Math.hypot(vx,vy)||1,nx=-vy/L,ny=vx/L,N=hi?12:7;
  for(let i=0;i<N;i++){const p=(T*2.1+i/N+h*.31)%1,a=p*1.04,tb=Math.sin(T*22+i*2.7+h)*(4+p*22);
   const x=x0+vx*a+nx*tb,y=y0+vy*a+ny*tb-p*p*16,r=(4+p*30)*k*(.8+.4*Math.sin(T*30+i));
   ctx.globalAlpha=Math.max(0,1-p*.75)*.85*k;ctx.fillStyle=p<.2?'#fff4c0':p<.45?'#ffd23a':p<.72?'#ff8a1f':'#ff3a10';
   ctx.beginPath();ctx.arc(x,y,Math.max(.5,r),0,6.283);ctx.fill()}});
 ctx.restore();ctx.globalAlpha=1}
function drHK(){if(!HKG)mkHKG();
 if(hkg.length){ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';for(const g of hkg){const q=g.l/g.m;ctx.globalAlpha=q;const tx=g.rd&&RGL?RGL:HKG;if(g.c)ctx.drawImage(tx,g.x-g.r*.7,g.y-g.r*1.9,g.r*1.4,g.r*2.8);else{const r=g.r*(1.4-q*.4);ctx.drawImage(tx,g.x-r,g.y-r,r*2,r*2)}}ctx.restore()}
 if(hkb.length){ctx.save();ctx.font='700 15px ui-monospace,Consolas,monospace';ctx.textAlign='center';ctx.lineJoin='round';for(const b of hkb){const a=Math.min(1,b.l/b.m*1.4);if(b.c){ctx.globalAlpha=a*.4;ctx.strokeStyle='#ff1a10';ctx.lineWidth=5;ctx.strokeText(b.ch,b.x,b.y);ctx.fillStyle=b.c}else ctx.fillStyle='#34d4ff';ctx.globalAlpha=a;ctx.fillText(b.ch,b.x,b.y)}ctx.restore()}
 if(hkn.length){ctx.save();ctx.font="900 26px 'Cinzel Decorative',Georgia,serif";ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='#001826';ctx.fillStyle='#27c8ff';for(const n of hkn){ctx.globalAlpha=Math.min(1,n.l/n.m*1.6);ctx.strokeText(n.s,n.x,n.y);ctx.fillText(n.s,n.x,n.y)}ctx.restore()}
 ctx.globalAlpha=1}
function drDL(){
 if(sps.length||dlSpks.length){if(!RGL)mkRGL()}
 for(const s of sps){if(s.age<0||s.sc<=.01)continue;
  ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.scale(s.sc,s.sc);
  ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.85;ctx.drawImage(RGL,-96,-36,192,72);ctx.restore();
  ctx.beginPath();ctx.moveTo(64,0);ctx.lineTo(26,-8);ctx.lineTo(-28,-12);ctx.lineTo(-58,-5);ctx.lineTo(-47,0);ctx.lineTo(-58,5);ctx.lineTo(-28,12);ctx.lineTo(26,8);ctx.closePath();
  ctx.fillStyle='#14030a';ctx.strokeStyle='#ff2a10';ctx.lineWidth=2.6;ctx.lineJoin='round';ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-38,0);ctx.lineTo(56,0);ctx.strokeStyle='rgba(255,140,120,'+(.75+.25*Math.sin(T*40+s.ph))+')';ctx.lineWidth=1.7;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-8,-11);ctx.lineTo(-26,-22);ctx.lineTo(-24,-10);ctx.moveTo(-8,11);ctx.lineTo(-26,22);ctx.lineTo(-24,10);ctx.strokeStyle='#ff2a10';ctx.lineWidth=2;ctx.stroke();
  ctx.restore()}
 if(dlSpks.length){
  ctx.save();ctx.lineJoin=ctx.lineCap='round';
  for(const sp of dlSpks){
   if(sp.age<0||sp.h<=2)continue;
   const h=sp.h,w=sp.w,al=sp.age>.45?clp(1-(sp.age-.45)/.2,0,1):1;
   ctx.save();ctx.translate(sp.x,FL+3);ctx.globalAlpha=al;
   if(Q>0){ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.7*al;ctx.drawImage(RGL,-w*2.2,-h*1.1,w*4.4,h*1.2);ctx.restore()}
   ctx.fillStyle='rgba(255,42,16,.65)';ctx.beginPath();ctx.ellipse(0,0,w*1.15,6,0,0,6.283);ctx.fill();
   ctx.rotate(sp.tilt);
   ctx.fillStyle='#080306';ctx.strokeStyle='#ff2a10';ctx.lineWidth=2.6;
   ctx.beginPath();ctx.moveTo(-w*.95,0);ctx.lineTo(-w*.55,-h*.42);ctx.lineTo(-w*.72,-h*.32);ctx.lineTo(0,-h);ctx.lineTo(w*.68,-h*.36);ctx.lineTo(w*.5,-h*.45);ctx.lineTo(w*.95,0);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.strokeStyle='#ff6a4d';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,-h*.86);ctx.lineTo(-w*.12,-h*.42);ctx.lineTo(w*.08,-h*.15);ctx.stroke();
   ctx.restore()}
  ctx.restore()}
 const trails=ULT.on?0:(QD[Q].bgd>1?1:0);
 for(const s of VS){if(s.st==='wait')continue;let sz=70,al=1;
  if(s.st==='bite')sz=62*(1+.08*Math.sin(T*38+s.ph));else if(s.st==='away')al=s.al;
  if(s.st!=='bite'&&trails){const dx=Math.sin(s.ang),dy=-Math.cos(s.ang);for(let g=1;g<=trails;g++)drawVira(s.x-dx*g*22,s.y-dy*g*22,s.ang,sz,s.ph,.18*al/g)}
  drawVira(s.x,s.y,s.ang,sz,s.ph,al)}
 if(unums.length){ctx.font="700 16px ui-monospace,Consolas,monospace";ctx.textAlign='center';ctx.lineWidth=6;ctx.lineJoin='round';ctx.strokeStyle='rgba(255,30,20,.4)';ctx.fillStyle='#ff6a5a';
  for(const n of unums){ctx.globalAlpha=Math.min(1,n.l/n.m*1.6);ctx.strokeText(n.s,n.x,n.y);ctx.fillText(n.s,n.x,n.y)}ctx.globalAlpha=1}}
function drCO(){
 if(!COP)mkCoSprites();
 const PATH=P=>{ctx.beginPath();for(let i=0;i<P.length;i++)i?ctx.lineTo(P[i][0],P[i][1]):ctx.moveTo(P[i][0],P[i][1])};
 const TIMES=[.35,.72,1.09,1.46],fk=Math.floor(T*40)%2?1:.72;
 for(const S of[F1,F2]){
  if(!S||S.k!==1||S.co4t<=0)continue;
  const el=1.9-S.co4t,al=Math.min(1,S.co4t/.3)*Math.min(1,el/.25),cx=S.co4cx,cy=92,sc=.55+.45*Math.min(1,el/.4),fl=S.coFl||0;
  ctx.save();ctx.lineCap=ctx.lineJoin='round';
  // --- warning on the ground before each strike
  const nx=S.co4n;
  if(nx<4){const rem=TIMES[nx]-el;if(rem>0&&rem<.42){
   const pr=1-rem/.42;ctx.globalAlpha=al*(.25+.55*pr);
   ctx.fillStyle='rgba(255,220,80,.16)';ctx.beginPath();ctx.ellipse(cx,FL-3,95,20,0,0,6.283);ctx.fill();
   ctx.strokeStyle='#ffe46b';ctx.lineWidth=2.5;ctx.setLineDash([14,10]);ctx.lineDashOffset=-T*60;
   ctx.beginPath();ctx.ellipse(cx,FL-3,95*(1.15-.15*pr),20*(1.15-.15*pr),0,0,6.283);ctx.stroke();ctx.setLineDash([]);
   ctx.globalAlpha=al*pr*.5;ctx.strokeStyle='#cfd6ff';ctx.lineWidth=1.6;PATH(coJag(cx,cy+30,cx+rnd(-6,6),FL-6,Math.floor(T*28),9,16));ctx.stroke()}}
  // --- channel arcs from the hands into the cloud
  if(S.co4lock>0){ctx.globalAlpha=al*.8*fk;
   for(const p of[[S.hx,S.hy],[S.bx,S.by]]){const J=coJag(p[0],p[1],cx+rnd(-40,40),cy+34,Math.floor(T*26)+p[0],7,14);
    ctx.strokeStyle='rgba(150,160,255,.45)';ctx.lineWidth=5;PATH(J);ctx.stroke();ctx.strokeStyle='#fff6c0';ctx.lineWidth=1.6;PATH(J);ctx.stroke()}}
  // --- storm cloud: dark puffs drifting + inner flashes
  const PF=[[-96,14,46],[-58,-6,56],[-16,-22,66],[28,-18,62],[68,-4,56],[102,14,44],[-34,20,52],[26,22,54],[-2,-2,58],[60,22,40],[-70,24,38]];
  ctx.globalAlpha=al;
  for(let i=0;i<PF.length;i++){const p=PF[i],r=p[2]*sc*1.25,px=cx+p[0]*sc+Math.sin(T*1.5+i)*5,py=cy+p[1]*sc+Math.cos(T*1.2+i*1.7)*3;ctx.drawImage(COP,px-r,py-r,r*2,r*2)}
  const gl=Q===2?'lighter':'source-over',amb=.14+.1*Math.sin(T*23)*Math.sin(T*7.3);
  ctx.globalCompositeOperation=gl;
  for(let i=0;i<4;i++){const p=PF[(i*3+Math.floor(T*9))%PF.length],r=(34+22*fl)*sc;ctx.globalAlpha=al*Math.min(1,amb*(.6+i*.15)+fl*.85);ctx.drawImage(YGL,cx+p[0]*sc-r,cy+p[1]*sc-r*.8,r*2,r*1.6)}
  ctx.globalAlpha=al*(.25+.5*fl);const rb=130*sc;ctx.drawImage(YGL,cx-rb,cy+14-rb*.35,rb*2,rb*.8);
  ctx.globalCompositeOperation='source-over';
  // --- thin crackles crawling over the cloud bottom
  ctx.globalAlpha=al*.55*fk;ctx.strokeStyle='#e9ecff';ctx.lineWidth=1.4;
  for(let i=0;i<2;i++){const a=cx+(Math.sin(T*3+i*2.1))*70*sc;PATH(coJag(a,cy+22,a+rnd(-26,26),cy+58+rnd(0,16),Math.floor(T*18)+i*7,4,10));ctx.stroke()}
  ctx.restore()}
 for(const b of coBolts){
  const q=b.l/b.m,al=Math.min(1,q*1.5)*fk;
  ctx.save();ctx.lineCap=ctx.lineJoin='round';
  if(q>.82){ctx.globalAlpha=(q-.82)/.18*.2;ctx.fillStyle='#fff8d0';ctx.fillRect(-300,-300,AW+600,AH+600)}
  if(Q===2)ctx.globalCompositeOperation='lighter';
  for(const[c,w,a]of[['#7a8cff',30*q+8,.26],['#ffd23a',13*q+3,.6],['#fffbe0',5.5*q+1.2,1],['#fff',2*q+.6,1]]){ctx.globalAlpha=al*a;ctx.strokeStyle=c;ctx.lineWidth=w;PATH(b.pts);ctx.stroke()}
  for(const o of b.br){for(const[c,w,a]of[['#ffd23a',5*q+1,.55],['#fff',1.4*q+.5,1]]){ctx.globalAlpha=al*a;ctx.strokeStyle=c;ctx.lineWidth=w;PATH(o);ctx.stroke()}}
  // impact: glow, ground ring, rays
  const p=1-q,ix=b.x,iy=b.y1,r=(70+80*q)*(b.hit?.8:1);
  ctx.globalAlpha=Math.min(1,q*1.4);ctx.drawImage(YGL,ix-r,iy-r*.75,r*2,r*1.5);
  if(!b.hit||iy>=FL-4){ctx.globalAlpha=q*.9;ctx.strokeStyle='#ffe46b';ctx.lineWidth=4*q+1;ctx.beginPath();const rr=24+130*p;ctx.ellipse(ix,FL-4,rr,rr*.26,0,0,6.283);ctx.stroke()}
  ctx.globalAlpha=q;ctx.strokeStyle='#fffbe0';ctx.lineWidth=2.2;ctx.beginPath();
  for(let i=0;i<9;i++){const a=-Math.PI*(i/8),L=(24+((Math.sin(b.sd*7+i*3.1)*.5+.5)*60))*(.4+.6*p),s0=14+10*p;ctx.moveTo(ix+Math.cos(a)*s0,iy+Math.sin(a)*s0*.8);ctx.lineTo(ix+Math.cos(a)*(s0+L),iy+Math.sin(a)*(s0+L)*.8)}
  ctx.stroke();
  if(b.hit){ctx.globalAlpha=al;ctx.strokeStyle='#ffe46b';ctx.lineWidth=2.4;ctx.beginPath();
   for(let i=0;i<5;i++){const J=coJag(ix,iy,ix+Math.cos(i*1.26+T*9)*58,iy+Math.sin(i*1.26+T*9)*72,Math.floor(T*30)+i*5,3,12);J.forEach((pp,k)=>k?ctx.lineTo(pp[0],pp[1]):ctx.moveTo(pp[0],pp[1]))}
   ctx.stroke()}
  ctx.restore()}}
FIGHTERS[0]={
 start(S){S.dl4cd=0;S.dl4w=0;S.dl4h=0;S.dl4dir=0;S.hold=0},
 cast(S,O,n){
  if(n===1){const p=P;P=S;toggleBlade();P=p;return 1}
  if(n===2)return castFire(S);
  if(n===3){const c=sps.length;dlSpikes(S);return sps.length>c}
  if(n===4){const c=S.dl4cd;dlGroundSpikes(S);return S.dl4cd>c}},
 cdUI(S){
  cdX(S,'bBlade','blade',S.bcd/CD.bladeCd,S.bcd>0?Math.ceil(S.bcd):'',S.bt?Math.max(0,S.bdt).toFixed(1):'');
  cdFire(S);cdBlk(S);
  cdX(S,'bSpk','spk',S.skcd/CD.dlSpk,S.skcd>0?Math.ceil(S.skcd):'','');
  if(S.has4){cdX(S,'bDl4','dl4',(S.dl4cd||0)/CD.dl4,S.dl4cd>0?Math.ceil(S.dl4cd):'','');$('#bDl4').classList.toggle('on',S.dl4w>0||S.dl4h>0)}},
 pose(S,r){if(S.skk>.02&&!ULT.on){const k=ease(clp(S.skk,0,1));r[0]+=(2.5-r[0])*k;r[1]+=(2.7-r[1])*k;r[2]+=(2.2-r[2])*k;r[3]+=(2.5-r[3])*k;r[8]-=.05*k}return r},
 fx(S){if(S.skc>0){if(!RGL)mkRGL();const k=S.skc/.6;ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,k*1.2)*(.7+.3*Math.sin(T*40));for(const p of[[S.hx,S.hy],[S.bx,S.by]]){const r=18+22*k;ctx.drawImage(RGL,p[0]-r,p[1]-r,r*2,r*2)}ctx.restore()}},
 ai(S,O,dt){if(S.dl4w>0||S.dl4h>0)return{mx:0,b:{}}},
 pick(S,O,a,adx,r,bl){if(S.has4&&S.dl4cd<=0&&!(S.off&&S.off.dl4>0)&&adx>70&&adx<780&&r<.38){dlGroundSpikes(S);return{mx:0,b:{}}}},
 aiTail(S,O,adx,dt){if(S.skcd<=0&&adx>140&&adx<800&&Math.random()<dt*.45)dlSpikes(S)},
 ultStart(S,O){ULT.df=null;ULT.dh=0},
 ultUpd:dlUpd,
 ultPose(S,o,U){
  if(S===U.o&&(U.ph==='fly'||U.ph==='bite')){const k=U.ph==='bite'?1:ease(clp(U.pt/.5,0,1)),a=dlSeat(),r=[];for(let i=0;i<9;i++)r[i]=o[i]+(a[i]-o[i])*k;return r}
  if(U.df&&U.df.fin){if(S===U.s)return dlLP(S,o,U);if(S===U.o)return dlOP(S,o,U);return}
  if(S===U.s){const RDY=[.35,.95,-.30,-.15,.30,-.28,.22,.16,.04],PT=[1.62,1.62,-.45,-.55,.55,-.42,.42,.26,.22],t=RDY.slice();let p=0;
   if(U.ph==='in'){const u=ease(clp(U.pt/.5,0,1));t[0]+=.35*u;t[1]+=.45*u;t[8]-=.04*u}
   if(U.ph==='press'){const tp=pls(U.pt,.28,.5)+pls(U.pt,.78,1)+pls(U.pt,1.08,1.3);t[2]-=.25*tp;t[3]+=.35*tp;t[8]+=.05*tp}
   if(U.ph==='point')p=ease(clp(U.pt/.55,0,1));else if(U.ph==='fly'||U.ph==='bite')p=1;
   for(let i=0;i<9;i++)t[i]+=(PT[i]-t[i])*p;
   if(U.ph==='fly'||U.ph==='bite'){const w=Math.sin(T*7)*.03;t[2]-=w;t[8]+=w*.5}
   return t}},
 ultDraw(U){ultDL(U);if(U.df)dlFxDraw(U)},
 ultEnd(U){dlEnd(U)},
 ultReset(){ULT.df=null;ULT.sc=1;ULT.man=0;for(const f of[F1,F2])if(f){f.dla=1;f.nof=0}}};
FIGHTERS[1]={
 start(S){S.co4cd=0;S.co4t=0;S.co4lock=0;S.co4n=0;S.co4cx=0;S.hold=0},
 cast(S,O,n){
  if(n===1)return castFire(S);
  if(n===2)return coHold(S,'br');
  if(n===3)return coHold(S,'lz');
  if(n===4){const t=S.co4t;coLightning(S);return S.co4t>t}},
 cdUI(S){
  cdFire(S);
  cdX(S,'bLaser','laser',S.lzC/CD.laserCd,S.lzC>0?Math.ceil(S.lzC):'',S.lzC<=0&&S.lzE<CD.laserT-.05?S.lzE.toFixed(1):'');
  cdX(S,'bBreath','breath',S.brC/CD.breathCd,S.brC>0?Math.ceil(S.brC):'',S.brC<=0&&S.brE<CD.breathT-.05?S.brE.toFixed(1):'');
  cdBlk(S);
  if(S.has4){cdX(S,'bCo4','ab4',(S.co4cd||0)/CD.co4,S.co4cd>0?Math.ceil(S.co4cd):'',S.co4t>0?S.co4t.toFixed(1):'');$('#bCo4').classList.toggle('on',S.co4t>0)}},
 pose(S,r){if(!ULT.on&&!(S.lt>0)&&!(S.stun>0)&&S.co4lock>0){const w=Math.sin(T*18)*.04;r[0]=2.05+w;r[1]=2.25;r[2]=1.85-w;r[3]=2.05;r[8]=-.05}return r},
 fx(S){
  if(S.co4lock>0&&!ULT.on){
   const sd=Math.floor(T*26),R=i=>{const v=Math.sin(sd*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};
   ctx.save();ctx.lineCap=ctx.lineJoin='round';
   for(const[px,py,bi]of[[S.hx,S.hy,0],[S.bx,S.by,1]]){
    ctx.fillStyle='rgba(255,220,70,.75)';ctx.beginPath();ctx.arc(px,py,11+Math.sin(T*36+bi)*3,0,6.283);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px,py,4.5,0,6.283);ctx.fill();
    for(let b=0;b<2;b++){
     let a=R(bi*11+b)*6.283,x=px,y=py;const pts=[[x,y]];
     for(let j=0;j<3;j++){a+=(R(bi*11+b*4+j+5)-.5)*1.5;x+=Math.cos(a)*10;y+=Math.sin(a)*10;pts.push([x,y])}
     ctx.strokeStyle='#ffd23a';ctx.lineWidth=3;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
     ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke()}}
   ctx.restore()}},
 ai(S,O,dt){
  if(S.co4lock>0)return{mx:0,b:{}};
  if(S.has4&&S.co4cd<=0&&S.co4t<=0&&!(S.off&&S.off.ab4>0)&&!S.lz&&!S.br&&!over&&Math.random()<dt*.5){coLightning(S);return{mx:0,b:{}}}},
 ultUpd:coUpd,
 ultPose(S,o,U){
  if(S===U.s){
   if(U.ph==='burst'){const u=clp(U.pt/.8,0,1);if(u<.35){const k=ease(u/.35);return[.72-.3*k,1.05-.4*k,-.72+.3*k,-1.05+.4*k,.32+.15*k,-.3-.1*k,.18+.35*k,.16+.3*k,.04+.14*k]}
    const k=ease((u-.35)/.65);return[.42+1.7*k,.65+1.75*k,-.42-1.6*k,-.65-1.6*k,.47,-.4,.53-.22*k,.46-.2*k,.18-.34*k]}
   if(U.ph==='fire'||U.ph==='fade'){const w=Math.sin(T*24)*.04;return[1.56+w,1.58+w,1.44-w,1.50-w,.48,-.40,.42,.26,.08+w*.4]}}},
 ultDraw(U){ultCO(U)}};
FIGHTERS[2]={cast(){return 0},cdUI(S){cdBlk(S)},noUlt(){return 1}};
WORLD_TICKERS.push(tkF1);
WORLD_DRAWERS.push(drHK,drDL,drCO);
let hks=[],eos=[],eoz=[],pgs=[],hkfx=[],HKM=null;
const hkOpp=S=>S===F1?F2:F1;
function hkfxAdd(o){if(hkfx.length<30){o.m=o.l;hkfx.push(o)}}
function hkTp(x,y){hkTele(x,y);hkfxAdd({k:'ring',x,y:y-2,l:.45,r0:10,r1:80,fy:.22});hkfxAdd({k:'beam',x,y,l:.4,w:30,h:170})}
function hkRel(O){if(O.hp<=0){O.lt=5;O.gt=0;O.rv=0}O.rot=Math.round(O.rot/6.283)*6.283}
function hkDisable(S,O){
 if(!S||!O||over||paused||ULT.on||S.k!==3||S.dcd>0||S.off.dis>0||S.lt>0||S.stun>0||S.hkPanel>0)return 0;
 const L=(HKAB[O.k]||[]).filter(a=>(a[0]!=='dl4'&&a[0]!=='ab4')||O.has4),fr=L.filter(a=>!(O.off[a[0]]>0)),src=fr.length?fr:L;if(!src.length)return 0;
 const pk=src[Math.random()*src.length|0];
 O.off[pk[0]]=CD.hkOff;O.offN[pk[0]]=pk[1];S.dcd=CD.hkDis;S.dcast=.9;
 hkBin(S.hx,S.hy,10);hkBin(S.bx,S.by,10);hkFlash(S.hx,S.hy,40);hkFlash(S.bx,S.by,40);
 spark(S.hx,S.hy,8,'#19c8ff');spark(S.bx,S.by,8,'#19c8ff');hkFlash(O.x,O.y-70,50);return 1}
function hkWeapon(S){
 if(!S||over||paused||ULT.on||S.k!==3||S.wt>0||S.wcd>0||S.off.wpn>0||S.lt>0||S.stun>0||S.hkPanel>0)return 0;
 S.wk=Math.random()*3|0;S.wt=CD.hkWpnT;hkBin(S.hx,S.hy,12);hkFlash(S.hx,S.hy,38);spark(S.hx,S.hy,10,'#19c8ff');return 1}
function shThrow(S){hks.push({x:S.hx+S.face*10,y:S.hy,vx:S.face*820,d:S.face,l:1.3,r:0,t:hkOpp(S)});S.ths=.28}
function elShot(S){
 if(!S||over||paused||ULT.on||S.k!==3||S.elN<=0||S.elcd>0||S.elg>0||S.off.elec>0||S.lt>0||S.stun>0||S.hkPanel>0)return 0;
 const O=hkOpp(S);S.elN--;S.elg=.16;S.elt=.22;if(S.elN<=0)S.elcd=CD.elCd;
 eos.push({x:S.hx+S.face*12,y:S.hy,d:S.face,t:O,l:1.7,r:11,ph:Math.random()*6});
 hkBin(S.hx,S.hy,3);hkFlash(S.hx,S.hy,34);spark(S.hx,S.hy,6,'#19c8ff');return 1}
function hkPanelCast(S){
 if(!S||S.k!==3||!S.has4||over||paused||ULT.on||S.hk4cd>0||S.hk4t>0||S.off.ab4>0||S.lt>0||S.stun>0||S.hkPanel>0)return 0;
 const O=hkOpp(S);if(!O||O.hp<=0||O.sc3t>0||O.hkPanel>0)return 0;
 S.hk4d=O.x>=S.x?1:-1;S.face=S.hk4d;S.atk=0;S.blk=0;
 S.hk4t=.001;S.hk4lock=.48;S.hk4flick=0;S.hk4ticks=0;S.hk4acc=0;
 cancel(O);O.blk=0;O.atk=0;O.lt=0;O.kv=0;O.vy=0;
 O.hkPanel=3.5;O.hkPx=clp(O.x,75,AW-75);O.hkY0=O.y;O.hkPy=Math.max(240,Math.min(O.y,FL-64));O.x=O.hkPx;
 hkFlash(S.hx,S.hy,42);hkFlash(O.x,O.y-52,46);hkBin(O.x,O.y-52,10);dlSfx('elec');return 1}
function hkPanelStep(S,d){
 if(!(S.hk4t>0))return;
 const O=hkOpp(S);
 if(!O||over||O.hp<=0||(S.hk4t<.48&&(S.lt>0||S.stun>0||S.off.ab4>0))){S.hk4t=0;S.hk4lock=0;S.hk4cd=CD.hk4;if(O){O.hkPanel=0;hkRel(O)}return}
 S.hk4t+=d;
 if(S.hk4lock>0)S.hk4lock=Math.max(0,S.hk4lock-d);
 if(S.hk4t>=.28&&!S.hk4flick){S.hk4flick=1;hkFlash(S.hx,S.hy,46);hkBin(S.hx,S.hy,10);dlSfx('swing',1);dlSfx('elec')}
 O.hkPanel=Math.max(.05,3.55-S.hk4t);O.x=O.hkPx;O.vy=0;O.stun=.25;O.atk=0;O.blk=0;
 if(S.hk4t<.28)O.y=O.hkY0;
 else if(S.hk4t<.48)O.y=O.hkY0+(O.hkPy-O.hkY0)*ease((S.hk4t-.28)/.2);
 else{
  O.y=O.hkPy;O.rot+=S.hk4d*28*d;S.hk4acc+=d;
  while(S.hk4acc>=.25&&S.hk4ticks<12&&!over){S.hk4acc-=.25;S.hk4ticks++;hurt(O,10,0,'soft','#19c8ff',2);spark(O.x,O.y-50,4,'#19c8ff')}
  if(Math.random()<d*25)hkBin(O.x+rnd(-44,44),O.y-50+rnd(-44,44),1)}
 if(S.hk4t>=3.48){
  while(S.hk4ticks<12&&!over){S.hk4ticks++;hurt(O,10,0,'soft','#19c8ff',2)}
  S.hk4t=0;S.hk4lock=0;S.hk4cd=CD.hk4;O.hkPanel=0;O.stun=0;O.kv=0;O.vy=0;
  if(!over&&O.hp>0){O.rot=0;O.hkRoot=2;txt.push({x:O.x,y:O.y-125,l:1,m:1,s:'LOCKED!'})}else hkRel(O);
  hkFlash(O.x,O.y-50,56);spark(O.x,O.y-50,18,'#19c8ff');dlSfx('boom')}}
function elStep(dt){
 for(let i=eos.length-1;i>=0;i--){const e=eos[i],t=e.t;e.x+=e.d*780*dt;e.l-=dt;
  if(Math.random()<dt*45&&parts.length<260)parts.push({k:'s',x:e.x-e.d*8,y:e.y+rnd(-6,6),vx:-e.d*40+rnd(-30,30),vy:rnd(-40,40),l:.25,m:.25,c:'#7fe6ff'});
  if(Math.random()<dt*14)hkBin(e.x,e.y,1);
  const h=!over&&Math.abs(e.x-t.x)<e.r+18&&Math.abs(e.y-(t.y-55))<e.r+58;
  if(h){hurt(t,DMG.elOrb,e.d,'stag','#19c8ff',8);spark(e.x,e.y,14,'#19c8ff');spark(e.x,e.y,6,'#fff');hkFlash(e.x,e.y,44);hkBin(t.x,t.y-60,6);eoz.push({t,l:.4,m:.4});fx.push({x:e.x,y:e.y,r:18,l:.3,m:.3,c:'#19c8ff'});if(Q>0&&parts.length<280)parts.push({k:'st',x:e.x,y:e.y,r:32,rot:Math.random()*3,l:.15,m:.15,c:'#19c8ff'})}
  if(h||e.l<=0||e.x<-40||e.x>AW+40)eos.splice(i,1)}
 for(let i=eoz.length-1;i>=0;i--){eoz[i].l-=dt;if(eoz[i].l<=0)eoz.splice(i,1)}
 for(let i=hks.length-1;i>=0;i--){const s=hks[i],t=s.t;s.x+=s.vx*dt;s.l-=dt;s.r+=dt*26;
  const h=!over&&Math.abs(s.x-t.x)<30&&Math.abs(s.y-(t.y-55))<62;
  if(h){hurt(t,DMG.hkW[2],s.d,'pop',null,10);spark(s.x,s.y,12,'#19c8ff')}
  if(h||s.l<=0||s.x<0||s.x>AW)hks.splice(i,1)}}
function pigPoof(x,y){spark(x,y,12,'#ffc2d0');spark(x,y,6,'#fff');fx.push({x,y,r:16,l:.3,m:.3})}
function pigCast(S){
 if(!S||S.k!==4||over||paused||ULT.on||S.pgcd>0||S.off.pig>0||S.lt>0||S.stun>0||S.hkPanel>0)return 0;
 if(pgs.some(g=>g.o===S))return 0;
 const O=hkOpp(S);if(!O)return 0;
 const d=O.x>=S.x?1:-1;
 if(S.atk<=0)S.face=d;
 S.pgcd=RSC.pigCd;S.pgcast=.3;
 const x=clp(S.x+d*62,40,AW-40);
 pgs.push({x,d,o:S,t:O,age:0,ph:0,sc:0});
 pigPoof(x,FL-22);return 1}
function pigStep(dt){
 for(let i=pgs.length-1;i>=0;i--){const g=pgs[i],O=g.t;g.age+=dt;g.sc=Math.min(1,g.age/.16);
  if(over){pigPoof(g.x,FL-22);pgs.splice(i,1);continue}
  if(g.age<.3)continue;
  const dx=O.x-g.x;if(Math.abs(dx)>6)g.d=dx>0?1:-1;
  g.x+=g.d*RSC.pigSpd*dt;g.ph+=dt*26;
  if(parts.length<200&&Math.random()<.6*QD[Q].pm)parts.push({k:'s',x:g.x-g.d*26,y:FL-3,vx:-g.d*40,vy:-30-Math.random()*60,l:.3,m:.3,c:'#b9bcc6'});
  if(Math.abs(g.x-O.x)<42&&O.y>FL-62&&!(O.lt>0)){
   const blk=!!O.blk,dir=g.d;
   hurt(O,RSC.pigDmg,dir,'pig','#ff9ab8',10);
   if(!blk)launch(O,dir,560,430,9,.38);
   pigPoof(g.x,FL-30);shake=Math.max(shake,blk?4:14);
   pgs.splice(i,1);continue}
  if(g.x<12||g.x>AW-12||g.age>RSC.pigLife){pigPoof(g.x,FL-22);pgs.splice(i,1)}}}
function tkF2(dt){
 for(let i=hkfx.length-1;i>=0;i--){hkfx[i].l-=dt;if(hkfx[i].l<=0)hkfx.splice(i,1)}
 if(ULT.on)return;
 for(const S of[F1,F2]){if(!S)continue;const o=S.off;
  if(o){for(const k in o)if(o[k]>0)o[k]=Math.max(0,o[k]-dt);
   if(o.blade>0&&(S.bt||S.sm>0)){S.bt=0;S.sm=0;S.sw=0;S.sb=0;S.bdt=0;S.bcd=CD.bladeCd}
   if(o.fire>0&&S.fc>0)S.fc=0}
  if(S.hk4cd>0)S.hk4cd=Math.max(0,S.hk4cd-dt);
  if(S.hkRoot>0)S.hkRoot=Math.max(0,S.hkRoot-dt);
  if(S.pgcd>0)S.pgcd=Math.max(0,S.pgcd-dt);
  if(S.pgcast>0)S.pgcast=Math.max(0,S.pgcast-dt);
  if(S.k===3){
   if(S.dcd>0)S.dcd=Math.max(0,S.dcd-dt);
   if(S.wt>0){S.wt-=dt;if(S.wt<=0){S.wt=0;S.wcd=CD.hkWpnCd;hkBin(S.hx,S.hy,6)}}else if(S.wcd>0)S.wcd=Math.max(0,S.wcd-dt);
   if(S.ths>0)S.ths-=dt;
   if(S.dcast>0){S.dcast=Math.max(0,S.dcast-dt);if(S.dcast>.2){if(Math.random()<dt*50)hkBin(S.hx,S.hy,1);if(Math.random()<dt*50)hkBin(S.bx,S.by,1)}}
   if(S.elg>0)S.elg=Math.max(0,S.elg-dt);
   if(S.elt>0)S.elt=Math.max(0,S.elt-dt);
   if(S.elcd>0){S.elcd-=dt;if(S.elcd<=0){S.elcd=0;S.elN=CD.elN;hkBin(S.hx,S.hy,6)}}
   hkPanelStep(S,dt)}}
 elStep(dt);pigStep(dt)}
tkF2.reset=()=>{hks.length=eos.length=eoz.length=pgs.length=hkfx.length=0;for(const f of[F1,F2])if(f){f.hk4t=f.hk4lock=f.hkPanel=f.hkRoot=0;f.rot=0}};
function hkVisor(f,hy){ctx.save();ctx.translate(0,hy);ctx.scale(f,1);
 ctx.fillStyle='rgba(66,68,74,.96)';ctx.beginPath();ctx.moveTo(1,-5);ctx.lineTo(21,-5);ctx.lineTo(21,5);ctx.lineTo(7,5);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#19d2ff';ctx.lineCap='butt';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(-1,-6);ctx.lineTo(23,-6);ctx.stroke();
 ctx.lineWidth=1.2;ctx.strokeRect(6,-3,5,5);ctx.restore()}
function hkShuriken(r,rot){ctx.save();ctx.rotate(rot);ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.35:r;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath();
 ctx.fillStyle='#07070b';ctx.strokeStyle='#19c8ff';ctx.lineWidth=2;ctx.lineJoin='round';ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,0,r*.2,0,6.283);ctx.stroke();ctx.restore()}
function hkWpnShape(k,len){len=len||66;ctx.fillStyle='#07070b';ctx.strokeStyle='#19c8ff';ctx.lineWidth=2.2;ctx.lineJoin='round';ctx.lineCap='round';
 if(k===1){ctx.beginPath();ctx.moveTo(-12,-3);ctx.lineTo(4,-3);ctx.lineTo(4,-10);ctx.lineTo(9,-10);ctx.lineTo(9,-4);ctx.lineTo(len,0);ctx.lineTo(9,4);ctx.lineTo(9,10);ctx.lineTo(4,10);ctx.lineTo(4,3);ctx.lineTo(-12,3);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.save();ctx.globalAlpha*=.7;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(len-10,0);ctx.stroke();ctx.restore()}
 else if(k===0){ctx.beginPath();ctx.rect(-10,-3,62,6);ctx.fill();ctx.stroke();ctx.beginPath();ctx.rect(46,-15,26,30);ctx.fill();ctx.stroke();ctx.save();ctx.globalAlpha*=.7;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(52,-9);ctx.lineTo(52,9);ctx.stroke();ctx.restore()}
 else{ctx.translate(14,0);hkShuriken(17,T*14)}}
function hkClip(){const U=ULT;if(!U.on||U.type!==3||!HKM)return;const F=U.hf||{},ph=U.ph;if(!(ph==='stab'||ph==='lift'||(ph==='kick'&&!F.k1)))return;
 const O=U.o,Li=ctx.getTransform().inverse(),P=(x,y)=>Li.transformPoint(HKM.transformPoint(new DOMPoint(x,y)));
 const a=P(O.x-6,O.y-86),b=P(O.x+6,O.y-86),c=P(O.x+6,O.y-34),e=P(O.x-6,O.y-34);
 ctx.beginPath();ctx.rect(-4000,-4000,8000,8000);ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.lineTo(e.x,e.y);ctx.closePath();ctx.clip('evenodd')}
function hkSwL(S){const U=ULT,O=U.o;if(!U.on||U.type!==3||!O)return 84;const F=U.hf||{},ph=U.ph;
 if(ph==='kick'&&F.k1)return F.sl||84;
 const D=Math.abs(S.hx-O.x),rdy=Math.max(36,Math.min(84,D-18)),full=Math.max(84,D+66);
 if(ph==='thrust')return rdy;
 if(ph==='stab'||ph==='lift'||ph==='kick'){const L=ph==='stab'?rdy+(full-rdy)*ease(clp(U.pt/.1,0,1)):full;F.sl=L;return L}
 return F.sl||84}
function hkMan(S,f,aF,aB){
 const ap=A=>{ctx.translate(A[2],A[3]);ctx.rotate(Math.atan2(A[4][1],A[4][0]));ctx.scale(1,f)};
 S.swm=null;if(S.usw>.01){S.swm=[];for(const A of[aF,aB]){ctx.save();ap(A);ctx.scale(S.usw,1);S.swm.push(ctx.getTransform());ctx.restore()}return}
 if(S.wt>0&&!(S.wk===2&&S.ths>0)){const s=Math.min(1,(CD.hkWpnT-S.wt)/.25+.05)*Math.min(1,S.wt/.3);ctx.save();ap(aF);ctx.scale(s,s);hkWpnShape(S.wk);ctx.restore()}}
function hkUltInit(S,O){const U=ULT;U.hf={};U.hs=0;S.wt=0;S.ths=0;S.hka=1;S.usw=0;S.blk=0;O.blk=0;U.ovx=0;U.orv=0;U.thr=0}
function hkUltEnd(U){const S=U.s,O=U.o;if(S){S.usw=0;S.hka=1}if(O&&O.lt<=0&&O.hp>0)O.rot=Math.round(O.rot/6.283)*6.283}
function hkUpd(dt,S,O,d){
 const U=ULT,ph=U.ph,t=U.pt,F=U.hf,mid=(S.x+O.x)/2,bnd=x=>clp(x,70,AW-70);
 if(U.hs>0){U.hs-=dt;U.pt-=dt;return}
 if(ph==='in'){ucam(2.3,S.x+d*25,S.y-62);O.x+=(clp(O.x,200,AW-200)-O.x)*Math.min(1,dt*6);
  if(Math.random()<dt*60)hkBin(S.x+rnd(-20,20),S.y-rnd(0,100),1);if(t>=.8)ugo('out')}
 else if(ph==='out'){ucam(2.3,S.x+d*25,S.y-62);S.hka=1-clp(t/.3,0,1);if(!F.o1){F.o1=1;hkTp(S.x,S.y)}
  if(t>=.34){S.hka=0;S.x=bnd(O.x+d*80);S.face=-d;F.base=S.x;hkTp(S.x,S.y);ugo('appear')}}
 else if(ph==='appear'){ucam(2.4,O.x+d*40,O.y-62);S.hka=clp(t/.3,0,1);if(Math.random()<dt*60)hkBin(S.x+rnd(-18,18),S.y-rnd(0,100),1);
  if(t>=.5){S.hka=1;ugo('thrust')}}
 else if(ph==='thrust'){ucam(2.2,O.x+d*40,O.y-62);S.usw=ease(clp(t/.18,0,1));
  if(!F.t1){F.t1=1;hkFlash(S.hx,S.hy,50);hkFlash(S.bx,S.by,50);hkBin(S.hx,S.hy,8);hkBin(S.bx,S.by,8);spark(S.hx,S.hy,10,'#19c8ff');shake=Math.max(shake,4)}
  if(t>=.5)ugo('stab')}
 else if(ph==='stab'){ucam(2.5,O.x+d*30,O.y-62);
  S.x=F.base-d*14*ease(clp(t/.1,0,1));
  if(!F.s1&&t>=.09){F.s1=1;hurt(O,225,S.face,'ult','#19c8ff',8);shake=Math.max(shake,14);U.hs=.1;
   spark(O.x,O.y-60,16,'#19c8ff');spark(O.x-d*40,O.y-65,12,'#fff');spark(O.x+d*10,O.y-60,8,'#19c8ff');hkFlash(O.x-d*40,O.y-62,40);
   hkfxAdd({k:'star',x:O.x+d*8,y:(S.hy+S.by)/2,l:.32,r:46});
   hkfxAdd({k:'ring',x:O.x,y:O.y-62,l:.35,r0:8,r1:56,fy:1.7});
   const a=d>0?Math.PI:0;hkfxAdd({k:'burst',x:O.x-d*58,y:S.hy,a,l:.4});hkfxAdd({k:'burst',x:O.x-d*50,y:S.by+26,a,l:.4})}
  if(F.s1){O.stun=.3;O.jit=3}
  if(t>=.7)ugo('lift')}
 else if(ph==='lift'){ucam(2.2,O.x,O.y-70);O.stun=.3;O.jit=2;const k=ease(clp(t/.45,0,1));O.y=FL-46*k;O.vy=0;
  S.x=F.base-d*(14+18*ease(clp(t/.45,0,1)));
  if(!F.l1&&t>=.06){F.l1=1;hurt(O,45,S.face,'ult','#19c8ff',5);shake=Math.max(shake,8);U.hs=.06;spark(O.x,O.y-60,10,'#19c8ff')}
  if(t>=.8)ugo('kick')}
 else if(ph==='kick'){ucam(F.k1?1.8:2.2,mid,S.y-70);
  const b2=F.base-d*32;
  if(!F.k1){
   O.stun=.3;O.jit=2;O.y=FL-46+38*ease(clp(t/.22,0,1));O.vy=0;S.x=b2-d*14*ease(clp((t-.2)/.1,0,1));
   if(t>=.3){F.k1=1;hurt(O,60,S.face,'ult','#19c8ff',10);shake=Math.max(shake,20);U.hs=.12;
    spark(O.x,O.y-45,18,'#19c8ff');spark(O.x,O.y-45,8,'#fff');hkFlash(O.x,O.y-45,58);
    hkfxAdd({k:'ring',x:O.x,y:O.y-45,l:.35,r0:10,r1:72,fy:1});
    O.stun=0;O.jit=0;O.lt=5;U.ovx=-d*900;O.vy=-260;U.orv=-d*12;hkBin(S.hx,S.hy,8);hkBin(S.bx,S.by,8)}}
  else{S.usw=Math.max(0,S.usw-dt*4);O.x=clp(O.x+U.ovx*dt,160,AW-160);U.ovx*=Math.pow(.12,dt);
   if(!F.land){O.rot+=U.orv*dt;if(O.y>=FL-.5&&t>.4){F.land=1;O.lt=0;O.stun=.3;spark(O.x,FL-4,10,'#9a9aa6');shake=Math.max(shake,6)}}
   else O.rot+=(Math.round(O.rot/6.283)*6.283-O.rot)*Math.min(1,dt*14)}
  if(F.land&&t>=1||t>=1.7){if(!F.land){F.land=1;O.lt=0}O.rot=Math.round(O.rot/6.283)*6.283;S.usw=0;ugo('out2')}}
 else if(ph==='out2'){ucam(2,mid,S.y-70);O.stun=.3;S.hka=1-clp(t/.3,0,1);if(!F.o2){F.o2=1;hkTp(S.x,S.y)}
  if(t>=.34){S.hka=0;O.rot=0;S.x=bnd(O.x-d*34);S.face=d;hkTp(S.x,S.y);ugo('appear2')}}
 else if(ph==='appear2'){ucam(2.2,(S.x+O.x)/2,O.y-70);O.stun=.3;S.hka=clp(t/.3,0,1);if(Math.random()<dt*60)hkBin(S.x+rnd(-18,18),S.y-rnd(0,100),1);
  if(t>=.45){S.hka=1;ugo('grab')}}
 else if(ph==='grab'){ucam(2.5,(S.x+O.x)/2,O.y-80);O.stun=.3;O.jit=1.4;O.y=FL-12*ease(clp(t/.25,0,1));O.vy=0;
  if(t>=.7){U.thr=1;O.stun=0;O.jit=0;O.lt=5;U.ovx=d*2300;U.orv=d*16;hkFlash(S.hx,S.hy,40);spark(S.hx,S.hy,8,'#19c8ff');ugo('throw')}}
 else if(ph==='throw'){ucam(1.7,O.x,O.y-60);O.y=FL-60;O.vy=0;O.x+=U.ovx*dt;O.rot+=U.orv*dt;
  if(Math.random()<dt*50)hkBin(O.x,O.y,1);
  if(Math.random()<dt*45)hkg.push({x:O.x,y:O.y,r:26,l:.25,m:.25,c:0});
  const wl=d>0?AW-51:51;
  if((d>0&&O.x>=wl)||(d<0&&O.x<=wl)||t>1.4){O.x=wl;hurt(O,105,-d,'ult','#19c8ff',10);shake=24;U.hs=.1;spark(wl,O.y-40,26,'#19c8ff');spark(wl,O.y-40,12,'#fff');fx.push({x:wl,y:O.y-40,r:30,l:.45,m:.45});hkFlash(wl,O.y-40,70);
   if(!over)launch(O,-d,230,200,4,.3);
   hkfxAdd({k:'ring',x:O.x,y:O.y-40,l:.4,r0:12,r1:90,fy:1.6});ugo('end')}}
 else if(ph==='end'){ucam(1.8,O.x-d*80,O.y-60);O.x=clp(O.x+O.kv*dt,51,AW-51);O.kv*=Math.pow(.05,dt);O.rot+=O.rv*dt;if(t>=.7)endUlt()}}
function hkPose(S,o,U){const ph=U.ph,t=U.pt,F=U.hf||{},l=(a,b,k)=>a+(b-a)*k;
 switch(ph){
  case'in':{const k=ease(clp(t/.4,0,1)),w=Math.sin(T*22)*.05;return[l(.28,1.35,k)+w,l(.68,1.75,k)-w,l(-.26,1.05,k)-w,l(-.12,1.65,k)+w,.34,-.3,.3*k+.12,.22*k+.12,.08*k]}
  case'thrust':{if(t<.26){const k=ease(t/.26);return[l(1.3,2.05,k),l(1.7,1.95,k),l(1,-1.45,k),l(1.6,-1.5,k),.34,-.34,.28,.2,.02]}
   const k=ease((t-.26)/.24);return[l(2.05,.75,k),l(1.95,.95,k),l(-1.45,.35,k),l(-1.5,.55,k),l(.34,.22,k),l(-.34,-.48,k),.36,.24,l(.02,-.16,k)]}
  case'stab':{const k=ease(clp(t/.14,0,1));return[l(.75,1.52,k),l(.95,1.56,k),l(.35,1.15,k),l(.55,1.22,k),l(.22,.6,k),l(-.48,-.46,k),.46,.28,l(-.16,.2,k)]}
  case'lift':{const k=ease(clp(t/.45,0,1)),w=Math.sin(T*28)*.05*k;return[1.52+.66*k+w,1.56+.62*k+w,1.15+.68*k-w,1.22+.6*k-w,.6-.12*k,-.46,.46-.18*k,.28,.2-.26*k]}
  case'kick':{
   if(F.k1)return[1.4,1.45,1,1.1,1.65,-.4,.1,.35,-.12];
   const c=ease(clp(t/.22,0,1)),a=[2.18-.65*c,2.18-.6*c,1.83-.7*c,1.82-.6*c];
   if(t<.22)return[a[0],a[1],a[2],a[3],.48+.62*c,-.4,.28+1.22*c,.3,.12-.22*c];
   return[a[0],a[1],a[2],a[3],1.65,-.4,.1,.35,-.12]}
  case'grab':{const k=ease(clp(t/.45,0,1));return t<.45?[l(.3,2.2,k),l(.7,2.2,k),l(-.3,.5,k),l(-.1,1.8,k),.3,-.3,.25,.18,.12*k]:[l(2.2,1.7,(t-.45)/.25),l(2.2,1.9,(t-.45)/.25),l(.5,.4,(t-.45)/.25),l(1.8,1.6,(t-.45)/.25),.3,-.36,.3,.2,l(.12,-.16,(t-.45)/.25)]}
  case'throw':{const k=ease(clp(t/.25,0,1));return[l(1.7,2.45,k),l(1.9,2.6,k),l(.4,-.65,k),l(1.6,-.8,k),.55,-.48,.36,.28,l(-.16,.3,k)]}
  default:return o}}
function rsHit(S,O,d,dmg,big){
 const U=ULT;
 hurt(O,dmg,d,'ult','#ff3a22',big?10:6);
 shake=Math.max(shake,big?20:11);U.hs=big?.13:.07;U.jp=.12;
 const x=O.x-d*14,y=big?O.y-92:S.y-40;
 spark(x,y,big?24:14,'#ffd23a');spark(x,y,8,'#fff');fx.push({x,y,r:big?38:26,l:.35,m:.35});
 if(!big)O.x=clp(O.x+d*12,70,AW-70);
 if(over)launch(O,d,420,260,8,.35)}
function rsUlt(dt,S,O,d){
 const U=ULT,F=U.rf||(U.rf={}),ph=U.ph,t=U.pt;
 if(U.hs>0){U.hs-=dt;U.pt-=dt;return}
 const mid=(S.x+O.x)/2;
 if(ph==='in'){
  ucam(1.9,S.x+d*30,S.y-62);O.x+=(clp(O.x,200,AW-200)-O.x)*Math.min(1,dt*6);
  if(parts.length<120&&Math.random()<dt*50)parts.push({k:'s',x:S.x+rnd(-18,18),y:S.y-rnd(0,40),vx:rnd(-30,30),vy:-rnd(60,160),l:.4,m:.4,c:'#ff3a22'});
  if(t>=.55){const dist=Math.abs(O.x-S.x);U.rx0=S.x;U.rD=Math.max(0,dist-120);U.rT=U.rD>2?clp(U.rD/850,.45,1.4):0;ugo('run')}}
 else if(ph==='run'){
  const u=U.rT>0?Math.min(1,t/U.rT):1,nx=U.rx0+d*U.rD*u;
  S.ph+=Math.abs(nx-S.x)*.05+dt*3;S.x=nx;S.mv=1;
  ucam(1.55,S.x+d*70,S.y-66);
  if(parts.length<120&&Math.random()<.7)parts.push({k:'s',x:S.x-d*16,y:S.y-rnd(4,90),vx:-d*rnd(120,300),vy:rnd(-30,30),l:.28,m:.28,c:Math.random()<.5?'#ff3a22':'#ffd0c0'});
  if(Math.random()<.5)spark(S.x-d*10,FL-3,1,'#b9bcc6');
  if(u>=1){U.gs=Math.abs(O.x-S.x);S.mv=0;ugo('jump')}}
 else if(ph==='jump'){
  const J=1.4,u=clp(t/J,0,1);
  S.y=FL-90*4*u*(1-u);S.vy=0;
  if(!F.f1){
   const KS=[[0,U.gs],[.16,54],[.34,46],[.82,38],[1,34]];let g=34;
   for(let i=1;i<KS.length;i++)if(u<=KS[i][0]){const a=KS[i-1],b=KS[i],k=(u-a[0])/(b[0]-a[0]);g=a[1]+(b[1]-a[1])*k;break}
   S.x=clp(O.x-d*g,51,AW-51);
   U.jp=Math.max(0,(U.jp||0)-dt);O.stun=.3;O.jit=U.jp>0?4:1.5}
  else S.x=clp(S.x+d*40*dt,51,AW-51);
  if(!F.k1&&u>=.16){F.k1=1;rsHit(S,O,d,RSC.k1,0);if(over){endUlt();return}}
  if(!F.k2&&u>=.34){F.k2=1;rsHit(S,O,d,RSC.k2,0);if(over){endUlt();return}}
  const rp=clp((u-.45)/.55,0,1);
  if(u>=.45){F.fl=1;S.rot=d*6.2832*ease(rp)}else S.rot=0;
  if(!F.f1&&rp>=.67){F.f1=1;rsHit(S,O,d,RSC.fl,1);if(!over)launch(O,d,380,300,9,.4);if(over){endUlt();return}}
  if(F.f1){O.x=clp(O.x+O.kv*dt,51,AW-51);O.kv*=Math.pow(O.kd,dt);O.rot+=O.rv*dt;O.jit=0}
  ucam(2.05,F.f1?mid:(S.x+O.x)/2,(S.y+O.y)/2-55);
  if(u>=1){S.y=FL;S.rot=0;S.mv=0;F.fl=0;spark(S.x,FL-4,14,'#b9bcc6');shake=Math.max(shake,8);ugo('end')}}
 else if(ph==='end'){
  ucam(1.7,(S.x+O.x)/2,S.y-70);S.y=FL;S.rot=0;
  O.x=clp(O.x+O.kv*dt,51,AW-51);O.kv*=Math.pow(O.kd,dt);O.rot+=O.rv*dt;
  if(t>=.8)endUlt()}}
function rsPose(S,o,U){
 const ph=U.ph,t=U.pt,L=(a,b,k)=>a+(b-a)*k;
 if(ph==='in'){const k=ease(clp(t/.4,0,1)),G=[-.8,-1.2,.9,1.1,.95,-.55,1.25,.7,.4];return o.map((v,i)=>L(v,G[i],k))}
 if(ph==='run'){o[8]=.32;return o}
 if(ph==='jump'){
  const u=clp(t/1.4,0,1);
  if(u<.08)return[1.2,1.9,-.7,-1,1.1,.3,1.3,1,.1];
  if(u<.27){const e=ease(clp((u-.08)/.07,0,1));return[2.2,2.4,-1,-1.4,L(1.1,1.55,e),-.1,L(1.3,.06,e),1,-.32]}
  if(u<.45){const e=ease(clp((u-.27)/.07,0,1));return[-.8,-1.1,1.9,2.1,L(1.55,.4,e),L(-.1,1.55,e),L(.06,1.3,e),L(1,.06,e),-.32]}
  const rp=clp((u-.45)/.55,0,1);
  if(rp<.3)return[1.3,2.4,1,2.1,1.55,1.3,1.9,1.8,.05];
  if(rp<.9){const e=ease(clp((rp-.3)/.25,0,1));return[L(1.3,-1.4,e),L(2.4,-1.6,e),L(1,-1.2,e),L(2.1,-1.4,e),L(1.55,1.45,e),L(1.3,.6,e),L(1.9,.05,e),L(1.8,.5,e),.05]}
  const k=ease(clp((u-.9)/.1,0,1));return[.2+.4*k,.4+.9*k,-.3-.4*k,-.2-.6*k,.7,.2,1,.7,.2]}
 if(ph==='end'){const k=ease(clp(t/.35,0,1));return[.6+.25*k,1.3+.85*k,-.7-.25*k,-.8-.35*k,.75+.13*k,.2-.88*k,1-.22*k,.7-.48*k,.2+.04*k]}
 return o}
function rsUltFx(U){
 const S=U.s,d=U.dir,F=U.rf||{};
 if(U.ph==='run'){ctx.save();ctx.lineCap='round';
  for(let i=0;i<7;i++){const y=S.y-8-i*14-(i%2)*4,L=50+((i*37)%50);ctx.strokeStyle='rgba(255,'+(70+i*12)+',50,'+(.5-i*.04)+')';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(S.x-d*(18+((i*13)%9)),y);ctx.lineTo(S.x-d*(18+L),y);ctx.stroke()}
  ctx.restore()}
 if(U.ph==='jump'&&F.fl){const a1=Math.PI/2+S.rot;ctx.save();ctx.lineCap='round';ctx.strokeStyle='rgba(255,70,50,.55)';ctx.lineWidth=9;ctx.beginPath();ctx.arc(S.x,S.y-50,56,a1-d*1.3,a1,d<0);ctx.stroke();ctx.strokeStyle='rgba(255,230,200,.8)';ctx.lineWidth=3;ctx.stroke();ctx.restore()}}
function drawPig(g){
 const u=3.4,run=g.age>=.3,ph=g.ph,sw=run?.75:0;
 ctx.save();ctx.translate(g.x,FL+3);
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,0,24*g.sc,5*g.sc,0,0,6.283);ctx.fill();
 ctx.scale(g.d*g.sc,g.sc);
 if(run)ctx.translate(0,-Math.abs(Math.sin(ph))*2.2);
 ctx.lineJoin='miter';ctx.lineWidth=1.5;ctx.strokeStyle='#6b2c3c';
 const R=(x,y,w,h,c,s)=>{ctx.fillStyle=c;ctx.fillRect(x*u,y*u,w*u,h*u);if(s)ctx.strokeRect(x*u,y*u,w*u,h*u)};
 const leg=(hx,a,c)=>{ctx.save();ctx.translate(hx*u,-6*u);ctx.rotate(a);R(-2,0,4,6,c,1);ctx.restore()};
 leg(-4.5,Math.sin(ph+3.14)*sw,'#c9788a');leg(7.5,Math.sin(ph)*sw,'#c9788a');
 R(-8,-14,16,8,'#f4a6b4',1);R(-8,-14,16,2,'#f9bfca');R(-8,-8,16,2,'#e48d9d');
 R(-9.5,-13,1.5,1.5,'#e48d9d',1);
 R(7,-15.5,8,8,'#f4a6b4',1);R(7.2,-15.3,7.6,1.6,'#f9bfca');R(8,-17.2,2.2,1.7,'#e48d9d',1);
 R(15,-12.5,2.4,4,'#f9bfca',1);R(15.5,-11.6,.8,1,'#a84a5e');R(15.5,-10,.8,1,'#a84a5e');
 R(10.5,-13.4,2.4,2.4,'#fff');R(11.9,-13.4,1,2.4,'#2a1a3a');
 leg(-6,Math.sin(ph)*sw,'#e48d9d');leg(6,Math.sin(ph+3.14)*sw,'#e48d9d');
 ctx.restore()}
function drF2(){
 if(!HKG)mkHKG();
 for(const g of pgs)drawPig(g);
 for(const e of eos){const r=e.r,f=1+.12*Math.sin(T*50+e.ph);ctx.save();ctx.translate(e.x,e.y);if(Q===2)ctx.globalCompositeOperation='lighter';
  ctx.globalAlpha=.9;ctx.drawImage(HKG,-r*3*f,-r*3*f,r*6*f,r*6*f);ctx.globalAlpha=1;
  ctx.fillStyle='rgba(30,170,255,.92)';ctx.beginPath();ctx.arc(0,0,r*f,0,6.283);ctx.fill();
  ctx.fillStyle='#eaffff';ctx.beginPath();ctx.arc(0,0,r*.55,0,6.283);ctx.fill();
  const sd=Math.floor(T*32),R=i=>{const v=Math.sin(sd*12.9898+i*78.233+e.ph*37.7)*43758.5453;return v-Math.floor(v)};
  ctx.lineCap=ctx.lineJoin='round';const n=Q?5:3;
  for(let i=0;i<n;i++){let a=R(i)*6.283,x=Math.cos(a)*r*.6,y=Math.sin(a)*r*.6;const pts=[[x,y]];for(let j=0;j<3;j++){a+=(R(i*5+j+11)-.5)*1.6;x+=Math.cos(a)*r*.75;y+=Math.sin(a)*r*.75;pts.push([x,y])}
   for(const[c,w]of[['rgba(25,200,255,.55)',4],['#eaffff',1.5]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()}}
  ctx.restore()}
 if(eoz.length){const sd=Math.floor(T*28),R=i=>{const v=Math.sin(sd*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  eoz.forEach((z,zi)=>{ctx.globalAlpha=Math.min(1,z.l/z.m*1.5);const t=z.t;
   for(let b=0;b<3;b++){let x=t.x+(R(zi*9+b)-.5)*60,y=t.y-18-R(zi*9+b+4)*80;const pts=[[x,y]];for(let j=0;j<5;j++){x+=(R(zi*9+b*5+j+20)-.5)*20;y+=(R(zi*9+b*5+j+40)-.4)*14;pts.push([x,y])}
    for(const[c,w]of[['rgba(25,200,255,.55)',4],['#fff',1.5]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()}}});
  ctx.restore()}
 for(const S of[F1,F2]){if(S&&S.swm&&S.hka>.01&&S.usw>.01){ctx.save();if(S.hka<1)ctx.globalAlpha*=S.hka;
  for(const m of S.swm){ctx.save();hkClip();ctx.setTransform(m);hkWpnShape(1,hkSwL(S));ctx.restore()}ctx.restore()}}
 for(const s of hks){ctx.save();ctx.translate(s.x,s.y);if(Q>0){ctx.save();if(Q>1)ctx.globalCompositeOperation='lighter';ctx.drawImage(HKG,-26,-26,52,52);ctx.restore()}hkShuriken(17,s.r);ctx.restore()}
 if(hkfx.length){ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(const e of hkfx){const q=e.l/e.m,p=1-q;ctx.globalAlpha=q;
   if(e.k==='ring'){const r=e.r0+(e.r1-e.r0)*ease(p);ctx.beginPath();ctx.ellipse(e.x,e.y,r,r*e.fy,0,0,6.283);ctx.strokeStyle='#19c8ff';ctx.lineWidth=3.5*q+1;ctx.stroke();ctx.strokeStyle='#eaffff';ctx.lineWidth=1.2;ctx.stroke()}
   else if(e.k==='beam'){const w=e.w*q,g=ctx.createLinearGradient(0,e.y-e.h,0,e.y);g.addColorStop(0,'rgba(25,200,255,0)');g.addColorStop(1,'rgba(170,240,255,.85)');ctx.fillStyle=g;ctx.fillRect(e.x-w/2,e.y-e.h,w,e.h)}
   else if(e.k==='star'){const L=e.r*(.5+.5*Math.min(1,p*4)),W=3.5*q+.5;ctx.fillStyle='#eaffff';
    for(const a of[0,1.5708,.785,2.356]){ctx.save();ctx.translate(e.x,e.y);ctx.rotate(a);const l=(a%1.5708)?L*.6:L;ctx.beginPath();ctx.moveTo(-l,0);ctx.lineTo(0,-W);ctx.lineTo(l,0);ctx.lineTo(0,W);ctx.closePath();ctx.fill();ctx.restore()}}
   else if(e.k==='burst'){for(let i=0;i<6;i++){const a=e.a+(i-2.5)*.32,r0=8+p*46,r1=r0+16*q+4;ctx.beginPath();ctx.moveTo(e.x+Math.cos(a)*r0,e.y+Math.sin(a)*r0);ctx.lineTo(e.x+Math.cos(a)*r1,e.y+Math.sin(a)*r1);ctx.strokeStyle=i%2?'#19c8ff':'#eaffff';ctx.lineWidth=2.2*q+.6;ctx.stroke()}}}
  ctx.restore()}
 for(const S of[F1,F2]){
  if(!S||S.k!==3||!(S.hk4t>0))continue;
  const O=hkOpp(S);if(!O)continue;
  ctx.save();
  if(S.hk4t<.28){ctx.lineCap='round';
   for(const[c,w]of[['rgba(25,200,255,.4)',12],['#19c8ff',4.5],['#fff',1.6]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(S.hx,S.hy);ctx.lineTo(O.x,O.y-50);ctx.stroke()}}
  const sz=S.hk4t<.14?(148-44*ease(S.hk4t/.14)):104,hs=sz/2,cx=O.x,cy=O.y-50;
  ctx.strokeStyle='#19c8ff';ctx.lineWidth=2;ctx.strokeRect(cx-hs,cy-hs,sz,sz);
  ctx.fillStyle='#eaffff';
  for(const[mx,my]of[[cx-hs,cy-hs],[cx+hs,cy-hs],[cx-hs,cy+hs],[cx+hs,cy+hs]]){ctx.fillRect(mx-3,my-3,6,6);ctx.strokeRect(mx-3,my-3,6,6)}
  if(S.hk4t>=.48){ctx.strokeStyle='rgba(25,200,255,.5)';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(cx,cy,38,T*16,T*16+2.2);ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,32,T*16+3.1,T*16+5.1);ctx.stroke()}
  ctx.restore()}}
const FW=FIGHTERS['*']||(FIGHTERS['*']={});
const fwChain=(n,f)=>{const o=FW[n];FW[n]=(...a)=>f(...a)||o?.(...a)};
fwChain('phys',(S,dt)=>{if(S.hkPanel>0){S.flash-=dt;return 1}if(S.hkRoot>0)S.kv*=Math.pow(.0001,dt)});
fwChain('enemyAI',dt=>{
 if(E.hkPanel>0){E.atk=0;E.mv*=Math.pow(.01,dt);E.vy=0;return 1}
 if(E.hkRoot>0&&!(E.lt>0)&&!(E.stun>0)){
  const dx=P.x-E.x,adx=Math.abs(dx),sl=E.slow>0?.4:1;
  if(E.atk<=0)E.face=dx>0?1:-1;
  E.slow=Math.max(0,E.slow-dt);E.cd-=dt*sl;
  if(E.atk>0){E.atk-=dt*sl;if(!E.done&&1-E.atk/E.dur>=.5){E.done=true;strike(E,P,72,DMG.bot,['push','stag','pop'][E.av],6)}}
  else if(adx<=58&&E.cd<=0&&!(E.off&&E.off.punch>0)){E.dur=E.atk=.42;E.done=false;E.av=Math.random()*3|0;E.cd=.8+Math.random()*.5}
  E.mv*=Math.pow(.01,dt);E.vy+=1300*dt;return 1}});
fwChain('ai',(S,O,dt)=>{if(S.hkPanel>0)return{mx:0,b:{}}});
fwChain('noUlt',S=>S.hkPanel>0?1:0);
fwChain('fx',S=>{
 if(S.off){const ks=Object.keys(S.off).filter(k=>S.off[k]>0);
  if(ks.length){ctx.save();ctx.font="800 18px Rajdhani,system-ui";ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=4;
   ks.forEach((k,i)=>{const t=S.off[k],a=Math.min(1,t)*(.8+.2*Math.sin(T*28+i)),x=S.x+(Math.random()<.04?rnd(-3,3):0),y=S.y-132-i*22,s='INACTIVE '+((S.offN&&S.offN[k])||k.toUpperCase());
    ctx.globalAlpha=a;ctx.strokeStyle='#001826';ctx.fillStyle='#27c8ff';ctx.strokeText(s,x,y);ctx.fillText(s,x,y)});ctx.restore()}}
 if(S.hkRoot>0){ctx.save();ctx.strokeStyle='#19c8ff';ctx.lineWidth=2.4;ctx.strokeRect(S.x-22,FL-24,44,24);ctx.fillStyle='rgba(25,200,255,.18)';ctx.fillRect(S.x-22,FL-24,44,24);ctx.restore()}});
FIGHTERS[3]={
 start(S){S.hk4cd=0;S.hk4t=0;S.hk4lock=0;S.hk4flick=0;S.hk4ticks=0;S.hk4acc=0;S.hk4d=1;S.hkPanel=0;S.hkRoot=0},
 cast(S,O,n){
  if(n===1)return hkDisable(S,O);
  if(n===2)return hkWeapon(S);
  if(n===3)return elShot(S);
  if(n===4)return hkPanelCast(S)},
 cdUI(S){
  cdX(S,'bDis','dis',S.dcd/CD.hkDis,S.dcd>0?Math.ceil(S.dcd):'','');
  cdX(S,'bWpn','wpn',S.wcd/CD.hkWpnCd,S.wcd>0?Math.ceil(S.wcd):'',S.wt>0?S.wt.toFixed(1):'');
  cdX(S,'bEl','elec',S.elcd/CD.elCd,S.elcd>0?Math.ceil(S.elcd):'',S.elcd>0?'':S.elN);
  cdBlk(S);
  if(S.has4){cdX(S,'bHk4','ab4',(S.hk4cd||0)/CD.hk4,S.hk4cd>0?Math.ceil(S.hk4cd):'',S.hk4t>0?Math.max(0,3.48-S.hk4t).toFixed(1):'');$('#bHk4')?.classList.toggle('on',S.hk4t>0)}},
 man(S,c,f,l,mi){
  if(S.hka<=.01)return;
  HKM=ctx.getTransform();ctx.save();if(S.hka<1)ctx.globalAlpha*=S.hka;
  mi(S,c,f,l);ctx.restore()},
 head(S,f,hy){hkVisor(f,hy)},
 gear(S,f,aF,aB){hkMan(S,f,aF,aB)},
 throw(S){shThrow(S)},
 pose(S,r){
  if(S.elt>0){const k=Math.sin(Math.PI*clp(1-S.elt/.22,0,1));r[0]+=(1.55-r[0])*k;r[1]+=(1.55-r[1])*k}
  if(!ULT.on&&!(S.lt>0)&&!(S.stun>0)&&S.hk4t>0&&S.hk4t<.48){
   if(S.hk4t<.28){const k=ease(clp(S.hk4t/.1,0,1));r[0]=r[0]*(1-k)+1.65*k;r[1]=r[1]*(1-k)+1.68*k;r[8]=.04}
   else{const k=ease((S.hk4t-.28)/.2);r[0]=1.65+1.35*k;r[1]=1.68+1.42*k;r[8]=.04-.16*k}}
  return r},
 fx(S){
  if(S.hka<.05)return;
  if(S.dcast>0){const k=S.dcast/.9;if(!HKG)mkHKG();ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,k*(.75+.25*Math.sin(T*40)));
   for(const p of[[S.hx,S.hy],[S.bx,S.by]]){const r=20+28*k;ctx.drawImage(HKG,p[0]-r,p[1]-r,r*2,r*2)}ctx.restore()}
  ctx.save();ctx.fillStyle='#19c8ff';const n=Q?7:3;
  for(let i=0;i<n;i++){const ph=(T*.55+i/n)%1,x=S.x+Math.sin(i*2.7+T*.8)*(34+i*3),y=S.y-6-ph*130,sz=3.5+(i%3);ctx.globalAlpha=S.hka*Math.sin(ph*Math.PI)*.9;ctx.fillRect(x-sz/2,y-sz/2,sz,sz)}
  ctx.restore();
  if(Q>0&&!S.rot){const sd=Math.floor(T*14),R=i=>{const v=Math.sin(sd*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};
   ctx.save();ctx.lineJoin='round';ctx.globalAlpha=S.hka;
   for(let b=0;b<2;b++){if(R(b*7+99)>.55)continue;let x=S.x+(R(b)-.5)*70,y=S.y-20-R(b+9)*80;const pts=[[x,y]];for(let j=0;j<5;j++){x+=(R(b*5+j+20)-.5)*18;y+=(R(b*5+j+40)-.3)*14;pts.push([x,y])}
    for(const[c,w]of[['rgba(25,200,255,.5)',4],['#fff',1.5]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()}}
   ctx.restore()}},
 ai(S,O,dt){
  if(S.hk4lock>0)return{mx:0,b:{}};
  if(S.has4&&S.hk4cd<=0&&S.hk4t<=0&&!(S.off.ab4>0)&&O&&Math.abs(O.x-S.x)<760&&!over&&Math.random()<dt*.5&&hkPanelCast(S))return{mx:0,b:{}}},
 pick(S,O,a,adx,r,bl){
  if(S.dcd<=0&&!(S.off.dis>0)&&r<.5)hkDisable(S,O);
  else if(S.wt<=0&&S.wcd<=0&&!(S.off.wpn>0)&&adx<450&&r<.75)hkWeapon(S);
  else if(adx<(S.wt>0?(S.wk===2?520:110):80))a.act='melee';
  return true},
 reach(S,bl){return S.wt>0?(S.wk===2?280:90):60},
 aiTail(S,O,adx,dt){if(S.elN>0&&S.elcd<=0&&adx>110&&adx<900&&Math.random()<dt*2)elShot(S)},
 ultStart(S,O){hkUltInit(S,O)},
 ultUpd:hkUpd,
 ultPose(S,o,U){if(S===U.s)return hkPose(S,o,U)},
 ultDraw(U){
  if(U.ph==='in'){if(!HKG)mkHKG();const k=Math.min(1,U.pt/.25)*(.7+.3*Math.sin(T*30));ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=k;
   for(const p of[[U.s.hx,U.s.hy],[U.s.bx,U.s.by]]){const r=34+8*Math.sin(T*22);ctx.drawImage(HKG,p[0]-r,p[1]-r,r*2,r*2)}ctx.restore()}},
 ultEnd(U){hkUltEnd(U)},
 ultReset(){for(const f of[F1,F2])if(f&&f.k===3){f.usw=0;f.hka=1}}};
FIGHTERS[4]={
 start(S){S.pgcd=0;S.pgcast=0},
 cast(S,O,n){if(n===1)return pigCast(S)},
 cdUI(S){cdX(S,'bPig','pig',(S.pgcd||0)/RSC.pigCd,S.pgcd>0?Math.ceil(S.pgcd):'','');cdBlk(S)},
 pose(S,r){
  if(S.pgcast>0&&!ULT.on&&!(S.lt>0)&&!(S.stun>0)){const k=ease(Math.min(1,S.pgcast/.3));r[0]+=(1.6-r[0])*k;r[1]+=(1.7-r[1])*k;r[8]+=.1*k}
  return r},
 pick(S,O,a,adx,r,bl){
  if(S.pgcd<=0&&!(S.off.pig>0)&&!pgs.some(g=>g.o===S)&&adx>150&&adx<950&&r<.75)pigCast(S);
  else if(adx<75)a.act='melee';
  return true},
 ultStart(S,O){const U=ULT;U.rf={};U.gs=0;U.jp=0;U.hs=0;S.nof=1;S.rot=0},
 ultUpd:rsUlt,
 ultPose(S,o,U){if(S===U.s)return rsPose(S,o,U)},
 ultDraw(U){rsUltFx(U)},
 ultEnd(U){const s=U.s;if(s){s.rot=0;s.y=FL;s.vy=0;s.nof=0;s.mv=0}},
 ultReset(){for(const f of[F1,F2])if(f)f.nof=0}};
WORLD_TICKERS.push(tkF2);
WORLD_DRAWERS.push(drF2);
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
