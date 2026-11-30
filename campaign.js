/* js/campaign.js — карта кампании, интро, запуск боёв */
const CAMPLV=[null,
 {x:118,y:352,k:2,coin:100,xp:50},
 {x:292,y:238,k:5,coin:125,xp:75},
 {x:478,y:334,k:6,coin:175,xp:100},
 {x:686,y:222,k:7,coin:250,xp:150},
 {x:886,y:324,k:8,coin:350,xp:200},
 {x:1625,y:245,k:19,coin:400,xp:220},
 {x:1795,y:372,k:20,coin:450,xp:250},
 {x:1985,y:215,k:21,coin:500,xp:280},
 {x:2180,y:358,k:22,coin:600,xp:320},
 {x:2375,y:252,k:23,coin:800,xp:400},
 {x:3115,y:362,k:27,coin:900,xp:450},
 {x:3305,y:216,k:28,coin:1050,xp:520},
 {x:3495,y:380,k:29,coin:1200,xp:600},
 {x:3690,y:198,k:30,coin:1400,xp:700},
 {x:3885,y:292,k:31,coin:1800,xp:900}];

let CPR={d:0};
try{CPR.d=Math.max(0,Math.min(15,(JSON.parse(localStorage.getItem('rba_camp')||'{}').d)|0))}catch(_){}
const csave=()=>{try{localStorage.setItem('rba_camp',JSON.stringify({d:CPR.d}))}catch(_){}};

let CUT=null,CNEW=0,NXT=0,campX=0,campPanRaf=0,_cmpSeen=0;
const ez=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
const eob=u=>{const c=1.4,k=c+1;return 1+k*Math.pow(u-1,3)+c*Math.pow(u-1,2)};

function campSetView(x){
 campX=x;
 $('#campSvg').setAttribute('viewBox',x+' 0 1000 500');
 const b=$('#campLocBtn');
 if(b){
  b.style.display=CPR.d>=5?'':'none';
  b.textContent=CPR.d>=10?(x<750?'VOLCANOES':x<2250?'SNOW MOUNTAINS':'FIELDS'):(x>=750?'FIELDS':'VOLCANOES');
 }
}

function campPan(x0,x1,dur){
 cancelAnimationFrame(campPanRaf);
 const t0=performance.now();
 campSetView(x0);
 const step=now=>{
  const u=Math.min(1,(now-t0)/dur),e=ez(u);
  campSetView(x0+(x1-x0)*e);
  if(u<1)campPanRaf=requestAnimationFrame(step);
 };
 campPanRaf=requestAnimationFrame(step);
}

