/* js/ui-battle.js — джойстик, кнопки, клавиатура, HUD, пауза, редактор раскладки */
let hv=[100,100],hg=[100,100],hk=['',''],selCh=0,SELK=0;
const FSV='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
document.querySelectorAll('.fs').forEach(b=>{b.innerHTML=FSV;b.onclick=fs});
function fs(){const d=document,e=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{const p=(e.requestFullscreen||e.webkitRequestFullscreen).call(e);const lk=()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(_){}};p&&p.then?p.then(lk).catch(()=>{}):lk()}}catch(_){}}

const ico=id=>`<svg class="ic"><use href="#${id}" width="100%" height="100%"/></svg>`;
[['bFire','ic-fire','FIREBALL'],['bBlade','ic-blade','BLADE'],['bHit','ic-fist','HIT'],['bBreath','ic-breath','BREATH'],['bLaser','ic-laser','LASER'],['bJump','ic-jump','JUMP'],['bBlock','ic-block','BLOCK'],['bDis','ic-dis','DISABLE'],['bWpn','ic-wpn','WEAPON'],['bSpk','ic-spike','SPIKES'],['bEl','ic-elec','ELECTRO'],['bPig','ic-pig','PIG'],['bWth','ic-wth','DASH'],['bT1','ic-slam','SLAM'],['bT2','ic-shld','SHIELD'],['bSc1','ic-heal','HEAL'],['bSc2','ic-tk','TELE'],['bSc3','ic-tphit','SMASH'],['bDl4','ic-dl4','GROUND'],['bSc4','ic-sc4','EYES'],['bCo4','ic-co4','LIGHTNING'],['bHk4','ic-hk4','PANEL']].forEach(a=>{const e=$('#'+a[0]);if(e)e.innerHTML=ico(a[1])+'<i>'+a[2]+'</i>'});
for(const id of['bA1','bA2','bA3','bA4']){const e=$('#'+id);if(e)e.innerHTML='<svg class="ic" style="color:#ffb02a"><use href="#ic-sabl" width="100%" height="100%"/></svg>'}
$('#bPause').innerHTML=ico('ic-pause');
$('#setBtn').innerHTML=ico('ic-gear')+'SETTINGS';
$('#shopBtn').innerHTML=ico('ic-coin')+'SHOP';

const joy=$('#joy'),knob=$('#knob');let jid=null;
joy.insertAdjacentHTML('afterbegin','<svg class="jbg"><use href="#joybg" width="100%" height="100%"/></svg>');
knob.innerHTML='<svg><use href="#joyknob" width="100%" height="100%"/></svg>';
joy.onpointerdown=e=>{jid=e.pointerId;joy.setPointerCapture(jid);jm(e)};
joy.onpointermove=e=>{if(e.pointerId===jid)jm(e)};
joy.onpointerup=joy.onpointercancel=()=>{jid=null;jx=0;jy=0;knob.style.transform=''};
function jm(e){const r=joy.getBoundingClientRect(),R=r.width/2,s=getL('joy').s;let dx=e.clientX-r.left-R,dy=e.clientY-r.top-R;const d=Math.hypot(dx,dy),m=R*.6;if(d>m){dx*=m/d;dy*=m/d}knob.style.transform=`translate(${dx/s}px,${dy/s}px)`;jx=dx/m;jy=dy/m}

function bind(id,k,onDown){const el=$(id);if(!el)return;el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);btn[k]=1;el.classList.add('on');onDown&&onDown()};el.onpointerup=el.onpointercancel=()=>{btn[k]=0;el.classList.remove('on')}}
(()=>{const el=$('#bHit');let sx=0,sy=0,sw=0,ht=0;
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;sw=0;el.classList.add('on');ht=setTimeout(()=>{if(!sw){btn.hit=1;btn.hitDir='N'}},180)};
 el.onpointermove=e=>{if(sw)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.hypot(dx,dy)>=18){sw=1;clearTimeout(ht);btn.hit=0;hitQ={dir:Math.abs(dx)>Math.abs(dy)?(dx<0?'L':'R'):(dy<0?'U':'D'),exp:performance.now()+240}}};
 el.onpointerup=el.onpointercancel=e=>{clearTimeout(ht);btn.hit=0;el.classList.remove('on');if(!sw&&e.type==='pointerup')hitQ={dir:'N',exp:performance.now()+240}}})();

