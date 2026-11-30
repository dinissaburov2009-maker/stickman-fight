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
 return{mx,b}}
