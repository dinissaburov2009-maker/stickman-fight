const QD=[{res:.75,glow:0,pm:.35,bgd:0},{res:1,glow:0,pm:.7,bgd:1},{res:1.25,glow:0,pm:1,bgd:2}];
const HPV={dl:1800,co:1250,bot:500,hk:2000,rs:625},
CD={blade:5,bladeCd:8,fireN:3,fireCd:10,laserT:3,laserCd:9,breathT:2,breathCd:8,hkDis:20,hkOff:10,hkWpnT:5,hkWpnCd:10,dlSpk:12,elCd:10,elN:5,dl4:12,sc4:13,co4:12,hk4:15},
DMG={blade:100,dl:50,co:45,bot:20,wave:50,laser:52.5,breath:60,dlFb:[110,110],coFb:[110,110],hk:55,rs:30,hkW:[112.5,120,90],dlSp:78,elOrb:60},
BLADE_SCALE=1/1.5,CRIT=false;
const AW=1500,AH=750,FL=610;
const SPD=[215,205,150,225,175,165,168,172,175,180,152,195,178,176,202,162,186,192,184,180,182,185,188,190,170,170,250,190,194,198,192,200];
const BASE_HP=[HPV.dl,HPV.co,HPV.bot,HPV.hk,HPV.rs,525,600,675,750,700,1100,680,780,820,650,900,760,640,850,750,800,850,900,950,600,900,2500,975,1025,1080,1150,1200];
const BASE_DMG=[DMG.dl,DMG.co,DMG.bot,DMG.hk,DMG.rs,25,28,32,35,30,38,32,33,35,27,36,31,29,34,35,36,37,39,40,30,32,70,40,41,42,44,45];
const CMPK=[0,2,5,6,7,8,19,20,21,22,23,27,28,29,30,31];
const UC={deal:.075,take:0};
const RSC={pigCd:10,pigDmg:60,pigSpd:520,pigLife:3,hp:625,k1:25,k2:25,fl:40};
const CHS=[
{id:0,name:'THE DARK LORD',short:'DARK LORD',col:'#ff2210',band:1,cc:'#ff2a10'},
{id:1,name:'THE CHOSEN ONE',short:'CHOSEN ONE',col:'#0a0a0e',band:0,cc:'#ffb02a'},
{id:2,name:'BOT',short:'BOT',col:'#16161c',band:0,cc:'#9aa0b5'},
{id:3,name:'H4CK3R',short:'H4CK3R',col:'#4f4f4f',band:0,cc:'#19c8ff'},
{id:4,name:'RED STICK FIGURE',short:'RED STICK',col:'#d81608',band:0,cc:'#ff3524'},
{id:5,name:'FROST',short:'FROST',col:'#26b6ff',band:0,cc:'#5ce1ff'},
{id:6,name:'VENOM',short:'VENOM',col:'#1fc75a',band:0,cc:'#3be87b'},
{id:7,name:'VOLT',short:'VOLT',col:'#f5b800',band:0,cc:'#ffe135'},
{id:8,name:'PHANTOM',short:'PHANTOM',col:'#d938ff',band:0,cc:'#f06bff'},
{id:9,name:'BLAZE',short:'BLAZE',col:'#ff6a00',band:0,cc:'#ff9a2a'},
{id:10,name:'TITAN',short:'TITAN',col:'#94a3b8',band:0,cc:'#cbd5e1'},
{id:11,name:'SHADOW',short:'SHADOW',col:'#581c87',band:0,cc:'#a855f7'},
{id:12,name:'SOLAR',short:'SOLAR',col:'#f59e0b',band:0,cc:'#fde047'},
{id:13,name:'CRIMSON',short:'CRIMSON',col:'#be123c',band:0,cc:'#fb7185'},
{id:14,name:'AERO',short:'AERO',col:'#06b6d4',band:0,cc:'#67e8f9'},
{id:15,name:'MAGMA',short:'MAGMA',col:'#dc2626',band:0,cc:'#f97316'},
{id:16,name:'CYBER',short:'CYBER',col:'#10b981',band:0,cc:'#34d399'},
{id:17,name:'SPECTRE',short:'SPECTRE',col:'#6366f1',band:0,cc:'#a5b4fc'},
{id:18,name:'NOVA',short:'NOVA',col:'#ec4899',band:0,cc:'#f472b6'},
{id:19,name:'ASHEN',short:'ASHEN',col:'#78716c',band:0,cc:'#fb923c'},
{id:20,name:'OBSIDIAN',short:'OBSIDIAN',col:'#3b0764',band:0,cc:'#c084fc'},
{id:21,name:'PYROCLAST',short:'PYROCLAST',col:'#ca8a04',band:0,cc:'#facc15'},
{id:22,name:'CALDERA',short:'CALDERA',col:'#b45309',band:0,cc:'#ff5a1f'},
{id:23,name:'IGNIS',short:'IGNIS',col:'#991b1b',band:0,cc:'#ff2a10'},
{id:24,name:'WRAITH',short:'WRAITH',col:'#6d28d9',band:0,cc:'#c084fc'},
{id:25,name:'TITANESS',short:'TITANESS',col:'#71717a',band:0,cc:'#d4d4d8'},
{id:26,name:'THE SECOND COMING',short:'SECOND COMING',col:'#ff5a00',band:0,cc:'#ff6a00'},
{id:27,name:'GLACIER',short:'GLACIER',col:'#38bdf8',band:0,cc:'#bae6fd'},
{id:28,name:'BLIZZARD',short:'BLIZZARD',col:'#60a5fa',band:0,cc:'#e0f2fe'},
{id:29,name:'AURORA',short:'AURORA',col:'#2dd4bf',band:0,cc:'#5eead4'},
{id:30,name:'YETI',short:'YETI',col:'#cbd5e1',band:0,cc:'#f8fafc'},
{id:31,name:'FROSTKING',short:'FROSTKING',col:'#1d4ed8',band:0,cc:'#7dd3fc'}];
const HDS=['hd-dl','hd-co','hd-bot','hd-hk','hd-rs','hd-fr','hd-vn','hd-vl','hd-ph','hd-c9','hd-c10','hd-c11','hd-c12','hd-c13','hd-c14','hd-c15','hd-c16','hd-c17','hd-c18','hd-v19','hd-v20','hd-v21','hd-v22','hd-v23','hd-wth','hd-tn','hd-sc','hd-s27','hd-s28','hd-s29','hd-s30','hd-s31'];
const ABL={0:['bBlade','bFire','bSpk','bDl4'],1:['bFire','bBreath','bLaser','bCo4'],2:[],3:['bDis','bWpn','bEl','bHk4'],4:['bPig'],24:['bWth'],25:['bT1','bT2'],26:['bSc1','bSc2','bSc3','bSc4']};
const CL_POOL=[0,1,2,3,4,9,10,11,12,13,14,15,16,17,18,24,25,26];
const ALL_CH=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31];
const FIGHTERS={},WORLD_TICKERS=[],WORLD_DRAWERS=[];
const FH=(k,n,...a)=>{for(const h of[FIGHTERS['*'],FIGHTERS[k]]){const v=h?.[n]?.(...a);if(v)return v}};
const wr=()=>{for(const f of WORLD_TICKERS)f.reset?.();for(const f of WORLD_DRAWERS)f.reset?.()};
const rnd=(a,b)=>a+Math.random()*(b-a),clp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t*t*(3-2*t);
let Q=1,FPS=60,BGID=0,TS=1,SL=0,SLs=.2,Z=0,CX=AW/2,CY=AH/2,fbs=[],fx=[],txt=[],dmgs=[],paused=false,STAT=null,GS=null,BGR=null,HKG=null,RGL=null,HS=0,hitQ=null,F1,F2,SB=false,RT=false,TR=false,CMP=0,sbA=0,sbB=2,sbC=0,CH=CHS[0],BAND=1,wv=[],IMP=0,BLK=0,SHS=null,GLC={},BKM=null,BKMX=null,BKC=null,BKX=null,BKS=null,BKSX=null;
function setQualityClass(q){const c=document.body.classList;c.remove('q0','q1','q2');c.add('q'+q)}
try{const o=JSON.parse(localStorage.getItem('rba')||'{}');if(o.q>=0&&o.q<3)Q=o.q|0;if(o.f===30||o.f===60)FPS=o.f;if(o.bg>=0&&o.bg<3)BGID=o.bg|0}catch(_){}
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
function strike(a,b,reach,dmg,kt,vis){const dx=(b.x-a.x)*a.face;if(dx>-15&&dx<reach&&Math.abs(b.y-a.y)<100){hurt(b,dmg,a.face,kt,null,vis);return 1}return 0}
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
 for(const h of[FIGHTERS['*'],FIGHTERS[S.k]])r=h?.pose?.(S,r)||r;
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
function ctl(dt){
  if(P.tkBound>0||P.hkPanel>0){P.atk=0;P.blk=0;P.mv*=Math.pow(.01,dt);P.vy=0;return}
  if(P.scTk>0){P.atk=0;P.blk=0;P.mv*=Math.pow(.01,dt);if(P.y<FL)P.vy+=1300*dt;else P.vy=0;return}
  if(P.sc3t>0){P.atk=0;P.blk=0;P.mv*=Math.pow(.01,dt);P.vy=0;return}
  if(P.gbrk>0){P.gbrk=Math.max(0,P.gbrk-dt);if(P.gbrk<=0)P.grd=60}
  const dis=P.lt>0||P.stun>0||P.dl4w>0||P.dl4h>0||P.co4lock>0||P.hk4lock>0,root=P.hkRoot>0,lzr=P.lz||P.br||P.sc4t>0;
  const blocking=!!(btn.blk||K.s)&&!(P.gbrk>0)&&!dis&&!lzr,d=(dis||blocking||root)?0:Math.max(-1,Math.min(1,jx+(K.d?1:0)-(K.a?1:0))),mvd=Math.abs(d)>.15,sp=(lzr?110:SPD[P.k|0])*(P.slow>0?.4:1)*(P.shld>0?.8:1)*(blocking?.35:1);
  const prevBlk=P.blk;
  P.blk=blocking&&P.atk<=0&&P.sm<=0&&P.fc<=0&&P.th<=0?1:0;
  if(P.blk){P.btk=prevBlk?(P.btk||0)+dt:0;P.combo=0}else{P.btk=0;if(!(P.gbrk>0))P.grd=Math.min(100,(P.grd==null?100:P.grd)+22*dt)}
  P.slow=Math.max(0,P.slow-dt);
  if(P.atk<=0&&mvd&&!blocking)P.face=d>0?1:-1;
  const sliding=P.atk>0&&P.atkt==='D',vx=mvd&&!sliding?d*sp:0;P.x+=vx*dt;P.mv+=((mvd&&!sliding?1:0)-P.mv)*Math.min(1,dt*10);
  if(P.y>=FL-2)P.ph+=Math.abs(vx)*dt*.06;
  if(!dis&&!blocking&&!sliding&&!lzr&&!root&&P.y>=FL-2&&(K.w||btn.jmp))P.vy=-640;
  P.vy+=1300*dt;
  const hq=!P.ctl&&hitQ&&performance.now()<=hitQ.exp?hitQ.dir:null,wantHit=(hq||(btn.hit?(btn.hitDir||'N'):null)||(!P.ctl&&K.j?'N':null));
  if(wantHit&&P.atk<=0&&!dis&&!blocking&&!lzr&&P.sm<=0&&!(P.sb>0)&&P.fc<=0&&P.th<=0){
   if(hq)hitQ=null;
   P.atkt=wantHit;P.bk=P.g>.7||(P.k===3&&P.wt>0&&P.wk<2);
   if(P.atkt!=='N')P.combo=0;
   P.c3=(P.atkt==='N'&&P.combo>=2);
   P.dur=P.atkt==='D'?.52:P.atkt==='U'?.44:P.atkt==='R'?.42:P.atkt==='L'?.38:P.c3?(P.bk?.52:.40):(P.bk?.46:.34);
   P.atk=P.dur;P.done=false;P.done2=false;P.av=P.atkt==='N'?(P.combo%3):((P.av+1)%3);
   P.glint=P.c3?'#ff2a10':P.atkt==='L'?'#ffd23a':P.atkt==='R'?'#ff8a1f':P.atkt==='U'?'#7ad1ff':P.atkt==='D'?'#ffffff':null}
  if(P.atk>0){P.atk-=dt;const pr=1-P.atk/P.dur,m=P.py>.6?1.5:1,br=P.bk?(P.av===2?170:150)*BLADE_SCALE:70,bd=P.k===3?(P.wt>0&&P.wk<2?DMG.hkW[P.wk]:DMG.hk):P.bk?DMG.blade:BASE_DMG[P.k],bv=P.bk?18:7;
   if(!root){
    if(P.atkt==='L'&&pr>.14&&pr<.52)P.x+=P.face*360*dt;
    else if(P.atkt==='R'&&pr>.16&&pr<.50)P.x+=P.face*190*dt;
    else if(P.atkt==='U'&&pr>.15&&pr<.50)P.x+=P.face*290*dt;
    else if(P.atkt==='D'&&pr>.08&&pr<.84){P.x+=P.face*390*dt;if(P.y>=FL-3&&Math.random()<.55)spark(P.x-P.face*10,FL-3,1,'#b9bcc6')}
   }
   if(P.atkt==='D'){
    const fire=()=>{const h=strike(P,E,br+18,bd*.5,'sweep',Math.round(bv*.6*m));if(h&&m>1){spark(E.x,E.y-30,6,'#ff9a1f');E.burn=Math.max(E.burn,1.5)}};
    if(!P.done&&pr>=.36){P.done=true;fire()}
    if(!P.done2&&pr>=.74){P.done2=true;fire()}
   }else if(!P.done&&pr>=.46){P.done=true;
    if(P.bk&&P.av===2&&P.k!==3&&P.atkt==='N')wv.push({x:P.hx+P.face*30,y:P.hy,d:P.face,l:.9,t:E});
    if(P.k===3&&P.wt>0&&P.wk===2&&P.atkt==='N'){FH(P.k,'throw',P)}else{
     let rc=br,dm=bd,kt=(P.bk?['spin','pop','skid']:['push','stag','pop'])[P.av],vs=bv;
     if(P.atkt==='N'&&P.c3){dm*=1.5;kt=P.bk?'spin':'pop';vs=Math.round(bv*1.5)}
     else if(P.atkt==='L'){rc=br+65}
     else if(P.atkt==='R'){rc=Math.round(br*.68);dm*=1.5;kt='spin';vs=Math.round(bv*1.5)}
     else if(P.atkt==='U'){rc=br+95;dm*=1.2;kt='pop';vs=Math.round(bv*1.2)}
     const h=strike(P,E,rc,dm,kt,Math.round(vs*m));
     if(P.atkt==='N'){if(P.c3)P.combo=0;else if(h&&!E.blk)P.combo=(P.combo||0)+1;else P.combo=0}
     if(h){if(m>1){spark(E.x,E.y-60,10,'#ff9a1f');E.burn=Math.max(E.burn,1.5)}
      if(P.c3){spark(E.x,E.y-55,18,'#ff2a10');fx.push({x:E.x,y:E.y-55,r:28,l:.3,m:.3});shake=Math.max(shake,12)}
      else if(P.atkt==='L'){spark(E.x,E.y-55,10,'#ffd23a')}}}}}}