bind('#bFire','fi');bind('#bBlade','bl',toggleBlade);bind('#bBreath','br');bind('#bLaser','lz');
bind('#bJump','jmp');bind('#bBlock','blk');bind('#bUlt','ult',reqUlt);
bind('#bSpk','sp',()=>{if(P&&!P.ctl)FH(0,'cast',P,E,3)});
bind('#bDl4','dl4',()=>{if(P&&!P.ctl)FH(0,'cast',P,E,4)});
bind('#bCo4','co4',()=>{if(P&&!P.ctl)FH(1,'cast',P,E,4)});
bind('#bDis','ds',()=>{if(P&&!P.ctl)FH(3,'cast',P,E,1)});
bind('#bWpn','wp',()=>{if(P&&!P.ctl)FH(3,'cast',P,E,2)});
bind('#bEl','ez',()=>{if(P&&!P.ctl)FH(3,'cast',P,E,3)});
bind('#bHk4','hk4',()=>{if(P&&!P.ctl)FH(3,'cast',P,E,4)});
bind('#bPig','pig',()=>{if(P&&!P.ctl)FH(4,'cast',P,E,1)});
bind('#bWth','wth',()=>{if(P&&!P.ctl)FH(24,'cast',P,E,1)});
bind('#bT1','t1',()=>{if(P&&!P.ctl)FH(25,'cast',P,E,1)});
bind('#bT2','t2',()=>{if(P&&!P.ctl)FH(25,'cast',P,E,2)});
bind('#bSc1','sc1',()=>{if(P&&!P.ctl)FH(26,'cast',P,E,1)});
bind('#bSc2','sc2',()=>{if(P&&!P.ctl)FH(26,'cast',P,E,2)});
bind('#bSc3','sc3',()=>{if(P&&!P.ctl)FH(26,'cast',P,E,3)});
bind('#bSc4','sc4',()=>{if(P&&!P.ctl)FH(26,'cast',P,E,4)});
for(const sl of[1,2,3])bind('#bA'+sl,'ab'+sl,()=>{if(P&&!P.ctl&&((P.k>=5&&P.k<=23)||P.k>=27)&&!over&&!paused&&!ULT.on&&!(P.off&&P.off['ab'+sl]>0)&&!(P['cb'+sl]>0))FH(P.k,'cast',P,E,sl)});
addEventListener('contextmenu',e=>e.preventDefault());

addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(k==='a'||k==='arrowleft')K.a=1;if(k==='d'||k==='arrowright')K.d=1;
 if(k==='w'||k===' '||k==='arrowup')K.w=1;if(k==='s')K.s=1;
 if(k==='j')K.j=1;if(k==='u')K.u=1;if(k==='i')K.i=1;if(k==='l')K.l=1;if(k==='f')K.f=1;if(k==='v')K.v=1;
 if(e.repeat)return;
 if(k==='p'||k==='escape')setPause(!paused);
 if(!P||P.ctl)return;
 {const sd={h:'U',b:'D',n:'R',g:'L'}[k];if(sd&&run&&!paused&&!over)hitQ={dir:sd,exp:performance.now()+240}}   // H апперкот, B подсечка, N тяжёлый, G выпад
 if(k==='o')reqUlt();
 if(k==='k'){if(P.k===0)toggleBlade();else if(P.k===26)FH(26,'cast',P,E,1)}
 if(k==='e'){if(P.k===3)FH(3,'cast',P,E,1);else if(P.k===25)FH(25,'cast',P,E,2);else if(P.k===26)FH(26,'cast',P,E,2)}
 if(k==='r'){if(P.k===3)FH(3,'cast',P,E,2);else if(P.k===26)FH(26,'cast',P,E,1)}
 if(k==='q'){if(P.k===0)FH(0,'cast',P,E,3);else if(P.k===3)FH(3,'cast',P,E,3);else if(P.k===24)FH(24,'cast',P,E,1);else if(P.k===25)FH(25,'cast',P,E,1);else if(P.k===26)FH(26,'cast',P,E,3)}
 if(k==='u'){if(P.k===4)FH(4,'cast',P,E,1);else if(P.k===24)FH(24,'cast',P,E,1);else if(P.k===25)FH(25,'cast',P,E,1);else if(P.k===26)FH(26,'cast',P,E,2)}
 if(k==='i'){if(P.k===25)FH(25,'cast',P,E,2);else if(P.k===26)FH(26,'cast',P,E,3)}
 if(k==='f'||k==='v'){if(P.k===0||P.k===1||P.k===3||P.k===26)FH(P.k,'cast',P,E,4)}
 if((k==='1'||k==='2'||k==='3')&&((P.k>=5&&P.k<=23)||P.k>=27))FH(P.k,'cast',P,E,+k);
});
addEventListener('keyup',e=>{
 const k=e.key.toLowerCase();
 if(k==='a'||k==='arrowleft')K.a=0;if(k==='d'||k==='arrowright')K.d=0;
 if(k==='w'||k===' '||k==='arrowup')K.w=0;if(k==='s')K.s=0;
 if(k==='j')K.j=0;if(k==='u')K.u=0;if(k==='i')K.i=0;if(k==='l')K.l=0;if(k==='f')K.f=0;if(k==='v')K.v=0;
});
addEventListener('blur',()=>{btn={};K={};jid=null;knob.style.transform=''});

