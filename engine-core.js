/* js/engine-core.js — глобальное состояние, canvas, позы и отрисовка бойцов, фон арен */
const FIGHTERS={},WORLD_TICKERS=[],WORLD_DRAWERS=[];
const FH=(k,n,...a)=>{for(const h of[FIGHTERS['*'],FIGHTERS[k]]){const v=h?.[n]?.(...a);if(v)return v}};
const wr=()=>{for(const f of WORLD_TICKERS)f.reset?.();for(const f of WORLD_DRAWERS)f.reset?.()};
const rnd=(a,b)=>a+Math.random()*(b-a),clp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t*t*(3-2*t);
let Q=1,FPS=60,BGID=0,TS=1,SL=0,SLs=.2,Z=0,CX=AW/2,CY=AH/2,fbs=[],fx=[],txt=[],dmgs=[],paused=false,STAT=null,GS=null,BGR=null,HKG=null,RGL=null,HS=0,hitQ=null,F1,F2,SB=false,RT=false,TR=false,CMP=0,sbA=0,sbB=2,sbC=0,CH=CHS[0],BAND=1,wv=[],IMP=0,BLK=0,SHS=null,GLC={},BKM=null,BKMX=null,BKC=null,BKX=null,BKS=null,BKSX=null;
function setQualityClass(q){const c=document.body.classList;c.remove('q0','q1','q2');c.add('q'+q)}
let AIDIFF=1,BLOOD=true;   // сложность ИИ (0..3) и кровь
try{const o=JSON.parse(localStorage.getItem('rba')||'{}');if(o.q>=0&&o.q<3)Q=o.q|0;if(o.f===30||o.f===60)FPS=o.f;if(o.bg>=0&&o.bg<3)BGID=o.bg|0;if(o.ai>=0&&o.ai<4)AIDIFF=o.ai|0;if(o.bl===0)BLOOD=false}catch(_){}
setQualityClass(Q);
const _qc=new Map(),$=s=>{if(s.charCodeAt(0)!==35||s.indexOf(' ')>0)return document.querySelector(s);let e=_qc.get(s);if(!e||!e.isConnected){e=document.querySelector(s);if(e)_qc.set(s,e)}return e},cv=$('#c');let ctx=cv.getContext('2d',{alpha:false});
let W,H,SC,OX,OY;
function rs(){const r=Math.min(devicePixelRatio||1,QD[Q].res);W=cv.width=innerWidth*r;H=cv.height=innerHeight*r;SC=Math.min(W/AW,H/AH);OX=(W-AW*SC)/2;OY=(H-AH*SC)/2;STAT=null}
let rsT=0;addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(rs,120)});rs();
let P,E,parts=[],T=0,run=false,over=false,shake=0,K={},btn={},jx=0,last=0;
let jy=0,DT=.016,BG;
const ID=[
 [.22,.52,-.24,-.10,.28,-.26,.14,.12,.03],
 [.72,1.05,-.72,-1.05,.32,-.30,.18,.16,.04],
 [.65,1.85,.32,1.65,.28,-.28,.20,.16,.08],
 [.28,.68,-.26,-.12,.26,-.24,.12,.12,.02],
 [.85,2.15,-.95,-1.15,.88,-.68,.78,.22,.24]
];
function chIdle(S){
 if(S.k===0&&S.g>.3)return[.34,.82,-.28,-.12,.32,-.30,.18,.14,.06];
 if(S.k==26)return[.25,.58,-.25,-.11,.27,-.25,.13,.12,.025];
 if(S.k<=4)return ID[S.k];
 if(S.k===10||S.k===15||S.k===22||S.k===25)return[.48,1.38,-.32,.18,.36,-.34,.24,.20,.09];
 if(S.k===11||S.k===14||S.k===17||S.k===19||S.k===24)return[.44,1.32,-.56,-.86,.42,-.40,.34,.22,.13];
 if(S.k===9||S.k===13)return[.32,.85,-.36,-.24,.34,-.32,.22,.18,.08];
 return[.54,1.48,-.28,.10,.30,-.28,.20,.16,.06];
}
const BLKPOSE=[1.35,1.55,1.25,1.45,.55,-.15,.55,.4,.18];
const AF=[[[.14,-.5,1.1,-7,-.12],[.3,-.75,1.4,-9,-.2],[.5,1.6,1.57,20,.3],[.6,1.75,1.6,22,.34],[.82,1,1.4,7,.1]],[[.14,-.7,.3,-5,-.12],[.3,-1.25,.45,-9,-.26],[.5,1.85,2.05,20,.3],[.62,2.05,2.2,22,.34],[.84,1.5,1.7,8,.12]],[[.16,2.6,2.7,-4,-.06],[.32,3.35,3.45,-9,-.2],[.5,1.35,1.15,20,.34],[.62,1.1,.95,22,.4],[.84,1.1,1,8,.15]]];
const AB=[[[.16,2.7,2.9,-4,-.08],[.32,3.35,3.5,-9,-.2],[.5,1.4,1.05,21,.34],[.62,1.15,.85,23,.4],[.84,1.1,.9,8,.2]],[[.16,3.3,3.5,-6,-.12],[.32,3.95,4.1,-12,-.26],[.5,1.7,1.55,22,.38],[.62,1.45,1.3,24,.42],[.84,1.5,1.4,10,.25]],[[.16,-.3,1.3,-5,-.06],[.32,-.8,1.5,-11,-.14],[.5,1.6,1.57,24,.34],[.62,1.75,1.6,26,.38],[.84,1.4,1.5,12,.2]]];
function mk(x,f){return{x,y:FL,vy:0,hp:100,face:f,atk:0,dur:.35,done:true,done2:true,atkt:'N',combo:0,c3:false,glint:null,grd:100,gbrk:0,btk:0,fx:x,fy:FL,ph:0,kv:0,kd:.4,flash:0,cd:.6,g:0,bt:0,ring:0,hx:x,hy:FL-40,bx:x,by:FL-40,cx:x,cy:FL-94,ar:0,mv:0,av:0,bk:false,lunge:0,seed:f>0?0:2,ip:ID[0].slice(),sm:0,sw:0,sb:0,two:1,fc:0,fr:8,th:0,thf:0,tr:10,lt:0,rot:0,rv:0,rs:1,gt:0,stun:0,slow:0,burn:0,bt2:0,pyo:0,py:0,br:0,lz:0,heat:0,lock:0,tk:0,la:0,lx:0,ly:0,ll:0,ux:1,uy:0,cap:46,k:0,ctl:0,wf:0,land:0,blk:0}}
function kfn(ks,t,b){const L=[[0,b[0],b[1],0,0]].concat(ks,[[1,b[0],b[1],0,0]]),n=L.length;
 let i=1;while(i<n-1&&t>L[i][0])i++;
 const a=L[i-1],c=L[i],h=(c[0]-a[0])||1,u=Math.max(0,Math.min(1,(t-a[0])/h)),u2=u*u,u3=u2*u,pa=L[i-2],pc=L[i+1],r=[];
 for(let j=1;j<5;j++){const sec=(c[j]-a[j])/h,m0=pa?(c[j]-pa[j])/((c[0]-pa[0])||1):sec,m1=pc?(pc[j]-a[j])/((pc[0]-a[0])||1):0;
  r.push((2*u3-3*u2+1)*a[j]+(u3-2*u2+u)*h*m0+(-2*u3+3*u2)*c[j]+(u3-u2)*h*m1)}
 return r}