function runF(S,O,dt){
 if(S.dummy){dummyTick(S,dt);return}
 const botAI=S.ctl&&S.k===2,sw=S!==(botAI?E:P);if(sw){const t=P;P=E;E=t}
 const sj=jx,sy=jy,sK=K,sb=btn,wt=S.ctl&&S.wait>0;if(wt)S.wait=Math.max(0,S.wait-dt);
 if(wt){jx=0;jy=0;K={};btn={}}else if(S.ctl&&!botAI){const q=over?{mx:0,b:{}}:aiInp(dt);jx=q.mx;jy=0;K={};btn=q.b}
 if(botAI){if(over||wt)E.vy+=1300*dt;else enemyAI(dt)}
 else{fighterTick(dt);if(!over)ctl(dt);else P.vy+=1300*dt}
 jx=sj;jy=sy;K=sK;btn=sb;
 if(sw){const t=P;P=E;E=t}}
function dummyTick(S,dt){S.atk=0;S.fc=0;S.mv*=Math.pow(.001,dt);S.slow=Math.max(0,S.slow-dt);S.vy+=1300*dt;if(S.lt<=0&&S.stun<=0&&P)S.face=P.x>=S.x?1:-1}
function upd(dt){
 for(const f of WORLD_TICKERS)f(dt*TS);
 if(HS>0){HS-=dt;dt*=.03}
 const d2=dt*TS;
 for(const S of[F1,F2]){if(!S)continue;
  if(S.hr>0)S.hr=Math.max(0,S.hr-d2);
  const T8=S.dur?1-S.atk/S.dur:0,tl=S.trl||(S.trl=[]);
  if(S.atk>0&&T8>.2&&T8<.85&&S.hx!=null){const leg=S.atkt==='U'||S.atkt==='D',a=S.bk&&S.g>.3?S.ba:null,L=161*BLADE_SCALE*S.g;tl.push(leg&&S.fx!=null?[S.fx,S.fy]:a==null?[S.hx,S.hy]:[S.hx+Math.cos(a)*L,S.hy+Math.sin(a)*L]);if(tl.length>10)tl.shift()}
  else if(tl.length)tl.shift()}
 dt*=TS;T+=dt;DT=dt;
 if(ULT.on){ultUpd(dt);return}
 const A=P,B=E,n0=fbs.length;
 for(const S of[A,B]){S._wa=S.atk>0;S._wvy=S.vy}
 runF(A,B,dt);runF(B,A,dt);
 if(ULT.req){const q=ULT.req;ULT.req=null;if(!over&&q[0].hp>0&&q[1].hp>0){startUlt(q[0],q[1]);return}}
 world(dt);
 for(const S of[A,B]){S.ar+=((S.y<FL-4?1:0)-S.ar)*Math.min(1,dt*14);S.stun=Math.max(0,S.stun-dt);S.land=Math.max(0,S.land-dt);
  S.g+=(S.bt-S.g)*Math.min(1,dt*(S.sm>0?(S.sw?22:0):5));if(Math.abs(S.bt-S.g)<.01)S.g=S.bt;S.ring-=dt;phys(S,dt)}
 shake*=Math.pow(.003,dt);
 updParts(dt);
 const X=window.SFX||{};
 if(fbs.length>n0)X.fire?.();else if(fbs.length<n0&&!over)X.boom?.();
 for(const S of[A,B]){if(!S._wa&&S.atk>0)X.swing?.(S.bk||S.k===9||S.k===13||(S.k===3&&S.wt>0));if(S._wvy>=-100&&S.vy<-400)X.jump?.();if(S.lz||S.br)X.beam?.(S.lz)}}