function campBG(){
 let s=91;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};let o='';
 const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="24" rx="20" ry="6" fill="rgba(0,60,0,.25)"/><rect x="-4" y="2" width="8" height="22" rx="2" fill="#7a4a22"/><circle cx="0" cy="-8" r="22" fill="#2f9a3d"/><circle cx="-11" cy="-15" r="14" fill="#43b24f"/><circle cx="11" cy="-11" r="12" fill="#3aa745"/><circle cx="-4" cy="-20" r="7" fill="#62c866" opacity=".8"/></g>`;
 const cloud=(x,y,k,d)=>`<g transform="translate(${x} ${y}) scale(${k})"><g class="cld" style="animation-duration:${d}s"><g fill="#fff" opacity=".95"><ellipse cx="0" cy="0" rx="40" ry="16"/><ellipse cx="-22" cy="-8" rx="24" ry="14"/><ellipse cx="14" cy="-14" rx="28" ry="16"/><ellipse cx="38" cy="-3" rx="22" ry="12"/></g></g></g>`;
 o+=`<rect x="-400" y="-300" width="1750" height="520" fill="url(#cSky)"/>`;
 o+=`<circle cx="905" cy="74" r="90" fill="#fff6b0" opacity=".28"/><circle cx="905" cy="74" r="56" fill="#fff6b0" opacity=".45"/><circle cx="905" cy="74" r="32" fill="#fffbe0"/>`;
 o+=cloud(130,70,1.3,70)+cloud(420,40,1,90)+cloud(690,95,1.5,80)+cloud(1040,45,1.1,100)+cloud(-120,100,1,110);
 o+=`<path d="M-400 200 L-250 120 L-120 182 L10 100 L150 188 L290 128 L430 192 L560 112 L700 186 L830 124 L970 192 L1100 118 L1250 186 L1350 135 L1350 260 L-400 260Z" fill="#a9c6ea"/>`;
 o+=`<path d="M-400 214 Q-200 150 -20 200 T330 196 T700 186 T1050 200 T1350 190 V300 H-400Z" fill="#78c568"/>`;
 o+=`<rect x="-400" y="214" width="1750" height="800" fill="url(#cGr)"/>`;
 o+=`<path d="M490 452C500 410 580 398 690 400C800 402 868 420 872 452C868 484 790 496 690 498C580 498 500 492 490 452Z" fill="#ead9a0"/>`;
 o+=`<path d="M868 448C910 452 940 466 958 520L1040 520C1010 470 950 432 872 430Z" fill="#ead9a0"/><path d="M866 452C905 456 930 470 946 520L1030 520C1000 478 945 442 870 440Z" fill="url(#cLake)"/>`;
 o+=`<path d="M502 452C510 416 586 408 690 410C792 412 856 424 860 452C856 480 788 488 690 490C586 490 510 486 502 452Z" fill="url(#cLake)"/>`;
 o+=`<g stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"><path class="shm" d="M560 440h50M640 456h70M740 436h60M600 470h40M770 468h50"/><path class="shm" style="animation-delay:-1.4s" d="M700 424h40M580 456h30M800 454h36M660 478h50"/></g>`;
 o+=`<ellipse cx="205" cy="480" rx="72" ry="21" fill="#ead9a0"/><ellipse cx="205" cy="480" rx="63" ry="15" fill="url(#cLake)"/><path class="shm" d="M180 478h28M214 484h22" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
 const fc=['#ffffff','#ffe14a','#ff7aa8','#c58bff','#ff8a4a'];
 for(let i=0;i<70;i++){const x=-20+R()*1040,y=232+R()*258;if(y>396&&x>470&&x<880)continue;if(y>455&&x>130&&x<285)continue;o+=`<circle cx="${x|0}" cy="${y|0}" r="${(2.2+R()*1.6).toFixed(1)}" fill="${fc[(R()*5)|0]}"/><circle cx="${x|0}" cy="${y|0}" r="1" fill="#ffd23a"/>`}
 for(let i=0;i<46;i++){const x=R()*1000,y=240+R()*250;o+=`<path d="M${x|0} ${y|0}l-3 -8M${x|0} ${y|0}l1 -10M${x|0} ${y|0}l4 -7" stroke="#3f9a35" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/>`}
 const T=[[40,262,1.1],[206,402,.9],[388,206,1],[596,176,.9],[600,330,.8],[790,170,.9],[958,226,1.1],[972,404,1],[76,456,1.2],[330,470,.9],[1000,330,.9],[1120,275,1.0],[1210,395,.9]].sort((a,b)=>a[1]-b[1]);
 for(const t of T)o+=tree(t[0],t[1],t[2]);
 return o;
}

function volcBG(){
 let s=307;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
 let o='<rect x="1310" y="-300" width="1490" height="525" fill="url(#vSky)"/>';
 o+='<rect x="1260" y="-300" width="120" height="525" fill="url(#vBlend)"/>';
 o+='<ellipse cx="2020" cy="215" rx="540" ry="120" fill="#ff4a10" opacity=".28"/>';
 const V=[[1680,220,175,130],[2010,225,210,165],[2360,220,185,140]];
 for(const[vx,vy,w,h]of V){
  o+=`<path d="M${vx-w} ${vy} L${vx-w*.22} ${vy-h} L${vx+w*.22} ${vy-h} L${vx+w} ${vy}Z" fill="#2a1114" stroke="#45191c" stroke-width="2"/>`;
  o+=`<ellipse cx="${vx}" cy="${vy-h}" rx="${w*.22}" ry="8" fill="#ff6a1a"/>`;
  o+=`<path d="M${vx-8} ${vy-h+2} Q${vx-18} ${vy-h*.5} ${vx+12} ${vy} L${vx+24} ${vy} Q${vx-4} ${vy-h*.5} ${vx+6} ${vy-h+2}Z" fill="url(#vLava)" opacity=".9"/>`;
  o+=`<circle cx="${vx}" cy="${vy-h-34}" r="36" fill="#3a2024" opacity=".45"/><circle cx="${vx+24}" cy="${vy-h-66}" r="48" fill="#2e181c" opacity=".35"/>`;
 }
 o+='<rect x="1310" y="214" width="1490" height="586" fill="url(#vGr)"/>';
 o+='<rect x="1260" y="214" width="120" height="586" fill="url(#vGBlend)"/>';
 o+='<path d="M1380 460 Q1700 410 1940 455 T2450 435 L2760 520 L1380 520Z" fill="#3b0c08"/>';
 o+='<path d="M1380 470 Q1700 422 1940 465 T2450 446 L2760 520 L1380 520Z" fill="url(#vLava)"/>';
 o+='<ellipse cx="1720" cy="310" rx="74" ry="18" fill="#3b0c08"/><ellipse cx="1720" cy="310" rx="64" ry="13" fill="url(#vLava)"/>';
 o+='<ellipse cx="2260" cy="308" rx="62" ry="15" fill="#3b0c08"/><ellipse cx="2260" cy="308" rx="52" ry="10" fill="url(#vLava)"/>';
 for(let i=0;i<18;i++){const x=1500+R()*1000,y=235+R()*180;
  o+=`<path d="M${x|0} ${y|0}l${(R()-.5)*44|0} ${(R()-.5)*22|0}l${(R()-.5)*36|0} ${(R()-.5)*18|0}" stroke="#ff5a12" stroke-width="2.2" fill="none" opacity=".65"/>`}
 o+='<g transform="translate(2045 318)">';
 o+='<ellipse cx="0" cy="34" rx="46" ry="11" fill="#000" opacity=".45"/>';
 o+='<path d="M-38 30 L-28 6 L28 6 L38 30Z" fill="#2b1418" stroke="#ff5a12" stroke-width="2"/>';
 o+='<path d="M-24 6 L-18 -8 L18 -8 L24 6Z" fill="#3a191e" stroke="#ff7a2a" stroke-width="1.8"/>';
 o+='<g fill="none" stroke-linecap="round" stroke-linejoin="round">';
 o+='<path d="M-14 0 L-8 -28 L0 -52 L8 -28 L14 0 M0 -52 L0 -84 M0 -78 L-20 -60 L-24 -38 M0 -78 L22 -96 L30 -116" stroke="#261014" stroke-width="13"/>';
 o+='<path d="M-14 0 L-8 -28 L0 -52 L8 -28 L14 0 M0 -52 L0 -84 M0 -78 L-20 -60 L-24 -38 M0 -78 L22 -96 L30 -116" stroke="#ff5a12" stroke-width="4" opacity=".8"/>';
 o+='<circle cx="0" cy="-98" r="13" fill="#261014" stroke="#ff6a1a" stroke-width="5"/>';
 o+='<circle cx="5" cy="-99" r="2.5" fill="#fff2a0"/>';
 o+='<path d="M30 -116 L44 -146" stroke="#ff9a2a" stroke-width="4.5"/><path d="M30 -116 L44 -146" stroke="#fff4c0" stroke-width="1.6"/>';
 o+='</g></g>';
 for(let i=0;i<24;i++){const x=1440+R()*1120,y=230+R()*220,sz=8+R()*16;if(y>420)continue;
  o+=`<path d="M${x|0} ${y|0}l${sz*.5|0} ${-sz|0}l${sz*.6|0} ${sz|0}Z" fill="#220e12" stroke="#52201c" stroke-width="1"/>`}
 for(let i=0;i<36;i++){const x=1450+R()*1100,y=40+R()*400;
  o+=`<circle cx="${x|0}" cy="${y|0}" r="${(1.5+R()*2).toFixed(1)}" fill="${R()<.5?'#ff8a1f':'#ffd23a'}" opacity=".8"/>`}
 return o;
}

function snowBG(){
 let s=613;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
 let o='<rect x="2810" y="-300" width="1600" height="525" fill="url(#sSky)"/>';
 o+='<rect x="2760" y="-300" width="120" height="525" fill="url(#sBlend)"/>';
 o+='<path d="M2860 95 Q3200 15 3520 80 T4180 55" fill="none" stroke="url(#sAur)" stroke-width="44" opacity=".32" stroke-linecap="round"/>';
 o+='<path d="M2940 120 Q3320 55 3680 105 T4240 80" fill="none" stroke="#34d399" stroke-width="22" opacity=".18" stroke-linecap="round"/>';
 const PK=[[2960,224,200,155],[3230,226,230,190],[3540,224,250,210],[3830,226,220,175],[4080,224,200,150]];
 for(const[px,py,w,h]of PK){
  o+=`<path d="M${px-w} ${py} L${px-w*.08} ${py-h} L${px+w*.08} ${py-h} L${px+w} ${py}Z" fill="#1e3a5f" stroke="#60a5fa" stroke-width="1.5"/>`;
  o+=`<path d="M${px-w*.46} ${py-h*.54} L${px-w*.08} ${py-h} L${px+w*.08} ${py-h} L${px+w*.46} ${py-h*.54} L${px+w*.2} ${py-h*.66} L${px} ${py-h*.5} L${px-w*.2} ${py-h*.65}Z" fill="#eef8ff" opacity=".94"/>`;
 }
 o+='<rect x="2810" y="214" width="1600" height="586" fill="url(#sGr)"/>';
 o+='<rect x="2760" y="214" width="120" height="586" fill="url(#sGBlend)"/>';
 o+='<path d="M2880 465 Q3180 418 3480 458 T4150 442 L4380 520 L2880 520Z" fill="#7dd3fc" opacity=".35"/>';
 o+='<ellipse cx="3495" cy="410" rx="145" ry="30" fill="#bae6fd" stroke="#fff" stroke-width="2" opacity=".82"/>';
 o+='<path class="shm" d="M3420 406h90M3465 418h75" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>';
 const pine=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="22" rx="18" ry="5" fill="rgba(10,30,60,.25)"/><rect x="-3" y="4" width="6" height="18" fill="#475569"/><path d="M-20 8L0 -18L20 8Z" fill="#1e4976"/><path d="M-15 -4L0 -28L15 -4Z" fill="#2563eb"/><path d="M-10 -15L0 -34L10 -15Z" fill="#eef8ff"/></g>`;
 for(const t of[[2940,260,1.1],[3035,410,.9],[3200,295,.85],[3620,270,.95],[3990,265,1.1],[3965,415,1.0],[3790,445,.9],[3360,460,.85]])o+=pine(t[0],t[1],t[2]);
 for(let i=0;i<20;i++){const x=2900+R()*1180,y=230+R()*220,sz=8+R()*14;if(y>425)continue;
  o+=`<path d="M${x|0} ${y|0}l${sz*.45|0} ${-sz|0}l${sz*.55|0} ${sz|0}Z" fill="#bae6fd" stroke="#e0f2fe" stroke-width="1" opacity=".75"/>`}
 for(let i=0;i<42;i++){const x=2860+R()*1280,y=30+R()*440;
  o+=`<circle cx="${x|0}" cy="${y|0}" r="${(1.4+R()*2.2).toFixed(1)}" fill="#fff" opacity="${(.45+R()*.45).toFixed(2)}"/>`}
 return o;
}

