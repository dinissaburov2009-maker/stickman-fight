/* js/engine-combo.js — комбо, подкидывание и жонглирование.
   Вызывается из hurt() (engine-combat.js) и upd(). Состояние хранится на бойце:
   jc — ударов в серии, jt — таймер серии, ja — ударов в воздухе, jImm — иммунитет к подкидке. */
const MEL={push:1,stag:1,pop:1,spin:1,skid:1,sweep:1};

/* до вычитания HP: множитель урона серии + снимок состояния цели (до knock) */
function comboPre(b,kt){
 const mel=!!MEL[kt]&&b.hp>0,jc=b.jc||0,down=b.lt>0&&b.y>=FL-4,air=b.lt>0&&b.y<FL-8;
 let s=1;if(mel){if(jc>0)s*=Math.max(.4,1-.11*jc);if(down)s*=.35}
 return{s,mel,jc,down,air}}

/* после knock(): счёт серии, подброс, жонглирование, счётчик «N HITS» */
function comboHit(b,a,dir,kt,kill,cp){
 if(!cp||!cp.mel||kill||b.hp<=0)return;
 const cc=b.jc=cp.jc+1;b.jt=1;
 if(a)a.uc=Math.min(100,(a.uc||0)+cc*.8);
 if(kt==='push'&&!cp.air&&!cp.down)b.stun=Math.max(b.stun,.2);      // лёгкий удар даёт короткий стан → серии связываются
 const launcher=a&&!cp.down&&kt!=='sweep'&&(a.c3||a.atkt==='U');
 if(cp.air&&!(b.jImm>0)){                                           // жонглирование: каждый удар подкидывает снова
  b.ja=(b.ja||0)+1;
  if(b.ja>=5){                                                      // 5-й удар — добивание вниз
   b.vy=980;b.kv=dir*70;b.rv=dir*9;b.jImm=1.2;
   shake=Math.max(shake,18);HS=Math.max(HS,.14);AFL=Math.max(AFL,.35);AFC='#ffffff';
   txt.push({x:b.x,y:b.y-150,l:1,m:1,s:'SLAM!'});fx.push({x:b.x,y:b.y-60,r:30,l:.35,m:.35,c:'#ffffff'})}
  else{b.vy=-(340-45*b.ja);b.kv=dir*(130+22*b.ja);b.rv=dir*(5+b.ja);
   spark(b.x,b.y-50,8,'#ffd23a');fx.push({x:b.x,y:b.y-55,r:20,l:.25,m:.25,c:'#ffd23a'})}}
 else if(!cp.down&&!(b.jImm>0)&&(launcher||cc>=6)){                 // подкидка: финишер серии / апперкот / 6-й удар
  launch(b,dir,150,520,3.4,.32);b.ja=0;if(cc>=6)b.jImm=.9;
  HS=Math.max(HS,.11);shake=Math.max(shake,13);
  spark(b.x,b.y-30,16,'#7ad1ff');fx.push({x:b.x,y:b.y-30,r:26,l:.3,m:.3,c:'#7ad1ff'})}
 if(cc>=2){
  for(let i=txt.length-1;i>=0;i--)if(txt[i].cmb)txt.splice(i,1);
  txt.push({x:b.x,y:b.y-178,l:1.25,m:1.25,s:cc+' HITS',cmb:1});
  if(cc>=3)shake=Math.max(shake,8+cc)}}

/* каждый кадр: затухание серии и иммунитета */
function comboTick(dt){
 for(const S of[F1,F2]){if(!S)continue;
  if(S.jt>0){S.jt-=dt*((S.stun>0||S.lt>0)?1:3);if(S.jt<=0)S.jc=0}
  if(S.jImm>0)S.jImm=Math.max(0,S.jImm-dt);
  if(S.ja&&!(S.lt>0)&&!(S.stun>0))S.ja=0}}