/* ===== HUD, Cooldowns, Ultimate UI, Pause ===== */
function setHUD(){
 for(const[ic,nm,S]of[['#icoA','#pn',F1],['#icoB','#nB',F2]]){
  const c=CHS[S.k];
  $(ic).innerHTML='<svg viewBox="0 0 48 48"><use href="#'+HDS[S.k]+'" width="100%" height="100%"/></svg>';
  $(ic).style.setProperty('--ic',c.cc);$(nm).textContent=c.short;
 }
}
function hue(p){return p>=70?125:p>=60?45+(p-60)*8:p>=35?45:p>=25?(p-25)*4.5:0}
function hudTick(dt){
 const S=[F1,F2];
 for(let i=0;i<2;i++){
  const s=S[i];if(!s||!s.mhp)continue;const n=i+1,tg=Math.max(0,s.hp/s.mhp*100);
  let d=hv[i];d+=(tg-d)*Math.min(1,dt*7);if(Math.abs(tg-d)<.05)d=tg;hv[i]=d;
  let g=hg[i];g=g<d?d:g+(d-g)*Math.min(1,dt*1.6);if(g-d<.05)g=d;hg[i]=g;
  const hp=s.hp<=0&&d<=0?0:Math.max(1,Math.round(d/100*s.mhp)),k=d.toFixed(1)+'|'+g.toFixed(1)+'|'+hp;
  if(hk[i]===k)continue;hk[i]=k;const h=Math.round(hue(d)),f=$('#hp'+n);
  f.style.transform='scaleX('+d/100+')';f.style.background=`linear-gradient(hsl(${h},95%,62%),hsl(${h},88%,38%))`;
  $('#hg'+n).style.transform='scaleX('+g/100+')';$('#ht'+n).textContent=hp+' / '+s.mhp;
 }
}
function cdInit(){
 for(const id of['bFire','bBlade','bBreath','bLaser','bDis','bWpn','bSpk','bEl','bDl4','bSc4','bCo4','bHk4','bPig','bWth','bT1','bT2','bSc1','bSc2','bSc3','bA1','bA2','bA3','bBlock']){
  const el=$('#'+id);if(el&&!el.querySelector('.cd')){el.insertAdjacentHTML('beforeend','<em class="cd"></em><strong class="bdg"></strong>');el._k=null}
 }
}
function cdSet(id,fr,lab,bdg){
 const el=$('#'+id);if(!el)return;bdg=String(bdg);
 const k=Math.round(fr*180)+'|'+lab+'|'+bdg;if(el._k===k)return;el._k=k;
 const c=el.querySelector('.cd'),b=el.querySelector('.bdg');if(!c)return;
 c.style.background=fr>0?`conic-gradient(rgba(6,0,10,.74) ${fr*360}deg,rgba(6,0,10,0) 0)`:'none';c.textContent=lab;
 if(b){b.textContent=bdg;b.style.display=bdg===''?'none':'grid'}
 el.classList.toggle('cdn',fr>0);
}
function ultUI(){
 const el=$('#bUlt');if(!el||!F1)return;
 const v=clp(Math.floor(F1.uc||0),0,100),dis=!!(F1.off&&F1.off.ult>0),rdy=v>=100&&!dis,k=v+'|'+(ULT.on?1:0)+(dis?'d':'');
 if(el._k===k)return;el._k=k;
 const r=el.querySelector('.ur'),i=el.querySelector('i');if(!r||!i)return;
 r.style.background=`conic-gradient(${rdy?'#fff':'#ffd23a'} ${v*3.6}deg,rgba(255,255,255,.16) 0)`;
 i.textContent=dis?'OFF':rdy?'READY':v+'%';
 el.classList.toggle('rdy',rdy);el.classList.toggle('nr',!rdy);
}

const pz=$('#pause');
function setPause(v){
 if(!run||over)return;paused=v;pz.style.display=v?'flex':'none';
 if(v){btn={};K={};hitQ=null;jx=0;jy=0;jid=null;knob.style.transform='';document.querySelectorAll('.b.on').forEach(b=>b.classList.remove('on'));if(P)P.fc=0}
}
$('#bPause').onpointerdown=e=>{e.stopPropagation();setPause(true)};
$('#resume').onclick=()=>setPause(false);
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});

