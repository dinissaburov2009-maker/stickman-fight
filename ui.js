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

/* ===== Character Data, Subtitles, Select & Previews ===== */
const CH_SUB={0:'BLADE \u00b7 FIREBALL',1:'PYROKINESIS \u00b7 LASERS',3:'SYSTEM BREACH \u00b7 ARSENAL',4:'PIG RAM \u00b7 DOUBLE KICK',24:'SHADOW DASH \u00b7 CLOAK',25:'FLOOR SLAM \u00b7 HOLO SHIELD',26:'HEAL \u00b7 TELEKINESIS \u00b7 TELEPORT SMASH'};
const SELD={0:{d:5,h:5,a:5,e:5,r:4.4},1:{d:4,h:3.5,a:4.5,e:4,r:4},2:{d:1.5,h:1.5,a:1,e:1.5,r:1.4},3:{d:4.5,h:5,a:5,e:4.5,r:4.7},4:{d:3,h:2.5,a:3,e:3,r:2.0},24:{d:0,h:0,a:0,e:0,r:1.9},25:{d:0,h:0,a:0,e:0,r:2.7},26:{d:5,h:5,a:5,e:5,r:5}};
const SHPOSE={0:[.75,.35,-.75,-.35,.5,-.42,.12,.1,.1],1:[2.5,2.7,-.25,-.1,.2,-.2,.05,.05,0],2:[.4,.2,-.4,-.2,.2,-.2,.05,.05,0],3:[1.45,1.95,1.25,1.8,.14,-.14,.06,.06,.12],24:[.9,.5,-1.1,-.6,.35,-.35,.1,.1,.08],25:[1.1,1.6,-.9,-1.4,.4,-.35,.2,.2,.05],26:[.25,.58,-.25,-.11,.27,-.25,.13,.12,.025]};
const SHOP_PRICE={26:100000,3:30000,0:25000,1:15000,25:750,4:500,24:250};
const UPG_PRICE={26:150,0:50,1:35,3:80};
const SEL_IDS=[0,1,2,3,4,24,25,26];
const STR=[['d','DAMAGE','ic-sdmg'],['h','HEALTH','ic-shp'],['a','ABILITIES','ic-sabl'],['e','EFFECTIVENESS','ic-seff']];
const STAR=[0,1,2,3,4].map(i=>{const o=i*24;return'<polygon points="'+[[12,2],[15,9],[22,9.5],[16.5,14],[18.5,21.5],[12,17.5],[5.5,21.5],[7.5,14],[2,9.5],[9,9]].map(q=>(q[0]+o)+','+q[1]).join(' ')+'" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>'}).join('');
$('#slStats').innerHTML=STR.map(s=>'<div class="st"><div class="l"><svg><use href="#'+s[2]+'" width="100%" height="100%"/></svg><b>'+s[1]+'</b><em id="sv_'+s[0]+'"></em></div><div class="mt"><i id="sb_'+s[0]+'"></i></div></div>').join('')+
 '<div class="rt"><div><small>FINAL RATING</small><div class="stars"><span class="dim"><svg viewBox="0 0 120 24" style="color:#fff">'+STAR+'</svg></span><span class="full" id="sbs"><svg viewBox="0 0 120 24" style="color:var(--c)">'+STAR+'</svg></span></div></div><b><span id="sv_r">0</span><s>/5</s></b></div>';
const SLH=$('#slStats').innerHTML,RTH=SLH.slice(SLH.indexOf('<div class="rt">'));
const rsRow=(ic,lab,val,pct)=>'<div class="st"><div class="l"><svg><use href="#'+ic+'" width="100%" height="100%"/></svg><b>'+lab+'</b><em>'+val+'</em></div><div class="mt"><i style="width:'+pct+'%"></i></div></div>';
function setStats(k){
 const p=$('#slStats'),hp=BASE_HP[k],dm=BASE_DMG[k],sp=SPD[k],r=(SELD[k]||{r:3}).r;
 p.classList.add('raw');p.style.setProperty('--c',CHS[k].cc);
 p.innerHTML=rsRow('ic-shp','HP',hp,Math.min(100,hp/2000*100))+rsRow('ic-sdmg','DMG',dm,Math.min(100,dm/55*100))+rsRow('ic-sspd','SPEED',sp,Math.min(100,sp/225*100))+RTH;
 $('#sv_r').textContent=r;$('#sbs').style.width=(r/5*100)+'%';
}

/* ===== Profile, XP, Rating Tiers ===== */
const PK='rbaP';
let PR={name:'PLAYER',xp:0,coins:150,gems:0,mmr:200,total:150,wins:0,games:0,own:[],upg:[]};
const pnum=(v,m)=>{v=Math.floor(+v);return isFinite(v)&&v>0?Math.min(v,m||1e9):0};
const xpNeed=l=>100+(l-1)*50;
const xpAt=l=>{let s=0;for(let i=1;i<l&&i<9999;i++)s+=xpNeed(i);return s};
function plevel(xp){let l=1;while(xp>=xpNeed(l)&&l<9999){xp-=xpNeed(l);l++}return{l,cur:xp,need:xpNeed(l)}}
function pclean(o){
 o=o&&typeof o==='object'?o:{};
 const name=String(o.nickname!=null?o.nickname:o.name!=null?o.name:'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,16)||'PLAYER';
 let xp=o.xp!=null?pnum(o.xp):(+o.level>1?xpAt(Math.min(+o.level|0,9999)):0);
 const coins=pnum(o.coins),gems=pnum(o.gems),mmr=o.mmr!=null?pnum(o.mmr,99999):200,total=Math.max(coins,pnum(o.totalCoins!=null?o.totalCoins:o.total));
 let games=pnum(o.matches!=null?o.matches:o.games);const wins=pnum(o.wins);if(games<wins)games=wins;
 const own2=Array.isArray(o.own)?[...new Set(o.own.map(Number).filter(v=>[0,1,3,4,24,25,26].indexOf(v)>=0))]:[];
 const upg=Array.isArray(o.upg)?[...new Set(o.upg.map(Number).filter(v=>v===0||v===1||v===3||v===26))]:[];
 return{name,xp,coins,gems,mmr,total,wins,games,own:own2,upg};
}
try{const s=localStorage.getItem(PK);if(s)PR=pclean(JSON.parse(s))}catch(_){}
function psave(){try{localStorage.setItem(PK,JSON.stringify(PR))}catch(_){}}
const fmt=n=>n.toLocaleString('en-US');
const wrate=()=>PR.games?(Math.round(PR.wins/PR.games*1000)/10)+'%':'0%';
function prender(){
 const L=plevel(PR.xp),nm=$('#pfName');if(document.activeElement!==nm)nm.value=PR.name;
 $('#pfLvl').textContent=L.l;$('#pfLv').textContent=L.l;$('#pfXpB').style.width=(L.cur/L.need*100)+'%';
 $('#pfXpT').textContent=fmt(L.cur)+' / '+fmt(L.need)+' XP';$('#pfXpN').textContent='TOTAL '+fmt(PR.xp);
 $('#pfCoins').textContent=fmt(PR.coins);$('#pfGems').textContent=fmt(PR.gems);$('#pfTotal').textContent=fmt(PR.total);$('#pfWr').textContent=wrate();$('#pfWm').textContent=PR.wins+' / '+PR.games;
 $('#pfMmr').textContent=fmt(PR.mmr==null?200:PR.mmr);$('#modeMmr').textContent=fmt(PR.mmr==null?200:PR.mmr)+' MMR';
 $('#mcCoins').textContent=fmt(PR.coins);$('#mcGems').textContent=fmt(PR.gems);
}
function pmsg(t,err){const m=$('#pfMsg');m.textContent=t;m.className=err?'err':'';clearTimeout(pmsg.t);pmsg.t=setTimeout(()=>{m.textContent=''},4000)}
window.spendCoins=n=>{n=pnum(n);if(!n||n>PR.coins)return false;PR.coins-=n;psave();prender();SFX.coin();return true};
window.spendGems=n=>{n=pnum(n);if(!n||n>PR.gems)return false;PR.gems-=n;psave();prender();SFX.coin();return true};
function hasUpg(k){return PR.upg.indexOf(k)>=0}
function hkReqOk(){return(typeof CPR!=='undefined'?CPR.d:0)>=15&&PR.wins>=100}
function ownedCh(k){return k===2||PR.own.indexOf(k)>=0}

const RT_T1=[2,4,5,6,7,8,9,11,14,17,24],RT_T2=[8,9,11,12,13,15,16,18,19,20,21,22,25],RT_T3=[1,10,21,22,23,25,27,28,29,30,31],RT_T4=[0,1,3,23,26,28,29,30,31];
function ratingOpp(mmr){const m=mmr==null?200:mmr,pool=m<=300?RT_T1:m<=600?RT_T2:m<=1000?RT_T3:RT_T4;return pool[(Math.random()*pool.length)|0]}

const rw=document.createElement('div');rw.id='rwd';$('#end').insertBefore(rw,$('#end .eb'));
function rewardMatch(win){
 if(SB){rw.textContent='';return}
 if(RT){
  const b=plevel(PR.xp).l,xp=win?60:20,c=win?60:10,dm=win?25:-20;
  PR.xp+=xp;PR.coins+=c;PR.total+=c;PR.games++;if(win)PR.wins++;
  PR.mmr=Math.max(0,(PR.mmr==null?200:PR.mmr)+dm);
  psave();const a=plevel(PR.xp).l;
  rw.textContent=(dm>=0?'+':'')+dm+' MMR ('+PR.mmr+')   +'+xp+' XP   +'+c+' COINS'+(a>b?'   LEVEL UP! LV '+a:'');
  if(!TR){qAdd('games',1);if(win){qAdd('wins',1);qAdd('clWins',1)}}
  prender();return;
 }
 const b=plevel(PR.xp).l,xp=win?50:20,c=win?50:8;PR.xp+=xp;PR.coins+=c;PR.total+=c;PR.games++;if(win)PR.wins++;psave();
 const a=plevel(PR.xp).l;rw.textContent='+'+xp+' XP   +'+c+' COINS'+(a>b?'   LEVEL UP! LV '+a:'');
 if(!TR){qAdd('games',1);if(win){qAdd('wins',1);qAdd(CMP?'cmpWins':'clWins',1)}}
 prender();
}

$('#pfName').addEventListener('keydown',e=>e.stopPropagation());$('#pfName').addEventListener('keyup',e=>e.stopPropagation());
$('#pfName').addEventListener('input',e=>{PR.name=e.target.value.replace(/[\u0000-\u001f<>]/g,'').slice(0,16);psave()});
$('#pfName').addEventListener('blur',()=>{PR.name=PR.name.trim()||'PLAYER';psave();prender()});
$('#pfBtn').onclick=()=>{$('#menu').style.display='none';$('#profile').style.display='flex';prender()};
$('#pfBack').onclick=()=>{$('#profile').style.display='none';$('#menu').style.display='flex'};
$('#pfExp').onclick=()=>{
 const L=plevel(PR.xp).l,d={game:'Red Blade Arena',version:2,nickname:PR.name,level:L,xp:PR.xp,coins:PR.coins,gems:PR.gems,mmr:PR.mmr,own:PR.own,upg:PR.upg,totalCoins:PR.total,wins:PR.wins,matches:PR.games,winrate:wrate(),campaign:typeof CPR!=='undefined'?CPR.d:0,quests:{i:QT.i.slice(),p:QT.p.slice(),cd:QT.cd.slice()},sandbox:!!sbOn,layout:LY};
 try{const u=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='red-blade-profile.json';document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},600);pmsg('Profile exported')}catch(_){pmsg('Export failed',1)}
};
$('#pfImp').onclick=()=>$('#pfFile').click();
$('#pfFile').onchange=e=>{
 const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;if(f.size>1e6){pmsg('File is too large',1);return}
 const r=new FileReader();r.onload=()=>{try{
  const o=JSON.parse(r.result);if(!o||typeof o!=='object'||Array.isArray(o))throw 0;
  if(['xp','level','coins','wins','nickname','name','totalCoins'].every(k=>!(k in o)))throw 0;
  PR=pclean(o);psave();prender();
  if('campaign'in o&&typeof CPR!=='undefined'){CPR.d=Math.max(0,Math.min(15,(+o.campaign)|0));csave()}
  if(o.quests&&typeof o.quests==='object'&&!Array.isArray(o.quests)){
   if(Array.isArray(o.quests.i)&&o.quests.i.length===3)QT.i=o.quests.i.map(v=>Math.max(0,v|0));
   if(Array.isArray(o.quests.p)&&o.quests.p.length===3)QT.p=o.quests.p.map(v=>Math.max(0,+v||0));
   if(Array.isArray(o.quests.cd)&&o.quests.cd.length===3)QT.cd=o.quests.cd.map(v=>Math.max(0,+v||0));
   qClean();qSave();qBadge();
  }
  if('sandbox'in o){sbOn=!!o.sandbox;try{localStorage.setItem('rba_sb',sbOn?'1':'0')}catch(_){}sbSyncBtn()}
  if(o.layout&&typeof o.layout==='object'&&!Array.isArray(o.layout)){
   const nL={},ok=LYS.map(a=>a[0]);
   for(const k of ok){const v=o.layout[k];if(v&&typeof v==='object'&&isFinite(v.x)&&isFinite(v.y)&&isFinite(v.s))nL[k]={x:Math.max(.02,Math.min(.98,+v.x)),y:Math.max(.04,Math.min(.96,+v.y)),s:Math.max(.5,Math.min(5,+v.s))}}
   if(isFinite(o.layout.o))nL.o=Math.max(0,Math.min(100,+o.layout.o));
   LY=nL;try{localStorage.setItem('rbaL',JSON.stringify(LY))}catch(_){}applyLY();
  }
  selRefresh();showCh(ownedCh(selCh)?selCh:2);if($('#shop').style.display==='flex')shRender();
  pmsg('Profile imported');
 }catch(_){pmsg('Invalid profile file',1)}};r.onerror=()=>pmsg('Could not read file',1);r.readAsText(f);
};
$('#pfOut').onclick=()=>{
 PR={name:'PLAYER',xp:0,coins:150,gems:0,mmr:200,total:150,wins:0,games:0,own:[],upg:[]};
 if(typeof CPR!=='undefined'){CPR.d=0;csave()}
 sbOn=false;QT={i:[0,0,0],p:[0,0,0],cd:[0,0,0]};qSave();qBadge();
 try{localStorage.setItem(PK,JSON.stringify(PR));localStorage.setItem('rba_sb','0')}catch(_){}
 sbSyncBtn();prender();selRefresh();showCh(2);
 if($('#shop').style.display==='flex')shRender();
 pmsg('Logged out of account');
};