function buildStat(){STAT=document.createElement('canvas');STAT.width=Math.ceil((AW+24)*SC);STAT.height=Math.ceil((AH+24)*SC);const m=ctx;ctx=STAT.getContext('2d');ctx.setTransform(SC,0,0,SC,12*SC,12*SC);ctx.save();ctx.beginPath();ctx.rect(-12,-12,AW+24,AH+24);ctx.clip();arena();if(QD[Q].bgd&&!CMP){const g=ctx.createRadialGradient(AW/2,AH/2,AH/2,AW/2,AH/2,AH*1.24);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,0,10,.45)');ctx.fillStyle=g;ctx.fillRect(-12,-12,AW+24,AH+24)}ctx.restore();ctx=m}
function spark(x,y,n,c){
 const cap=ULT.on?140:280;n=Math.round(n*QD[Q].pm);
 for(let i=0;i<n&&parts.length<cap;i++){
  const a=Math.random()*6.283,v=110+Math.random()*320,L=.25+Math.random()*.24;
  parts.push({k:'s',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-95,l:L,m:L,c,w:1.4+Math.random()*1.6})}}
function dust(x,y,n,c){
 const cap=ULT.on?140:280;n=Math.round(n*QD[Q].pm);
 for(let i=0;i<n&&parts.length<cap;i++){
  const L=.32+Math.random()*.28;
  parts.push({k:'sm',x:x+rnd(-14,14),y:y+rnd(-6,4),vx:rnd(-110,110),vy:-rnd(15,65),r:7+Math.random()*10,gr:22,l:L,m:L,c:c||'rgba(160,150,165,.45)'})}}
function impactFx(b,dir,v,blk){
 const big=Math.min(1,v/60),d=dir||-(b.face||1),x=b.x,y=b.y-58;
 if(!blk&&big>.45){AFL=Math.max(AFL,.32);AFC='#ff6a3a'}
 IMP=Math.max(IMP,blk?.3:.55+big*.7);BLK=Math.max(BLK,blk?.25:.6+big*.9);
 const cap=ULT.on?140:280;
 if(blk){
  fx.push({x:x+b.face*16,y,r:14,l:.2,m:.2,c:'#a0b8e0'});
  if(Q>0&&parts.length<cap)parts.push({k:'st',x:x+b.face*16,y,r:18,rot:Math.random()*1.5,l:.12,m:.12,c:'#a0b8e0'});
  for(let i=0;i<Math.round(7*QD[Q].pm)&&parts.length<cap;i++){const a=(-d>0?0:Math.PI)+rnd(-.9,.9),sp=180+Math.random()*280;parts.push({k:'s',x:x+b.face*14,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40,l:.24,m:.24,c:'#a0b8e0',w:1.5})}
  return;
 }
 const col=big>.55?'#ff4a2a':'#ffd23a';
 fx.push({x,y,r:14+big*20,l:.28,m:.28,c:col});
 if(Q>0&&parts.length<cap){
  parts.push({k:'st',x,y,r:24+big*32,rot:Math.random()*3.14,l:.14,m:.14,c:col});
  if(big>.35)parts.push({k:'sl',x,y,r:34+big*42,ang:rnd(-1.2,1.2),l:.16,m:.16,c:col});
 }
 const n=Math.round((7+big*16)*QD[Q].pm);
 for(let i=0;i<n&&parts.length<cap;i++){
  const a=(d>0?0:Math.PI)+(Math.random()-.5)*1.4,sp=280+Math.random()*540,L=.24+Math.random()*.2;
  parts.push({k:'s',x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-60,l:L,m:L,c:Math.random()<.35?'#fff':(Math.random()<.5?'#ffd23a':'#ff7a2a'),w:1.5+big*1.4})}}
function bloomPass(){return;
 if(Q<1||!W||!H)return;
 const w1=Math.max(32,W>>1),h1=Math.max(18,H>>1),w2=Math.max(16,W>>2),h2=Math.max(9,H>>2),w3=Math.max(8,Math.round(W/12)),h3=Math.max(5,Math.round(H/12));
 if(!BKM||BKM.width!==w1||BKM.height!==h1){
  const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';return[c,x]};
  [BKM,BKMX]=mk(w1,h1);[BKC,BKX]=mk(w2,h2);[BKS,BKSX]=mk(w3,h3)}
 BKMX.drawImage(cv,0,0,w1,h1);
 BKX.globalCompositeOperation='source-over';BKX.drawImage(BKM,0,0,w2,h2);
 BKX.globalCompositeOperation='multiply';BKX.drawImage(BKC,0,0);BKX.drawImage(BKC,0,0);
 BKX.globalCompositeOperation='source-over';
 BKSX.drawImage(BKC,0,0,w3,h3);
 const s=(Q===2?.75:.5)*(1+Math.min(1.5,BLK));
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;
 ctx.globalAlpha=Math.min(1,s*.7);ctx.drawImage(BKC,0,0,W,H);
 ctx.globalAlpha=Math.min(1,s*.9);ctx.drawImage(BKS,0,0,W,H);
 ctx.restore()}
function updParts(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l-=dt;if(p.l<=0){parts[i]=parts[parts.length-1];parts.pop();continue}
 if(p.k==='s'||p.k==='bs'){
  p.vx*=Math.pow(.32,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.k==='bs'?420:820)*dt;
  if(p.y>=FL&&p.vy>0){p.y=FL-1;p.vy=-Math.abs(p.vy)*.45;p.vx*=.72}
 }else if(p.k==='f'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=70*dt}
 else if(p.k==='sm'){p.vx*=Math.pow(.08,dt);p.vy*=Math.pow(.15,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=(p.gr||22)*dt}}
 for(let i=fx.length-1;i>=0;i--){fx[i].l-=dt;if(fx[i].l<=0){fx[i]=fx[fx.length-1];fx.pop()}}
 for(let i=txt.length-1;i>=0;i--){const t=txt[i];t.l-=dt;t.y-=30*dt;if(t.l<=0){txt[i]=txt[txt.length-1];txt.pop()}}
 for(let i=dmgs.length-1;i>=0;i--){const d=dmgs[i];d.l-=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=240*dt;if(d.l<=0){dmgs[i]=dmgs[dmgs.length-1];dmgs.pop()}}}
function slowmo(d,sc,b){SL=d;SLs=sc;CX=b.x;CY=b.y-60}
function cancel(b){if(b.lz&&b.lzC<=0){b.lzE=0;b.lzC=CD.laserCd}if(b.br&&b.brC<=0){b.brE=0;b.brC=CD.breathCd}b.atk=0;b.fc=0;b.th=0;b.sm=0;b.gt=0;b.br=0;b.lz=0}
function launch(b,dir,kv,vy,rv,kd){cancel(b);b.lt=5;b.kv=dir*kv;b.vy=-vy;b.rv=dir*rv;b.rs=dir*1.5;b.kd=kd}
function knock(b,dir,dmg,t){
 if(t==='ult')return;
 if(t==='soft'){b.kv=dir*150;return}
 if(t==='stag'){cancel(b);b.kv=dir*210;b.stun=.4;return}
 if(t==='sweep')return launch(b,dir,220,280,6,.35);
 if(b.hp>0){
  if(t==='pop'){cancel(b);b.kv=dir*170;b.stun=Math.max(b.stun,.22);return}
  if(t==='skid'){cancel(b);b.kv=dir*Math.min(520,300+dmg*5);b.stun=Math.max(b.stun,.28);return}
  if(t==='blast'){cancel(b);b.kv=dir*Math.min(640,260+dmg*5);b.stun=Math.max(b.stun,.4);return}
  if(t==='spin'){cancel(b);b.kv=dir*Math.min(540,220+dmg*6);b.stun=Math.max(b.stun,.3);return}}
 if(t==='pop')return launch(b,dir,130,430+dmg*9,2.2,.3);
 if(t==='skid')return launch(b,dir,720+dmg*5,80,5,.1);
 if(t==='blast')return launch(b,dir,620+dmg*10,200+dmg*5,13,.45);
 if(t==='spin')return launch(b,dir,480+dmg*16,260+dmg*9,9+dmg*.15,.4);
 b.kv=dir*300}
function hurt(b,dmg,dir,kt,col,vis){
 if(!b||FH(b.k,'hurt',b,dmg,dir,kt,col,vis))return;
 const k0=kt,v0=vis==null?dmg:vis,hp0=b.hp,was=over,wb=b.blk,blk=wb&&k0!=='ult'&&k0!=='soft',a0=b===F1?F2:F1;
 const fin=()=>{
  if(b.blk&&k0!=='ult'&&k0!=='soft')window.SFX?.blk?.();else window.SFX?.hit?.(v0>=10||k0==='blast'||k0==='spin');
  if(!was&&over)window.SFX?.end?.(b===F2);
  if(!SB&&!TR){const q=Math.max(0,hp0-b.hp);if(b===F2&&q>0)qAdd?.('dmg',q);if(b===F1&&b.blk&&k0!=='ult'&&k0!=='soft')qAdd?.('blk',1)}
  if(a0&&!wb&&k0!=='soft'&&!over)FH(a0.k,'hit',a0,b,k0);
  if(k0==='ult'||k0==='soft'||ULT.on)return;
  b.hr=blk?.12:.28;b.hrm=blk?.35:1;if(!blk&&!was&&SL<=0)HS=Math.max(HS,v0>40?.12:v0>10?.085:.05);impactFx(b,dir,v0,blk)};
 let v=vis==null?dmg:vis,crit=false,blocked=false;
 if(b.shld>0&&kt!=='ult'){dmg*=.4;v*=.4;if(kt!=='soft')kt='soft'}
 if(b.blk&&kt!=='ult'&&kt!=='soft'){
  const front=dir?b.face!==dir:false;
  if(!front){b.blk=0;txt.push({x:b.x,y:b.y-125,l:.7,m:.7,s:'BACK!'})}
  else if((b.btk||0)<=.18){
   txt.push({x:b.x,y:b.y-125,l:.8,m:.8,s:'PARRY!'});spark(b.x,b.y-55,14,'#ffd23a');
   const a=b===F1?F2:F1;if(a&&!over&&Math.abs(b.x-a.x)<210){a.stun=Math.max(a.stun,.55);a.atk=0;a.combo=0}
   b.flash=.06;fin();return}
  else{
   const gc=Math.min(45,Math.max(18,dmg*.55));b.grd=Math.max(0,(b.grd==null?100:b.grd)-gc);
   if(b.grd<=0){b.blk=0;b.gbrk=2.5;b.stun=Math.max(b.stun,.85);b.atk=0;dmg*=.6;v*=.6;txt.push({x:b.x,y:b.y-135,l:1.1,m:1.1,s:'GUARD BREAK!'});spark(b.x,b.y-55,20,'#ff4a3a');shake=Math.max(shake,12)}
   else{dmg*=.2;v*=.2;blocked=true}}}
 if(!blocked&&kt!=='soft'&&kt!=='ult')b.combo=0;
 if(CRIT&&b===E&&!over&&v>=7&&Math.random()<.2){crit=true;dmg*=2;v*=2;if(!kt||kt==='push'||kt==='stag')kt='spin'}
 const prevHp=b.hp;b.hp=Math.max(0,b.hp-dmg);const dealt=Math.max(0,prevHp-b.hp);
 if(dealt>0&&dmgs.length<60){const dn=Math.max(1,Math.round(dealt));dmgs.push({x:b.x+rnd(-18,18),y:b.y-88+rnd(-10,8),vx:rnd(-36,36),vy:-105-rnd(0,30),l:.75,m:.75,s:''+dn,c:crit?'#ffd23a':blocked?'#a0b8e0':dn>=60?'#ff4a3a':'#fff',big:crit||dn>=60})}
 if(kt!=='ult'&&!over&&dealt>0){const a=b===F1?F2:F1;if(a)a.uc=Math.min(100,(a.uc||0)+dealt*UC.deal*(50/(BASE_DMG[a.k]||50)))}const kill=b.hp<=0&&!over,soft=kt==='soft'||kt==='ult';
 b.flash=.12;shake=Math.max(shake,soft?1.5:blocked?2:v>10?11:5);spark(b.x,b.y-60,soft?2:v+(soft?2:6),col||(blocked?'#c8d0e0':(b.k===2?'#222':b.k===3?'#19c8ff':b.k>=5?CHS[b.k].cc:'#ff2a10')));
 if(blocked){txt.push({x:b.x,y:b.y-120,l:.7,m:.7,s:'BLOCK'});spark(b.x,b.y-50,8,'#a0b8e0')}
 if(kill&&(!kt||soft||kt==='push'||kt==='stag'))kt='spin';
 if(!blocked)knock(b,dir,v,kt);else b.kv=dir*40;
 if(!soft&&!blocked)fx.push({x:b.x,y:b.y-60,r:12,l:.25,m:.25});
 if(crit){slowmo(.95,.2,b);spark(b.x,b.y-60,30,'#ffd23a');txt.push({x:b.x,y:b.y-135,l:1.2,m:1.2,s:'CRITICAL!'})}else if(kill)slowmo(1.2,.25,b);
 if(kill){over=true;try{rewardMatch?.(b===F2)}catch(_){}$('#endT').textContent=SB?CHS[(b===F1?F2:F1).k].short+' WINS':(b===F2?'VICTORY':'DEFEATED');setTimeout(()=>{if(over)$('#end').style.display='flex'},1300)}fin()}
function phys(S,dt){
 if(FH(S.k,'phys',S,dt))return;
 const L=S.lt>0,pv=S.vy;S.x+=S.kv*dt;S.kv*=Math.pow(L?S.kd:.02,dt);if(L&&S.y>=FL-1&&Math.abs(S.kv)>260&&Math.random()<.5)spark(S.x,FL-3,2,'#b9bcc6');S.y+=S.vy*dt;if(L)S.rot+=S.rv*dt;
 if(S.y>=FL){S.y=FL;if(L&&S.vy>240){S.vy*=-.38;S.kv*=.7;S.rv*=.55;shake=Math.max(shake,7);arenaSlam(S.x);spark(S.x,FL-4,8,'#9a9aa6');dust(S.x,FL-2,5)}else S.vy=0;if(!L&&pv>260){S.land=Math.min(.22,.08+pv/5000);if(pv>380)dust(S.x,FL-2,4)}}
 if(S.y<172){S.y=172;S.vy=L?Math.abs(S.vy)*.4:0}
 if(S.x<51||S.x>AW-51){const ob=S.x<51?51:AW-51;if(L&&Math.abs(S.kv)>220){S.kv*=-.45;S.rv*=-.6;shake=Math.max(shake,9);spark(ob,S.y-50,10,'#ffd23a')}S.x=ob}
 if(L){if(S.y>=FL&&Math.abs(S.vy)<=240){S.gt+=dt;S.rv=0;const b=Math.round(S.rot/6.283)*6.283+(S.hp<=0?S.rs:0);S.rot+=(b-S.rot)*Math.min(1,dt*9);S.kv*=Math.pow(.01,dt);if(S.gt>.5&&S.hp>0){S.lt=0;S.rot=0;S.gt=0}}else S.gt=0}
 S.flash-=dt}
function enemyAI(dt){
 if(FH(E.k,'enemyAI',dt))return;
 if(E.lt>0||E.stun>0){E.atk=0;E.mv*=.85;E.vy+=1300*dt;return}
 const dx=P.x-E.x,adx=Math.abs(dx);if(E.atk<=0)E.face=dx>0?1:-1;E.slow=Math.max(0,E.slow-dt);const sl=E.slow>0?.4:1;E.cd-=dt*sl;let em=false;
 if(E.atk>0){E.atk-=dt*sl;if(!E.done&&1-E.atk/E.dur>=.5){E.done=true;strike(E,P,72,DMG.bot,['push','stag','pop'][E.av],6)}}
 else if(adx>58){E.x+=E.face*SPD[2]*sl*dt;em=true;E.ph+=dt*8*sl}
 else if(E.cd<=0&&!(E.off&&E.off.punch>0)){E.dur=E.atk=.42;E.done=false;E.av=Math.floor(Math.random()*3);E.cd=.8+Math.random()*.5}
 E.mv+=((em?1:0)-E.mv)*Math.min(1,dt*10);
 if(P.y<E.y-70&&E.y>=FL-1&&Math.random()<.06*dt*60)E.vy=-520;E.vy+=1300*dt}
function endBlade(){P.bt=0;P.sm=0;P.sw=0;P.sb=0;P.bdt=0;P.bcd=CD.bladeCd}
function toggleBlade(){if(over||!P||paused)return;if(P.k!==0||P.off.blade>0||P.dl4w>0||P.dl4h>0)return;if(P.bt||P.sm>0){endBlade()}else if(P.bcd>0){return}else{P.fc=0;P.bt=1;P.bdt=CD.blade;P.sm=SMD;P.sw=0;const n=Math.round(26*QD[Q].pm);for(let i=0;i<n;i++)parts.push({k:'in',a:Math.random()*6.283,r:40+Math.random()*70,l:.5,m:.5,c:Math.random()<.5?'#ff2a10':'#111',o:P});window.SFX?.swing?.(1)}}
function abil(dt){if(!P||over)return;
 if(P.bt){P.bdt-=dt;if(P.bdt<=0)endBlade()}else if(P.bcd>0)P.bcd=Math.max(0,P.bcd-dt);
 if(P.fcd>0){P.fcd-=dt;if(P.fcd<=0){P.fcd=0;P.fcnt=CD.fireN}}}
function fdmg(r){const k=Math.max(0,Math.min(1,(r-11)/(P.cap-11))),a=P.k===1?DMG.coFb:DMG.dlFb;return Math.round(a[0]+(a[1]-a[0])*k)}
function fighterTick(dt){abil(dt);chosen(dt);
 if(P.sm>0){P.sm-=dt;const t=1-P.sm/SMD;if(!P.sw&&t>=.55){P.sw=1;P.ring=.5;shake=Math.max(shake,12);spark(P.hx+P.face*40,P.hy,28,'#ff2a10');spark(P.hx+P.face*40,P.hy,14,'#111')}if(P.sm<=0){P.sm=0;P.sw=0;P.sb=1}}else if(P.sb>0)P.sb=Math.max(0,P.sb-dt*3.2)
 const w=!over&&(btn.fi||K.l);
 if(w&&!P.wf&&(P.k===0||P.k===1)&&!(P.off.fire>0)&&!(P.dl4w>0||P.dl4h>0)&&P.th<=0&&P.sm<=0&&!(P.lt>0)&&!(P.stun>0)&&!P.br&&!P.lz&&(P.k!==1||P.py>.6)&&P.fcnt>0){P.fc=0;P.th=.3;P.thf=0;P.tr=24;P.two=!(P.bt||P.g>.3);if(--P.fcnt<=0)P.fcd=CD.fireCd}
 P.wf=w;
 if(P.th>0){P.th-=dt;if(!P.thf&&P.th<=.17){P.thf=1;const b=bpos(P),co=P.k===1;fbs.push({x:b[0],y:b[1],vx:P.face*(640-P.tr*3.2),r:P.tr,d:P.face,l:2.2,dm:fdmg(P.tr),vis:co?Math.round(3+P.tr*.35):Math.round(4+P.tr*.5),kt:co?'stag':P.tr<20?'push':P.tr<36?'spin':'blast',t:E,k:P.k})}if(P.th<=0)P.thf=0}}
function world(dt){
 for(let i=wv.length-1;i>=0;i--){const w=wv[i],t=w.t;w.x+=w.d*720*dt;w.l-=dt;if(Math.random()<.5)spark(w.x,w.y+(Math.random()-.5)*60,1,'#ff2a10');const h=!over&&Math.abs(w.x-t.x)<34&&Math.abs(w.y-(t.y-55))<80;if(h){hurt(t,DMG.wave,w.d,'pop',null,8);fx.push({x:w.x,y:w.y,r:20,l:.3,m:.3})}if(h||w.l<=0||w.x<0||w.x>AW)wv.splice(i,1)}
 for(let i=fbs.length-1;i>=0;i--){const f=fbs[i],t=f.t;f.x+=f.vx*dt;f.l-=dt;
  if(QD[Q].pm>.4&&Math.random()<.75&&parts.length<(ULT.on?120:260)){
   parts.push({k:Math.random()<.45?'f':'s',x:f.x-f.d*f.r*.5,y:f.y+rnd(-f.r*.5,f.r*.5),vx:-f.d*rnd(40,120),vy:rnd(-55,55),r:f.r*.35,l:.28,m:.28,c:Math.random()<.5?'#ff8a1f':'#ffd23a'});
   if(Q>1&&Math.random()<.28)parts.push({k:'sm',x:f.x-f.d*f.r*.7,y:f.y,vx:-f.d*25,vy:-25,r:f.r*.45,gr:16,l:.36,m:.36,c:'rgba(32,18,22,.45)'});
  }
  const hit=!over&&Math.abs(f.x-t.x)<f.r+18&&Math.abs(f.y-(t.y-55))<f.r+58;
  if(hit||f.x<0||f.x>AW||f.l<=0){
   spark(f.x,f.y,16+f.r,'#ff8a1f');dust(f.x,f.y,6,'rgba(24,14,18,.58)');
   fx.push({x:f.x,y:f.y,r:f.r*1.25,l:.36,m:.36,c:'#ff7a1a'});
   if(Q>0&&parts.length<280)parts.push({k:'st',x:f.x,y:f.y,r:f.r*1.8+18,rot:Math.random()*3,l:.18,m:.18,c:'#ffb02a'});
   shake=Math.max(shake,f.r*.28);fbs.splice(i,1);if(hit){hurt(t,f.dm,f.d,f.kt,null,f.vis);if(f.k===1)t.burn=3}}}}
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
 ctx.font='900 '+(10*u)+'px Orbitron,Rajdhani,sans-serif';ctx.textAlign='center';ctx.textBaseline='top';ctx.strokeText('YOU',X,ay+11*u);ctx.fillStyle='#fff';ctx.fillText('YOU',X,ay+11*u);
 ctx.restore()}