function campRender(nw){
 let o=`<defs><linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b7fd9"/><stop offset=".6" stop-color="#7cc4f5"/><stop offset="1" stop-color="#d9f2ff"/></linearGradient>
 <linearGradient id="cGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78c568"/><stop offset=".12" stop-color="#93d85f"/><stop offset="1" stop-color="#4fae3a"/></linearGradient>
 <linearGradient id="cLake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdcf8"/><stop offset="1" stop-color="#2f8fd4"/></linearGradient>
 <linearGradient id="vSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14050c"/><stop offset=".55" stop-color="#3d0e14"/><stop offset="1" stop-color="#962414"/></linearGradient>
 <linearGradient id="vBlend" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7cc4f5" stop-opacity="1"/><stop offset="1" stop-color="#3d0e14" stop-opacity="0"/></linearGradient>
 <linearGradient id="vGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1614"/><stop offset=".35" stop-color="#250c0e"/><stop offset="1" stop-color="#120508"/></linearGradient>
 <linearGradient id="vGBlend" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#64b848" stop-opacity="1"/><stop offset="1" stop-color="#250c0e" stop-opacity="0"/></linearGradient>
 <linearGradient id="vLava" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff4a10"/><stop offset=".5" stop-color="#ffb02a"/><stop offset="1" stop-color="#ff3b10"/></linearGradient>
 <linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07152a"/><stop offset=".55" stop-color="#183b6b"/><stop offset="1" stop-color="#68aedc"/></linearGradient>
 <linearGradient id="sBlend" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d0e14" stop-opacity="1"/><stop offset="1" stop-color="#183b6b" stop-opacity="0"/></linearGradient>
 <linearGradient id="sGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbeafe"/><stop offset=".25" stop-color="#93c5fd"/><stop offset="1" stop-color="#3b82f6"/></linearGradient>
 <linearGradient id="sGBlend" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#250c0e" stop-opacity="1"/><stop offset="1" stop-color="#93c5fd" stop-opacity="0"/></linearGradient>
 <linearGradient id="sAur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#34d399"/><stop offset=".5" stop-color="#38bdf8"/><stop offset="1" stop-color="#818cf8"/></linearGradient>
 <radialGradient id="cNo" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#ffe680"/><stop offset=".6" stop-color="#ffa51f"/><stop offset="1" stop-color="#d8560a"/></radialGradient>
 <radialGradient id="cNd" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#9af0a8"/><stop offset=".6" stop-color="#32b85a"/><stop offset="1" stop-color="#14773a"/></radialGradient>
 <radialGradient id="cNl" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#b9c0cc"/><stop offset="1" stop-color="#5d6573"/></radialGradient>
 <radialGradient id="cVo" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#fff090"/><stop offset=".5" stop-color="#ff5a12"/><stop offset="1" stop-color="#990f08"/></radialGradient>
 <radialGradient id="cVd" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#9af0a8"/><stop offset=".6" stop-color="#28a74e"/><stop offset="1" stop-color="#12662e"/></radialGradient>
 <radialGradient id="cVl" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#6b5658"/><stop offset="1" stop-color="#2c1d22"/></radialGradient>
 <radialGradient id="cSo" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#38bdf8"/><stop offset="1" stop-color="#0369a1"/></radialGradient>
 <radialGradient id="cSd" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#9af0a8"/><stop offset=".6" stop-color="#28a74e"/><stop offset="1" stop-color="#12662e"/></radialGradient>
 <radialGradient id="cSl" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#94a3b8"/><stop offset="1" stop-color="#334155"/></radialGradient></defs>`+campBG()+volcBG()+snowBG();
 const WDS=[[-30,30],[30,-30],[-40,40],[35,-35],[0,-40],[-35,35],[35,-35],[-35,35],[30,-30],[0,-40],[-35,35],[35,-35],[-35,35],[30,-30]];
 for(let i=1;i<=14;i++)if(CPR.d>=i){
  const a=CAMPLV[i],b=CAMPLV[i+1],dx=b.x-a.x,w=WDS[i-1],
   dd=`M${a.x} ${a.y}C${a.x+dx*.35} ${a.y+w[0]} ${a.x+dx*.65} ${b.y+w[1]} ${b.x} ${b.y}`,
   an=nw===i?' an':'',vc=i>=10?'s':(i>=5?'v':'');
  o+=`<path class="ln ${vc}o${an}" pathLength="1" d="${dd}"/><path class="ln ${vc}i${an}" pathLength="1" d="${dd}"/>`;
 }
 for(let i=1;i<=15;i++){
  const L=CAMPLV[i],st=i<=CPR.d?'done':(i===CPR.d+1&&i<=15?'open':'lock'),isNew=nw&&i===nw+1&&st==='open';
  const nm=CHS[L.k].short,rwt=st!=='lock'?`${L.coin} COINS \u00b7 ${L.xp} XP`:'';
  let ic;
  if(st==='lock')ic=`<rect x="-10" y="-3" width="20" height="16" rx="3" fill="#2b313b"/><path d="M-6 -3v-5a6 6 0 0 1 12 0v5" fill="none" stroke="#2b313b" stroke-width="3.4" stroke-linecap="round"/><circle cx="0" cy="5" r="2.2" fill="#b9c0cc"/>`;
  else ic=`<text class="nn" y="11">${i}</text>`+(st==='done'?`<circle cx="24" cy="-24" r="11" fill="#1fa84a" stroke="#fff" stroke-width="2.5"/><path d="M19 -24l4 4 7 -8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`:'');
  o+=`<g class="nd ${i>=11?'snow ':(i>=6?'volc ':'')}${st}${isNew?' new':''}" data-l="${i}" transform="translate(${L.x} ${L.y})"><g class="ni"><ellipse cx="0" cy="30" rx="30" ry="8" fill="rgba(0,0,0,.35)"/><circle class="halo" r="46"/><circle class="nb" r="32"/>${ic}</g><text class="nl" y="64">${nm}</text>${rwt?`<text class="nrw" y="80">${rwt}</text>`:''}</g>`;
 }
 $('#campSvg').innerHTML=o;
 $('#campProg').textContent='CLEARED '+CPR.d+' / 15';
}