function strike(a,b,reach,dmg,kt,vis){const dx=(b.x-a.x)*a.face,vt=(b.lt>0&&b.y<FL-5)?200:100;if(dx>-15&&dx<reach&&Math.abs(b.y-a.y)<vt){hurt(b,dmg,a.face,kt,null,vis);return 1}return 0}
function shadow(S){if(S.dla!=null&&S.dla<.05)return;
 const h=Math.min(1,Math.max(0,(FL-S.y)/260)),k=1-h,dx=S.x-AW/2,al=S.dla==null?1:S.dla;
 if(!SHS){SHS=document.createElement('canvas');SHS.width=128;SHS.height=32;const g=SHS.getContext('2d');g.translate(64,16);g.scale(1,.25);const r=g.createRadialGradient(0,0,0,0,0,64);r.addColorStop(0,'rgba(0,0,0,.9)');r.addColorStop(.55,'rgba(0,0,0,.55)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(-64,-64,128,128)}
 ctx.save();
 const wd=2*((26+Math.abs(dx)*.02)*k+8),hd=wd*.25;
 ctx.globalAlpha=al*(.4+.6*k);ctx.drawImage(SHS,S.x+dx*.05-wd/2,FL+6-hd/2,wd,hd);
 if(Q>0&&k>.05){const cc=CHS[S.k]&&CHS[S.k].cc;if(cc){let g=GLC[cc];if(!g){g=GLC[cc]=document.createElement('canvas');g.width=128;g.height=32;const x=g.getContext('2d');x.translate(64,16);x.scale(1,.25);const r=x.createRadialGradient(0,0,0,0,0,64);r.addColorStop(0,cc);r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(-64,-64,128,128)}
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.22*k*al;ctx.drawImage(g,S.x-80,FL+6-20,160,40)}}
 ctx.restore()}
const SMD=.62;
function pose(S){
 if(S.pv)return S.pv;
 const tg=chIdle(S),o=[],k=Math.min(1,DT*6),p=S.ph,s1=Math.sin(p),c1=Math.cos(p),sw=s1*.80;
 const thF=.05+sw,thB=.05-sw,knF=.14+Math.max(0,Math.sin(p+1.35))*1.12,knB=.14+Math.max(0,Math.sin(p+Math.PI+1.35))*1.12;
 const wpn=S.g>.3||(S.k===3&&S.wt>0)||S.k===9||S.k===13||S.k===22;
 const aF=wpn?(s1*.28+.18):(-s1*.78),fF=wpn?(aF+.52):(aF+.42+Math.max(0,aF)*.85);
 const aB=s1*.78,fB=aB+.42+Math.max(0,aB)*.85;
 const lean=.26+.05*Math.sin(p*2)+.03*c1,mv=[aF,fF,aB,fB,thF,thB,knF,knB,lean],jf=S.ar,JP=jumpPose(S);
 for(let i=0;i<9;i++){S.ip[i]+=(tg[i]-S.ip[i])*k;let v=S.ip[i]+(mv[i]-S.ip[i])*S.mv;v+=(JP[i]-v)*jf;o[i]=v}
 const br=Math.sin(T*2.1+S.seed)*(1-S.mv);
 o[0]+=br*.04;o[1]+=br*.03;o[2]-=br*.04;o[3]-=br*.03;o[8]+=Math.sin(T*1.8+S.seed)*.018*(1-S.mv);
 S.lunge=Math.abs(s1)*3.2*S.mv*(1-jf);
 const kpose=(ks,t)=>{const L=[[0,...o,0],...ks,[1,...o,0]];let i=1;while(i<L.length-1&&t>L[i][0])i++;const a=L[i-1],c=L[i],u=ease(Math.max(0,Math.min(1,(t-a[0])/((c[0]-a[0])||1))));for(let j=0;j<9;j++)o[j]=a[j+1]+(c[j+1]-a[j+1])*u;return a[10]+(c[10]-a[10])*u};
 if(S.blk){for(let i=0;i<9;i++)o[i]+=(BLKPOSE[i]-o[i])*Math.min(1,DT*12);o[8]+=.05}
 if(S.atk>0){const t=1-S.atk/S.dur;
  if(S.atkt==='L')S.lunge=kpose([[.18,-.55,1.35,.65,1.45,.55,-.65,.75,.15,-.16,-4],[.42,1.57,1.57,-1.25,-.75,.82,-.72,.80,.06,.38,18],[.58,1.57,1.57,-1.15,-.70,.75,-.65,.72,.08,.32,14]],t);
  else if(S.atkt==='R')S.lunge=kpose([[.20,-1.05,-.25,-.95,-1.25,.45,-.35,.65,.55,-.20,-3],[.48,1.85,1.65,1.15,1.95,.68,-.55,.45,.30,.34,14],[.65,2.25,2.15,.65,1.45,.55,-.45,.35,.25,.26,10]],t);
  else if(S.atkt==='U')S.lunge=kpose([[.22,1.05,2.05,.65,1.65,1.48,-.28,1.65,.22,-.12,2],[.44,.75,1.15,-1.15,-1.45,1.92,-.32,.05,.18,-.46,18],[.62,.80,1.25,-1.05,-1.35,1.86,-.30,.06,.18,-.40,14]],t);
  else if(S.atkt==='D')S.lunge=kpose([[.16,.65,1.25,-.65,.25,.85,1.05,1.25,2.05,.38,4],[.36,1.05,1.55,-.78,.12,1.35,1.08,.06,2.08,.48,14],[.54,.85,1.35,-.72,.18,.65,1.05,1.45,2.05,.42,8],[.74,1.15,1.65,-.82,.10,1.40,1.08,.05,2.08,.50,16]],t);
  else{const r=kfn((S.bk?AB:AF)[S.av],t,o);o[0]=r[0];o[1]=r[1];o[8]+=r[3];S.lunge=r[2]*(S.c3?1.35:1);
   const cl=x=>x<0?0:x>1?1:x,w1=ease(cl(t/.34)),w2=ease(cl((t-.3)/.2)),w3=ease(cl((t-.64)/.36)),st=w2*(1-w3)*(S.av===2?1.3:1),ld=w1*(1-w2);
   o[4]+=.55*st-.12*ld;o[5]+=-.5*st+.14*ld;o[6]+=.4*st+.1*ld;o[7]+=.28*st+.3*ld;o[2]+=-.9*st+.25*ld;o[3]+=-.7*st+.2*ld}}
 if(S.lt>0){const s=Math.sin(T*16);o[0]=2.5+s*.35;o[1]=2.9;o[2]=-2.4-s*.35;o[3]=-2.8;o[4]=.8+s*.3;o[5]=-.5-s*.3;o[6]=.7;o[7]=.5;o[8]=0}
 else if(S.stun>0){const k=Math.min(1,S.stun*5);o[0]+=(2.3-o[0])*k;o[1]+=(2.6-o[1])*k;o[2]+=(-2-o[2])*k;o[3]+=(-2.5-o[3])*k;o[8]-=.45*k}
 else{const w=S.sm>0?1:ease(S.sb||0);
  if(w>0){const t=S.sm>0?1-S.sm/SMD:1;let u,fo,ls;
   if(t<.5){const k=ease(t/.5);u=.1+.25*k;fo=1.3+1.4*k;ls=-.14*k}
   else{const k=ease(Math.min(1,(t-.5)/.14));u=.35+1.2*k;fo=2.7-1.2*k;ls=-.14+.34*k}
   o[0]+=(u-o[0])*w;o[1]+=(fo-o[1])*w;o[8]+=ls*w}
  else if(S.fc>0||S.th>0){let a,b;
   if(S.fc>0){const q=Math.sin(T*40)*.04*(S.fr/46);a=1.2+q;b=1.5-q;o[8]+=.06}
   else{const k=ease(Math.min(1,(1-S.th/.3)/.6));a=2.7-1.2*k;b=2.5-k;o[8]+=-.15+.35*k}
   if(S.two){o[0]=a;o[1]=b;o[2]=a-.12;o[3]=b+.05}else{o[2]=a;o[3]=b}}
  else if(S.br){o[8]+=.22;o[0]=1.4;o[1]=1.6;o[2]=1.2;o[3]=1.5}else if(S.lz){o[8]-=.1}}
 if(S.land>0&&!(S.lt>0)){const k=Math.min(1,S.land/.2);o[4]+=.4*k;o[5]+=.1*k;o[6]+=.9*k;o[7]+=.9*k;o[8]+=.12*k;o[0]+=.2*k;o[2]+=.15*k}
 if(!S.fp){S.fp=o.slice();S.fv=[0,0,0,0,0,0,0,0,0]}
 else if(S.atk>0||S.lt>0){const iv=DT>.004?1/DT:0;for(let i=0;i<9;i++){S.fv[i]=iv?Math.max(-40,Math.min(40,(o[i]-S.fp[i])*iv)):0;S.fp[i]=o[i]}}
 else{const h=Math.min(DT,.05),n=h>.02?2:1,d=h/n;for(let q=0;q<n;q++)for(let i=0;i<9;i++){S.fv[i]+=((o[i]-S.fp[i])*1500-S.fv[i]*46)*d;S.fp[i]+=S.fv[i]*d}}
 let r=S.fp.slice();
 const act=ULT.on&&(S===ULT.s||S===ULT.o);
 if(act||S.up){if(!S.up)S.up=r.slice();const tu=act?ultPose(S,r):r,ku=Math.min(1,DT*(act?ULT.pk:9));let dm=0;for(let i=0;i<9;i++){S.up[i]+=(tu[i]-S.up[i])*ku;dm+=Math.abs(tu[i]-S.up[i])}if(!act&&dm<.02)S.up=null;else r=S.up.slice()}
 if(S.hr>0&&!(S.lt>0)&&!(S.stun>0)&&!ULT.on){const k=ease(Math.min(1,S.hr/.28))*(S.hrm||1);
  if(S.atk>0){r[8]-=.15*k}
  else{r[8]-=.38*k;r[0]+=(2.1-r[0])*.55*k;r[1]+=(2.4-r[1])*.55*k;r[2]+=(-.9-r[2])*.5*k;r[3]+=(-1.2-r[3])*.5*k;r[4]+=.25*k;r[6]+=.3*k;S.lunge=-8*k}}
 r=swingPose(S,r);
 for(const h of[FIGHTERS['*'],FIGHTERS[S.k]])r=h?.pose?.(S,r)||r;
 return r}
/* замах → удар → возврат: наклон корпуса и выпад для всех бойцов */
function swingPose(S,r){
 if(S.atk>0&&S.dur&&!(S.lt>0)&&!(S.stun>0)){
  const t=1-S.atk/S.dur,ant=ease(clp(t/.28,0,1))*(1-ease(clp((t-.28)/.14,0,1))),hit=ease(clp((t-.3)/.16,0,1))*(1-ease(clp((t-.55)/.3,0,1)));
  r[8]+=-.14*ant+.24*hit;S.lunge=(S.lunge||0)+hit*9-ant*4}
 return r}
const JR=[2.45,2.65,2.0,2.3,.22,-.5,.22,.12,-.08],JA=[1.25,1.65,.85,1.35,1.05,.15,1.25,.85,.08],JF=[.7,.95,.35,.85,.5,-.5,.28,.18,.06];
function jumpPose(S){const u=Math.max(-1,Math.min(1,-S.vy/640)),a=u>=0?JR:JF,w=ease(Math.abs(u)),r=[];for(let i=0;i<9;i++)r[i]=JA[i]+(a[i]-JA[i])*w;return r}
function gst(w){const g=QD[Q].glow;if(!g)return;const a=ctx.globalAlpha;ctx.globalAlpha=a*.3;ctx.lineWidth=w+g*.9;ctx.stroke();ctx.globalAlpha=a*.2;ctx.lineWidth=w+g*1.8;ctx.stroke();ctx.globalAlpha=a;ctx.lineWidth=w}
const BIMG=new Image();{const bi=document.getElementById('bladeImg');if(bi)BIMG.src=bi.src}
const BLX=319.6,BLY=98.6,BLTX=3,BLTY=65,BLEN=Math.hypot(BLX-BLTX,BLY-BLTY),BLROT=Math.atan2(BLY-BLTY,BLX-BLTX);
function bladeShape(){
 if(!BIMG.complete||!BIMG.naturalWidth)return;
 const s=84/BLEN;
 ctx.save();ctx.rotate(BLROT);ctx.scale(-s,s);ctx.drawImage(BIMG,-BLX,-BLY);ctx.restore()}
function manCore(S,col,fill,lw){
 const f=S.face,q=pose(S),L1=21,c=S.flash>0?'#fff':col,ang=a=>[f*Math.sin(a),Math.cos(a)];
 const leg=(t,k)=>{const a=ang(t),b=ang(t-k);return[a[0]*L1,a[1]*L1,(a[0]+b[0])*L1,(a[1]+b[1])*L1]};
 const lF=leg(q[4],q[6]),lB=leg(q[5],q[7]),hx=S.x+S.lunge*f,hy=S.y-Math.max(lF[3],lB[3]);
 ctx.save();ctx.translate(hx,hy);ctx.rotate(q[8]*f);
 if(S.atk>0&&S.atkt==='R'){const u=1-S.atk/S.dur;if(u>.18&&u<.66){const cs=Math.cos((u-.18)/.48*6.283);ctx.scale(cs<0?-Math.max(.22,-cs):Math.max(.22,cs),1)}}
 ctx.lineCap=ctx.lineJoin='round';
 const SY=-34,hr=fill?13:16,hy0=SY-(fill?17:18);
 const arm=(u,fo)=>{const a=ang(u),b=ang(fo),ex=a[0]*17,ey=SY+a[1]*17;return[ex,ey,ex+b[0]*17,ey+b[1]*17,b]};
 const aB=arm(q[2],q[3]),aF=arm(q[0],q[1]);
 const traceAll=()=>{
  ctx.beginPath();
  ctx.moveTo(0,0);ctx.lineTo(0,SY);
  ctx.moveTo(0,SY);ctx.lineTo(aB[0],aB[1]);ctx.lineTo(aB[2],aB[3]);
  ctx.moveTo(0,SY);ctx.lineTo(aF[0],aF[1]);ctx.lineTo(aF[2],aF[3]);
  ctx.moveTo(0,0);ctx.lineTo(lB[0],lB[1]);ctx.lineTo(lB[2],lB[3]);
  ctx.moveTo(0,0);ctx.lineTo(lF[0],lF[1]);ctx.lineTo(lF[2],lF[3]);
 };
 // 1. Ореола/свечения вокруг бойца больше нет; для тёмных моделей только тонкий тусклый контур, чтобы не слились с фоном
 if(S.flash<=0&&(S.k===1||S.k===2||S.k===3||S.k===10||S.k===11||S.k===17||S.k===20||S.k===24||S.k===25)){
  ctx.save();ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=lw+1.6;traceAll();ctx.stroke();
  ctx.beginPath();ctx.arc(0,hy0,hr,0,6.283);ctx.lineWidth=lw*.8+1.4;ctx.stroke();ctx.restore()}
 // 2. Чистое чёткое тело и голова
 ctx.lineWidth=lw;ctx.strokeStyle=ctx.fillStyle=c;
 const pl=(...p)=>{ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.stroke()};
 const dA=(A,band)=>{
  pl(0,SY,A[0],A[1],A[2],A[3]);
  if(band){ctx.save();ctx.strokeStyle='#000';ctx.lineWidth=lw+3;ctx.lineCap='butt';pl(A[0]+(A[2]-A[0])*.5,A[1]+(A[3]-A[1])*.5,A[0]+(A[2]-A[0])*.82,A[1]+(A[3]-A[1])*.82);ctx.restore()}
  ctx.beginPath();ctx.arc(A[2],A[3],lw*.55,0,6.283);ctx.fill();
 };
 dA(aB,!fill&&BAND);
 pl(0,0,lB[0],lB[1],lB[2],lB[3]);
 pl(0,0,0,SY);
 if(fill){ctx.beginPath();ctx.arc(0,hy0,hr,0,6.283);ctx.fill()}
 else{
  if(S.flash<=0){ctx.save();ctx.fillStyle=S.k===1?'rgba(255,255,255,.07)':(CHS[S.k]?.cc||c);if(S.k!==1)ctx.globalAlpha*=.1;ctx.beginPath();ctx.arc(0,hy0,hr,0,6.283);ctx.fill();ctx.restore()}
  ctx.lineWidth=lw*.8;ctx.beginPath();ctx.arc(0,hy0,hr,0,6.283);ctx.stroke();ctx.lineWidth=lw;
 }
 FH(S.k,'head',S,f,SY-18);
 pl(0,0,lF[0],lF[1],lF[2],lF[3]);
 dA(aF,!fill&&BAND);
 const th=q[8]*f,cs=Math.cos(th),sn=Math.sin(th);
 S.hx=hx+aF[2]*cs-aF[3]*sn;S.hy=hy+aF[2]*sn+aF[3]*cs;
 S.bx=hx+aB[2]*cs-aB[3]*sn;S.by=hy+aB[2]*sn+aB[3]*cs;
 S.fx=hx+lF[2]*cs-lF[3]*sn;S.fy=hy+lF[2]*sn+lF[3]*cs;
 S.ba=Math.atan2(aF[4][1],aF[4][0])+th;
 S.cx=hx-(SY-18)*sn;S.cy=hy+(SY-18)*cs;
 if(S.g>.02){ctx.save();ctx.translate(aF[2],aF[3]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.scale(S.g*BLADE_SCALE,(.5+.5*S.g)*BLADE_SCALE*f);bladeShape();ctx.restore()}
 if(S.k===0&&(S.dl4w>0||S.dl4h>0)){
  if(S.g<=.02){ctx.save();ctx.translate(aF[2],aF[3]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.scale(BLADE_SCALE,BLADE_SCALE*f);bladeShape();ctx.restore()}
  ctx.save();ctx.translate(aB[2],aB[3]);ctx.rotate(Math.atan2(aB[4][1],aB[4][0]));ctx.scale(BLADE_SCALE,BLADE_SCALE*f);bladeShape();ctx.restore()
 }
 FH(S.k,'gear',S,f,aF,aB,SY);
 ctx.restore()}
function manIn(S,c,f,l){
 const j=S.jit>0;if(j){ctx.save();ctx.translate((Math.random()-.5)*S.jit,(Math.random()-.5)*S.jit*.4)}
 if(S.rot){const cy=S.y-50,off=(S.y>=FL-3&&!S.nof?36:0)*Math.abs(Math.sin(S.rot));ctx.save();ctx.translate(S.x,cy+off);ctx.rotate(S.rot);ctx.translate(-S.x,-cy);manCore(S,c,f,l);ctx.restore()}else manCore(S,c,f,l);
 if(j)ctx.restore();
 if(S.blk){const g=Math.max(0,Math.min(1,(S.grd==null?100:S.grd)/100));ctx.save();ctx.translate(S.x+S.face*22,S.y-52);ctx.strokeStyle=g>.35?'rgba(180,210,255,.85)':'rgba(255,70,50,.92)';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(0,0,34,S.face>0?-1.1:Math.PI-1.1,S.face>0?1.1:Math.PI+1.1);ctx.stroke();ctx.restore()}
 if(S.atk>0&&S.glint){const t=1-S.atk/S.dur;if(t>.12&&t<.82){const leg=S.atkt==='U'||S.atkt==='D',gx=leg&&S.fx!=null?S.fx:S.hx,gy=leg&&S.fy!=null?S.fy:S.hy,r=(S.c3?28:22)*Math.sin(Math.PI*(t-.12)/.7);
  ctx.save();ctx.translate(gx,gy);ctx.rotate(t*3);ctx.fillStyle=S.glint;ctx.globalAlpha=.92;
  for(const a of[0,1.5708]){ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(0,-3.5);ctx.lineTo(r,0);ctx.lineTo(0,3.5);ctx.closePath();ctx.fill();ctx.restore()}
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,r*.24,0,6.283);ctx.fill();ctx.restore()}}
 const tl=S.trl;if(!tl||tl.length<2)return;
 const br=!!(S.glint||S.k===3||S.bk),tc=S.glint||(S.k===3?'#19c8ff':S.bk?'#ff2a10':c),n=tl.length,bw=(S.bk||S.glint?7:4);
 ctx.save();ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=tc;
 if(br&&Q>0)ctx.globalCompositeOperation='lighter';
 const seg=(wm,am,pw)=>{for(let i=1;i<n;i++){const k=Math.pow(i/n,pw);ctx.globalAlpha=am*k;ctx.lineWidth=bw*wm*k+1;ctx.beginPath();ctx.moveTo(tl[i-1][0],tl[i-1][1]);ctx.lineTo(tl[i][0],tl[i][1]);ctx.stroke()}};
 if(Q>0)seg(2.6,.2,1.2);
 seg(1,.6,1);
 if(br&&Q>0){ctx.strokeStyle='#fff';seg(.35,.7,1.6)}
 ctx.restore()}
function man(S,c,f,l){const h=FIGHTERS[S.k]?.man,g=()=>h?h(S,c,f,l,manIn):manIn(S,c,f,l),a=S.dla;if(a!=null&&a<.99){if(a<=.01)return;ctx.save();ctx.globalAlpha*=a;g();ctx.restore()}else g()}
function mkBG(){const c=document.createElement('canvas');c.width=AW;c.height=FL;const g=c.getContext('2d');g.scale(AW/1000,FL/400);mkBG0(g);return c}
function mkBG0(g){const AW=1000,FL=400;let s=7+BGID*97;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
 const layer=(base,h0,h1,col,win,w0,w1)=>{let x=-20;while(x<AW+20){const w=w0+R()*(w1-w0),h=h0+R()*(h1-h0),y=base-h;g.fillStyle=col;g.beginPath();g.moveTo(x,base);g.lineTo(x,y+R()*20);for(let i=1;i<=4;i++)g.lineTo(x+w*i/4,y+(R()<.5?R()*34:-R()*6));g.lineTo(x+w,base);g.fill();if(win&&QD[Q].bgd>1){g.fillStyle=win;for(let wy=y+16;wy<base-10;wy+=18)for(let wx=x+6;wx<x+w-8;wx+=14)if(R()<.5)g.fillRect(wx,wy,7,10)}x+=w*(.7+R()*.5)}};
 if(BGID===0){
  let gr=g.createLinearGradient(0,0,0,FL);gr.addColorStop(0,'#8c97a3');gr.addColorStop(.55,'#c3c9cf');gr.addColorStop(1,'#d8d5ce');g.fillStyle=gr;g.fillRect(0,0,AW,FL);
  for(let i=0;i<(QD[Q].bgd?48:6);i++){const x=R()*AW,y=R()*210,r=40+R()*90,l=150+R()*80|0,cg=g.createRadialGradient(x,y,0,x,y,r);cg.addColorStop(0,`rgba(${l},${l+4},${l+10},.55)`);cg.addColorStop(1,'rgba(200,205,210,0)');g.fillStyle=cg;g.beginPath();g.ellipse(x,y,r*1.8,r*.6,0,0,6.283);g.fill()}
  layer(330,110,230,'#a3acb6',0,50,90);g.fillStyle='rgba(215,218,222,.4)';g.fillRect(0,190,AW,210);
  if(QD[Q].bgd)for(const sx of[180,520,830,960]){for(let i=0;i<7;i++){g.fillStyle=`rgba(70,70,76,${.2-i*.02})`;g.beginPath();g.ellipse(sx+i*9+R()*8,300-i*34,16+i*7,22,0,0,6.283);g.fill()}}
  layer(375,100,250,'#7a8591','rgba(25,30,40,.45)',60,100);
  g.strokeStyle='#4f5762';g.lineWidth=3;g.beginPath();g.moveTo(875,375);g.lineTo(875,130);g.moveTo(875,135);g.lineTo(700,150);g.moveTo(875,135);g.lineTo(930,140);g.moveTo(875,130);g.lineTo(720,150);g.stroke();
  layer(FL,14,52,'#454b55',0,30,80);g.strokeStyle='#2c3038';g.lineWidth=1.5;for(let i=0;i<(QD[Q].bgd>1?40:0);i++){const x=R()*AW,y=FL-R()*30;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*14,y-12-R()*20);g.stroke()}
 }else if(BGID===1){
  let gr=g.createLinearGradient(0,0,0,FL);gr.addColorStop(0,'#2a1f28');gr.addColorStop(.4,'#4a3538');gr.addColorStop(1,'#6a5248');g.fillStyle=gr;g.fillRect(0,0,AW,FL);
  for(let i=0;i<(QD[Q].bgd?30:4);i++){const x=R()*AW,y=R()*180,r=50+R()*100,cg=g.createRadialGradient(x,y,0,x,y,r);cg.addColorStop(0,'rgba(180,90,40,.25)');cg.addColorStop(1,'rgba(80,40,20,0)');g.fillStyle=cg;g.beginPath();g.ellipse(x,y,r*1.6,r*.5,0,0,6.283);g.fill()}
  layer(320,90,200,'#5a4840',0,55,100);layer(360,120,220,'#3e322c','rgba(255,140,40,.2)',70,110);
  g.fillStyle='rgba(40,25,20,.35)';g.fillRect(0,220,AW,180);
  if(QD[Q].bgd){g.strokeStyle='rgba(90,60,40,.5)';g.lineWidth=2;for(let i=0;i<12;i++){const x=40+R()*(AW-80);g.beginPath();g.moveTo(x,FL);g.lineTo(x+(R()-.5)*40,FL-80-R()*120);g.stroke()}}
  layer(FL,20,60,'#2a221c',0,40,90);
 }else{
  let gr=g.createLinearGradient(0,0,0,FL);gr.addColorStop(0,'#0a0612');gr.addColorStop(.5,'#1a0a1c');gr.addColorStop(1,'#2a1020');g.fillStyle=gr;g.fillRect(0,0,AW,FL);
  for(let i=0;i<(QD[Q].bgd?40:5);i++){const x=R()*AW,y=R()*250,r=20+R()*60,cg=g.createRadialGradient(x,y,0,x,y,r);cg.addColorStop(0,'rgba(255,40,60,.18)');cg.addColorStop(1,'rgba(80,0,20,0)');g.fillStyle=cg;g.beginPath();g.arc(x,y,r,0,6.283);g.fill()}
  layer(300,80,180,'#1c1018',0,40,80);layer(350,100,200,'#140c14','rgba(255,30,50,.12)',50,90);
  g.fillStyle='rgba(10,0,15,.5)';g.fillRect(0,200,AW,200);
  if(QD[Q].bgd>0){g.strokeStyle='rgba(255,40,60,.15)';g.lineWidth=1.5;for(let i=0;i<20;i++){const x=R()*AW,y=R()*FL;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*30,y-20-R()*40);g.stroke()}}
  layer(FL,18,50,'#0c0610',0,35,75);
 }
 }
function arena(){
 if(!BG)BG=mkBG();ctx.drawImage(BG,0,0);
 let g=ctx.createLinearGradient(0,FL,0,AH);g.addColorStop(0,'#585860');g.addColorStop(1,'#1d1d24');ctx.fillStyle=g;ctx.fillRect(0,FL,AW,AH-FL+50);
 ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=2;for(let i=-4;i<=20;i++){ctx.beginPath();ctx.moveTo(i*80+40,FL);ctx.lineTo(AW/2+(i*80+40-AW/2)*2.2,AH);ctx.stroke()}
 for(let j=1;j<4;j++){ctx.beginPath();ctx.moveTo(0,FL+j*j*7);ctx.lineTo(AW,FL+j*j*7);ctx.stroke()}
 ctx.fillStyle='#ff2a10';ctx.shadowColor='#ff2a10';ctx.shadowBlur=QD[Q].glow;ctx.fillRect(0,FL-3,AW,6);ctx.shadowBlur=0;
 ctx.fillStyle='#1b1626';ctx.fillRect(-300,-300,AW+600,300);ctx.fillRect(-300,0,300,AH+300);ctx.fillRect(AW,0,300,AH+300);ctx.fillRect(-300,AH,AW+600,300);
 ctx.strokeStyle='#ff2a10';ctx.lineWidth=4;ctx.shadowColor='#ff2a10';ctx.shadowBlur=QD[Q].glow;ctx.beginPath();ctx.moveTo(0,AH);ctx.lineTo(0,0);ctx.lineTo(AW,0);ctx.lineTo(AW,AH);ctx.stroke();ctx.shadowBlur=0;
 ctx.save();ctx.beginPath();ctx.rect(-14,0,14,FL);ctx.rect(AW,0,14,FL);ctx.clip();ctx.strokeStyle='#f5c400';ctx.lineWidth=7;for(let y=-20;y<FL+20;y+=28){ctx.beginPath();ctx.moveTo(-20,y+20);ctx.lineTo(20,y-20);ctx.moveTo(AW-20,y+20);ctx.lineTo(AW+20,y-20);ctx.stroke()}ctx.restore()}