function draw(){
 if(!STAT)buildStat();
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0b0710';ctx.fillRect(0,0,W,H);
 let z=AC.z+.3*Z,qx=AC.x+(CX-AC.x)*Z,qy=AC.y+(CY-AC.y)*Z;if(CAM.on){z=CAM.z;qx=CAM.x;qy=CAM.y}z*=1+IMP*.035;const cx=Math.max((AW/2)/z,Math.min(AW-(AW/2)/z,qx)),cy=Math.max((AH/2)/z,Math.min(AH-(AH/2)/z,qy)),k=SC*z,sx=(Math.random()-.5)*shake,sy=(Math.random()-.5)*shake;
 ctx.setTransform(k,0,0,k,OX+(AW/2)*SC-cx*k+sx*SC,OY+(AH/2)*SC-cy*k+sy*SC);
 ctx.save();ctx.beginPath();ctx.rect(-12,-12,AW+24,AH+24);ctx.clip();
 ctx.drawImage(STAT,-12,-12,AW+24,AH+24);arenaFx();shadow(E);shadow(P);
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
 ultDraw();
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
  else{hurt(E,d,P.face,'soft','#ff2a1a',2);if(E.slow<=0)txt.push({x:E.x,y:E.y-135,l:1,m:1,s:'SLOWED'});E.slow=1.2;fx.push({x:P.lx+P.ux*P.ll,y:P.ly+P.uy*P.ll,r:9,l:.22,m:.22})}}}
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
function aiInp(dt){
 const S=P,O=E,x0=FH(S.k,'ai',S,O,dt);if(x0)return x0;
 const a=S.ai||(S.ai={t:0,act:'move',jt:0}),dx=O.x-S.x,adx=Math.abs(dx),dir=dx>0?1:-1,b={hit:0,fi:0,lz:0,br:0,jmp:0};
 if(S.k===0&&(S.dl4w>0||S.dl4h>0))return{mx:0,b};
 if(S.uc>=100&&S.k!==2&&!(S.off&&S.off.ult>0)&&!ULT.req&&!ULT.on&&!over&&Math.random()<dt*1.2)ULT.req=[S,O];
 if(S.atk<=0&&!(S.lt>0)&&!(S.stun>0))S.face=dir;
 const bl=S.bt||S.sm>0;a.t-=dt;
 if(a.t<=0){const r=Math.random();a.t=.3+Math.random()*.5;a.act='move';
  const x=FH(S.k,'pick',S,O,a,adx,r,bl);if(x&&x!==true)return x;
  if(!x){
   if(S.k===0){
    if(!bl&&S.bcd<=0&&adx<340&&r<.6)toggleBlade();
    else if(adx>230&&S.fcnt>0&&S.fcd<=0&&r<.7){a.act='fire';a.t=.5+Math.random()*1.1}
    else if(adx<(bl?115:75))a.act='melee'}
   else{
    if(adx>130&&S.lzC<=0&&S.lzE>0&&r<.5){a.act='laser';a.t=.5+Math.random()*.9}
    else if(adx<200&&S.brC<=0&&S.brE>0&&r<.55){a.act='breath';a.t=.4+Math.random()*.6}
    else if(adx>200&&S.fcnt>0&&S.fcd<=0&&r<.5){a.act='fire';a.t=.25+Math.random()*.5}
    else if(adx<70)a.act='melee'}}}
 const reach=FH(S.k,'reach',S,bl)||(S.k===0?(bl?95:60):55);let mx=0;
 if(a.act==='melee'){b.hit=1;if(adx>reach)mx=dir}
 else if(a.act==='fire')b.fi=1;
 else if(a.act==='laser')b.lz=1;
 else if(a.act==='breath'){b.br=1;if(adx>150)mx=dir}
 else{if(adx>reach+30)mx=dir;else if(adx<reach*.5)mx=-dir*.6}
 if(a.jt>0)a.jt-=dt;
 else if(S.y>=FL-2&&(Math.random()<dt*.3||(O.y<FL-90&&Math.random()<dt*2))){b.jmp=1;a.jt=.5+Math.random()*.6}
 if(!over&&!ULT.on)FH(S.k,'aiTail',S,O,adx,dt);
 return{mx,b}}