function campOpen(nw){
 $('#camp').style.display='block';
 campRender(nw||0);
 const bn=$('#campBanner');bn.classList.remove('on');
 const tr=typeof trText==='function'?trText:s=>s;
 if(nw===5){
  bn.textContent=tr('NEW LOCATION: VOLCANOES');campSetView(0);
  setTimeout(()=>{if($('#camp').style.display==='block'){bn.classList.add('on');campPan(0,1500,2600)}},450);
  setTimeout(()=>bn.classList.remove('on'),3600);
 }else if(nw===10){
  bn.textContent=tr('NEW LOCATION: SNOW MOUNTAINS');campSetView(1500);
  setTimeout(()=>{if($('#camp').style.display==='block'){bn.classList.add('on');campPan(1500,3000,2600)}},450);
  setTimeout(()=>bn.classList.remove('on'),3600);
 }else if(CPR.d>=10){campSetView(3000)}
 else if(CPR.d>=5){campSetView(1500)}
 else{campSetView(0)}
}

function campMsg(t){const m=$('#campMsg');m.textContent=t;m.classList.add('on');clearTimeout(campMsg.t);campMsg.t=setTimeout(()=>m.classList.remove('on'),1800)}

$('#campSvg').addEventListener('click',e=>{
 NXT++;
 const n=e.target.closest('.nd');if(!n)return;
 const i=+n.dataset.l;
 if(i>15||i>CPR.d+1){
  const ni=n.querySelector('.ni');ni.classList.remove('shake');void ni.getBoundingClientRect();ni.classList.add('shake');
  campMsg(i>15?'COMING SOON':'COMPLETE LEVEL '+(i-1)+' FIRST');return;
 }
 CMP=i;TR=false;SB=false;
 $('#camp').style.display='none';$('#select').style.display='flex';
 $('#select .cslabel').textContent='LEVEL '+i+' \u00b7 VS '+CHS[CAMPLV[i].k].short;
 typeof selRefresh==='function'&&selRefresh();
});
$('#campBack').onclick=()=>{NXT++;cancelAnimationFrame(campPanRaf);$('#campBanner').classList.remove('on');$('#camp').style.display='none';$('#mode').style.display='flex'};
$('#campLocBtn').onclick=()=>{const tx=CPR.d>=10?(campX<750?1500:campX<2250?3000:0):(campX>=750?0:1500);campPan(campX,tx,1400)};
$('#mCamp').onclick=()=>{RT=false;$('#mode').style.display='none';CMP=0;campOpen(0)};

function showCd(txt,go){const e=$('#cdn');if(!e)return;e.textContent=txt;e.className=go?'go':'';e.style.animation='none';void e.offsetWidth;e.style.animation=''}

