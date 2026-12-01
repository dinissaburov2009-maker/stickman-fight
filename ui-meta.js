/* js/ui-meta.js — магазин, песочница, квесты, настройки, админ-панель */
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
function syncSet(){document.querySelectorAll('[data-q]').forEach(b=>b.classList.toggle('on',+b.dataset.q===Q));document.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',+b.dataset.f===FPS));document.querySelectorAll('[data-bg]').forEach(b=>b.classList.toggle('on',+b.dataset.bg===BGID));document.querySelectorAll('[data-ai]').forEach(b=>b.classList.toggle('on',+b.dataset.ai===AIDIFF));document.querySelectorAll('[data-bl]').forEach(b=>b.classList.toggle('on',(+b.dataset.bl===1)===BLOOD));$('#qh').textContent=HT[Q]}
function saveSet(){try{localStorage.setItem('rba',JSON.stringify({q:Q,f:FPS,bg:BGID,l:LANG,ai:AIDIFF,bl:BLOOD?1:0}))}catch(_){}}
document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{Q=+b.dataset.q;setQualityClass(Q);BG=null;STAT=null;rs();saveSet();syncSet()});
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{FPS=+b.dataset.f;saveSet();syncSet()});
document.querySelectorAll('[data-bg]').forEach(b=>b.onclick=()=>{BGID=+b.dataset.bg;BG=null;STAT=null;saveSet();syncSet()});
document.querySelectorAll('[data-ai]').forEach(b=>b.onclick=()=>{AIDIFF=+b.dataset.ai;saveSet();syncSet()});
document.querySelectorAll('[data-bl]').forEach(b=>b.onclick=()=>{BLOOD=+b.dataset.bl===1;if(!BLOOD)bloodReset();saveSet();syncSet()});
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