function mkHKG(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(230,252,255,.95)');r.addColorStop(.35,'rgba(40,200,255,.65)');r.addColorStop(1,'rgba(0,120,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);HKG=c;mkRGL()}
function mkRGL(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,235,225,.95)');r.addColorStop(.35,'rgba(255,45,30,.65)');r.addColorStop(1,'rgba(190,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);RGL=c}
const ULT={on:false,req:null,s:null,o:null,type:0,t:0,pt:0,ph:'',dir:1,k:0,gl:0,bg:0,acc:0,n:0,fk:0,ek:0,g1:0,g2:0,g3:0,x0:0,D:0,Tw:0,sc:1,ck:4.2,pk:11,man:0,wk:0,raw:0};
const CAM={on:false,z:1,x:AW/2,y:AH/2,tz:1,tx:AW/2,ty:AH/2};
const ugo=ph=>{ULT.ph=ph;ULT.pt=0;ULT.acc=0},ucam=(z,x,y)=>{CAM.tz=z;CAM.tx=x;CAM.ty=y};
const camCx=(x,z)=>clp(x,(AW/2)/z,AW-(AW/2)/z);
function pls(x,a,b){return x>a&&x<b?Math.sin(Math.PI*(x-a)/(b-a)):0}
function reqUlt(){if(!run||over||paused||ULT.on||ULT.req||!P||P.ctl||P.k===2||P.k===24||(P.k>=5&&P.k<=8)||P.off.ult>0||!(P.uc>=100)||P.lt>0||P.stun>0||FH(P.k,'noUlt',P))return;ULT.req=[P,E]}
let _qSave=null;
function startUlt(S,O){
 const U=ULT;window.SFX?.ult?.();wr();
 AFL=.9;AFC=CHS[S.k]?.cc||'#ff2a10';U.on=true;U.s=S;U.o=O;U.type=S.k;U.t=0;U.dir=O.x>=S.x?1:-1;U.gl=0;U.bg=0;U.n=0;U.fk=0;U.ek=0;U.g1=U.g2=U.g3=0;U.sc=1;U.ck=4.2;U.pk=11;U.man=0;U.wk=0;
 S.uc=0;
 for(const f of[S,O]){if(f.bt||f.sm>0)f.bcd=CD.bladeCd;cancel(f);f.bt=0;f.sm=0;f.sw=0;f.sb=0;f.bdt=0;f.g=0;f.lt=0;f.rot=0;f.rv=0;f.kv=0;f.stun=0;f.slow=0;f.atk=0;f.land=0;f.dacc=0;f.vy=Math.max(0,f.vy);f.jit=0;f.dla=1}
 O.nof=0;S.face=U.dir;O.face=-U.dir;
 btn={};K={};jx=0;jy=0;const kn=$('#knob');if(kn)kn.style.transform='';document.querySelectorAll('.b.on').forEach(b=>b.classList.remove('on'));
 if(!CAM.on){CAM.on=true;CAM.z=AC.z+.3*Z;CAM.x=AC.x+(CX-AC.x)*Z;CAM.y=AC.y+(CY-AC.y)*Z}
 _qSave=Q;if(!FIGHTERS[S.k]?.keepQ&&Q>0){Q=Math.max(0,Q-1);setQualityClass(Q);BG=null;STAT=null;rs()}
 ucam(CAM.z,CAM.x,CAM.y);document.body.classList.add('ult');ugo('in');
 if(!SB&&!TR&&S===F1)qAdd?.('ults',1);
 FH(S.k,'ultStart',S,O)}