function cutStep(dt){
 const C=CUT,t=(C.t+=dt),W=innerWidth,H=innerHeight,s=C.s,L=(a,b,u)=>a+(b-a)*u,B=document.body.classList;
 const yc=H*.5-s*.6,xa=W*.5-s-W*.08,xb=W*.5+W*.08;
 if(!C.ra){C.ra=$('#icoA').getBoundingClientRect();C.rb=$('#icoB').getBoundingClientRect()}
 if(C.a){
  let ax,ay,as,bx,by,bs,nm=1,bg=1,vs=1;
  if(t<.6){const u=eob(clp(t/.6,0,1));ax=L(-s-60,xa,u);bx=L(W+60,xb,u);ay=by=yc;as=bs=s}
  else if(t<1.7){ax=xa;bx=xb;ay=by=yc+Math.sin(t*4)*3;as=bs=s}
  else if(t<2.4){
   const u=ez(clp((t-1.7)/.7,0,1)),ra=C.ra,rb=C.rb;
   ax=L(xa,ra.left,u);ay=L(yc,ra.top,u);as=L(s,ra.width,u);
   bx=L(xb,rb.left,u);by=L(yc,rb.top,u);bs=L(s,rb.width,u);
   nm=1-clp(u*2,0,1);bg=1-u;vs=1-clp(u*2.5,0,1);
  }else{C.a.remove();C.b.remove();C.bg.remove();C.vs.remove();C.a=C.b=null;B.remove('cuth')}
  if(C.a){
   C.a.style.cssText='left:'+ax+'px;top:'+ay+'px;width:'+as+'px;height:'+as+'px';
   C.b.style.cssText='left:'+bx+'px;top:'+by+'px;width:'+bs+'px;height:'+bs+'px';
   C.a.lastChild.style.opacity=C.b.lastChild.style.opacity=nm;C.bg.style.opacity=bg;C.vs.style.opacity=vs;
  }
 }
 if(t>=2.5){const u=clp((t-2.5)/.6,0,1);P.dla=E.dla=u;if(!C.sp){C.sp=1;spark(P.x,FL-6,14,'#ffffff');spark(E.x,FL-6,14,'#ffe08a')}}
 const ST=[[3.2,'3'],[4,'2'],[4.8,'1'],[5.6,'FIGHT!']];
 for(let i=0;i<4;i++)if(t>=ST[i][0]&&C.cd<i){C.cd=i;showCd(ST[i][1],i===3)}
 if(t>=5.6){P.dla=E.dla=1;B.remove('cutc','cuth');CUT=null;setTimeout(()=>{if(!CUT)$('#intro').style.display='none'},900)}
}

function startIntro(sub){
 const I=$('#intro'),s=Math.round(Math.min(innerHeight*.34,150));
 I.innerHTML='<div class="cbg"></div><div class="cvs">VS</div><div id="cdn"></div>';
 const mkc=(id,k,nick,lb)=>{
  const d=document.createElement('div');d.className='cc';d.id=id;
  d.innerHTML='<div class="hi"><svg viewBox="0 0 48 48"><use href="#'+HDS[k]+'" width="100%" height="100%"/></svg></div><div class="cn"><b></b><small></small></div>';
  d.firstChild.style.setProperty('--ic',CHS[k].cc);
  d.querySelector('b').textContent=nick;d.querySelector('small').textContent=lb;
  d.style.cssText='left:-400px;top:0;width:'+s+'px;height:'+s+'px';
  I.appendChild(d);return d;
 };
 const pName=(typeof PR!=='undefined'&&PR.name)||'PLAYER';
 CUT={t:0,s,a:mkc('ccA',P.k,pName,CHS[P.k].short),b:mkc('ccB',E.k,CHS[E.k].short,sub),bg:I.querySelector('.cbg'),vs:I.querySelector('.cvs'),ra:null,rb:null,sp:0,cd:-1};
 I.style.display='block';
}

function campBegin(){
 SB=false;TR=false;CH=CHS[selCh];document.body.classList.remove('spec');
 $('#select').style.display='none';$('#camp').style.display='none';
 typeof applyChar==='function'&&applyChar();
 $('#battle').style.display='block';$('#end').style.display='none';
 $('#again').textContent='RESTART';$('#endMenu').textContent='MAP';$('#endNext').style.display='none';
 run=true;start();P.dla=E.dla=0;
 document.body.classList.add('cutc','cuth');
 startIntro('LEVEL '+CMP);
}

function classicBegin(){
 SB=false;TR=false;CMP=0;CH=CHS[selCh];document.body.classList.remove('spec');
 $('#select').style.display='none';
 typeof applyChar==='function'&&applyChar();
 $('#battle').style.display='block';$('#end').style.display='none';
 $('#again').textContent='AGAIN';$('#endMenu').textContent='MENU';$('#endNext').style.display='none';
 run=true;start();P.dla=E.dla=0;
 document.body.classList.add('cutc','cuth');
 const mmr=typeof PR!=='undefined'&&PR.mmr!=null?PR.mmr:200;
 startIntro(RT?('RATING \u00b7 '+mmr+' MMR'):'CLASSIC');
}

function campMenu(){
 if(!CMP){typeof toMenuFn==='function'&&toMenuFn();return}
 resetUlt();paused=false;run=false;CUT=null;
 $('#pause').style.display='none';$('#battle').style.display='none';
 $('#end').style.display='none';$('#intro').style.display='none';
 document.body.classList.remove('cutc','cuth','spec');
 const n=CNEW;CNEW=0;campOpen(n);
}

function campNext(){
 if(!CMP||CMP>=15)return;
 const lv=CMP,tok=++NXT;CNEW=lv;campMenu();
 setTimeout(()=>{
  if(tok!==NXT||$('#camp').style.display!=='block')return;
  const nd=$('#campSvg .nd[data-l="'+(lv+1)+'"]');
  if(!nd||nd.classList.contains('lock'))return;
  nd.classList.add('tap');
  setTimeout(()=>{
   if(tok!==NXT||$('#camp').style.display!=='block')return;
   nd.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  },400);
 },(lv===5||lv===10)?3500:2100);
}
$('#endNext').onclick=campNext;

