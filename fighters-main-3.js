/* js/fighters-main-3.js — бойцы 3/4: способности, ульты, FIGHTERS[3..4] */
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
