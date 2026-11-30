/* js/ui-menus.js — меню, режимы, выбор бойца, превью */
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

