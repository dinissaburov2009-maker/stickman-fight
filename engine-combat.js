/* js/engine-combat.js — управление, тик обновления, частицы, урон/физика, способности, мир */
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
 comboTick(dt*TS);bloodTick(dt*TS);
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
  if(!front){b.blk=0;txt.push({x:b.x,y:b.y-125,l:.7,m:.7,s:trC('BACK!')})}
  else if((b.btk||0)<=.18){
   txt.push({x:b.x,y:b.y-125,l:.8,m:.8,s:trC('PARRY!')});spark(b.x,b.y-55,14,'#ffd23a');
   const a=b===F1?F2:F1;if(a&&!over&&Math.abs(b.x-a.x)<210){a.stun=Math.max(a.stun,.55);a.atk=0;a.combo=0}
   b.flash=.06;fin();return}
  else{
   const gc=Math.min(45,Math.max(18,dmg*.55));b.grd=Math.max(0,(b.grd==null?100:b.grd)-gc);
   if(b.grd<=0){b.blk=0;b.gbrk=2.5;b.stun=Math.max(b.stun,.85);b.atk=0;dmg*=.6;v*=.6;txt.push({x:b.x,y:b.y-135,l:1.1,m:1.1,s:trC('GUARD BREAK!')});spark(b.x,b.y-55,20,'#ff4a3a');shake=Math.max(shake,12)}
   else{dmg*=.2;v*=.2;blocked=true}}}
 let cp=null;
 if(!blocked&&kt!=='soft'&&kt!=='ult'){b.combo=0;cp=comboPre(b,kt);dmg*=cp.s;v*=cp.s}
 if(CRIT&&b===E&&!over&&v>=7&&Math.random()<.2){crit=true;dmg*=2;v*=2;if(!kt||kt==='push'||kt==='stag')kt='spin'}
 const prevHp=b.hp;b.hp=Math.max(0,b.hp-dmg);const dealt=Math.max(0,prevHp-b.hp);
 if(dealt>0&&dmgs.length<60){const dn=Math.max(1,Math.round(dealt));dmgs.push({x:b.x+rnd(-18,18),y:b.y-88+rnd(-10,8),vx:rnd(-36,36),vy:-105-rnd(0,30),l:.75,m:.75,s:''+dn,c:crit?'#ffd23a':blocked?'#a0b8e0':dn>=60?'#ff4a3a':'#fff',big:crit||dn>=60})}
 if(kt!=='ult'&&!over&&dealt>0){const a=b===F1?F2:F1;if(a)a.uc=Math.min(100,(a.uc||0)+dealt*UC.deal*(50/(BASE_DMG[a.k]||50)))}const kill=b.hp<=0&&!over,soft=kt==='soft'||kt==='ult';
 b.flash=.12;shake=Math.max(shake,soft?1.5:blocked?2:v>10?11:5);spark(b.x,b.y-60,soft?2:v+(soft?2:6),col||(blocked?'#c8d0e0':(b.k===2?'#222':b.k===3?'#19c8ff':b.k>=5?CHS[b.k].cc:'#ff2a10')));
 if(blocked){txt.push({x:b.x,y:b.y-120,l:.7,m:.7,s:'BLOCK'});spark(b.x,b.y-50,8,'#a0b8e0')}
 if(kill&&(!kt||soft||kt==='push'||kt==='stag'))kt='spin';
 if(!blocked)knock(b,dir,v,kt);else b.kv=dir*40;
 if(!blocked&&dealt>0){bloodHit(b,dir,dealt,kt,kill);if(kt==='ult')ultHitFx(b,dealt);comboHit(b,a0,dir,kt,kill,cp)}
 if(!soft&&!blocked)fx.push({x:b.x,y:b.y-60,r:12,l:.25,m:.25});
 if(crit){slowmo(.95,.2,b);spark(b.x,b.y-60,30,'#ffd23a');txt.push({x:b.x,y:b.y-135,l:1.2,m:1.2,s:trC('CRITICAL!')})}else if(kill)slowmo(1.2,.25,b);
 if(kill){killFx(b,dir);over=true;try{rewardMatch?.(b===F2)}catch(_){}$('#endT').textContent=SB?CHS[(b===F1?F2:F1).k].short+' WINS':(b===F2?'VICTORY':'DEFEATED');setTimeout(()=>{if(over)$('#end').style.display='flex'},1300)}fin()}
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
