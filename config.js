/* js/config.js — константы, баланс, данные бойцов (HP/урон/кулдауны/способности) */
const QD=[{res:.75,glow:0,pm:.35,bgd:0},{res:1,glow:0,pm:.7,bgd:1},{res:1.25,glow:0,pm:1,bgd:2}];
const HPV={dl:1800,co:1250,bot:500,hk:2000,rs:625},
CD={blade:5,bladeCd:8,fireN:3,fireCd:10,laserT:3,laserCd:9,breathT:2,breathCd:8,hkDis:20,hkOff:10,hkWpnT:5,hkWpnCd:10,dlSpk:12,elCd:10,elN:5,dl4:12,sc4:13,co4:12,hk4:15},
DMG={blade:100,dl:50,co:45,bot:20,wave:50,laser:52.5,breath:60,dlFb:[110,110],coFb:[110,110],hk:55,rs:30,hkW:[112.5,120,90],dlSp:78,elOrb:60},
BLADE_SCALE=1/1.5,CRIT=false;
const AW=1500,AH=750,FL=610;
const SPD=[215,205,150,225,175,165,168,172,175,180,152,195,178,176,202,162,186,192,184,180,182,185,188,190,170,170,250,190,194,198,192,200];
const BASE_HP=[HPV.dl,HPV.co,HPV.bot,HPV.hk,HPV.rs,525,600,675,750,700,1100,680,780,820,650,900,760,640,850,750,800,850,900,950,600,900,2500,975,1025,1080,1150,1200];
const BASE_DMG=[DMG.dl,DMG.co,DMG.bot,DMG.hk,DMG.rs,25,28,32,35,30,38,32,33,35,27,36,31,29,34,35,36,37,39,40,30,32,70,40,41,42,44,45];
const CMPK=[0,2,5,6,7,8,19,20,21,22,23,27,28,29,30,31];
const UC={deal:.075,take:0};
const RSC={pigCd:10,pigDmg:60,pigSpd:520,pigLife:3,hp:625,k1:25,k2:25,fl:40};
const CHS=[
{id:0,name:'THE DARK LORD',short:'DARK LORD',col:'#ff2210',band:1,cc:'#ff2a10'},
{id:1,name:'THE CHOSEN ONE',short:'CHOSEN ONE',col:'#0a0a0e',band:0,cc:'#ffb02a'},
{id:2,name:'BOT',short:'BOT',col:'#16161c',band:0,cc:'#9aa0b5'},
{id:3,name:'H4CK3R',short:'H4CK3R',col:'#4f4f4f',band:0,cc:'#19c8ff'},
{id:4,name:'RED STICK FIGURE',short:'RED STICK',col:'#d81608',band:0,cc:'#ff3524'},
{id:5,name:'FROST',short:'FROST',col:'#26b6ff',band:0,cc:'#5ce1ff'},
{id:6,name:'VENOM',short:'VENOM',col:'#1fc75a',band:0,cc:'#3be87b'},
{id:7,name:'VOLT',short:'VOLT',col:'#f5b800',band:0,cc:'#ffe135'},
{id:8,name:'PHANTOM',short:'PHANTOM',col:'#d938ff',band:0,cc:'#f06bff'},
{id:9,name:'BLAZE',short:'BLAZE',col:'#ff6a00',band:0,cc:'#ff9a2a'},
{id:10,name:'TITAN',short:'TITAN',col:'#94a3b8',band:0,cc:'#cbd5e1'},
{id:11,name:'SHADOW',short:'SHADOW',col:'#581c87',band:0,cc:'#a855f7'},
{id:12,name:'SOLAR',short:'SOLAR',col:'#f59e0b',band:0,cc:'#fde047'},
{id:13,name:'CRIMSON',short:'CRIMSON',col:'#be123c',band:0,cc:'#fb7185'},
{id:14,name:'AERO',short:'AERO',col:'#06b6d4',band:0,cc:'#67e8f9'},
{id:15,name:'MAGMA',short:'MAGMA',col:'#dc2626',band:0,cc:'#f97316'},
{id:16,name:'CYBER',short:'CYBER',col:'#10b981',band:0,cc:'#34d399'},
{id:17,name:'SPECTRE',short:'SPECTRE',col:'#6366f1',band:0,cc:'#a5b4fc'},
{id:18,name:'NOVA',short:'NOVA',col:'#ec4899',band:0,cc:'#f472b6'},
{id:19,name:'ASHEN',short:'ASHEN',col:'#78716c',band:0,cc:'#fb923c'},
{id:20,name:'OBSIDIAN',short:'OBSIDIAN',col:'#3b0764',band:0,cc:'#c084fc'},
{id:21,name:'PYROCLAST',short:'PYROCLAST',col:'#ca8a04',band:0,cc:'#facc15'},
{id:22,name:'CALDERA',short:'CALDERA',col:'#b45309',band:0,cc:'#ff5a1f'},
{id:23,name:'IGNIS',short:'IGNIS',col:'#991b1b',band:0,cc:'#ff2a10'},
{id:24,name:'WRAITH',short:'WRAITH',col:'#6d28d9',band:0,cc:'#c084fc'},
{id:25,name:'TITANESS',short:'TITANESS',col:'#71717a',band:0,cc:'#d4d4d8'},
{id:26,name:'THE SECOND COMING',short:'SECOND COMING',col:'#ff5a00',band:0,cc:'#ff6a00'},
{id:27,name:'GLACIER',short:'GLACIER',col:'#38bdf8',band:0,cc:'#bae6fd'},
{id:28,name:'BLIZZARD',short:'BLIZZARD',col:'#60a5fa',band:0,cc:'#e0f2fe'},
{id:29,name:'AURORA',short:'AURORA',col:'#2dd4bf',band:0,cc:'#5eead4'},
{id:30,name:'YETI',short:'YETI',col:'#cbd5e1',band:0,cc:'#f8fafc'},
{id:31,name:'FROSTKING',short:'FROSTKING',col:'#1d4ed8',band:0,cc:'#7dd3fc'}];
const HDS=['hd-dl','hd-co','hd-bot','hd-hk','hd-rs','hd-fr','hd-vn','hd-vl','hd-ph','hd-c9','hd-c10','hd-c11','hd-c12','hd-c13','hd-c14','hd-c15','hd-c16','hd-c17','hd-c18','hd-v19','hd-v20','hd-v21','hd-v22','hd-v23','hd-wth','hd-tn','hd-sc','hd-s27','hd-s28','hd-s29','hd-s30','hd-s31'];
const ABL={0:['bBlade','bFire','bSpk','bDl4'],1:['bFire','bBreath','bLaser','bCo4'],2:[],3:['bDis','bWpn','bEl','bHk4'],4:['bPig'],24:['bWth'],25:['bT1','bT2'],26:['bSc1','bSc2','bSc3','bSc4']};
const CL_POOL=[0,1,2,3,4,9,10,11,12,13,14,15,16,17,18,24,25,26];
const ALL_CH=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31];
