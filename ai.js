/* js/ai.js — ввод ИИ (aiInp) */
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
 return aiReact({mx,b},S,O,a,reach,dt)}

/* ===== Реакции ИИ: защита, парри, уклонения, наказание промаха, комбо. Уровень задаёт aiLvl() ===== */
function aiLvl(){
 const adj=(AIDIFF-1)*.08;
 if(TR)return 0;
 if(SB)return clp(.6+adj,.2,1);
 if(CMP)return clp(.22+CMP*.05+adj,.15,1);
 if(RT)return clp(.3+((PR&&PR.mmr)||200)/1800+adj,.2,1);
 return[.3,.55,.8,1][AIDIFF]}

function aiReact(q,S,O,a,reach,dt){
 if(over||ULT.on||S.dummy||S.lt>0||S.stun>0)return q;
 const b=q.b,lvl=aiLvl(),now=T,dx=O.x-S.x,adx=Math.abs(dx),dir=dx>0?1:-1;
 const r=a.rc||(a.rc={dec:null,decAt:0,decUntil:0,lastAtk:0,lastThr:-9,jd:false,pun:false,cmb:false,was:false});
 const idle=S.atk<=0&&!S.lz&&!S.br&&S.th<=0&&S.fc<=0&&S.sm<=0&&!(S.dl4w>0||S.dl4h>0||S.tkBound>0||S.hkPanel>0||S.scTk>0||S.sc3t>0||S.sc4t>0);
 const rt=.34-.26*lvl;                                              // время реакции: слабый ИИ не успевает на быстрые удары
 /* угроза: вражеский удар, который ещё не нанёс урон */
 let thr=null;
 if(O.atk>0&&O.dur&&O.face===-dir){
  const pr=1-O.atk/O.dur,D=O.atkt==='D',pend=!(O.done&&(!D||O.done2));
  const rg=O.atkt==='L'?250:O.atkt==='U'?210:D?190:(O.bk?170:140);
  if(pend&&adx<rg)thr={tHit:((D?(O.done?.74:.36):.46)-pr)*O.dur,type:O.atkt}}
 const fresh=O.atk>0&&(r.lastAtk<=0||O.atk>r.lastAtk+.001);r.lastAtk=O.atk;
 if(thr)r.lastThr=now;
 if(fresh&&thr){
  const x=Math.random(),gOK=(S.grd==null?100:S.grd)>28&&!(S.gbrk>0),pb=(.22+.6*lvl)*(gOK?1:.25),pp=lvl>.3?(.15+.6*lvl):0,pd=.08+.25*lvl;
  if(x<pb)r.dec=Math.random()<pp?'parry':'block';
  else if(x<pb+pd)r.dec=thr.type==='D'?'jump':(Math.random()<.5?'back':'jump');
  else r.dec=null;
  r.decAt=now+rt*(.7+Math.random()*.6);r.decUntil=now+O.atk+.15;r.jd=false;
  r.pun=Math.random()<lvl*.85}                                       // решение «наказать после атаки»
 /* снаряд летит в нас */
 for(const f of fbs){if(f.t!==S||f._ai)continue;const fd=(S.x-f.x)*f.d;
  if(fd>0&&fd<400){f._ai=1;const x=Math.random();
   if(x<.2+.55*lvl){r.dec='block';r.decAt=now+rt;r.decUntil=now+fd/(Math.abs(f.vx)||600)+.25}
   else if(x<.45+.5*lvl){r.dec='jump';r.decAt=now+rt;r.decUntil=now+.4;r.jd=false}}}
 /* 1) защита */
 let blk=false;
 if(idle&&r.dec&&now>=r.decAt&&now<r.decUntil){
  if(r.dec==='block')blk=true;
  else if(r.dec==='parry')blk=!!(thr&&thr.tHit<=.12)||(!thr&&now-r.lastThr<.1);   // блок прямо перед ударом → окно парри
  else if(r.dec==='back'){q.mx=-dir;b.hit=0}
  else if(r.dec==='jump'&&!r.jd&&S.y>=FL-2){b.jmp=1;r.jd=true;q.mx=-dir*.7}}
 if((S.grd==null?100:S.grd)<14)blk=false;
 /* 2) комбо по оглушённой/подброшенной цели, наказание промаха, антивоздух */
 const oAir=O.lt>0&&O.y<FL-24&&O.hp>0,oStun=O.stun>.06&&!(O.lt>0)&&O.hp>0,stunned=oAir||oStun;
 if(stunned&&!r.was)r.cmb=Math.random()<(.25+.7*lvl);r.was=stunned;
 let hd=null;
 if(idle&&stunned&&r.cmb&&adx<reach+115){b.hit=1;hd=oAir?'U':(Math.random()<.22*lvl?'R':'N');q.mx=adx>(oAir?reach+55:reach)?dir:0;blk=false;r.dec=null}
 else if(idle&&r.pun&&O.atk>0&&O.done&&!stunned&&adx<reach+45&&O.stun<=0){b.hit=1;hd=Math.random()<.3*lvl?'U':'N';q.mx=adx>reach?dir:0;blk=false;r.dec=null}
 else if(idle&&O.y<FL-70&&O.lt<=0&&O.vy>0&&adx<reach+80&&Math.random()<dt*6*lvl){b.hit=1;hd='U'}
 /* 3) не бить в пустоту: бьём только в зоне досягаемости */
 if(b.hit&&idle&&!hd&&adx>reach+38){
  if(adx<reach+130&&lvl>.35&&Math.random()<.5*lvl)hd='L';           // выпад как сближение
  else{b.hit=0;q.mx=dir}}
 else if(b.hit&&idle&&!hd)hd=O.blk?(Math.random()<.55?'R':'N'):'N';   // против блока — тяжёлый удар, ломает гард
 if(hd)b.hitDir=hd;
 if(blk){b.blk=1;b.hit=0;b.fi=0;b.lz=0;b.br=0;q.mx=0}
 return q}