function endUlt(){const U=ULT;if(!U.on)return;FH(U.type,'ultEnd',U);U.on=false;document.body.classList.remove('ult');
 if(_qSave!=null){Q=_qSave;_qSave=null;setQualityClass(Q);BG=null;STAT=null;rs()}
 for(const f of[U.s,U.o]){if(!f)continue;f.stun=0;f.jit=0;f.slow=0;if(f.k===1)f.py=Math.min(f.py,1.6)}}
function resetUlt(){ULT.on=false;ULT.req=null;ULT.k=0;CAM.on=false;document.body.classList.remove('ult');if(_qSave!=null){Q=_qSave;_qSave=null;setQualityClass(Q)}wr();for(const k in FIGHTERS)FIGHTERS[k].ultReset?.()}
function ultUpd(dt){
 const U=ULT,S=U.s,O=U.o,d=U.dir;
 if(over){endUlt();return}
 U.raw=dt;dt*=U.sc;U.t+=dt;U.pt+=dt;shake*=Math.pow(.003,dt);updParts(dt);
 for(const f of[S,O]){
  if(f.y<FL&&!U.man){f.vy+=1300*dt;f.y=Math.min(FL,f.y+f.vy*dt);if(f.y>=FL){f.y=FL;f.vy=0}}
  f.ar+=((f.y<FL-4?1:0)-f.ar)*Math.min(1,dt*14);f.mv+=((f===S&&U.wk?1:0)-f.mv)*Math.min(1,dt*10);f.flash-=dt;f.ring-=dt}
 U.gl=Math.max(0,U.gl-dt*3);
 FH(U.type,'ultUpd',dt,S,O,d)}