/* ===== Menu, Modes, Fighter Select & Preview Renderer ===== */
(function(){const e=$('#embers');for(let i=0;i<26;i++){const s=document.createElement('span'),z=2+Math.random()*4;s.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;animation-duration:${6+Math.random()*8}s;animation-delay:${-Math.random()*12}s;--dx:${(Math.random()-.5)*120}px`;e.appendChild(s)}})();

function modeGo(t){TR=t;RT=false;CMP=0;SB=false;$('#mode').style.display='none';$('#select').style.display='flex';selRefresh()}
function toMenuFn(){resetUlt();paused=false;run=false;pz.style.display='none';$('#battle').style.display='none';$('#end').style.display='none';document.body.classList.remove('spec','sbcb','sbcb3');$('#menu').style.display='flex'}

$('#play').onclick=()=>{$('#menu').style.display='none';$('#mode').style.display='flex'};
$('#modeBack').onclick=()=>{$('#mode').style.display='none';$('#menu').style.display='flex'};
$('#mClassic').onclick=()=>modeGo(false);
$('#mTrain').onclick=()=>modeGo(true);
$('#mRating').onclick=()=>{RT=true;TR=false;CMP=0;SB=false;$('#select .cslabel').textContent='CHOOSE YOUR FIGHTER';$('#again').textContent='AGAIN';$('#endMenu').textContent='MENU';$('#mode').style.display='none';$('#select').style.display='flex';selRefresh()};
$('#selBack').onclick=()=>{$('#select').style.display='none';$('#mode').style.display='flex'};
$('#start').onclick=()=>{if(!ownedCh(selCh)){shOpen('select');return}SB=false;document.body.classList.remove('spec');CH=CHS[selCh];$('#select').style.display='none';applyChar();$('#battle').style.display='block';run=true;start()};
$('#again').onclick=start;
$('#toMenu').onclick=toMenuFn;$('#endMenu').onclick=toMenuFn;
$('#updBtn').onclick=()=>{$('#updOv').style.display='flex'};
$('#updClose').onclick=()=>{$('#updOv').style.display='none'};
$('#updOv').onclick=e=>{if(e.target===$('#updOv'))$('#updOv').style.display='none'};

function selRefresh(){const ok=ownedCh(selCh),b=$('#start');b.textContent=ok?'START':'BUY IN SHOP';b.classList.toggle('lockd',!ok);for(const k of SEL_IDS){const e=$('#hd'+k);if(e)e.classList.toggle('lock',!ownedCh(k))}}
function showCh(i){
 selCh=i;CH=CHS[i];BAND=CH.band;
 for(const k of SEL_IDS){const b=$('#hd'+k);if(b){b.classList.remove('on');b.classList.toggle('pick',k===i)}}
 $('#chName').textContent=CH.name;$('#chSub').textContent=CH_SUB[i]||'NO ABILITIES';$('#chName').style.textShadow='0 0 12px '+CH.cc;
 $('#slFig').innerHTML='<canvas id="slCv"></canvas>';SELK=i;setStats(i);selRefresh();
}
for(const k of SEL_IDS){const e=$('#hd'+k);if(e)e.onclick=()=>showCh(k)}

function applyChar(){
 document.body.dataset.ch=CH.id;
 document.body.classList.toggle('upg4',!(SB&&sbC)&&(SB||hasUpg(CH.id)));
 const sbc=SB&&!sbC&&((CH.id>=5&&CH.id<=23)||CH.id>=27);
 document.body.classList.toggle('sbcb',sbc);
 document.body.classList.toggle('sbcb3',sbc&&(CH.id===7||CH.id===8));
 $('#pn').textContent=CH.short;
 $('#icoA').innerHTML='<svg viewBox="0 0 48 48"><use href="#'+HDS[CH.id]+'" width="100%" height="100%"/></svg>';
 $('#icoA').style.setProperty('--ic',CH.cc);
 $('#ht1').textContent=BASE_HP[CH.id]+' / '+BASE_HP[CH.id];
 $('#bBlade').innerHTML=ico(CH.id===1?'ic-pyro':'ic-blade')+'<i>'+(CH.id===1?'PYRO':'BLADE')+'</i>';
 cdInit();
 const ui={0:'ic-spider',1:'ic-ultco',3:'ic-ulthk',4:'ic-ultrs',25:'ic-ulttn',26:'ic-ultsc'}[CH.id]||(((CH.id>=9&&CH.id<=23)||CH.id>=27)?'ic-sabl':'ic-spider');
 $('#bUlt').innerHTML=ico(ui)+'<i>0%</i><em class="ur"></em>';$('#bUlt')._k=null;
 applyLY();
}

const PIDLE=[.38,.6,-.3,-.15,.14,-.16,.1,.08,.04],PFIGHT=[1.25,1.5,.85,1.9,.55,-.5,.5,.3,.14];
function pvDraw(cvs,k,mode){
 const d=Math.min(devicePixelRatio||1,2),w=cvs.clientWidth,h=cvs.clientHeight;if(w<8||h<8)return;
 if(cvs.width!==Math.round(w*d)||cvs.height!==Math.round(h*d)){cvs.width=Math.round(w*d);cvs.height=Math.round(h*d)}
 const c=cvs.getContext('2d'),fight=mode==='fight',sel=mode==='sel',cc=CHS[k].cc,sc=sel?Math.min(h*.92/122,w*.92/76):Math.min(h*.8/114,w*.9/(fight?200:80)),fy=sel?h*.95:h*.9,x0=w/2-(fight?34:0)*sc,t=performance.now()/1000;
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
 if(mode!=='sel'){
  const g=c.createRadialGradient(w/2,h*.55,0,w/2,h*.55,h*.52);g.addColorStop(0,cc+'55');g.addColorStop(1,cc+'00');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(w/2,fy+2,w*.28,h*.025,0,0,6.283);c.fill();
  c.strokeStyle=cc+'8c';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(w*.18,fy+4);c.lineTo(w*.82,fy+4);c.stroke();
 }
 const o=(k===4?ID[4]:mode==='shop'?SHPOSE[k]:mode==='sel'?chIdle({k,g:0}):(fight?PFIGHT:PIDLE)).slice(),sw=Math.sin(t*1.9);o[0]+=sw*.045;o[2]-=sw*.045;o[8]+=Math.sin(t*1.5)*.018;
 const S={k,x:0,y:0,face:1,flash:0,lunge:0,g:fight&&k===0?1:0,hka:1,usw:0,wt:fight&&k===3?2.5:0,wk:1,ths:0,rot:0,pv:o,hx:0,hy:0,bx:0,by:0};
 const sT=T,sC=ctx,sB=BAND,sQ=Q;T=t;ctx=c;if(mode==='sel'&&k!==3)Q=0;c.setTransform(d*sc,0,0,d*sc,d*x0,d*fy);
 try{drawF(S);if(k===1){hflame(S.hx,S.hy,1);hflame(S.bx,S.by,1)}}catch(_){}
 Q=sQ;ctx=sC;T=sT;BAND=sB;
}
let pvN=0;
function pvLoop(){
 requestAnimationFrame(pvLoop);
 if($('#select').style.display==='flex'){const c=$('#slCv');if(c)pvDraw(c,SELK,'sel');if(pvN++%6===0)document.querySelectorAll('#select .tc').forEach(tc=>pvDraw(tc,+tc.dataset.k,'idle'))}
 if($('#shop').style.display==='flex')document.querySelectorAll('#shop .sh-cv').forEach(sc=>pvDraw(sc,+sc.dataset.k,'shop'));
}

/* ===== Shop ===== */
let shFrom='menu',shSel=3;
function shM(t,err){const m=$('#shMsg');m.textContent=t;m.className=err?'err':'';clearTimeout(shM.t);shM.t=setTimeout(()=>{m.textContent=''},3500)}
function shRender(){
 $('#shBal').textContent=fmt(PR.coins);$('#shGemBal').textContent=fmt(PR.gems);
 const ks=[26,3,0,1,25,4,24],row=k=>{const C=CHS[k],own=ownedCh(k);
  return '<button type="button" class="shr'+(k===shSel?' on':'')+'" data-k="'+k+'" style="--c:'+C.cc+';--g:'+C.cc+'55"><span class="shi"><svg viewBox="0 0 48 48"><use href="#'+HDS[k]+'" width="100%" height="100%"/></svg></span><span class="shn">'+C.short+'</span><span class="shc'+(own?' own':'')+'">'+(own?'OWNED':'<svg><use href="#ic-coin" width="100%" height="100%"/></svg>'+fmt(SHOP_PRICE[k]))+'</span></button>'};
 const k=shSel,C=CHS[k],D=SELD[k],own=ownedCh(k),reqOk=k!==3||hkReqOk(),can=PR.coins>=SHOP_PRICE[k]&&reqOk,hp=BASE_HP[k],dm=BASE_DMG[k],sp=SPD[k];
 const upgPr=UPG_PRICE[k],isUpg=upgPr&&hasUpg(k),canUpg=upgPr&&own&&!isUpg&&PR.gems>=upgPr;
 const upgHint=({26:'4TH: EYE LASERS',0:'4TH: GROUND SPIKES',1:'4TH: LIGHTNING',3:'4TH: PANEL'})[k]||'';
 const cd=typeof CPR!=='undefined'?CPR.d:0;
 const req=(k===3&&!own)?'<div class="ln2" style="color:'+(cd>=15?'#3be57b':'#ff7a6a')+'"><span>1/2: <u>CLEAR CAMPAIGN</u></span><b>'+Math.min(15,cd)+'/15</b></div><div class="ln2" style="color:'+(PR.wins>=100?'#3be57b':'#ff7a6a')+'"><span>2/2: <u>100 WINS</u></span><b>'+Math.min(100,PR.wins)+'/100</b></div>':'';
 const buyBtn='<button type="button" class="sh-buy'+(own?' own':can?'':' no')+'" data-k="'+k+'">'+(own?'OWNED':'<svg><use href="#ic-coin" width="100%" height="100%"/></svg>'+fmt(SHOP_PRICE[k]))+'</button>';
 const upgBtn=upgPr?'<button type="button" class="sh-upg'+(isUpg?' own':canUpg?'':' no')+'" data-k="'+k+'">'+(isUpg?'UPGRADED':'<span>UPGRADE</span><b><svg><use href="#ic-gem" width="100%" height="100%"/></svg>'+fmt(upgPr)+'</b>')+'</button>':'';
 $('#shCards').innerHTML='<div class="shl">'+ks.map(row).join('')+'</div>'+
  '<div class="shd" id="shDet" style="--c:'+C.cc+';--g:'+C.cc+'55"><canvas class="sh-cv" data-k="'+k+'"></canvas><div class="inf"><div class="nm">'+C.name+'</div>'+
  '<div class="ln2"><span>HEALTH</span><b>'+fmt(hp)+'</b></div><div class="ln2"><span>DAMAGE</span><b>'+dm+'</b></div><div class="ln2"><span>SPEED</span><b>'+sp+'</b></div>'+req+
  (upgHint?'<div class="sh-upgl">'+upgHint+'</div>':'')+
  '<div class="rat"><small>FINAL RATING</small><div class="rr"><span class="shs"><span class="dm"><svg viewBox="0 0 120 24" style="color:#fff">'+STAR+'</svg></span><span class="fl" style="width:'+(D.r/5*100)+'%"><svg viewBox="0 0 120 24" style="color:'+C.cc+'">'+STAR+'</svg></span></span><b>'+D.r+'<s>/5</s></b></div></div>'+
  '<div class="sh-acts">'+buyBtn+upgBtn+'</div></div></div>';
}
function shOpen(from){if([0,1,3,4,24,25,26].indexOf(selCh)>=0&&!ownedCh(selCh))shSel=selCh;shFrom=from;$('#menu').style.display=$('#select').style.display='none';$('#shop').style.display='flex';shRender()}
$('#shopBtn').onclick=()=>shOpen('menu');
$('#shBack').onclick=()=>{$('#shop').style.display='none';if(shFrom==='select'){$('#select').style.display='flex';selRefresh()}else $('#menu').style.display='flex'};
$('#shCards').onclick=e=>{
 const r=e.target.closest('.shr');if(r){shSel=+r.dataset.k;shRender();return}
 const u=e.target.closest('.sh-upg');
 if(u){
  const k=+u.dataset.k,pr=UPG_PRICE[k];if(!pr||hasUpg(k))return;
  if(!ownedCh(k)){shM('BUY CHARACTER FIRST',1);return}
  if(PR.gems<pr){shM('NOT ENOUGH GEMS \u00b7 NEED '+fmt(pr-PR.gems)+' MORE',1);return}
  if(spendGems(pr)){PR.upg.push(k);psave();shRender();const d=$('#shDet');if(d)d.classList.add('pop');shM('UPGRADED: '+CHS[k].short)}
  return;
 }
 const b=e.target.closest('.sh-buy');if(!b)return;const k=+b.dataset.k,pr=SHOP_PRICE[k];if(ownedCh(k))return;
 if(k===3&&!hkReqOk()){shM('COMPLETE H4CK3R REQUIREMENTS FIRST',1);return}
 if(PR.coins<pr){shM('NOT ENOUGH COINS \u00b7 NEED '+fmt(pr-PR.coins)+' MORE',1);return}
 if(spendCoins(pr)){PR.own.push(k);psave();shRender();selRefresh();const d=$('#shDet');if(d)d.classList.add('pop');shM('UNLOCKED: '+CHS[k].short)}
};

/* ===== Sandbox ===== */
let sbOn=localStorage.getItem('rba_sb')==='1';
function sbSyncBtn(){$('#sbBtn').style.display=sbOn?'':'none';const b=$('#admSb');if(b)b.textContent=sbOn?'ADDED (ON)':'ADD SANDBOX'}
for(const id of['sbA','sbB'])$('#'+id).innerHTML=ALL_CH.map(k=>`<button type="button" class="sh" data-k="${k}" style="--ic:${CHS[k].cc}"><div class="fr"><svg viewBox="0 0 48 48"><use href="#${HDS[k]}" width="100%" height="100%"/></svg></div><i>${CHS[k].short}</i></button>`).join('');
function sbSync(){
 document.querySelectorAll('#sbA .sh').forEach(b=>b.classList.toggle('on',+b.dataset.k===sbA));
 document.querySelectorAll('#sbB .sh').forEach(b=>b.classList.toggle('on',+b.dataset.k===sbB));
 document.querySelectorAll('#sbC button').forEach(b=>b.classList.toggle('on',+b.dataset.c===sbC));
 const n1=$('#sbN1'),n2=$('#sbN2');
 if(n1){n1.textContent=CHS[sbA].short;n1.style.color=CHS[sbA].cc}
 if(n2){n2.textContent=CHS[sbB].short;n2.style.color=CHS[sbB].cc}
}
$('#sbA').onclick=e=>{const b=e.target.closest('.sh');if(!b)return;sbA=+b.dataset.k;sbSync()};
$('#sbB').onclick=e=>{const b=e.target.closest('.sh');if(!b)return;sbB=+b.dataset.k;sbSync()};
document.querySelectorAll('#sbC button').forEach(b=>b.onclick=()=>{sbC=+b.dataset.c;sbSync()});
$('#sbBtn').onclick=()=>{CMP=0;TR=false;RT=false;$('#menu').style.display='none';$('#sandbox').style.display='flex';sbSync()};
$('#sbBack').onclick=()=>{$('#sandbox').style.display='none';$('#menu').style.display='flex'};
$('#sbGo').onclick=()=>{SB=true;CMP=0;TR=false;RT=false;CH=CHS[sbA];document.body.classList.toggle('spec',sbC===1);$('#sandbox').style.display='none';applyChar();$('#again').textContent='AGAIN';$('#endMenu').textContent='MENU';$('#battle').style.display='block';run=true;start()};

/* ===== Quests ===== */
const QK='rba_q',QCD=86400000;
const QTIERS=[
 {name:'EASY',col:'#27e86b',rwd:100,pool:[{s:'games',t:5,d:'Play 5 matches'},{s:'dmg',t:3500,d:'Deal 3500 damage'},{s:'wins',t:3,d:'Win 3 matches'},{s:'blk',t:12,d:'Block 12 attacks'}]},
 {name:'MEDIUM',col:'#ffb02a',rwd:250,pool:[{s:'wins',t:7,d:'Win 7 matches'},{s:'dmg',t:9000,d:'Deal 9000 damage'},{s:'clWins',t:5,d:'Win 5 Classic matches'},{s:'ults',t:6,d:'Use Ultimate 6 times'}]},
 {name:'HARD',col:'#ff3b1f',rwd:500,pool:[{s:'wins',t:15,d:'Win 15 matches'},{s:'dmg',t:20000,d:'Deal 20000 damage'},{s:'cmpWins',t:8,d:'Win 8 Campaign battles'},{s:'clWins',t:12,d:'Win 12 Classic matches'}]}
];
let QT={i:[0,0,0],p:[0,0,0],cd:[0,0,0]};
try{const s=JSON.parse(localStorage.getItem(QK)||'{}');if(Array.isArray(s.i)&&s.i.length===3)QT.i=s.i.map(v=>Math.max(0,v|0));if(Array.isArray(s.p)&&s.p.length===3)QT.p=s.p.map(v=>Math.max(0,+v||0));if(Array.isArray(s.cd)&&s.cd.length===3)QT.cd=s.cd.map(v=>Math.max(0,+v||0))}catch(_){}
function qSave(){try{localStorage.setItem(QK,JSON.stringify(QT))}catch(_){}}
function qClean(){const now=Date.now();let c=0;for(let k=0;k<3;k++)if(QT.cd[k]&&now>=QT.cd[k]){QT.cd[k]=0;c=1}if(c)qSave()}
function qFmt(ms){const s=Math.max(0,Math.ceil(ms/1000)),h=s/3600|0,m=(s%3600)/60|0,sc=s%60;return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(sc).padStart(2,'0')}
function qBadge(){qClean();let r=0;for(let k=0;k<3;k++){if(QT.cd[k])continue;const q=QTIERS[k].pool[QT.i[k]%QTIERS[k].pool.length];if(QT.p[k]>=q.t)r++}const b=$('#qBdg');if(b){b.textContent=r;b.classList.toggle('on',r>0)}}
function qRender(){
 qClean();const now=Date.now();$('#qtBal').textContent=fmt(PR.coins);
 $('#qtList').innerHTML=QTIERS.map((T,k)=>{
  const q=T.pool[QT.i[k]%T.pool.length],wait=QT.cd[k]>now;
  if(wait)return `<div class="qt-row" style="--qc:${T.col};opacity:.6"><span class="qt-tag">${T.name}</span><div class="qt-mid"><div class="qt-desc">COMPLETED</div><div class="qt-bar"><i style="width:100%"></i><b>${qFmt(QT.cd[k]-now)}</b></div></div><button type="button" class="qt-btn" disabled>${qFmt(QT.cd[k]-now)}</button></div>`;
  const cur=Math.min(q.t,Math.floor(QT.p[k])),pct=Math.min(100,cur/q.t*100),done=cur>=q.t;
  return `<div class="qt-row" style="--qc:${T.col}"><span class="qt-tag">${T.name}</span><div class="qt-mid"><div class="qt-desc">${q.d}</div><div class="qt-bar"><i style="width:${pct}%"></i><b>${fmt(cur)} / ${fmt(q.t)}</b></div></div><button type="button" class="qt-btn${done?' rdy':''}" data-q="${k}">${done?'CLAIM':'<svg><use href="#ic-coin" width="100%" height="100%"/></svg>'+T.rwd}</button></div>`;
 }).join('');qBadge();
}
function qAdd(stat,val){if(!val||val<=0)return;qClean();let chg=false;for(let k=0;k<3;k++){if(QT.cd[k])continue;const q=QTIERS[k].pool[QT.i[k]%QTIERS[k].pool.length];if(q.s===stat&&QT.p[k]<q.t){QT.p[k]=Math.min(q.t,QT.p[k]+val);chg=true}}if(chg){qSave();qBadge()}}
let qTmr=0;
$('#qstBtn').onclick=()=>{$('#menu').style.display='none';$('#quests').style.display='flex';qRender();clearInterval(qTmr);qTmr=setInterval(qRender,1000)};
$('#qtBack').onclick=()=>{clearInterval(qTmr);$('#quests').style.display='none';$('#menu').style.display='flex'};
$('#qtList').onclick=e=>{
 const b=e.target.closest('.qt-btn.rdy');if(!b)return;
 const k=+b.dataset.q,T=QTIERS[k],q=T.pool[QT.i[k]%T.pool.length];
 if(QT.cd[k]||QT.p[k]<q.t)return;
 PR.coins+=T.rwd;PR.total+=T.rwd;psave();prender();SFX.coin();
 QT.i[k]=(QT.i[k]+1)%T.pool.length;QT.p[k]=0;QT.cd[k]=Date.now()+QCD;qSave();qRender();
};

/* ===== Settings & Admin Panel ===== */
const HT=['Low: reduced resolution, no glow, fewer particles, simplified background.','Medium: balanced resolution, light glow, most particles, full sky.','High: full resolution, strong glow, all particles, fire trails, building windows and detail.'];
function syncSet(){document.querySelectorAll('[data-q]').forEach(b=>b.classList.toggle('on',+b.dataset.q===Q));document.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',+b.dataset.f===FPS));document.querySelectorAll('[data-bg]').forEach(b=>b.classList.toggle('on',+b.dataset.bg===BGID));$('#qh').textContent=HT[Q]}
function saveSet(){try{localStorage.setItem('rba',JSON.stringify({q:Q,f:FPS,bg:BGID,l:LANG}))}catch(_){}}
document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{Q=+b.dataset.q;setQualityClass(Q);BG=null;STAT=null;rs();saveSet();syncSet()});
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{FPS=+b.dataset.f;saveSet();syncSet()});
document.querySelectorAll('[data-bg]').forEach(b=>b.onclick=()=>{BGID=+b.dataset.bg;BG=null;STAT=null;saveSet();syncSet()});
$('#setBtn').onclick=()=>{$('#settings').style.display='flex'};
$('#setBack').onclick=()=>{$('#settings').style.display='none'};

const _h53=s=>{let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0,ch;i<s.length;i++){ch=s.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return 4294967296*(2097151&h2)+(h1>>>0)};
const _AKH=8773146784519684;let admFail=0,admWait=0;
function admM(t,err){const m=$('#admMsg');m.textContent=t;m.className=err?'err':''}
function admReset(){$('#admCode').value='';$('#admLock').style.display='flex';$('#admPanel').style.display='none';admM('')}
for(const id of['#admCode','#admLvl','#admMmr'])for(const ev of['keydown','keyup'])$(id).addEventListener(ev,e=>e.stopPropagation());
$('#admCode').addEventListener('keydown',e=>{if(e.key==='Enter')$('#admGo').click()});
$('#admBtn').onclick=()=>{admReset();$('#admin').style.display='flex'};
$('#admBack').onclick=()=>{$('#admin').style.display='none';admReset()};
$('#admGo').onclick=()=>{if(Date.now()<admWait){admM('WAIT A MOMENT...',1);return}const v=$('#admCode').value.trim();if(_h53('rba#'+v)===_AKH){admFail=0;$('#admCode').value='';$('#admLock').style.display='none';$('#admPanel').style.display='flex';$('#admLvl').value=plevel(PR.xp).l;admM('ACCESS GRANTED')}else{$('#admCode').value='';if(++admFail>=3){admWait=Date.now()+5000;admFail=0}admM('WRONG CODE',1)}};
$('#admLvlGo').onclick=()=>{let L=Math.floor(+$('#admLvl').value);if(!isFinite(L))L=1;L=Math.max(1,Math.min(50,L));$('#admLvl').value=L;PR.xp=xpAt(L);psave();prender();admM('LEVEL SET: '+L)};
$('#admCoin').onclick=()=>{PR.coins+=5000;PR.total+=5000;psave();prender();if($('#shop').style.display==='flex')shRender();admM('+5000 COINS \u00b7 BALANCE '+fmt(PR.coins))};
$('#admGem').onclick=()=>{PR.gems+=100;psave();prender();if($('#shop').style.display==='flex')shRender();admM('+100 GEMS \u00b7 BALANCE '+fmt(PR.gems))};
$('#admMmrGo').onclick=()=>{let d=Math.floor(+$('#admMmr').value);if(!isFinite(d)||!d)return;PR.mmr=Math.max(0,Math.min(99999,(PR.mmr==null?200:PR.mmr)+d));psave();prender();admM((d>=0?'+':'')+d+' MMR \u00b7 '+fmt(PR.mmr))};
$('#admSb').onclick=()=>{sbOn=!sbOn;try{localStorage.setItem('rba_sb',sbOn?'1':'0')}catch(_){}sbSyncBtn();admM(sbOn?'SANDBOX MODE ADDED':'SANDBOX MODE REMOVED')};

/* ===== Procedural SFX ===== */
const SFX=window.SFX=(()=>{
 const AC=window.AudioContext||window.webkitAudioContext;let ac=null,nb=null,last={};
 function init(){if(!AC||ac)return;try{ac=new AC();const len=ac.sampleRate*.4|0;nb=ac.createBuffer(1,len,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1}catch(_){}}
 function up(){init();if(ac&&ac.state==='suspended')ac.resume().catch(()=>{})}
 ['pointerdown','keydown'].forEach(ev=>addEventListener(ev,up,{passive:true}));
 const lim=(k,ms)=>{const t=performance.now();if(t-(last[k]||0)<ms)return 0;last[k]=t;return 1};
 function tone(tp,f0,f1,dur,vol,del){if(!ac||ac.state!=='running')return;const t=ac.currentTime+(del||0),o=ac.createOscillator(),g=ac.createGain();o.type=tp;o.frequency.setValueAtTime(Math.max(20,f0),t);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur)}
 function noise(dur,f0,f1,vol,q){if(!ac||!nb||ac.state!=='running')return;const t=ac.currentTime,s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;fl.type='bandpass';fl.Q.value=q||1;fl.frequency.setValueAtTime(f0,t);if(f1)fl.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(ac.destination);s.start(t);s.stop(t+dur)}
 return{
  hit(big){if(!lim('hit',35))return;tone('sine',big?110:155,big?32:48,big?.18:.1,big?.28:.18);noise(big?.14:.07,big?900:1400,200,big?.22:.13)},
  blk(){if(!lim('blk',45))return;tone('triangle',520,260,.07,.16);tone('square',880,440,.05,.07)},
  swing(bl){if(!lim('sw',60))return;noise(bl?.14:.09,bl?1600:950,bl?450:260,bl?.16:.11,bl?2:1);if(bl)tone('triangle',760,340,.11,.08)},
  jump(){if(!lim('jmp',90))return;tone('sine',170,380,.11,.1)},
  fire(){if(!lim('fi',80))return;tone('sawtooth',220,75,.16,.12);noise(.16,600,150,.15)},
  boom(){if(!lim('bm',55))return;tone('sine',110,28,.26,.26);noise(.26,480,70,.22,.7)},
  beam(lz){if(!lim('bm2',125))return;if(lz)tone('sawtooth',340,560,.11,.06);else noise(.13,520,220,.12,.8)},
  elec(){if(!lim('el',70))return;tone('square',760,210,.1,.1);noise(.09,2200,700,.1)},
  dash(){if(!lim('ds',70))return;noise(.12,1300,240,.16,1.2);tone('sine',320,110,.1,.1)},
  ult(){tone('sine',85,32,.5,.3);tone('sawtooth',110,330,.45,.12);noise(.35,800,180,.18)},
  ui(){if(!lim('ui',40))return;tone('triangle',680,920,.035,.07)},
  coin(){tone('sine',880,880,.07,.12,0);tone('sine',1320,1320,.14,.14,.06)},
  end(win){if(win){[523,659,784,1046].forEach((f,i)=>tone('triangle',f,f,.18,.12,i*.08))}else{[340,280,210,150].forEach((f,i)=>tone('sawtooth',f,f*.9,.2,.1,i*.1))}}
 };
})();
addEventListener('pointerdown',e=>{if(e.target.closest('button,.nd,.mc,.shr,.sh,.ft'))SFX.ui()},{passive:true});

/* ===== Localization ===== */
const LANGS=['en','ru','es','zh','fr'];let LANG='en';
try{const o=JSON.parse(localStorage.getItem('rba')||'{}');if(LANGS.indexOf(o.l)>=0)LANG=o.l}catch(_){}
const DICT={ru:{},es:{},zh:{},fr:{}},PAT=[],TC={ru:new Map(),es:new Map(),zh:new Map(),fr:new Map()},REC=new WeakMap();
function addT(en,ru,es,zh,fr){DICT.ru[en]=ru;DICT.es[en]=es;DICT.zh[en]=zh;DICT.fr[en]=fr}
function addP(re,ru,es,zh,fr){PAT.push([re,{ru,es,zh,fr}])}
addT('Stickman Arena','Арена стикменов','Arena de stickmen','火柴人竞技场','Arène des stickmen');
addT('PLAY','ИГРАТЬ','JUGAR','开始游戏','JOUER');
addT('SANDBOX','ПЕСОЧНИЦА','MODO LIBRE','沙盒','BAC À SABLE');
addT('NEW','НОВОЕ','NUEVO','新','NOUVEAU');
addT('SHOP','МАГАЗИН','TIENDA','商店','BOUTIQUE');
addT('SETTINGS','НАСТРОЙКИ','AJUSTES','设置','PARAMÈTRES');
addT('SELECT MODE','ВЫБОР РЕЖИМА','ELIGE MODO','选择模式','CHOISIR UN MODE');
addT('CLASSIC','КЛАССИКА','CLÁSICO','经典','CLASSIQUE');
addT('Fight a real opponent to the finish','Бой с настоящим соперником до конца','Lucha contra un rival real hasta el final','与真实对手战斗到底','Affrontez un vrai adversaire jusqu’au bout');
addT('CAMPAIGN','КАМПАНИЯ','CAMPAÑA','战役','CAMPAGNE');
addT('Beat 15 rivals','Победи 15 соперников','Derrota a 15 rivales','击败15名对手','Battez 15 rivaux');
addT('earn coins & XP','получай монеты и опыт','gana monedas y XP','获得金币和经验','gagnez pièces et XP');
addT('TRAINING','ТРЕНИРОВКА','ENTRENAMIENTO','训练','ENTRAÎNEMENT');
addT('Practice on a dummy','Практика на манекене','Practica con un muñeco','在木桩上练习','Entraînez-vous sur un mannequin');
addT('BACK','НАЗАД','ATRÁS','返回','RETOUR');
addT('FIGHTER 1','БОЕЦ 1','LUCHADOR 1','战士 1','COMBATTANT 1');
addT('FIGHTER 2','БОЕЦ 2','LUCHADOR 2','战士 2','COMBATTANT 2');
addT('FIGHTER 1 CONTROL','УПРАВЛЕНИЕ БОЙЦОМ 1','CONTROL DEL LUCHADOR 1','战士 1 操控','CONTRÔLE DU COMBATTANT 1');
addT('PLAYER','ИГРОК','JUGADOR','玩家','JOUEUR');
addT('AI (WATCH)','ИИ (НАБЛЮДАТЬ)','IA (OBSERVAR)','AI（观战）','IA (SPECTATEUR)');
addT('FIGHT','В БОЙ','LUCHAR','战斗','COMBAT');
addT('FIGHT!','В БОЙ!','¡LUCHA!','战斗！','COMBAT !');
addT('CHOOSE YOUR FIGHTER','ВЫБЕРИ БОЙЦА','ELIGE TU LUCHADOR','选择你的战士','CHOISISSEZ VOTRE COMBATTANT');
addT('DAMAGE','УРОН','DAÑO','伤害','DÉGÂTS');
addT('HEALTH','ЗДОРОВЬЕ','SALUD','生命值','SANTÉ');
addT('ABILITIES','СПОСОБНОСТИ','HABILIDADES','技能','CAPACITÉS');
addT('EFFECTIVENESS','ЭФФЕКТИВНОСТЬ','EFICACIA','效能','EFFICACITÉ');
addT('FINAL RATING','ИТОГОВЫЙ РЕЙТИНГ','VALORACIÓN FINAL','最终评分','NOTE FINALE');
addT('START','СТАРТ','EMPEZAR','出战','COMMENCER');
addT('BUY IN SHOP','КУПИТЬ В МАГАЗИНЕ','COMPRAR EN LA TIENDA','去商店购买','ACHETER À LA BOUTIQUE');
addT('DARK LORD','ТЁМНЫЙ ВЛАДЫКА','SEÑOR OSCURO','黑暗领主','SEIGNEUR NOIR');
addT('THE DARK LORD','ТЁМНЫЙ ВЛАДЫКА','EL SEÑOR OSCURO','黑暗领主','LE SEIGNEUR NOIR');
addT('CHOSEN ONE','ИЗБРАННЫЙ','ELEGIDO','天选之人','L’ÉLU');
addT('THE CHOSEN ONE','ИЗБРАННЫЙ','EL ELEGIDO','天选之人','L’ÉLU');
addT('HACKER','ХАКЕР','HACKER','黑客','HACKEUR');
addT('BOT','БОТ','BOT','机器人','BOT');
addT('DUMMY','МАНЕКЕН','MUÑECO','木桩','MANNEQUIN');
addT('BLADE','КЛИНОК','HOJA','利刃','LAME');
addT('FIREBALL','ОГНЕННЫЙ ШАР','BOLA DE FUEGO','火球','BOULE DE FEU');
addT('PYROKINESIS','ПИРОКИНЕЗ','PIROQUINESIS','烈焰操控','PYROKINÉSIE');
addT('LASERS','ЛАЗЕРЫ','LÁSERES','激光','LASERS');
addT('SYSTEM BREACH','ВЗЛОМ СИСТЕМЫ','BRECHA DEL SISTEMA','系统入侵','INTRUSION SYSTÈME');
addT('ARSENAL','АРСЕНАЛ','ARSENAL','武器库','ARSENAL');
addT('NO ABILITIES','БЕЗ СПОСОБНОСТЕЙ','SIN HABILIDADES','无技能','SANS CAPACITÉS');
addT('PROFILE','ПРОФИЛЬ','PERFIL','个人资料','PROFIL');
addT('NICKNAME','НИКНЕЙМ','APODO','昵称','PSEUDO');
addT('LEVEL','УРОВЕНЬ','NIVEL','等级','NIVEAU');
addT('COINS','МОНЕТЫ','MONEDAS','金币','PIÈCES');
addT('TOTAL COINS','ВСЕГО МОНЕТ','MONEDAS TOTALES','累计金币','PIÈCES TOTALES');
addT('WINRATE','ПРОЦЕНТ ПОБЕД','% DE VICTORIAS','胜率','TAUX DE VICTOIRE');
addT('WINS / MATCHES','ПОБЕДЫ / МАТЧИ','VICTORIAS / PARTIDAS','胜场 / 场次','VICTOIRES / MATCHS');
addT('EXPORT','ЭКСПОРТ','EXPORTAR','导出','EXPORTER');
addT('IMPORT','ИМПОРТ','IMPORTAR','导入','IMPORTER');
addT('Profile exported','Профиль экспортирован','Perfil exportado','个人资料已导出','Profil exporté');
addT('Export failed','Ошибка экспорта','Error al exportar','导出失败','Échec de l’exportation');
addT('File is too large','Файл слишком большой','El archivo es demasiado grande','文件过大','Fichier trop volumineux');
addT('Invalid profile file','Неверный файл профиля','Archivo de perfil no válido','无效的资料文件','Fichier de profil invalide');
addT('Profile imported','Профиль импортирован','Perfil importado','个人资料已导入','Profil importé');
addT('Could not read file','Не удалось прочитать файл','No se pudo leer el archivo','无法读取文件','Lecture du fichier impossible');
addT('OWNED','КУПЛЕНО','ADQUIRIDO','已拥有','POSSÉDÉ');
addT('NOT ENOUGH COINS','НЕДОСТАТОЧНО МОНЕТ','MONEDAS INSUFICIENTES','金币不足','PAS ASSEZ DE PIÈCES');
addT('PAUSED','ПАУЗА','PAUSA','已暂停','PAUSE');
addT('CONTINUE','ПРОДОЛЖИТЬ','CONTINUAR','继续','CONTINUER');
addT('TO MENU','В МЕНЮ','AL MENÚ','返回菜单','AU MENU');
addT('MENU','МЕНЮ','MENÚ','菜单','MENU');
addT('VICTORY','ПОБЕДА','¡VICTORIA!','胜利','VICTOIRE');
addT('DEFEATED','ПОРАЖЕНИЕ','DERROTA','失败','DÉFAITE');
addT('AGAIN','ЕЩЁ РАЗ','OTRA VEZ','再来一局','REJOUER');
addT('RESTART','ЗАНОВО','REINICIAR','重新开始','RECOMMENCER');
addT('RETRY','ПОВТОР','REINTENTAR','重试','RÉESSAYER');
addT('NEXT','ДАЛЕЕ','SIGUIENTE','下一关','SUIVANT');
addT('MAP','КАРТА','MAPA','地图','CARTE');
addT('LEVEL ALREADY CLEARED','УРОВЕНЬ УЖЕ ПРОЙДЕН','NIVEL YA SUPERADO','关卡已通过','NIVEAU DÉJÀ TERMINÉ');
addT('OFF','ВЫКЛ','OFF','关','OFF');
addT('READY','ГОТОВО','LISTO','就绪','PRÊT');
addT('COMING SOON','СКОРО','PRÓXIMAMENTE','敬请期待','BIENTÔT');
addT('GRAPHICS','ГРАФИКА','GRÁFICOS','画质','GRAPHISMES');
addT('LOW','НИЗКАЯ','BAJA','低','BAS');
addT('MEDIUM','СРЕДНЯЯ','MEDIA','中','MOYEN');
addT('HIGH','ВЫСОКАЯ','ALTA','高','ÉLEVÉ');
addT('FRAME RATE','ЧАСТОТА КАДРОВ','FRECUENCIA DE FOTOGRAMAS','帧率','FRÉQUENCE D’IMAGES');
addT('ARENA','АРЕНА','ARENA','竞技场','ARÈNE');
addT('CITY','ГОРОД','CIUDAD','城市','VILLE');
addT('RUINS','РУИНЫ','RUINAS','废墟','RUINES');
addT('ABYSS','БЕЗДНА','ABISMO','深渊','ABÎME');
addT('BUTTON LAYOUT','РАСКЛАДКА КНОПОК','DISPOSICIÓN DE BOTONES','按钮布局','DISPOSITION DES BOUTONS');
addT('EDIT','ИЗМЕНИТЬ','EDITAR','编辑','MODIFIER');
addT('ADMIN PANEL','ПАНЕЛЬ АДМИНА','PANEL DE ADMIN','管理面板','PANNEAU ADMIN');
addT('OPEN','ОТКРЫТЬ','ABRIR','打开','OUVRIR');
addT('LANGUAGE','ЯЗЫК','IDIOMA','语言','LANGUE');
addT('CLOSE','ЗАКРЫТЬ','CERRAR','关闭','FERMER');
addT('ENTER','ВОЙТИ','ENTRAR','进入','ENTRER');
addT('SET','ЗАДАТЬ','FIJAR','设定','DÉFINIR');
addT('SET LEVEL (1-50)','УРОВЕНЬ (1-50)','NIVEL (1-50)','设置等级 (1-50)','NIVEAU (1-50)');
addT('+5000 COINS','+5000 МОНЕТ','+5000 MONEDAS','+5000 金币','+5000 PIÈCES');
addT('OPACITY','ПРОЗРАЧНОСТЬ','OPACIDAD','不透明度','OPACITÉ');
addT('RESET','СБРОС','REINICIAR','重置','RÉINITIALISER');
addT('CANCEL','ОТМЕНА','CANCELAR','取消','ANNULER');
addT('SAVE','СОХРАНИТЬ','GUARDAR','保存','ENREGISTRER');
addT('JOYSTICK','ДЖОЙСТИК','JOYSTICK','摇杆','JOYSTICK');
addT('HIT','УДАР','GOLPE','攻击','FRAPPE');
addT('JUMP','ПРЫЖОК','SALTO','跳跃','SAUT');
addT('BLOCK','БЛОК','BLOQUEO','格挡','PARADE');
addT('PAUSE','ПАУЗА','PAUSA','暂停','PAUSE');
addT('FULLSCREEN','ПОЛНЫЙ ЭКРАН','PANTALLA COMPLETA','全屏','PLEIN ÉCRAN');
addT('ULTIMATE','УЛЬТИМЕЙТ','DEFINITIVA','大招','ULTIME');
addT('Low: reduced resolution, no glow, fewer particles, simplified background.','Низкая: сниженное разрешение, без свечения, меньше частиц, упрощённый фон.','Baja: resolución reducida, sin brillo, menos partículas, fondo simplificado.','低：降低分辨率，无发光，粒子较少，简化背景。','Bas : résolution réduite, sans lueur, moins de particules, arrière-plan simplifié.');
addT('Medium: balanced resolution, light glow, most particles, full sky.','Средняя: сбалансированное разрешение, лёгкое свечение, большинство частиц, полное небо.','Media: resolución equilibrada, brillo suave, la mayoría de partículas, cielo completo.','中：均衡分辨率，轻微发光，大部分粒子，完整天空。','Moyen : résolution équilibrée, lueur légère, la plupart des particules, ciel complet.');
addT('High: full resolution, strong glow, all particles, fire trails, building windows and detail.','Высокая: полное разрешение, сильное свечение, все частицы, огненные следы, окна зданий и детали.','Alta: resolución completa, brillo intenso, todas las partículas, estelas de fuego, ventanas de edificios y detalles.','高：完整分辨率，强烈发光，全部粒子，火焰拖尾，建筑窗户与细节。','Élevé : pleine résolution, forte lueur, toutes les particules, traînées de feu, fenêtres et détails.');
addT('Please rotate your device','Поверните устройство','Gira tu dispositivo','请旋转您的设备','Veuillez faire pivoter votre appareil');
addT('Landscape mode is required to play','Для игры нужен горизонтальный режим','Se requiere modo horizontal para jugar','需要横屏模式才能游戏','Le mode paysage est requis pour jouer');
addT('SPEED','СКОРОСТЬ','VELOCIDAD','速度','VITESSE');
addT('RED STICK','КРАСНЫЙ СТИК','STICK ROJO','红色火柴人','STICK ROUGE');
addT('RED STICK FIGURE','КРАСНЫЙ СТИКМЕН','HOMBRE PALO ROJO','红色火柴人','BONHOMME BÂTON ROUGE');
addT('FROST','МОРОЗ','ESCARCHA','冰霜','GIVRE');
addT('VENOM','ЯД','VENENO','毒液','VENIN');
addT('VOLT','ВОЛЬТ','VOLTIO','雷电','VOLT');
addT('PHANTOM','ФАНТОМ','FANTASMA','幻影','FANTÔME');
addT('BLAZE','ПЛАМЯ','LLAMA','烈焰','FLAMME');
addT('TITAN','ТИТАН','TITÁN','泰坦','TITAN');
addT('SHADOW','ТЕНЬ','SOMBRA','暗影','OMBRE');
addT('SOLAR','СОЛЯР','SOLAR','太阳','SOLAIRE');
addT('CRIMSON','АЛЫЙ','CARMESÍ','猩红','CRAMOISI');
addT('AERO','АЭРО','AERO','疾风','AÉRO');
addT('MAGMA','МАГМА','MAGMA','熔岩','MAGMA');
addT('CYBER','КИБЕР','CÍBER','赛博','CYBER');
addT('SPECTRE','СПЕКТР','ESPECTRO','幽灵','SPECTRE');
addT('NOVA','НОВА','NOVA','新星','NOVA');
addT('LOG OUT','ВЫЙТИ ИЗ АККАУНТА','CERRAR SESIÓN','退出账号','SE DÉCONNECTER');
addT('Logged out of account','Вы вышли из аккаунта','Sesión cerrada','已退出账号','Déconnecté du compte');
addT('NEW LOCATION: VOLCANOES','НОВАЯ ЛОКАЦИЯ: ВУЛКАНЫ','NUEVA ZONA: VOLCANES','新区域：火山','NOUVELLE ZONE : VOLCANS');
addT('FIELDS','ПОЛЯ','CAMPOS','草原','PLAINES');
addT('VOLCANOES','ВУЛКАНЫ','VOLCANES','火山','VOLCANS');
addT('ASHEN','ПЕПЕЛ','CENIZA','灰烬','CENDRE');
addT('OBSIDIAN','ОБСИДИАН','OBSIDIANA','黑曜石','OBSIDIENNE');
addT('PYROCLAST','ПИРОКЛАСТ','PIROCLASTO','火碎流','PYROCLASTE');
addT('CALDERA','КАЛЬДЕРА','CALDERA','火山口','CALDEIRA');
addT('IGNIS','ИГНИС','IGNIS','伊格尼斯','IGNIS');
addT('WRAITH','ПРИЗРАК','ESPECTRO','幽魂','SPECTRE NOIR');
addT('TITANESS','ТИТАНИДА','TITANESA','女泰坦','TITANESSE');
addT('ADD SANDBOX','ДОБАВИТЬ ПЕСОЧНИЦУ','AÑADIR MODO LIBRE','添加沙盒模式','AJOUTER BAC À SABLE');
addT('ADDED (ON)','ДОБАВЛЕНО (ВКЛ)','AÑADIDO (ON)','已添加（开）','AJOUTÉ (ON)');
addT('SANDBOX MODE ADDED','РЕЖИМ ПЕСОЧНИЦЫ ДОБАВЛЕН','MODO LIBRE AÑADIDO','沙盒模式已添加','MODE BAC À SABLE AJOUTÉ');
addT('SANDBOX MODE REMOVED','РЕЖИМ ПЕСОЧНИЦЫ УБРАН','MODO LIBRE ELIMINADO','沙盒模式已移除','MODE BAC À SABLE RETIRÉ');
addT('QUESTS','ЗАДАНИЯ','MISIONES','任务','QUÊTES');
addT('EASY','ЛЁГКОЕ','FÁCIL','简单','FACILE');
addT('MEDIUM','СРЕДНЕЕ','MEDIA','中等','MOYEN');
addT('HARD','СЛОЖНОЕ','DIFÍCIL','困难','DIFFICILE');
addT('CLAIM','ЗАБРАТЬ','RECLAMAR','领取','RÉCLAMER');
addT('COMPLETED','ВЫПОЛНЕНО','COMPLETADO','已完成','TERMINÉ');
addT('Play 5 matches','Сыграй 5 матчей','Juega 5 partidas','进行5场对战','Jouez 5 matchs');
addT('Deal 3500 damage','Нанеси 3500 урона','Inflige 3500 de daño','造成3500点伤害','Infligez 3500 dégâts');
addT('Win 3 matches','Выиграй 3 матча','Gana 3 partidas','赢得3场对战','Gagnez 3 matchs');
addT('Block 12 attacks','Заблокируй 12 атак','Bloquea 12 ataques','格挡12次攻击','Bloquez 12 attaques');
addT('Win 7 matches','Выиграй 7 матчей','Gana 7 partidas','赢得7场对战','Gagnez 7 matchs');
addT('Deal 9000 damage','Нанеси 9000 урона','Inflige 9000 de daño','造成9000点伤害','Infligez 9000 dégâts');
addT('Win 5 Classic matches','Выиграй 5 боёв в Классике','Gana 5 partidas Clásicas','赢得5场经典对战','Gagnez 5 matchs Classiques');
addT('Use Ultimate 6 times','Используй ультимейт 6 раз','Usa la Definitiva 6 veces','使用终极技能6次','Utilisez l’Ultime 6 fois');
addT('Win 15 matches','Выиграй 15 матчей','Gana 15 partidas','赢得15场对战','Gagnez 15 matchs');
addT('Deal 20000 damage','Нанеси 20000 урона','Inflige 20000 de daño','造成20000点伤害','Infligez 20000 dégâts');
addT('Win 8 Campaign battles','Победи 8 раз в Кампании','Gana 8 batallas de Campaña','赢得8场战役对战','Gagnez 8 combats en Campagne');
addT('Win 12 Classic matches','Выиграй 12 боёв в Классике','Gana 12 partidas Clásicas','赢得12场经典对战','Gagnez 12 matchs Classiques');
addT('CLEAR CAMPAIGN','ПРОЙТИ КАМПАНИЮ','COMPLETAR CAMPAÑA','通关战役','TERMINER LA CAMPAGNE');
addT('100 WINS','100 ПОБЕД','100 VICTORIAS','100场胜利','100 VICTOIRES');
addT('COMPLETE H4CK3R REQUIREMENTS FIRST','СНАЧАЛА ВЫПОЛНИ УСЛОВИЯ ДЛЯ H4CK3R','COMPLETA ANTES LOS REQUISITOS DE H4CK3R','请先完成 H4CK3R 的解锁条件','REMPLISSEZ D’ABORD LES CONDITIONS DE H4CK3R');
addT('THE SECOND COMING','ВТОРОЕ ПРИШЕСТВИЕ','EL SEGUNDO ADVENIMIENTO','第二次降临','LE SECOND AVÈNEMENT');
addT('SECOND COMING','ВТОРОЕ ПРИШЕСТВИЕ','SEGUNDO ADVENIMIENTO','小橙','SECOND AVÈNEMENT');
addT('SECOND','СЕКОНД','SECOND','小橙','SECOND');
addT('HEAL','ЛЕЧЕНИЕ','CURACIÓN','治疗','SOIN');
addT('TELEKINESIS','ТЕЛЕКИНЕЗ','TELEQUINESIS','念力','TÉLÉKINÉSIE');
addT('TELEPORT SMASH','ТЕЛЕПОРТ-УДАР','GOLPE TELEPORT','瞬移重击','FRAPPE TÉLÉPORTÉE');
addT('USED','ИСП.','USADO','已用','UTILISÉ');
addT('GEMS','ГЕМЫ','GEMAS','宝石','GEMMES');
addT('+100 GEMS','+100 ГЕМОВ','+100 GEMAS','+100 宝石','+100 GEMMES');
addT('UPGRADE','УЛУЧШИТЬ','MEJORAR','升级','AMÉLIORER');
addT('UPGRADED','УЛУЧШЕНО','MEJORADO','已升级','AMÉLIORÉ');
addT('BUY CHARACTER FIRST','СНАЧАЛА КУПИ БОЙЦА','COMPRA AL LUCHADOR PRIMERO','请先购买该战士','ACHETEZ D’ABORD LE COMBATTANT');
addT('NOT ENOUGH GEMS','НЕДОСТАТОЧНО ГЕМОВ','GEMAS INSUFICIENTES','宝石不足','PAS ASSEZ DE GEMMES');
addT('4TH: EYE LASERS','4-Я: ЛАЗЕРЫ ИЗ ГЛАЗ','4.ª: LÁSERES OCULARES','4技能：激光眼','4E : LASERS OCULAIRES');
addT('4TH: GROUND SPIKES','4-Я: ШИПЫ ИЗ ЗЕМЛИ','4.ª: PINCHOS DEL SUELO','4技能：地刺','4E : PICS DU SOL');
addT('ABILITY 4','СПОСОБНОСТЬ 4','HABILIDAD 4','技能 4','CAPACITÉ 4');
addT('GROUND SPIKES','ШИПЫ ИЗ ЗЕМЛИ','PINCHOS DEL SUELO','地刺','PICS DU SOL');
addT('EYE LASERS','ЛАЗЕРЫ ИЗ ГЛАЗ','LÁSERES OCULARES','激光眼','LASERS OCULAIRES');
addT('NEW LOCATION: SNOW MOUNTAINS','НОВАЯ ЛОКАЦИЯ: СНЕЖНЫЕ ГОРЫ','NUEVA ZONA: MONTAÑAS NEVADAS','新区域：雪山','NOUVELLE ZONE : MONTAGNES ENNEIGÉES');
addT('SNOW MOUNTAINS','СНЕЖНЫЕ ГОРЫ','MONTAÑAS NEVADAS','雪山','MONTAGNES ENNEIGÉES');
addT('GLACIER','ГЛЕТЧЕР','GLACIAR','冰川','GLACIER');
addT('BLIZZARD','ВЬЮГА','VENTISCA','暴雪','BLIZZARD');
addT('AURORA','АВРОРА','AURORA','极光','AURORE');
addT('YETI','ЙЕТИ','YETI','雪人','YÉTI');
addT('FROSTKING','ЛЕДЯНОЙ КОРОЛЬ','REY HELADO','冰霜之王','ROI DU GIVRE');
addT('SHADOW DASH','ТЕНЕВОЙ РЫВОК','EMBESTIDA SOMBRÍA','暗影突袭','RUÉE DE L’OMBRE');
addT('CLOAK','ПЛАЩ','CAPA','隐匿斗篷','CAPE');
addT('FLOOR SLAM','УДАР О ПОЛ','GOLPE AL SUELO','震地重击','FRACAS AU SOL');
addT('HOLO SHIELD','ГОЛО-ЩИТ','ESCUDO HOLO','全息护盾','HOLO-BOUCLIER');
addT('PIG RAM','ТАРАН СВИНЬИ','EMBESTIDA CERDO','猪猪冲撞','CHARGE DE COCHON');
addT('DOUBLE KICK','ДВОЙНОЙ УДАР','DOBLE PATADA','二连踢','DOUBLE COUP');
addT('HP','ОЗ','PS','生命','PV');
addT('DMG','УРОН','DAÑO','伤害','DÉGÂTS');
addT('RATING','РЕЙТИНГ','CLASIFICATORIA','排位赛','CLASSEMENT');
addT('Climb the ranks','Поднимай рейтинг','Sube de rango','提升段位','Grimpez dans le classement');
addT('fight for MMR','сражайся за MMR','lucha por MMR','争夺 MMR','combattez pour le MMR');
addT('RATING (MMR)','РЕЙТИНГ (MMR)','PUNTUACIÓN (MMR)','排位 (MMR)','CLASSEMENT (MMR)');
addT('ADD MMR','ДОБАВИТЬ ММР','AÑADIR MMR','添加 MMR','AJOUTER MMR');
addT('ADD','ДОБАВИТЬ','AÑADIR','添加','AJOUTER');
addT('4TH: LIGHTNING','4-Я: МОЛНИЯ','4.ª: RELÁMPAGO','4技能：闪电','4E : ÉCLAIR');
addT('4TH: PANEL','4-Я: ПАНЕЛЬ','4.ª: PANEL','4技能：面板','4E : PANNEAU');
addT('LIGHTNING','МОЛНИЯ','RELÁMPAGO','闪电','ÉCLAIR');
addT('PANEL','ПАНЕЛЬ','PANEL','面板','PANNEAU');
addP(/^LEVEL (\d+)$/,'УРОВЕНЬ $1','NIVEL $1','第$1关','NIVEAU $1');
addP(/^VS (.+)$/,'ПРОТИВ $1','CONTRA $1','对战 $1','CONTRE $1');
addP(/^(.+) WINS$/,'ПОБЕЖДАЕТ $1','GANA $1','$1 获胜','$1 GAGNE');
addP(/^LEVEL (\d+) UNLOCKED$/,'УРОВЕНЬ $1 ОТКРЫТ','NIVEL $1 DESBLOQUEADO','第$1关已解锁','NIVEAU $1 DÉBLOQUÉ');
addP(/^COMPLETE LEVEL (\d+) FIRST$/,'СНАЧАЛА ПРОЙДИ УРОВЕНЬ $1','COMPLETA ANTES EL NIVEL $1','请先通过第$1关','TERMINEZ D’ABORD LE NIVEAU $1');
addP(/^CLEARED (\d+) \/ (\d+)$/,'ПРОЙДЕНО $1 / $2','SUPERADOS $1 / $2','已通关 $1 / $2','TERMINÉS $1 / $2');
addP(/^TOTAL ([\d,]+)$/,'ВСЕГО $1','TOTAL $1','总计 $1','TOTAL $1');
addP(/^\+(\d+) COINS$/,'+$1 МОНЕТ','+$1 MONEDAS','+$1 金币','+$1 PIÈCES');
addP(/^(\d+) COINS$/,'$1 МОНЕТ','$1 MONEDAS','$1 金币','$1 PIÈCES');
addP(/^LEVEL UP! LV (\d+)$/,'НОВЫЙ УРОВЕНЬ! УР. $1','¡SUBES DE NIVEL! NV $1','升级！Lv $1','NIVEAU SUPÉRIEUR ! NV $1');
addP(/^NEED ([\d,]+) MORE$/,'НУЖНО ЕЩЁ $1','FALTAN $1','还需 $1','IL EN FAUT $1 DE PLUS');
addP(/^UNLOCKED: (.+)$/,'ОТКРЫТО: $1','DESBLOQUEADO: $1','已解锁：$1','DÉBLOQUÉ : $1');
addP(/^ABILITY (\d)$/,'СПОСОБНОСТЬ $1','HABILIDAD $1','技能 $1','CAPACITÉ $1');
addP(/^UPGRADED: (.+)$/,'УЛУЧШЕНО: $1','MEJORADO: $1','已升级：$1','AMÉLIORÉ : $1');
addP(/^\+(\d+) GEMS$/,'+$1 ГЕМОВ','+$1 GEMAS','+$1 宝石','+$1 GEMMES');

function trCore(s){const D=DICT[LANG];if(D[s]!=null)return D[s];for(const p of PAT){const m=s.match(p[0]);if(m){const g=m.slice(1).map(x=>/^[\d,]+$/.test(x)?x:(trCore(x)||x));return p[1][LANG].replace(/\$(\d)/g,(_,i)=>g[i-1])}}return null}
function trText(raw){if(LANG==='en'||!/[A-Za-z]/.test(raw))return raw;const C=TC[LANG];if(C.has(raw))return C.get(raw);const m=raw.match(/^(\s*)([\s\S]*?)(\s*)$/),core=m[2];let out=raw;if(core){let r=trCore(core);if(r==null){const parts=core.split(/(\s*\u00b7\s*|\s{2,})/);if(parts.length>1){let ch=false;const o=parts.map((p,i)=>{if(i%2)return p;const x=trCore(p.trim());if(x!=null){ch=true;return x}return p});if(ch)r=o.join('')}}if(r!=null)out=m[1]+r+m[3]}if(C.size>600)C.clear();C.set(raw,out);return out}
function skipNode(n){const p=n.parentElement;if(!p)return true;const t=p.tagName;return t==='SCRIPT'||t==='STYLE'||t==='TEXTAREA'||!!p.closest('[data-nt],#ccA .cn b')}
function procText(n){if(skipNode(n))return;let r=REC.get(n);if(LANG==='en'){if(r){if(n.data===r.t)n.data=r.o;REC.delete(n)}return}if(!r||n.data!==r.t){r={o:n.data,t:null};REC.set(n,r)}const t=trText(r.o);r.t=t;if(n.data!==t)n.data=t}
function walkT(root){if(root.nodeType===3){procText(root);return}if(root.nodeType!==1)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const L=[];while((n=w.nextNode()))L.push(n);L.forEach(procText)}
const LOBS=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')procText(m.target);else m.addedNodes.forEach(walkT)}});
LOBS.observe(document.body,{childList:true,subtree:true,characterData:true});
function applyLang(l){
 LANG=LANGS.indexOf(l)>=0?l:'en';document.documentElement.lang=LANG;
 if(LANG!=='en'){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const L=[];while((n=w.nextNode()))L.push(n);L.forEach(x=>{const r=REC.get(x);if(r&&x.data===r.t){x.data=r.o}REC.delete(x)})}
 walkT(document.body);
 const ac=$('#admCode');if(ac)ac.placeholder=LANG==='en'?'CODE':({ru:'КОД',es:'CÓDIGO',zh:'代码',fr:'CODE'})[LANG];
 const am=$('#admMmr');if(am)am.placeholder=LANG==='en'?'AMOUNT':({ru:'КОЛИЧЕСТВО',es:'CANTIDAD',zh:'数量',fr:'QUANTITÉ'})[LANG];
 document.querySelectorAll('#langSeg button').forEach(b=>b.classList.toggle('on',b.dataset.l===LANG));
}
document.querySelectorAll('#langSeg button').forEach(b=>b.onclick=()=>{applyLang(b.dataset.l);saveSet()});

/* ===== Init & Start Loops ===== */
if(document.fonts&&document.fonts.load){document.fonts.load("900 32px 'Cinzel Decorative'").catch(()=>{});document.fonts.load('700 20px Rajdhani').catch(()=>{})}
syncSet();applyLang(LANG);prender();qBadge();sbSyncBtn();
showCh(ownedCh(selCh)?selCh:2);applyChar();applyLY();
pvLoop();requestAnimationFrame(loop);