function campArena(){
 const g=ctx,hi=QD[Q].bgd;let s=777;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
 let gr=g.createLinearGradient(0,0,0,500);gr.addColorStop(0,'#2b7fd9');gr.addColorStop(.5,'#6fbcf2');gr.addColorStop(1,'#d9f2ff');g.fillStyle=gr;g.fillRect(-20,-20,AW+40,540);
 let sg=g.createRadialGradient(1180,120,0,1180,120,300);sg.addColorStop(0,'rgba(255,250,210,.95)');sg.addColorStop(.18,'rgba(255,244,180,.55)');sg.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=sg;g.fillRect(800,-20,AW-700,520);
 g.fillStyle='#fffbe6';g.beginPath();g.arc(1180,120,40,0,6.283);g.fill();
 const cl=(x,y,k)=>{g.fillStyle='rgba(255,255,255,.93)';for(const[a,b,r]of[[0,0,34],[40,-16,42],[88,-4,36],[126,8,28],[42,14,32],[84,16,28]]){g.beginPath();g.arc(x+a*k,y+b*k,r*k,0,6.283);g.fill()}};
 const CL=[[120,110,1.2],[420,70,1],[760,150,1.3],[1000,70,.9],[1330,200,1.1],[600,230,.8]];for(let i=0;i<(hi?CL.length:3);i++)cl(CL[i][0],CL[i][1],CL[i][2]);
 const ridge=(base,amp,col,ph,st)=>{g.fillStyle=col;g.beginPath();g.moveTo(-20,520);g.lineTo(-20,base);for(let x=-20;x<=AW+60;x+=st){g.lineTo(x,base-amp*(.55+.45*Math.sin(x*.0045+ph))*(.6+.4*R()))}g.lineTo(AW+20,520);g.closePath();g.fill()};
 ridge(440,170,'#a9c3e6',1,70);ridge(468,100,'#8fb4d6',3,55);
 g.fillStyle='#7fc46c';g.beginPath();g.moveTo(-20,520);g.lineTo(-20,462);g.bezierCurveTo(200,438,360,476,560,466);g.bezierCurveTo(800,452,1000,478,1200,458);g.bezierCurveTo(1350,446,1450,462,AW+20,456);g.lineTo(AW+20,520);g.fill();
 if(hi)for(let i=0;i<34;i++){const x=300+R()*900,y=455+R()*10,r=5+R()*5;g.fillStyle=R()<.5?'#3f8f4a':'#4aa055';g.beginPath();g.arc(x,y,r,0,6.283);g.fill()}
 const lake=()=>{g.beginPath();g.moveTo(300,520);g.bezierCurveTo(330,470,520,462,750,464);g.bezierCurveTo(980,462,1170,470,1200,520);g.bezierCurveTo(1170,572,980,580,750,580);g.bezierCurveTo(520,580,330,572,300,520);g.closePath()};
 let lg=g.createLinearGradient(0,462,0,580);lg.addColorStop(0,'#a3e4fa');lg.addColorStop(1,'#2d8cd2');
 lake();g.lineWidth=10;g.strokeStyle='#ead9a0';g.stroke();g.fillStyle=lg;g.fill();
 g.save();lake();g.clip();
 let gl=g.createLinearGradient(1100,0,1180,0);gl.addColorStop(0,'rgba(255,255,255,0)');gl.addColorStop(.5,'rgba(255,255,255,.45)');gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(1060,462,160,120);
 g.fillStyle='rgba(255,255,255,.4)';for(let i=0;i<(hi?30:10);i++)g.fillRect(320+R()*860,478+R()*92,18+R()*70,2);
 g.fillStyle='rgba(70,120,170,.18)';g.fillRect(300,466,900,16);
 g.restore();
 let hg=g.createLinearGradient(0,430,0,600);hg.addColorStop(0,'#74cc5e');hg.addColorStop(1,'#3f9e38');g.fillStyle=hg;
 g.beginPath();g.moveTo(-20,600);g.lineTo(-20,452);g.bezierCurveTo(120,430,260,470,420,540);g.lineTo(520,600);g.fill();
 g.beginPath();g.moveTo(AW+20,600);g.lineTo(AW+20,458);g.bezierCurveTo(AW-130,436,AW-270,478,AW-430,546);g.lineTo(AW-520,600);g.fill();
 const tree=(x,y,k)=>{g.fillStyle='rgba(0,50,0,.25)';g.beginPath();g.ellipse(x,y+24*k,22*k,6*k,0,0,6.283);g.fill();g.fillStyle='#7a4a22';g.fillRect(x-4*k,y+2*k,8*k,22*k);
  for(const[a,b,r,c]of[[0,-8,22,'#2f9a3d'],[-11,-15,14,'#43b24f'],[11,-11,12,'#3aa745'],[-4,-20,7,'#62c866']]){g.fillStyle=c;g.beginPath();g.arc(x+a*k,y+b*k,r*k,0,6.283);g.fill()}};
 for(const t of[[70,498,1.5],[190,508,1.2],[300,528,.9],[AW-80,502,1.5],[AW-200,512,1.2],[AW-320,532,.9]])tree(t[0],t[1],t[2]);
 let mg=g.createLinearGradient(0,545,0,FL);mg.addColorStop(0,'#8ee063');mg.addColorStop(1,'#6fcb4c');g.fillStyle=mg;
 g.beginPath();g.moveTo(-20,566);g.bezierCurveTo(300,548,620,578,900,560);g.bezierCurveTo(1150,546,1340,572,AW+20,560);g.lineTo(AW+20,FL);g.lineTo(-20,FL);g.fill();
 g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;g.beginPath();g.moveTo(-20,566);g.bezierCurveTo(300,548,620,578,900,560);g.bezierCurveTo(1150,546,1340,572,AW+20,560);g.stroke();
 let fg=g.createLinearGradient(0,FL,0,AH+60);fg.addColorStop(0,'#5fc040');fg.addColorStop(1,'#276f24');g.fillStyle=fg;g.fillRect(-20,FL,AW+40,AH-FL+70);
 g.fillStyle='rgba(255,255,255,.2)';g.fillRect(-20,FL-1,AW+40,2);
 const fc=['#ffffff','#ffe14a','#ff7aa8','#c58bff','#ff8a4a'];
 for(let i=0;i<(hi?90:36);i++){const x=R()*AW,y=575+R()*170;g.fillStyle=fc[(R()*5)|0];g.beginPath();g.arc(x,y,2.4+R()*1.8,0,6.283);g.fill();g.fillStyle='#ffd23a';g.beginPath();g.arc(x,y,1,0,6.283);g.fill()}
 g.lineCap='round';g.lineWidth=2;g.strokeStyle='rgba(20,90,25,.45)';g.beginPath();
 for(let i=0;i<(hi?200:70);i++){const x=R()*AW,y=FL+8+R()*(AH-FL),h=6+R()*10;g.moveTo(x,y);g.lineTo(x+(R()-.5)*5,y-h)}g.stroke();
 g.strokeStyle='#a4ee72';g.lineWidth=2.4;g.beginPath();
 for(let x=0;x<AW;x+=11){const h=7+R()*7;g.moveTo(x,FL+1);g.lineTo(x-2,FL-h);g.moveTo(x+3,FL+1);g.lineTo(x+4,FL-h*.8)}g.stroke();
 if(hi){const v=g.createRadialGradient(AW/2,AH/2,AH/2,AW/2,AH/2,AH*1.24);v.addColorStop(0,'rgba(0,30,60,0)');v.addColorStop(1,'rgba(0,30,60,.28)');g.fillStyle=v;g.fillRect(-20,-20,AW+40,AH+80)}
}

