/* js/profile.js — данные выбора бойца, профиль, XP, MMR, награды, экспорт/импорт */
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

