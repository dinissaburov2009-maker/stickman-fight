/* js/engine-ult.js — ультимейты, камера, start() */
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
 FH(S.k,'ultStart',S,O);ultIntroFx(S,O)}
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
 const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(20,0,0,0)');g.addColorStop(1,`rgba(20,0,5,${.7*ULT.k})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ultOverlay()}
function start(){
 if(SB)CMP=0;
 const rp=CL_POOL[(Math.random()*CL_POOL.length)|0];
 P=mk(AW*0.25,1);E=mk(AW*0.75,-1);F1=P;F2=E;P.k=SB?sbA:CH.id;E.k=SB?sbB:(CMP?CMPK[CMP]:(TR?2:(RT?(ratingOpp?.(PR?.mmr)??rp):rp)));P.ctl=SB&&sbC?1:0;E.ctl=1;
 parts=[];fbs=[];fx=[];txt=[];dmgs=[];bloodReset();over=false;TS=1;SL=0;Z=0;paused=false;STAT=null;$('#end').style.display='none';wv=[];wr();PT.x=null;
 for(const S of[P,E]){S.mhp=S.hp=BASE_HP[S.k];S.cap=S.k===1?20:46;
  Object.assign(S,{fcnt:CD.fireN,fcd:0,bdt:0,bcd:0,lzE:CD.laserT,lzC:0,brE:CD.breathT,brC:0,dacc:0,dk:0,pyo:S.k===1?1:0,py:S.k===1?1:0,uc:0,up:null,jit:0,off:{},offN:{},dcd:0,wcd:0,wt:0,wk:0,dcast:0,hka:1,usw:0,ths:0,skcd:0,skc:0,skk:0,elN:CD.elN,elcd:0,elg:0,elt:0,swm:null,combo:0,grd:100,gbrk:0,btk:0,_shCd:0,_bkCd:0,dla:1,nof:0});
  S.has4=SB?[0,1,3,26].includes(S.k):(S===P?!!hasUpg?.(S.k):(!TR&&[0,1,3,26].includes(S.k)));
  S.wait=0.5;FH(S.k,'start',S)}
 hv=[100,100];hg=[100,100];hk=['',''];setHUD?.();
 if(TR&&!SB){E.mhp=E.hp=25000;E.dummy=1;$('#nB').textContent='DUMMY'}
 hudTick?.(0);resetUlt()}