function volcArena(){
 const g=ctx,hi=QD[Q].bgd;let s=919;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
 let gr=g.createLinearGradient(0,0,0,540);gr.addColorStop(0,'#12040a');gr.addColorStop(.5,'#3d0d12');gr.addColorStop(1,'#8c2212');g.fillStyle=gr;g.fillRect(-20,-20,AW+40,560);
 let gl=g.createRadialGradient(AW/2,440,0,AW/2,440,520);gl.addColorStop(0,'rgba(255,110,20,.55)');gl.addColorStop(1,'rgba(255,40,10,0)');g.fillStyle=gl;g.fillRect(0,0,AW,560);
 const V=[[240,480,260,290],[1260,485,290,320]];
 for(const[vx,vy,w,h]of V){
  g.fillStyle='#1f090e';g.beginPath();g.moveTo(vx-w,vy);g.lineTo(vx-w*.2,vy-h);g.lineTo(vx+w*.2,vy-h);g.lineTo(vx+w,vy);g.closePath();g.fill();
  g.fillStyle='#ff6a1a';g.beginPath();g.ellipse(vx,vy-h,w*.2,8,0,0,6.283);g.fill();
  g.fillStyle='#ff8a1f';g.beginPath();g.moveTo(vx-10,vy-h+2);g.quadraticCurveTo(vx-26,vy-h*.5,vx+14,vy);g.lineTo(vx+32,vy);g.quadraticCurveTo(vx-6,vy-h*.5,vx+8,vy-h+2);g.fill();
  if(hi)for(let i=0;i<4;i++){g.fillStyle=`rgba(50,24,28,${.35-i*.06})`;g.beginPath();g.arc(vx+i*24,vy-h-35-i*38,34+i*14,0,6.283);g.fill()}
 }
 let lv=g.createLinearGradient(0,470,0,580);lv.addColorStop(0,'#ff4a10');lv.addColorStop(.5,'#ffb02a');lv.addColorStop(1,'#c41808');
 g.fillStyle=lv;g.fillRect(-20,480,AW+40,90);
 g.save();g.translate(AW/2,495);
 g.fillStyle='#240a0e';g.fillRect(-70,-28,140,42);g.strokeStyle='#ff5a12';g.lineWidth=3;g.strokeRect(-70,-28,140,42);
 g.lineCap=g.lineJoin='round';
 g.strokeStyle='#1b070a';g.lineWidth=20;g.beginPath();g.moveTo(-24,-28);g.lineTo(-14,-82);g.lineTo(0,-125);g.lineTo(14,-82);g.lineTo(24,-28);g.moveTo(0,-125);g.lineTo(0,-185);g.moveTo(0,-174);g.lineTo(-36,-142);g.lineTo(-42,-100);g.moveTo(0,-174);g.lineTo(42,-206);g.lineTo(58,-244);g.stroke();
 g.strokeStyle='#ff5a12';g.lineWidth=5;g.stroke();
 g.fillStyle='#1b070a';g.strokeStyle='#ff6a1a';g.lineWidth=7;g.beginPath();g.arc(0,-212,24,0,6.283);g.fill();g.stroke();
 g.fillStyle='#fff3b0';g.beginPath();g.arc(8,-214,4,0,6.283);g.fill();
 g.strokeStyle='#ffb02a';g.lineWidth=6;g.beginPath();g.moveTo(58,-244);g.lineTo(86,-296);g.stroke();
 g.restore();
 let fg=g.createLinearGradient(0,FL,0,AH+60);fg.addColorStop(0,'#2c1216');fg.addColorStop(1,'#0d0407');g.fillStyle=fg;g.fillRect(-20,FL,AW+40,AH-FL+70);
 g.fillStyle='#ff4a10';g.fillRect(-20,FL-3,AW+40,5);
 if(hi){g.strokeStyle='#ff6a1a';g.lineWidth=2;g.beginPath();for(let i=0;i<22;i++){const x=R()*AW,y=FL+12+R()*(AH-FL-20);g.moveTo(x,y);g.lineTo(x+(R()-.5)*60,y+(R()-.5)*24)}g.stroke()}
}