/* ===== Layout Editor ===== */
const LYS=[['joy','Joystick'],['bHit','Hit'],['bJump','Jump'],['bBlock','Block'],['bA1','Ability 1'],['bA2','Ability 2'],['bA3','Ability 3'],['bA4','Ability 4'],['bPause','Pause'],['fsb','Fullscreen'],['bUlt','Ultimate']];
let LY={};try{LY=JSON.parse(localStorage.getItem('rbaL')||'{}')||{}}catch(_){}
LYS.forEach(a=>$('#'+a[0]).dataset.ly=1);
function dfl(id){const W=innerWidth,H=innerHeight;return({joy:[105,H-95],bHit:[W-83,H-73],bBreath:[W-79,H-171],bJump:[W-262,H-160],bLaser:[W-181,H-53],bBlade:[W-165,H-137],bA1:[W-175,H-50],bA2:[W-190,H-115],bA3:[W-255,H-70],bA4:[W-160,H-185],bBlock:[W-83,H-155],bPause:[W/2+46,30],fsb:[W/2,30],bUlt:[W/2,H-60]})[id]}
function getL(id){if(LY[id])return LY[id];const d=dfl(id);return{x:d[0]/innerWidth,y:d[1]/innerHeight,s:1}}
function applyLY(){
 for(const a of LYS){const el=$('#'+a[0]),l=getL(a[0]),st=el.style;st.left=l.x*100+'%';st.top=l.y*100+'%';st.right=st.bottom='auto';st.margin='0';st.transform=`translate(-50%,-50%) scale(${l.s})`}
 const ids=ABL[+document.body.dataset.ch||0]||[];
 ids.forEach((id,i)=>{const el=$('#'+id),l=getL('bA'+(i+1));if(!el)return;const st=el.style;st.left=l.x*100+'%';st.top=l.y*100+'%';st.right=st.bottom='auto';st.margin='0';st.transform=`translate(-50%,-50%) scale(${l.s})`});
 const o=LY.o==null?100:LY.o;document.documentElement.style.setProperty('--bo',o/100);$('#layOp').value=o;$('#layOpP').textContent=o+'%';
}
let editing=false,selId=null,snap='',drag=null;
function selEl(id){selId=id;document.querySelectorAll('[data-ly]').forEach(e=>e.classList.toggle('sel',e.id===id));const p=Math.round(getL(id).s*100);$('#laySz').value=p;$('#layPct').textContent=p+'%';$('#layName').textContent=LYS.find(a=>a[0]===id)[1].toUpperCase()}
function setS(v){if(!selId)return;v=Math.max(50,Math.min(500,Math.round(v/5)*5));const l=LY[selId]=Object.assign({},getL(selId));l.s=v/100;applyLY();selEl(selId)}
function exitEdit(){editing=false;document.body.classList.remove('edit');$('#battle').style.display='none';$('#laybar').style.display='none';$('#menu').style.display='flex';$('#settings').style.display='flex'}
$('#layBtn').onclick=()=>{snap=JSON.stringify(LY);editing=true;document.body.classList.add('edit');$('#settings').style.display='none';$('#menu').style.display='none';$('#battle').style.display='block';$('#laybar').style.display='flex';applyLY();selEl('bHit')};
$('#laySave').onclick=()=>{try{localStorage.setItem('rbaL',JSON.stringify(LY))}catch(_){}exitEdit()};
$('#layCancel').onclick=()=>{LY=JSON.parse(snap);applyLY();exitEdit()};
$('#layReset').onclick=()=>{LY={};applyLY();selEl(selId||'bHit')};
$('#laySz').oninput=e=>setS(+e.target.value);
$('#layMinus').onclick=()=>setS(getL(selId).s*100-10);
$('#layPlus').onclick=()=>setS(getL(selId).s*100+10);
$('#layOp').oninput=e=>{LY.o=+e.target.value;applyLY()};
$('#battle').addEventListener('pointerdown',e=>{if(!editing)return;e.stopPropagation();e.preventDefault();const t=e.target.closest('[data-ly]');if(!t)return;selEl(t.id);const l=getL(t.id);drag={id:t.id,ox:l.x*innerWidth-e.clientX,oy:l.y*innerHeight-e.clientY}},true);
addEventListener('pointermove',e=>{if(!drag)return;const l=LY[drag.id]=Object.assign({},getL(drag.id));l.x=Math.max(.02,Math.min(.98,(e.clientX+drag.ox)/innerWidth));l.y=Math.max(.04,Math.min(.96,(e.clientY+drag.oy)/innerHeight));applyLY()});
addEventListener('pointerup',()=>{drag=null});addEventListener('pointercancel',()=>{drag=null});
addEventListener('resize',applyLY);

