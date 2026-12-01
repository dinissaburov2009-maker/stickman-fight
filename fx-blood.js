/* js/fx-blood.js — кровь: брызги, росчерки, дымка, пятна на полу, кровотечение.
   Включается флагом BLOOD (Настройки). Вызовы: hurt() → bloodHit/bloodDeath, upd() → bloodTick,
   draw() → drawBloodDecals (под бойцами) и drawBloodTop (поверх), start() → bloodReset. */
const BL=[],DEC=[],MIST=[],BS=[];
const BCOL=['#c1121f','#9d0208','#e5383b','#6a040f'];
const bcol=()=>BCOL[(Math.random()*4)|0];

function bloodReset(){BL.length=DEC.length=MIST.length=BS.length=0}

function bloodHit(b,dir,dmg,kt,kill){
 if(!BLOOD||kt==='soft')return;
 const heavy=Math.min(1,dmg/70),d=dir||-(b.face||1),x=b.x,y=b.y-62,pm=QD[Q].pm;
 let n=Math.round((5+dmg*.22+(kill?28:0))*pm*(kt==='blast'?.6:1));n=Math.min(n,kill?64:30);
 for(let i=0;i<n&&BL.length<320;i++){
  const a=(d>0?0:Math.PI)+rnd(-.8,.8)+(d>0?-.25:.25),sp=rnd(120,520)*(.6+heavy*.8);
  BL.push({x:x+rnd(-6,6),y:y+rnd(-10,10),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-rnd(40,230),r:rnd(1.3,3.7)*(.8+heavy*.5),l:rnd(.9,1.6),c:bcol()})}
 if(Q>0&&MIST.length<24)MIST.push({x,y,vx:d*rnd(20,60),vy:-rnd(10,40),r:rnd(10,18)*(.8+heavy),l:.35,m:.35});
 if(BS.length<10)BS.push({x,y,d,len:26+heavy*54,l:.24,m:.24,a:rnd(-.5,.3)})}

function bloodDeath(b,dir){
 if(!BLOOD)return;const d=dir||1,x=b.x,y=b.y-60;
 for(let i=0;i<46&&BL.length<340;i++){const a=-Math.PI/2+rnd(-1.15,1.15)+d*.25,sp=rnd(260,820);
  BL.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:rnd(1.6,4.4),l:rnd(1.1,1.9),c:bcol()})}
 const cap=F1;setTimeout(()=>{if(F1!==cap)return;for(let i=0;i<7;i++)DEC.push({x:b.x+rnd(-55,55),y:FL+rnd(0,12),rx:rnd(16,40),ry:rnd(5,11),a:.85})},750)}

function bloodTick(dt){
 if(BLOOD)for(const S of[F1,F2]){                                    // кровоточит при HP < 35%
  if(!S||S.dummy||!(S.mhp>0)||S.hp<=0)continue;const lim=S.mhp*.35;if(S.hp>=lim)continue;
  if(Math.random()<dt*(1+7*(1-S.hp/lim))&&BL.length<320)BL.push({x:S.x+rnd(-9,9),y:S.y-rnd(40,92),vx:rnd(-35,35),vy:rnd(-70,-10),r:rnd(1.3,2.5),l:rnd(.7,1.1),c:bcol()})}
 for(let i=BL.length-1;i>=0;i--){const p=BL[i];p.l-=dt;p.vy+=1500*dt;p.vx*=Math.pow(.55,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(p.y>=FL){if(DEC.length<150&&Math.random()<.6){const w=p.r*rnd(1.8,4);DEC.push({x:p.x,y:FL+rnd(0,10),rx:w,ry:w*.32,a:.8})}BL[i]=BL[BL.length-1];BL.pop();continue}
  if(p.l<=0||p.x<-20||p.x>AW+20){BL[i]=BL[BL.length-1];BL.pop()}}
 for(let i=DEC.length-1;i>=0;i--){DEC[i].a-=dt*.02;if(DEC[i].a<=0){DEC[i]=DEC[DEC.length-1];DEC.pop()}}
 for(let i=MIST.length-1;i>=0;i--){const m=MIST[i];m.l-=dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.r+=34*dt;if(m.l<=0){MIST[i]=MIST[MIST.length-1];MIST.pop()}}
 for(let i=BS.length-1;i>=0;i--){BS[i].l-=dt;if(BS[i].l<=0){BS[i]=BS[BS.length-1];BS.pop()}}}

/* пятна/лужи — рисуются сразу после фона арены, под бойцами */
function drawBloodDecals(){
 if(!BLOOD||!DEC.length)return;
 ctx.save();
 for(const d of DEC){const a=Math.min(1,d.a);
  ctx.globalAlpha=a*.85;ctx.fillStyle='#5c0610';ctx.beginPath();ctx.ellipse(d.x,d.y,d.rx,d.ry,0,0,6.283);ctx.fill();
  ctx.globalAlpha=a*.45;ctx.fillStyle='#b3101c';ctx.beginPath();ctx.ellipse(d.x-d.rx*.15,d.y-d.ry*.2,d.rx*.55,d.ry*.5,0,0,6.283);ctx.fill()}
 ctx.restore()}

/* капли, дымка, росчерки — поверх бойцов */
function drawBloodTop(){
 if(!BLOOD)return;
 ctx.save();
 for(const m of MIST){const q=m.l/m.m;ctx.globalAlpha=q*.32;ctx.fillStyle='#8b0a14';ctx.beginPath();ctx.arc(m.x,m.y,m.r,0,6.283);ctx.fill()}
 for(const s of BS){const q=s.l/s.m,L=s.len*(1.2-q*.5);ctx.save();ctx.translate(s.x,s.y);ctx.scale(s.d,1);ctx.rotate(s.a);ctx.globalAlpha=q*.9;ctx.fillStyle='#b3101c';
  ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(L*.5,-L*.28,L,-L*.04);ctx.quadraticCurveTo(L*.5,-L*.08,0,0);ctx.fill();ctx.restore()}
 ctx.lineCap='round';
 for(const p of BL){ctx.globalAlpha=Math.min(1,p.l*2.2);ctx.strokeStyle=p.c;ctx.lineWidth=p.r*2;ctx.beginPath();ctx.moveTo(p.x-p.vx*.016,p.y-p.vy*.016);ctx.lineTo(p.x,p.y);ctx.stroke()}
 ctx.restore()}