function ultPose(S,o){const U=ULT,r=FH(U.type,'ultPose',S,o,U);if(r)return r;
 if(S===U.o&&S.stun>0){const w=Math.sin(T*19)*.18,s=Math.sin(T*26)*.05;return[.9+w,1.35-w,-.85-w,-1.1+w,.38+w*.35,-.36-w*.35,.44,.36,-.22+s]}
 return o}
function ultDraw(){const U=ULT;if(U.on)FH(U.type,'ultDraw',U);for(const f of WORLD_DRAWERS)f()}
function camUpd(dt){
 acUpd(dt);
 ULT.k+=((ULT.on?1:0)-ULT.k)*Math.min(1,dt*4);
 if(!CAM.on)return;
 let tz,tx,ty;if(ULT.on){tz=CAM.tz;tx=CAM.tx;ty=CAM.ty}else{tz=AC.z+.3*Z;tx=AC.x+(CX-AC.x)*Z;ty=AC.y+(CY-AC.y)*Z}
 const k=Math.min(1,dt*(ULT.on?ULT.ck:3.5));CAM.z+=(tz-CAM.z)*k;CAM.x+=(tx-CAM.x)*k;CAM.y+=(ty-CAM.y)*k;
 if(!ULT.on&&Math.abs(CAM.z-tz)<.01&&Math.abs(CAM.x-tx)<2&&Math.abs(CAM.y-ty)<2)CAM.on=false}