function snowArena(){
 const g=ctx,hi=QD[Q].bgd;let s=409;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
 let gr=g.createLinearGradient(0,0,0,540);gr.addColorStop(0,'#061428');gr.addColorStop(.52,'#163d70');gr.addColorStop(1,'#7ec8f2');g.fillStyle=gr;g.fillRect(-20,-20,AW+40,560);
 let au=g.createLinearGradient(120,40,1380,220);au.addColorStop(0,'rgba(52,211,153,0)');au.addColorStop(.3,'rgba(52,211,153,.28)');au.addColorStop(.7,'rgba(56,189,248,.30)');au.addColorStop(1,'rgba(129,140,248,0)');
 g.strokeStyle=au;g.lineWidth=46;g.lineCap='round';g.beginPath();g.moveTo(80,150);g.bezierCurveTo(420,40,1040,190,1420,75);g.stroke();
 const PK=[[180,500,280,310],[530,505,310,360],[940,505,340,390],[1310,500,290,330]];
 for(const[px,py,w,h]of PK){
  g.fillStyle='#1c385b';g.beginPath();g.moveTo(px-w,py);g.lineTo(px-w*.08,py-h);g.lineTo(px+w*.08,py-h);g.lineTo(px+w,py);g.closePath();g.fill();
  g.fillStyle='#eef8ff';g.beginPath();g.moveTo(px-w*.45,py-h*.55);g.lineTo(px-w*.08,py-h);g.lineTo(px+w*.08,py-h);g.lineTo(px+w*.45,py-h*.55);g.lineTo(px+w*.18,py-h*.68);g.lineTo(px,py-h*.5);g.lineTo(px-w*.18,py-h*.66);g.closePath();g.fill();
 }
 let lk=g.createLinearGradient(0,475,0,585);lk.addColorStop(0,'#bae6fd');lk.addColorStop(1,'#38bdf8');
 g.fillStyle=lk;g.fillRect(-20,485,AW+40,100);
 g.fillStyle='rgba(255,255,255,.38)';for(let i=0;i<22;i++)g.fillRect(R()*AW,492+R()*80,25+R()*90,2.5);
 const pine=(x,y,k)=>{g.fillStyle='rgba(10,30,60,.25)';g.beginPath();g.ellipse(x,y+24*k,20*k,6*k,0,0,6.283);g.fill();g.fillStyle='#334155';g.fillRect(x-4*k,y+4*k,8*k,20*k);
  for(const[w,h,dy,c]of[[24,28,8,'#1e4976'],[18,26,-6,'#2563eb'],[12,22,-18,'#eef8ff']]){g.fillStyle=c;g.beginPath();g.moveTo(x-w*k,y+dy*k);g.lineTo(x,y+(dy-h)*k);g.lineTo(x+w*k,y+dy*k);g.closePath();g.fill()}};
 for(const t of[[75,515,1.5],[195,525,1.2],[AW-85,515,1.5],[AW-210,528,1.15]])pine(t[0],t[1],t[2]);
 let fg=g.createLinearGradient(0,FL,0,AH+60);fg.addColorStop(0,'#e0f2fe');fg.addColorStop(.35,'#93c5fd');fg.addColorStop(1,'#1e3a8a');g.fillStyle=fg;g.fillRect(-20,FL,AW+40,AH-FL+70);
 g.fillStyle='#ffffff';g.fillRect(-20,FL-3,AW+40,5);
 if(hi){g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<60;i++){g.beginPath();g.arc(R()*AW,R()*560,1.5+R()*2.2,0,6.283);g.fill()}
  g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=2;g.beginPath();for(let i=0;i<24;i++){const x=R()*AW,y=FL+12+R()*(AH-FL-20);g.moveTo(x,y);g.lineTo(x+(R()-.5)*60,y+(R()-.5)*22)}g.stroke()}
}

{const _s=start;start=function(){if(SB)CMP=0;const c=CMP?(CMP>=11?3:(CMP>=6?2:1)):0;if(c!==_cmpSeen){_cmpSeen=c;STAT=null}$('#endNext').style.display='none';_s()}}
{const _a=arena;arena=function(){CMP?(CMP>=11?snowArena():(CMP>=6?volcArena():campArena())):_a()}}
{const _u=upd;upd=function(dt){if(CUT){dt*=TS;T+=dt;DT=dt;updParts(dt);cutStep(dt);return}_u(dt)}}
{const _f=fFx;fFx=function(S){if(CUT){if(CUT.t<2.5)return;ctx.save();ctx.globalAlpha=Math.max(0,S.dla==null?1:S.dla);_f(S);ctx.restore()}else _f(S)}}

function campBindUI(){
 if(typeof modeGo==='function'){
  const _mg=modeGo;
  modeGo=function(t){CMP=0;$('#select .cslabel').textContent='CHOOSE YOUR FIGHTER';$('#again').textContent='AGAIN';$('#endMenu').textContent='MENU';_mg(t)};
 }
 const _sb=$('#selBack').onclick;
 $('#selBack').onclick=()=>{if(CMP){$('#select').style.display='none';campOpen(0)}else _sb&&_sb()};
 const _st=$('#start').onclick;
 $('#start').onclick=()=>{
  if(typeof ownedCh==='function'&&!ownedCh(selCh)){shOpen('select');return}
  if(CMP){campBegin();return}
  if(!TR){classicBegin();return}
  _st&&_st();
 };
 if(typeof rewardMatch==='function'){
  const _r=rewardMatch;
  rewardMatch=function(win){
   if(!CMP||SB){_r(win);$('#endNext').style.display='none';return}
   const Lv=CAMPLV[CMP],first=win&&CPR.d<CMP;let msg='';
   PR.games++;if(win)PR.wins++;
   if(first){
    const b=plevel(PR.xp).l;PR.xp+=Lv.xp;PR.coins+=Lv.coin;PR.total+=Lv.coin;
    const a=plevel(PR.xp).l;CPR.d=CMP;csave();CNEW=CMP;
    msg='+'+Lv.coin+' COINS   +'+Lv.xp+' XP'+(a>b?'   LEVEL UP! LV '+a:'')+(CMP<15?'   \u00b7   LEVEL '+(CMP+1)+' UNLOCKED':'');
   }else if(win)msg='LEVEL ALREADY CLEARED';
   psave();
   if(!TR&&typeof qAdd==='function'){qAdd('games',1);if(win){qAdd('wins',1);qAdd('cmpWins',1)}}
   const rwEl=$('#rwd');if(rwEl)rwEl.textContent=msg;
   prender();
   $('#again').textContent='RESTART';$('#endMenu').textContent='MAP';
   $('#endNext').style.display=(win&&CMP<15)?'':'none';
  };
 }
 if(typeof toMenuFn==='function'){
  const _tm=toMenuFn;
  toMenuFn=function(){CUT=null;$('#intro').style.display='none';document.body.classList.remove('cutc','cuth');_tm()};
 }
 $('#endMenu').onclick=campMenu;
 $('#toMenu').onclick=campMenu;
 $('#again').onclick=()=>{CMP?campBegin():(!TR&&!SB?classicBegin():start())};
}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',campBindUI);else campBindUI();