function ultVig(){if(ULT.k<.01)return;ctx.setTransform(1,0,0,1,0,0);
 const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(20,0,0,0)');g.addColorStop(1,`rgba(20,0,5,${.7*ULT.k})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function start(){
 if(SB)CMP=0;
 const rp=CL_POOL[(Math.random()*CL_POOL.length)|0];
 P=mk(AW*0.25,1);E=mk(AW*0.75,-1);F1=P;F2=E;P.k=SB?sbA:CH.id;E.k=SB?sbB:(CMP?CMPK[CMP]:(TR?2:(RT?(ratingOpp?.(PR?.mmr)??rp):rp)));P.ctl=SB&&sbC?1:0;E.ctl=1;
 parts=[];fbs=[];fx=[];txt=[];dmgs=[];over=false;TS=1;SL=0;Z=0;paused=false;STAT=null;$('#end').style.display='none';wv=[];wr();PT.x=null;
 for(const S of[P,E]){S.mhp=S.hp=BASE_HP[S.k];S.cap=S.k===1?20:46;
  Object.assign(S,{fcnt:CD.fireN,fcd:0,bdt:0,bcd:0,lzE:CD.laserT,lzC:0,brE:CD.breathT,brC:0,dacc:0,dk:0,pyo:S.k===1?1:0,py:S.k===1?1:0,uc:0,up:null,jit:0,off:{},offN:{},dcd:0,wcd:0,wt:0,wk:0,dcast:0,hka:1,usw:0,ths:0,skcd:0,skc:0,skk:0,elN:CD.elN,elcd:0,elg:0,elt:0,swm:null,combo:0,grd:100,gbrk:0,btk:0,_shCd:0,_bkCd:0,dla:1,nof:0});
  S.has4=SB?[0,1,3,26].includes(S.k):(S===P?!!hasUpg?.(S.k):(!TR&&[0,1,3,26].includes(S.k)));
  S.wait=0.5;FH(S.k,'start',S)}
 hv=[100,100];hg=[100,100];hk=['',''];setHUD?.();
 if(TR&&!SB){E.mhp=E.hp=25000;E.dummy=1;$('#nB').textContent='DUMMY'}
 hudTick?.(0);resetUlt()}
