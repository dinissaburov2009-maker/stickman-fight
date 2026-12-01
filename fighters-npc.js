/* js/fighters-npc.js — NPC-бойцы и боссы (один IIFE, не режется) */
(()=>{
const cbP=[],cbZ=[],cbD=[],snowP=[],snowZ=[],snowD=[],nop=()=>{};
const set=(k,o)=>{FIGHTERS[k]=Object.assign(FIGHTERS[k]||{},o)};
const hd=fn=>(S,f,hy)=>{ctx.save();ctx.translate(0,hy);ctx.scale(f,1);ctx.lineCap=ctx.lineJoin='round';fn();ctx.restore()};
const gr=fn=>(S,f,aF,aB,SY)=>{ctx.save();ctx.lineCap=ctx.lineJoin='round';fn(f,aF,aB,SY);ctx.restore()};
const gate=S=>S.dla!=null&&S.dla<.2;

const H={
5:()=>{ctx.fillStyle='#a5f3fc';ctx.strokeStyle='#0284c7';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-10,-12);ctx.lineTo(-14,-25);ctx.lineTo(-4,-16);ctx.lineTo(0,-29);ctx.lineTo(4,-16);ctx.lineTo(14,-25);ctx.lineTo(10,-12);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#e0faff';ctx.fillRect(2,-4,13,5)},
6:()=>{ctx.fillStyle='#bef264';ctx.beginPath();ctx.moveTo(2,-6);ctx.lineTo(14,-3);ctx.lineTo(12,1);ctx.lineTo(2,-2);ctx.closePath();ctx.fill();ctx.strokeStyle='#bbf7d0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(4,6);ctx.lineTo(8,3);ctx.lineTo(12,7);ctx.lineTo(15,4);ctx.stroke()},
7:()=>{ctx.strokeStyle='#fff9c4';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-4,-15);ctx.lineTo(-12,-24);ctx.lineTo(-5,-26);ctx.lineTo(-14,-36);ctx.moveTo(4,-15);ctx.lineTo(12,-24);ctx.lineTo(6,-26);ctx.lineTo(15,-35);ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(3,-5,12,5)},
8:()=>{ctx.fillStyle='rgba(20,0,30,.78)';ctx.beginPath();ctx.arc(0,0,12,0,6.283);ctx.fill();ctx.strokeStyle='#f06bff';ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(-6,-14);ctx.quadraticCurveTo(-18,-22,-22,-32);ctx.moveTo(4,-14);ctx.quadraticCurveTo(-4,-24,-10,-32);ctx.stroke();if(Q>0){ctx.fillStyle='rgba(240,107,255,.48)';ctx.beginPath();ctx.ellipse(8,-2,8.5,6,0,0,6.283);ctx.fill()}ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(8,-2,5,3.2,0,0,6.283);ctx.fill()},
9:()=>{ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.moveTo(-8,-13);ctx.lineTo(-4,-26);ctx.lineTo(1,-17);ctx.lineTo(6,-27);ctx.lineTo(10,-13);ctx.closePath();ctx.fill();ctx.fillStyle='#fff3b0';ctx.fillRect(3,-4,11,4)},
10:()=>{ctx.fillStyle='#334155';ctx.strokeStyle='#e2e8f0';ctx.lineWidth=2.2;ctx.fillRect(-1,-7,18,9);ctx.strokeRect(-1,-7,18,9);ctx.fillStyle='#f8fafc';ctx.fillRect(5,-4,9,3)},
11:()=>{ctx.fillStyle='#e9d5ff';ctx.beginPath();ctx.moveTo(3,-5);ctx.lineTo(14,-3);ctx.lineTo(12,1);ctx.closePath();ctx.fill()},
12:()=>{ctx.fillStyle='#fef9c3';ctx.fillRect(3,-4,11,4)},
13:()=>{ctx.strokeStyle='#fb7185';ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(-6,-14);ctx.lineTo(-14,-26);ctx.moveTo(4,-14);ctx.lineTo(12,-26);ctx.stroke();ctx.fillStyle='#fecdd3';ctx.fillRect(3,-5,12,4)},
14:()=>{ctx.fillStyle='#cffafe';ctx.fillRect(4,-4,10,4)},
15:()=>{ctx.fillStyle='rgba(69,10,10,.88)';ctx.beginPath();ctx.arc(0,0,12,0,6.283);ctx.fill();ctx.strokeStyle='#f97316';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-6,-8);ctx.lineTo(2,0);ctx.lineTo(-4,8);ctx.moveTo(6,-9);ctx.lineTo(1,1);ctx.stroke();ctx.fillStyle='#fde047';ctx.fillRect(4,-4,10,4)},
16:()=>{ctx.fillStyle='#022c22';ctx.strokeStyle='#34d399';ctx.lineWidth=2.2;ctx.fillRect(1,-6,17,8);ctx.strokeRect(1,-6,17,8);ctx.fillStyle='#6ee7b7';ctx.fillRect(5,-3,10,2.5)},
17:()=>{ctx.fillStyle='rgba(30,27,75,.85)';ctx.beginPath();ctx.arc(0,0,12,0,6.283);ctx.fill();ctx.fillStyle='#e0e7ff';ctx.beginPath();ctx.arc(8,-2,3.5,0,6.283);ctx.fill()},
18:()=>{ctx.fillStyle='#fbcfe8';ctx.fillRect(3,-4,11,4)},
19:()=>{ctx.fillStyle='#fb923c';ctx.fillRect(3,-4,11,4);ctx.strokeStyle='#a8a29e';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-14,2);ctx.quadraticCurveTo(-24,-2,-30,8);ctx.stroke()},
20:()=>{ctx.fillStyle='#c084fc';ctx.beginPath();ctx.moveTo(-10,-12);ctx.lineTo(-6,-28);ctx.lineTo(0,-17);ctx.lineTo(7,-29);ctx.lineTo(10,-12);ctx.closePath();ctx.fill();ctx.fillStyle='#f3e8ff';ctx.fillRect(4,-4,10,4)},
21:()=>{ctx.fillStyle='#1f2937';ctx.strokeStyle='#facc15';ctx.lineWidth=2;ctx.beginPath();ctx.arc(8,-2,6,0,6.283);ctx.fill();ctx.stroke();ctx.fillStyle='#fef08a';ctx.beginPath();ctx.arc(9,-2,2.5,0,6.283);ctx.fill()},
22:()=>{ctx.strokeStyle='#ffb02a';ctx.lineWidth=3.8;ctx.beginPath();ctx.moveTo(-8,-13);ctx.lineTo(-18,-28);ctx.moveTo(6,-13);ctx.lineTo(16,-28);ctx.stroke();ctx.fillStyle='#fff3b0';ctx.fillRect(4,-5,11,5)},
23:()=>{ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.moveTo(-10,-13);ctx.lineTo(-13,-27);ctx.lineTo(-3,-17);ctx.lineTo(2,-31);ctx.lineTo(7,-17);ctx.lineTo(14,-27);ctx.lineTo(11,-13);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(8,-2,5,3,0,0,6.283);ctx.fill()},
27:()=>{ctx.fillStyle='#0c4a6e';ctx.strokeStyle='#bae6fd';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,14,Math.PI*.85,Math.PI*2.15);ctx.lineTo(14,7);ctx.lineTo(-14,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#e0f2fe';ctx.beginPath();ctx.moveTo(-10,-12);ctx.lineTo(-15,-23);ctx.lineTo(-4,-15);ctx.lineTo(2,-25);ctx.lineTo(8,-14);ctx.closePath();ctx.fill();ctx.fillStyle='#7dd3fc';ctx.fillRect(3,-4,11,4.5)},
28:()=>{ctx.fillStyle='#1e3a8a';ctx.strokeStyle='#e0f2fe';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-18,12);ctx.quadraticCurveTo(-16,-20,4,-20);ctx.quadraticCurveTo(16,-16,14,0);ctx.lineTo(10,12);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#0f172a';ctx.beginPath();ctx.arc(2,0,9.5,0,6.283);ctx.fill();ctx.fillStyle='#bae6fd';ctx.fillRect(4,-3,9,4)},
29:()=>{ctx.strokeStyle='#99f6e4';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(-8,-13);ctx.lineTo(-12,-24);ctx.moveTo(4,-13);ctx.lineTo(8,-25);ctx.stroke();ctx.fillStyle='#ccfbf1';ctx.beginPath();ctx.ellipse(8,-2,4.5,2.5,0,0,6.283);ctx.fill()},
30:()=>{ctx.fillStyle='#f8fafc';ctx.strokeStyle='#64748b';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,14.5,0,6.283);ctx.fill();ctx.stroke();ctx.strokeStyle='#94a3b8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-8,-12);ctx.lineTo(-14,-23);ctx.moveTo(8,-12);ctx.lineTo(14,-23);ctx.stroke();ctx.fillStyle='#0f172a';ctx.fillRect(2,-4,13,5);ctx.fillStyle='#38bdf8';ctx.beginPath();ctx.arc(10,-1.5,2.2,0,6.283);ctx.fill()},
31:()=>{ctx.fillStyle='#bae6fd';ctx.strokeStyle='#0284c7';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-11,-13);ctx.lineTo(-14,-28);ctx.lineTo(-5,-18);ctx.lineTo(0,-32);ctx.lineTo(5,-18);ctx.lineTo(14,-28);ctx.lineTo(11,-13);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#e0f7ff';ctx.beginPath();ctx.ellipse(8,-2,4.8,2.6,0,0,6.283);ctx.fill()}
};

const G={
9:(f,aF)=>{ctx.save();ctx.translate(aF[2],aF[3]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.scale(1,f);ctx.strokeStyle='#ffd23a';ctx.fillStyle='#7c2d12';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-10,0);ctx.lineTo(6,0);ctx.moveTo(6,-7);ctx.lineTo(6,7);ctx.stroke();ctx.beginPath();ctx.moveTo(6,-2.5);ctx.quadraticCurveTo(38,-5,66,-1);ctx.lineTo(6,2.5);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()},
10:(f,aF,aB,SY)=>{ctx.fillStyle='#475569';ctx.strokeStyle='#e2e8f0';ctx.lineWidth=2.4;ctx.beginPath();ctx.roundRect(-11,SY-4,22,26,5);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(-f*4,SY-2,10,0,6.283);ctx.fill();ctx.stroke();for(const A of[aF,aB]){ctx.beginPath();ctx.arc(A[2],A[3],9,0,6.283);ctx.fill();ctx.stroke()}},
11:(f,aF,aB,SY)=>{const wy=Math.sin(T*10)*6;ctx.strokeStyle='#a855f7';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,SY-4);ctx.quadraticCurveTo(-f*18,SY+2+wy,-f*36,SY+10-wy);ctx.stroke();for(const A of[aF,aB]){ctx.save();ctx.translate(A[2],A[3]);ctx.rotate(Math.atan2(A[4][1],A[4][0]));ctx.fillStyle='#1e0b36';ctx.strokeStyle='#e9d5ff';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(22,-4);ctx.lineTo(30,0);ctx.lineTo(22,4);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}},
12:(f,aF,aB,SY)=>{ctx.save();ctx.translate(0,SY+10);ctx.rotate(T*1.6);ctx.strokeStyle='#fde047';ctx.lineWidth=2.2;ctx.setLineDash([7,6]);ctx.beginPath();ctx.arc(0,0,26,0,6.283);ctx.stroke();ctx.setLineDash([]);for(let i=0;i<6;i++){const a=i*1.047;ctx.fillStyle='#fef08a';ctx.beginPath();ctx.arc(Math.cos(a)*26,Math.sin(a)*26,3,0,6.283);ctx.fill()}ctx.restore()},
13:(f,aF,aB,SY)=>{ctx.fillStyle='#881337';ctx.strokeStyle='#fb7185';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,SY);ctx.lineTo(-f*14,SY-12);ctx.lineTo(-f*18,SY-2);ctx.closePath();ctx.fill();ctx.stroke();ctx.save();ctx.translate(aF[2],aF[3]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.scale(1,f);ctx.fillStyle='#4c0519';ctx.strokeStyle='#fda4af';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-12,-3);ctx.lineTo(6,-3);ctx.lineTo(8,-10);ctx.lineTo(13,-10);ctx.lineTo(13,-5);ctx.lineTo(74,0);ctx.lineTo(13,5);ctx.lineTo(13,10);ctx.lineTo(8,10);ctx.lineTo(6,3);ctx.lineTo(-12,3);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()},
14:(f,aF,aB)=>{ctx.strokeStyle='rgba(103,232,249,.75)';ctx.lineWidth=3;for(const A of[aF,aB]){const w=Math.sin(T*14+A[2]*.1)*7;ctx.beginPath();ctx.moveTo(A[2],A[3]);ctx.quadraticCurveTo(A[2]-f*16,A[3]+w,A[2]-f*32,A[3]-w);ctx.stroke()}},
15:(f,aF,aB,SY)=>{ctx.strokeStyle='#fb923c';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-3,SY+4);ctx.lineTo(3,SY+14);ctx.lineTo(-2,SY+24);ctx.lineTo(2,SY+32);ctx.stroke();ctx.fillStyle='#7f1d1d';ctx.strokeStyle='#f97316';ctx.lineWidth=2.4;for(const A of[aF,aB]){ctx.beginPath();ctx.arc(A[2],A[3],8.5,0,6.283);ctx.fill();ctx.stroke()}},
16:(f,aF,aB,SY)=>{ctx.save();ctx.translate(aF[0],aF[1]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.fillStyle='#022c22';ctx.strokeStyle='#34d399';ctx.lineWidth=2.2;ctx.beginPath();ctx.roundRect(2,-6,26,12,3);ctx.fill();ctx.stroke();ctx.fillStyle='#6ee7b7';ctx.fillRect(22,-3,7,6);ctx.restore();const dy=SY-24+Math.sin(T*5)*5,dx=-f*28;ctx.fillStyle='#064e3b';ctx.strokeStyle='#34d399';ctx.lineWidth=2;ctx.beginPath();ctx.arc(dx,dy,6,0,6.283);ctx.fill();ctx.stroke();ctx.fillStyle='#a7f3d0';ctx.beginPath();ctx.arc(dx+f*2,dy,2.2,0,6.283);ctx.fill()},
17:()=>{ctx.strokeStyle='rgba(165,180,252,.55)';ctx.lineWidth=4;for(let i=-1;i<=1;i++){const sw=Math.sin(T*8+i*2)*6;ctx.beginPath();ctx.moveTo(i*6,0);ctx.quadraticCurveTo(i*9+sw,16,i*12-sw,30);ctx.stroke()}},
18:(f,aF,aB,SY)=>{ctx.strokeStyle='#f472b6';ctx.fillStyle='rgba(236,72,153,.22)';ctx.lineWidth=2.2;const fl=1+.12*Math.sin(T*7);ctx.beginPath();ctx.moveTo(-f*4,SY+4);ctx.quadraticCurveTo(-f*34*fl,SY-18,-f*42*fl,SY+8);ctx.quadraticCurveTo(-f*22,SY+14,-f*4,SY+16);ctx.closePath();ctx.fill();ctx.stroke();const sx=Math.cos(T*4)*28,sy=SY-8+Math.sin(T*4)*12;ctx.fillStyle='#fbcfe8';ctx.beginPath();ctx.arc(sx,sy,4,0,6.283);ctx.fill()},
19:(f,aF,aB,SY)=>{const wy=Math.sin(T*11)*6;ctx.strokeStyle='#78716c';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(0,SY-2);ctx.quadraticCurveTo(-f*20,SY+4+wy,-f*38,SY+12-wy);ctx.stroke();ctx.save();ctx.translate(aF[2],aF[3]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.fillStyle='#292524';ctx.strokeStyle='#fb923c';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(48,-4);ctx.lineTo(56,0);ctx.lineTo(48,4);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()},
20:(f,aF,aB,SY)=>{ctx.fillStyle='#3b0764';ctx.strokeStyle='#c084fc';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-f*4,SY);ctx.lineTo(-f*18,SY-16);ctx.lineTo(-f*8,SY+4);ctx.closePath();ctx.fill();ctx.stroke();for(const A of[aF,aB]){ctx.beginPath();ctx.arc(A[2],A[3],8,0,6.283);ctx.fill();ctx.stroke()}},
21:(f,aF,aB,SY)=>{ctx.fillStyle='#ca8a04';ctx.strokeStyle='#fef08a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,SY+14,7,0,6.283);ctx.fill();ctx.stroke();ctx.fillStyle='#422006';ctx.fillRect(-f*14,SY+2,10,20);ctx.strokeRect(-f*14,SY+2,10,20)},
22:(f,aF,aB,SY)=>{ctx.fillStyle='#7c2d12';ctx.strokeStyle='#ff8a1f';ctx.lineWidth=2.4;ctx.beginPath();ctx.roundRect(-10,SY-2,20,24,4);ctx.fill();ctx.stroke();ctx.save();ctx.translate(aF[2],aF[3]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.fillStyle='#29120a';ctx.strokeStyle='#ffb02a';ctx.lineWidth=2.2;ctx.fillRect(-10,-3,66,6);ctx.strokeRect(-10,-3,66,6);ctx.fillStyle='#7c2d12';ctx.fillRect(46,-16,26,32);ctx.strokeRect(46,-16,26,32);ctx.restore()},
23:(f,aF,aB,SY)=>{const fl=1+.14*Math.sin(T*8);ctx.fillStyle='rgba(255,42,16,.28)';ctx.strokeStyle='#ff8a1f';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-f*4,SY+4);ctx.quadraticCurveTo(-f*38*fl,SY-24,-f*48*fl,SY+8);ctx.quadraticCurveTo(-f*24,SY+16,-f*4,SY+18);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#ff5a12';for(const A of[aF,aB]){ctx.beginPath();ctx.arc(A[2],A[3],7.5,0,6.283);ctx.fill()}},
27:(f,aF,aB,SY)=>{ctx.fillStyle='#0c4a6e';ctx.strokeStyle='#bae6fd';ctx.lineWidth=2.4;ctx.beginPath();ctx.roundRect(-12,SY-4,24,28,5);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(-f*5,SY-2,11,0,6.283);ctx.fill();ctx.stroke();for(const A of[aF,aB]){ctx.fillStyle='#38bdf8';ctx.beginPath();ctx.arc(A[2],A[3],8.5,0,6.283);ctx.fill();ctx.stroke()}},
28:(f,aF,aB,SY)=>{const wy=Math.sin(T*10)*7;ctx.strokeStyle='#e0f2fe';ctx.fillStyle='rgba(30,58,138,.78)';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(f*4,SY-4);ctx.quadraticCurveTo(-f*22,SY+14,-f*36,18+wy);ctx.lineTo(-f*14,22);ctx.closePath();ctx.fill();ctx.stroke();ctx.save();ctx.translate(aF[2],aF[3]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.strokeStyle='#7dd3fc';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(52,0);ctx.stroke();ctx.fillStyle='#e0f2fe';ctx.beginPath();ctx.moveTo(52,-6);ctx.lineTo(66,0);ctx.lineTo(52,6);ctx.closePath();ctx.fill();ctx.restore()},
29:(f,aF,aB,SY)=>{ctx.strokeStyle='rgba(94,234,212,.55)';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(-f*8,SY+6,24,0,6.283);ctx.stroke();ctx.save();ctx.translate(aF[2],aF[3]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.scale(1,f);ctx.fillStyle='#042f2e';ctx.strokeStyle='#5eead4';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-10,0);ctx.lineTo(8,-4);ctx.lineTo(64,0);ctx.lineTo(8,4);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()},
30:(f,aF,aB,SY)=>{ctx.fillStyle='#e2e8f0';ctx.strokeStyle='#64748b';ctx.lineWidth=2.4;ctx.beginPath();ctx.roundRect(-13,SY-5,26,30,7);ctx.fill();ctx.stroke();for(const A of[aF,aB]){ctx.fillStyle='#f8fafc';ctx.beginPath();ctx.arc(A[2],A[3],11,0,6.283);ctx.fill();ctx.stroke()}},
31:(f,aF,aB,SY)=>{const wy=Math.sin(T*8)*5;ctx.fillStyle='rgba(29,78,216,.84)';ctx.strokeStyle='#7dd3fc';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(f*5,SY-4);ctx.quadraticCurveTo(-f*26,SY+16,-f*42,20+wy);ctx.lineTo(-f*16,24);ctx.closePath();ctx.fill();ctx.stroke();ctx.save();ctx.translate(aF[2],aF[3]);ctx.rotate(Math.atan2(aF[4][1],aF[4][0]));ctx.scale(1,f);ctx.fillStyle='#0f172a';ctx.strokeStyle='#bae6fd';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-12,-3);ctx.lineTo(7,-3);ctx.lineTo(9,-11);ctx.lineTo(14,-11);ctx.lineTo(14,-5);ctx.lineTo(78,0);ctx.lineTo(14,5);ctx.lineTo(14,11);ctx.lineTo(9,11);ctx.lineTo(7,3);ctx.lineTo(-12,-3+6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
};

const FX={
5:S=>{if(gate(S))return;if(QD[Q].pm>.2&&Math.random()<.35*QD[Q].pm&&parts.length<240)parts.push({k:'s',x:S.x+rnd(-26,26),y:S.y-rnd(20,100),vx:rnd(-15,15),vy:20,l:.45,m:.45,c:'#a5f3fc'})},
6:S=>{if(gate(S))return;if(QD[Q].pm>.2&&Math.random()<.35*QD[Q].pm&&parts.length<240)parts.push({k:'f',x:S.x+rnd(-24,24),y:S.y-rnd(10,60),vx:0,vy:-35,l:.45,m:.45,r:3,c:'#3be87b'})},
7:S=>{if(gate(S))return;if(Q>0&&!S.rot){const sd=Math.floor(T*14),R=i=>{const v=Math.sin(sd*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};ctx.save();ctx.lineJoin='round';for(let b=0;b<2;b++){if(R(b*7+33)>.55)continue;let x=S.x+(R(b)-.5)*64,y=S.y-18-R(b+9)*78;const pts=[[x,y]];for(let j=0;j<4;j++){x+=(R(b*5+j+20)-.5)*18;y+=(R(b*5+j+40)-.3)*14;pts.push([x,y])}for(const[c,w]of[['rgba(255,225,50,.55)',4],['#fff',1.4]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()}}ctx.restore()}},
8:S=>{if(gate(S))return;if(QD[Q].pm>.2&&Math.random()<.35*QD[Q].pm&&parts.length<240)parts.push({k:'f',x:S.x+rnd(-24,24),y:S.y-rnd(10,80),vx:rnd(-12,12),vy:-45,l:.45,m:.45,r:3.5,c:'#f06bff'})},
9:S=>{if(Q>0&&Math.random()<.45*QD[Q].pm&&parts.length<240)parts.push({k:'f',x:S.hx+rnd(-6,6),y:S.hy+rnd(-6,6),vx:rnd(-20,20),vy:-50,l:.35,m:.35,r:4,c:'#ff9a2a'})},
12:S=>{if(Q>0){ctx.save();ctx.strokeStyle='rgba(253,224,71,.22)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(S.x,S.y-52,38+Math.sin(T*5)*4,0,6.283);ctx.stroke();ctx.restore()}},
14:S=>{if(Q>0&&Math.abs(S.mv)>.3&&Math.random()<.5){ctx.save();ctx.strokeStyle='rgba(103,232,249,.45)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(S.x-S.face*14,S.y-40);ctx.lineTo(S.x-S.face*52,S.y-40);ctx.stroke();ctx.restore()}}
};

const pr=(S,O,d,t,off,vx,r,dm,l,e)=>cbP.push(Object.assign({t,x:S.hx+d*off,y:S.hy,vx:d*vx,d,r,dm,o:S,tg:O,l},e));
const zn=(S,O,t,x,y,dur,r,dm,e)=>cbZ.push(Object.assign({t,x,y,o:S,tg:O,age:0,dur,hit:0,r,dm},e));
const dash=(S,O,d,t,dm,kv,col)=>{cbD.push({o:S,tg:O,d,t,hit:0,dm,col});S.kv=d*kv;spark(S.x,S.y-50,12,col||'#ffe135')};
const blink=(S,t,dl,col,r)=>{S.cbblink=t;S.dla=dl;spark(S.x,S.y-50,14,col);fx.push({x:S.x,y:S.y-50,r,l:.3,m:.3})};
const ringZ=(S,O,dur,r,dm,col)=>{zn(S,O,'ring',S.x,S.y-50,dur,r,dm,{col,pop:1});spark(S.x,S.y-50,12,col)};

const CAST={
5:(S,O,n,d)=>{if(n===1){S.cb1=5.5;pr(S,O,d,'ice',16,620,13,30,2.2);spark(S.hx,S.hy,8,'#5ce1ff')}else{S.cb2=7.5;zn(S,O,'fnova',S.x,S.y-50,.32,165,35);spark(S.x,S.y-50,10,'#a5f3fc')}},
6:(S,O,n,d)=>{if(n===1){S.cb1=4.8;pr(S,O,d,'acid',16,580,14,28,2.2);spark(S.hx,S.hy,8,'#3be87b')}else{S.cb2=7.0;zn(S,O,'geyser',clp(O.x,70,AW-70),FL,.58,62,36);spark(S.hx,S.hy,8,'#bef264')}},
7:(S,O,n,d)=>{if(n===1){S.cb1=4.2;pr(S,O,d,'volt',16,780,12,36,1.8,{ph:Math.random()*6});spark(S.hx,S.hy,10,'#ffe135')}else if(n===2){S.cb2=6.5;zn(S,O,'thunder',clp(O.x,65,AW-65),FL,.55,54,45);spark(S.hx,S.hy,8,'#fff9c4')}else{S.cb3=7.5;cbD.push({o:S,tg:O,d,t:.22,hit:0,dm:32});S.kv=d*900;spark(S.x,S.y-50,12,'#ffe135')}},
8:(S,O,n,d)=>{if(n===1){S.cb1=3.8;pr(S,O,d,'void',20,740,24,42,2.0);spark(S.hx,S.hy,10,'#f06bff')}else if(n===2){S.cb2=6.0;blink(S,.26,.25,'#f06bff',22)}else{S.cb3=8.0;for(let i=0;i<3;i++)cbZ.push({t:'vshot',x:S.x-d*(20+i*18),y:S.y-95-i*16,o:S,tg:O,age:-i*.2,dur:.35,hit:0})}},
9:(S,O,n,d,col)=>{if(n===1){S.cb1=4.2;pr(S,O,d,'slash',18,740,24,34,1.9,{col});spark(S.hx,S.hy,10,col)}else{S.cb2=6.5;ringZ(S,O,.34,170,38,col)}},
10:(S,O,n,d,col)=>{if(n===1){S.cb1=5.0;dash(S,O,d,.25,40,860,col)}else{S.cb2=7.0;ringZ(S,O,.38,185,44,col);spark(S.x,FL-10,14,col)}},
11:(S,O,n,d,col)=>{if(n===1){S.cb1=3.8;for(const vy of[-45,45])pr(S,O,d,'star',16,760,12,18,1.8,{vy,col});spark(S.hx,S.hy,8,col)}else{S.cb2=6.0;blink(S,.24,.25,col,22)}},
12:(S,O,n,d,col)=>{if(n===1){S.cb1=4.4;pr(S,O,d,'acid',16,620,15,35,2.1,{col});spark(S.hx,S.hy,10,col)}else{S.cb2=6.8;ringZ(S,O,.36,190,40,col)}},
13:(S,O,n,d,col)=>{if(n===1){S.cb1=4.4;pr(S,O,d,'slash',18,720,24,38,2.0,{col});spark(S.hx,S.hy,10,col)}else{S.cb2=6.4;dash(S,O,d,.24,40,900,col)}},
14:(S,O,n,d,col)=>{if(n===1){S.cb1=3.6;pr(S,O,d,'slash',18,860,22,30,1.8,{col});spark(S.hx,S.hy,8,col)}else{S.cb2=6.0;ringZ(S,O,.30,175,35,col)}},
15:(S,O,n,d,col)=>{if(n===1){S.cb1=4.6;pr(S,O,d,'acid',16,560,16,38,2.2,{col});spark(S.hx,S.hy,10,col)}else{S.cb2=6.6;zn(S,O,'pillar',clp(O.x,65,AW-65),FL,.50,60,42,{col});spark(S.hx,S.hy,10,col)}},
16:(S,O,n,d,col)=>{if(n===1){S.cb1=3.8;pr(S,O,d,'volt',18,800,12,34,1.8,{ph:Math.random()*6,col});spark(S.hx,S.hy,10,col)}else{S.cb2=6.5;zn(S,O,'thunder',clp(O.x,65,AW-65),FL,.52,56,44,{col});spark(S.hx,S.hy,10,col)}},
17:(S,O,n,d,col)=>{if(n===1){S.cb1=4.0;pr(S,O,d,'star',16,740,14,32,2.0,{col});spark(S.hx,S.hy,10,col)}else{S.cb2=6.0;blink(S,.24,.25,col,22)}},
18:(S,O,n,d,col)=>{if(n===1){S.cb1=4.0;pr(S,O,d,'star',16,760,14,34,2.0,{col});spark(S.hx,S.hy,10,col)}else{S.cb2=6.4;zn(S,O,'thunder',clp(O.x,65,AW-65),FL,.50,58,42,{col});spark(S.hx,S.hy,10,col)}},
19:(S,O,n,d,col)=>{if(n===1){S.cb1=4.2;pr(S,O,d,'star',16,700,14,34,2,{col});spark(S.hx,S.hy,8,col)}else{S.cb2=6.0;blink(S,.26,.25,col,22)}},
20:(S,O,n,d,col)=>{if(n===1){S.cb1=4.6;zn(S,O,'pillar',clp(O.x,65,AW-65),FL,.52,58,40,{col});spark(S.hx,S.hy,8,col)}else{S.cb2=6.4;for(const vy of[-110,0,110])pr(S,O,d,'ice',16,740,11,18,1.8,{vy,col});spark(S.hx,S.hy,10,col)}},
21:(S,O,n,d,col)=>{if(n===1){S.cb1=4.4;pr(S,O,d,'acid',16,620,15,40,2.2,{col});spark(S.hx,S.hy,10,col)}else{S.cb2=6.2;ringZ(S,O,.34,185,42,col)}},
22:(S,O,n,d,col)=>{if(n===1){S.cb1=4.5;pr(S,O,d,'slash',18,720,24,44,2,{col});spark(S.hx,S.hy,10,col)}else{S.cb2=6.5;dash(S,O,d,.26,42,860,col)}},
23:(S,O,n,d,col)=>{if(n===1){S.cb1=3.8;pr(S,O,d,'ice',16,840,14,44,1.8,{col});spark(S.hx,S.hy,12,col)}else{S.cb2=5.8;for(let i=0;i<2;i++)cbZ.push({t:'geyser',x:clp(O.x+(i?d*90:0),65,AW-65),y:FL,o:S,tg:O,age:-i*.22,dur:.52,hit:0,r:60,dm:38});spark(S.hx,S.hy,12,col)}},
27:(S,O,n,d,col)=>{if(n===1){S.cb1=4.8;snowP.push({t:'boulder',x:S.x+d*36,y:FL-26,vx:d*540,d,r:26,dm:65,o:S,tg:O,l:2.6,rot:0});spark(S.x+d*36,FL-26,12,col)}else{S.cb2=7.5;const wx=clp(S.x+d*82,65,AW-65);snowZ.push({t:'icewall',x:wx,y:FL,o:S,tg:O,age:0,dur:3.5,hit:0,r:34,dm:55});spark(wx,FL-40,14,col)}},
28:(S,O,n,d,col)=>{if(n===1){S.cb1=4.2;snowP.push({t:'spear',x:S.hx+d*18,y:S.hy,vx:d*860,d,r:14,dm:55,o:S,tg:O,l:1.8});spark(S.hx,S.hy,10,col)}else{S.cb2=6.8;snowZ.push({t:'vortex',x:clp(O.x,70,AW-70),y:FL,o:S,tg:O,age:0,dur:.42,end:1.05,hit:0,r:68,dm:60});spark(S.hx,S.hy,10,col)}},
29:(S,O,n,d,col)=>{if(n===1){S.cb1=4.0;snowP.push({t:'prism',x:S.hx+d*18,y:S.hy,vx:d*800,d,r:24,dm:60,o:S,tg:O,l:1.9});spark(S.hx,S.hy,12,col)}else{S.cb2=6.2;blink(S,.20,.2,col,24)}},
30:(S,O,n,d,col)=>{if(n===1){S.cb1=4.8;S.vy=-440;S.kv=d*680;snowD.push({o:S,tg:O,d,t:.48,hit:0,dm:70,k:'pounce'});spark(S.x,S.y-40,12,col)}else{S.cb2=6.5;for(let i=0;i<3;i++)snowZ.push({t:'quake',x:clp(S.x+d*(75+i*115),55,AW-55),y:FL,o:S,tg:O,age:-i*.14,dur:.28,end:.65,hit:0,r:46,dm:24})}},
31:(S,O,n,d,col)=>{if(n===1){S.cb1=4.4;S.kv=d*880;snowD.push({o:S,tg:O,d,t:.26,hit:0,dm:75,k:'crown'});spark(S.x,S.y-50,14,col)}else{S.cb2=6.4;snowZ.push({t:'seal',x:clp(O.x,70,AW-70),y:FL,o:S,tg:O,age:0,dur:.45,end:.85,hit:0,r:62,dm:70});spark(S.hx,S.hy,12,col)}}
};

const cast=(S,O,n)=>{if(!S)return;const d=O.x>=S.x?1:-1;S.face=d;S.cbt=.28;CAST[S.k](S,O,n,d,CHS[S.k].cc);dlSfx('fire')};

function cbTick(dt){
 for(const S of[F1,F2]){if(!S)continue;
  for(const k of['cb1','cb2','cb3','cbt'])if(S[k]>0)S[k]=Math.max(0,S[k]-dt);
  if(S.pois>0){S.pois-=dt;S.poist-=dt;if(S.poist<=0&&!over){S.poist=.6;hurt(S,4,0,'soft','#3be87b',1);spark(S.x,S.y-55,3,'#3be87b')}
   if(QD[Q].pm>.2&&Math.random()<.4&&parts.length<240)parts.push({k:'f',x:S.x+rnd(-16,16),y:S.y-rnd(20,80),vx:0,vy:-45,l:.4,m:.4,r:3.5,c:'#3be87b'})}
  if(S.cbblink>0){S.cbblink-=dt;if(S.cbblink<=0&&!over){
   const O=S===F1?F2:F1,d=O.x>=S.x?1:-1,col=CHS[S.k].cc;S.x=clp(O.x+d*78,55,AW-55);S.face=-d;S.dla=1;
   spark(S.x,S.y-50,16,col);fx.push({x:S.x,y:S.y-50,r:26,l:.32,m:.32});
   if(Math.abs(S.x-O.x)<105&&Math.abs(S.y-O.y)<90)hurt(O,40,S.face,'pop',col,9);
   shake=Math.max(shake,9)}}
 }
 for(let i=cbP.length-1;i>=0;i--){const p=cbP[i],O=p.tg,col=p.col||CHS[p.o.k].cc;
  p.x+=p.vx*dt;if(p.vy)p.y+=p.vy*dt;p.rot=(p.rot||0)+p.d*14*dt;p.l-=dt;
  if(QD[Q].pm>.4&&Math.random()<.5&&parts.length<240)parts.push({k:'s',x:p.x-p.d*10,y:p.y+rnd(-8,8),vx:-p.d*50,vy:rnd(-40,40),l:.25,m:.25,c:col});
  const h=!over&&Math.abs(p.x-O.x)<p.r+18&&Math.abs(p.y-(O.y-55))<p.r+56;
  if(h){
   hurt(O,p.dm,p.d,(p.t==='void'||p.t==='slash')?'skid':'stag',col,8);
   if(p.t==='ice'&&p.o.k===5){O.slow=Math.max(O.slow,1.6);if(O.slow<=1.65)txt.push({x:O.x,y:O.y-135,l:.9,m:.9,s:trC('SLOWED')})}
   if(p.t==='acid'&&(p.o.k===6||p.o.k===21)){O.pois=2.4;O.poist=.5}
   fx.push({x:p.x,y:p.y,r:p.r+6,l:.3,m:.3})}
  if(h||p.l<=0||p.x<-40||p.x>AW+40)cbP.splice(i,1)}
 for(let i=cbZ.length-1;i>=0;i--){const z=cbZ[i],O=z.tg;z.age+=dt;if(z.age<0)continue;
  if(z.t==='fnova'){z.x=z.o.x;z.y=z.o.y-50;if(!z.hit&&z.age>=z.dur){z.hit=1;spark(z.x,z.y,20,'#5ce1ff');if(!over&&Math.hypot(O.x-z.x,O.y-50-z.y)<z.r){hurt(O,z.dm,O.x>=z.x?1:-1,'pop','#5ce1ff',8);O.slow=Math.max(O.slow,2.0)}}if(z.age>z.dur+.3)cbZ.splice(i,1)}
  else if(z.t==='geyser'){const c=z.col||(z.o.k===23?'#ff5a12':'#3be87b');if(!z.hit&&z.age>=z.dur){z.hit=1;spark(z.x,FL-20,20,c);shake=Math.max(shake,8);if(!over&&Math.abs(O.x-z.x)<z.r&&O.y>FL-120){hurt(O,z.dm,O.x>=z.x?1:-1,'pop',c,8);if(z.o.k===6){O.pois=2.0;O.poist=.5}}}if(z.age>z.dur+.35)cbZ.splice(i,1)}
  else if(z.t==='thunder'){const c=z.col||'#ffe135';if(!z.hit&&z.age>=z.dur){z.hit=1;spark(z.x,FL-30,22,c);shake=Math.max(shake,12);if(!over&&Math.abs(O.x-z.x)<z.r)hurt(O,z.dm,O.x>=z.x?1:-1,'pop',c,10)}if(z.age>z.dur+.3)cbZ.splice(i,1)}
  else if(z.t==='pillar'){const c=z.col||'#c084fc';if(!z.hit&&z.age>=z.dur){z.hit=1;spark(z.x,FL-25,22,c);shake=Math.max(shake,10);if(!over&&Math.abs(O.x-z.x)<z.r&&O.y>FL-145)hurt(O,z.dm,O.x>=z.x?1:-1,'pop',c,9)}if(z.age>z.dur+.35)cbZ.splice(i,1)}
  else if(z.t==='ring'){const c=z.col||'#facc15';z.x=z.o.x;z.y=z.o.y-50;if(!z.hit&&z.age>=z.dur){z.hit=1;spark(z.x,z.y,22,c);shake=Math.max(shake,9);if(!over&&Math.hypot(O.x-z.x,O.y-50-z.y)<z.r)hurt(O,z.dm,O.x>=z.x?1:-1,z.pop?'pop':'stag',c,9)}if(z.age>z.dur+.3)cbZ.splice(i,1)}
  else if(z.t==='vshot'){if(!z.hit&&z.age>=z.dur){z.hit=1;const dx=O.x-z.x,dy=(O.y-55)-z.y,L=Math.hypot(dx,dy)||1,sp=720;cbP.push({t:'vorb',x:z.x,y:z.y,vx:dx/L*sp,d:dx>=0?1:-1,r:11,dm:25,o:z.o,tg:O,l:1.8,vy:dy/L*sp});spark(z.x,z.y,6,'#f06bff');cbZ.splice(i,1)}}
 }
 for(let i=cbD.length-1;i>=0;i--){const ds=cbD[i],S=ds.o,O=ds.tg,c=ds.col||'#ffe135';ds.t-=dt;
  if(Math.random()<.8)spark(S.x,S.y-50,2,c);
  if(!ds.hit&&!over&&Math.abs(S.x-O.x)<48&&Math.abs(S.y-O.y)<80){ds.hit=1;hurt(O,ds.dm,ds.d,'skid',c,8)}
  if(ds.t<=0)cbD.splice(i,1)}
}

function snowTick(dt){
 for(const S of[F1,F2]){if(!S)continue;
  if(S.k===29&&S.cbblink>0&&S.cbblink-dt<=0&&!over){
   const O=S===F1?F2:F1;S.cbblink=0;S.x=clp(O.x-(O.face||1)*74,55,AW-55);S.face=O.face||1;S.dla=1;
   spark(S.x,S.y-50,18,'#5eead4');fx.push({x:S.x,y:S.y-50,r:28,l:.32,m:.32});
   if(Math.abs(S.x-O.x)<105&&Math.abs(S.y-O.y)<95)hurt(O,65,S.face,'pop','#5eead4',11);
   shake=Math.max(shake,10);
  }
 }
 const walls=snowZ.filter(z=>z.t==='icewall'&&!z.hit);
 for(const arr of[fbs,cbP,eos,hks,sps,snowP,wv]){
  for(let i=arr.length-1;i>=0;i--){
   const p=arr[i];if(p.age!=null&&p.age<.85)continue;
   const px=p.x,py=p.y!=null?p.y:FL-40,pr=arr===hks?17:arr===sps?12:arr===wv?28:(p.r||14);
   if(walls.some(w=>{
    const own=p.o?p.o!==w.o:(p.tg||p.t)===w.o,sc=Math.min(1,w.age/.18);
    return own&&Math.abs(px-w.x)<28+pr&&py+pr>=FL-122*sc&&py-pr<=FL+10;
   })){spark(px,py,10,'#bae6fd');arr.splice(i,1)}
  }
 }
 for(let i=snowP.length-1;i>=0;i--){
  const p=snowP[i],O=p.tg;p.x+=p.vx*dt;p.l-=dt;if(p.t==='boulder')p.rot+=p.d*8*dt;
  if(QD[Q].pm>.4&&Math.random()<.55&&parts.length<240)parts.push({k:'s',x:p.x-p.d*12,y:p.y+rnd(-12,12),vx:-p.d*55,vy:rnd(-40,40),l:.26,m:.26,c:CHS[p.o.k].cc});
  const h=!over&&Math.abs(p.x-O.x)<p.r+20&&Math.abs(p.y-(O.y-55))<p.r+56;
  if(h){
   hurt(O,p.dm,p.d,p.t==='spear'?'stag':'skid',CHS[p.o.k].cc,10);
   if(p.t==='spear'){O.slow=Math.max(O.slow,1.8);txt.push({x:O.x,y:O.y-135,l:.9,m:.9,s:'FROZEN'})}
   fx.push({x:p.x,y:p.y,r:p.r+8,l:.3,m:.3});spark(p.x,p.y,14,CHS[p.o.k].cc);
  }
  if(h||p.l<=0||p.x<-60||p.x>AW+60)snowP.splice(i,1);
 }
 for(let i=snowZ.length-1;i>=0;i--){
  const z=snowZ[i],O=z.tg;z.age+=dt;if(z.age<0)continue;
  if(z.t==='icewall'){
   if(!over&&Math.abs(O.x-z.x)<z.r&&O.y>FL-115){hurt(O,z.dm,O.x>=z.x?1:-1,'pop','#bae6fd',10);spark(z.x,FL-45,20,'#bae6fd');shake=Math.max(shake,10);snowZ.splice(i,1);continue}
   if(z.age>=z.dur){spark(z.x,FL-40,12,'#bae6fd');snowZ.splice(i,1)}
  }else if(z.t==='vortex'){
   if(!z.hit&&z.age>=z.dur){z.hit=1;spark(z.x,FL-45,22,'#e0f2fe');shake=Math.max(shake,10);if(!over&&Math.abs(O.x-z.x)<z.r&&O.y>FL-140)hurt(O,z.dm,O.x>=z.x?1:-1,'pop','#e0f2fe',10)}
   if(z.age>=z.end)snowZ.splice(i,1);
  }else if(z.t==='quake'){
   if(!z.hit&&z.age>=z.dur){z.hit=1;spark(z.x,FL-20,12,'#f8fafc');shake=Math.max(shake,8);if(!over&&Math.abs(O.x-z.x)<z.r&&O.y>FL-110)hurt(O,z.dm,O.x>=z.x?1:-1,'pop','#f8fafc',7)}
   if(z.age>=z.end)snowZ.splice(i,1);
  }else if(z.t==='seal'){
   if(!z.hit&&z.age>=z.dur){z.hit=1;spark(z.x,FL-35,24,'#7dd3fc');shake=Math.max(shake,12);if(!over&&Math.abs(O.x-z.x)<z.r&&O.y>FL-140){hurt(O,z.dm,O.x>=z.x?1:-1,'pop','#7dd3fc',12);O.slow=Math.max(O.slow,2.4);txt.push({x:O.x,y:O.y-135,l:.9,m:.9,s:'PERMAFROST'})}}
   if(z.age>=z.end)snowZ.splice(i,1);
  }
 }
 for(let i=snowD.length-1;i>=0;i--){
  const ds=snowD[i],S=ds.o,O=ds.tg;ds.t-=dt;
  if(Math.random()<.7)spark(S.x,S.y-50,2,CHS[S.k].cc);
  if(!ds.hit&&!over&&Math.abs(S.x-O.x)<54&&Math.abs(S.y-O.y)<90){
   ds.hit=1;hurt(O,ds.dm,ds.d,'skid',CHS[S.k].cc,12);shake=Math.max(shake,14);
   if(ds.k==='pounce')spark(O.x,FL-10,18,'#f8fafc');
  }
  if(ds.t<=0)snowD.splice(i,1);
 }
}

const tkNpc=dt=>{if(ULT.on||!run||paused)return;snowTick(dt);cbTick(dt)};
tkNpc.reset=()=>{cbP.length=cbZ.length=cbD.length=snowP.length=snowZ.length=snowD.length=0;for(const f of[F1,F2])if(f){f.cbblink=0;f.dla=1;f.pois=0}};
WORLD_TICKERS.push(tkNpc);

const drNpc=()=>{
 for(const z of cbZ){if(z.age<0)continue;
  if(z.t==='fnova'){const u=Math.min(1,z.age/z.dur),r=z.r*u;ctx.save();ctx.strokeStyle=z.hit?'rgba(165,243,252,.3)':'#5ce1ff';ctx.lineWidth=5*(1-u*.5)+2;ctx.beginPath();ctx.arc(z.x,z.y,Math.max(8,r),0,6.283);ctx.stroke();ctx.restore()}
  else if(z.t==='geyser'){const u=Math.min(1,z.age/z.dur),fire=z.o.k===23,c=z.col||(fire?'#ff5a12':'#3be87b');ctx.save();ctx.globalAlpha=z.hit?.35:.45+.25*Math.sin(T*26);ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(z.x,FL+2,z.r,10,0,0,6.283);ctx.fill();if(z.hit){const h=150*(1-(z.age-z.dur)/.35);ctx.globalAlpha=.7;ctx.fillStyle=fire?'#ffd23a':'#bef264';ctx.fillRect(z.x-z.r*.45,FL-h,z.r*.9,h)}else{ctx.globalAlpha=1;ctx.strokeStyle=fire?'#ffd23a':'#bef264';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(z.x,FL+2,z.r*u,10*u,0,0,6.283);ctx.stroke()}ctx.restore()}
  else if(z.t==='thunder'){const u=Math.min(1,z.age/z.dur),c=z.col||'#ffe135';ctx.save();if(!z.hit){ctx.globalAlpha=.5+.35*Math.sin(T*35);ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(z.x,FL+2,z.r*u,9*u,0,0,6.283);ctx.stroke();ctx.setLineDash([8,10]);ctx.beginPath();ctx.moveTo(z.x,0);ctx.lineTo(z.x,FL);ctx.stroke()}else{const a=1-(z.age-z.dur)/.3;ctx.globalAlpha=a;ctx.lineCap=ctx.lineJoin='round';for(const[sc,w]of[[c,22],[c,10],['#fff',4]]){ctx.globalAlpha=w===22?a*.4:a;ctx.strokeStyle=sc;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(z.x,0);for(let y=80;y<FL;y+=70)ctx.lineTo(z.x+(Math.sin(y+T*80))*16,y);ctx.lineTo(z.x,FL);ctx.stroke()}}ctx.restore()}
  else if(z.t==='pillar'){const u=Math.min(1,z.age/z.dur),c=z.col||'#c084fc';ctx.save();if(!z.hit){ctx.globalAlpha=.35;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(z.x,FL+2,z.r*u,10*u,0,0,6.283);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.stroke()}else{const q=Math.max(0,1-(z.age-z.dur)/.35),h=155*Math.min(1,(z.age-z.dur)/.08+.15)*q;ctx.globalAlpha=q;ctx.fillStyle='#1e1b2e';ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(z.x-z.r*.55,FL);ctx.lineTo(z.x-z.r*.22,FL-h*.68);ctx.lineTo(z.x,FL-h);ctx.lineTo(z.x+z.r*.24,FL-h*.62);ctx.lineTo(z.x+z.r*.55,FL);ctx.closePath();ctx.fill();ctx.stroke()}ctx.restore()}
  else if(z.t==='ring'){const u=Math.min(1,z.age/z.dur),r=z.r*u,c=z.col||'#facc15';ctx.save();ctx.strokeStyle=c;ctx.globalAlpha=z.hit?Math.max(0,1-(z.age-z.dur)/.3):.88;ctx.lineWidth=6*(1-u*.4)+2;ctx.beginPath();ctx.arc(z.x,z.y,Math.max(10,r),0,6.283);ctx.stroke();if(z.hit){ctx.fillStyle=c;ctx.globalAlpha*=.22;ctx.fill()}ctx.restore()}
  else if(z.t==='vshot'){ctx.save();ctx.fillStyle='#f06bff';ctx.beginPath();ctx.arc(z.x,z.y,9*Math.min(1,z.age/.2),0,6.283);ctx.fill();ctx.restore()}
 }
 for(const p of cbP){ctx.save();ctx.translate(p.x,p.y);
  if(p.t==='ice'){ctx.scale(p.d,1);ctx.fillStyle=p.col||'#a5f3fc';ctx.strokeStyle=p.col?'#fff':'#0284c7';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(-10,-8);ctx.lineTo(-18,0);ctx.lineTo(-10,8);ctx.closePath();ctx.fill();ctx.stroke()}
  else if(p.t==='acid'){ctx.fillStyle=p.col||'#1fc75a';ctx.strokeStyle=p.col?'#fff9c4':'#bef264';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,p.r,0,6.283);ctx.fill();ctx.stroke();ctx.fillStyle='#fffbe0';ctx.beginPath();ctx.arc(-3,-3,4,0,6.283);ctx.fill()}
  else if(p.t==='volt'){const c=p.col||'#ffe135';ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,0,p.r,0,6.283);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,p.r*.5,0,6.283);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-p.d*22,Math.sin(T*40+(p.ph||0))*7);ctx.lineTo(-p.d*10,-4);ctx.lineTo(0,4);ctx.lineTo(p.d*16,0);ctx.stroke()}
  else if(p.t==='void'||p.t==='slash'){ctx.scale(p.d,1);ctx.fillStyle=p.t==='void'?'#14001e':'rgba(15,5,15,.72)';ctx.strokeStyle=p.col||'#f06bff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-34);ctx.quadraticCurveTo(32,0,0,34);ctx.quadraticCurveTo(16,0,0,-34);ctx.fill();ctx.stroke()}
  else if(p.t==='star'){ctx.rotate(p.rot||0);ctx.fillStyle='#18181b';ctx.strokeStyle=p.col||'#fb923c';ctx.lineWidth=2.4;ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?p.r*.42:p.r*1.2;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath();ctx.fill();ctx.stroke()}
  else{ctx.fillStyle=p.col||'#d938ff';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,p.r,0,6.283);ctx.fill();ctx.stroke()}
  ctx.restore()}
 for(const p of snowP){ctx.save();ctx.translate(p.x,p.y);
  if(p.t==='boulder'){ctx.rotate(p.rot);ctx.fillStyle='#bae6fd';ctx.strokeStyle='#0284c7';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,p.r,0,6.283);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-6,-6,p.r*.4,0,6.283);ctx.fill()}
  else if(p.t==='spear'){ctx.scale(p.d,1);ctx.fillStyle='#e0f2fe';ctx.strokeStyle='#38bdf8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(-14,-7);ctx.lineTo(-22,0);ctx.lineTo(-14,7);ctx.closePath();ctx.fill();ctx.stroke()}
  else if(p.t==='prism'){ctx.scale(p.d,1);ctx.fillStyle='rgba(45,212,191,.35)';ctx.strokeStyle='#5eead4';ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(0,-34);ctx.quadraticCurveTo(34,0,0,34);ctx.quadraticCurveTo(16,0,0,-34);ctx.fill();ctx.stroke()}
  ctx.restore()}
 for(const z of snowZ){if(z.age<0)continue;ctx.save();
  if(z.t==='icewall'){const sc=Math.min(1,z.age/.18),al=Math.min(1,(z.dur-z.age)/.35);ctx.globalAlpha=al*.88;ctx.fillStyle='#38bdf8';ctx.strokeStyle='#e0f2fe';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(z.x-22,FL);ctx.lineTo(z.x-14,FL-105*sc);ctx.lineTo(z.x+2,FL-118*sc);ctx.lineTo(z.x+20,FL-98*sc);ctx.lineTo(z.x+24,FL);ctx.closePath();ctx.fill();ctx.stroke()}
  else if(z.t==='vortex'){const q=z.hit?Math.max(0,1-(z.age-z.dur)/.6):z.age/z.dur;ctx.globalAlpha=.8*(1-(z.hit?(z.age-z.dur)/.6:0));ctx.strokeStyle='#e0f2fe';ctx.lineWidth=4;for(let k=0;k<4;k++){const y=FL-18-k*28*q;ctx.beginPath();ctx.ellipse(z.x,y,24+k*10,8,0,0,6.283);ctx.stroke()}}
  else if(z.t==='quake'){const h=z.hit?78*(1-(z.age-z.dur)/.35):78*ease(z.age/z.dur);ctx.fillStyle='#cbd5e1';ctx.strokeStyle='#fff';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(z.x-16,FL);ctx.lineTo(z.x,FL-Math.max(6,h));ctx.lineTo(z.x+16,FL);ctx.closePath();ctx.fill();ctx.stroke()}
  else if(z.t==='seal'){const u=Math.min(1,z.age/z.dur);ctx.strokeStyle='#7dd3fc';ctx.lineWidth=3.5;ctx.beginPath();ctx.ellipse(z.x,FL+2,z.r*u,10*u,0,0,6.283);ctx.stroke();if(z.hit){const a=1-(z.age-z.dur)/.4;ctx.globalAlpha=Math.max(0,a);ctx.fillStyle='rgba(125,211,252,.55)';ctx.fillRect(z.x-z.r*.5,FL-240,z.r,240)}}
  ctx.restore()}
};
WORLD_DRAWERS.push(drNpc);

const clUltHit=(S,O,d,dmg,col,fin)=>{
 hurt(O,dmg,d,'ult',col,fin?10:6);
 shake=Math.max(shake,fin?20:9);
 spark(O.x,O.y-55,fin?24:12,col);
 fx.push({x:O.x,y:O.y-55,r:fin?36:20,l:.32,m:.32});
 if(fin&&!over)launch(O,d,460,320,10,.42);
};

const slashCombo=(step,dla,dm,fin,end)=>(U,F,S,O,d,t,col)=>{
 ucam(1.65,O.x,O.y-60);
 const st=Math.floor(t/step);
 if(st>F.n&&F.n<4){F.n=st;const sd=(F.n%2?1:-1)*d;S.x=clp(O.x+sd*68,55,AW-55);S.face=-sd;S.dla=dla;clUltHit(S,O,-sd,dm,col,0);U.hs=.04}
 if(t>=end){S.dla=1;clUltHit(S,O,S.face,fin,col,1);ugo('end')}
};
const jumpSlam=(h,dur,off,dm,zoom,sh)=>(U,F,S,O,d,t,col,mid)=>{
 const u=clp(t/dur,0,1);
 S.y=FL-h*4*u*(1-u);S.x=F.sx+(O.x-d*off-F.sx)*u;
 ucam(zoom,mid,S.y-60);
 if(u>=1){S.y=FL;clUltHit(S,O,d,dm,col,1);shake=sh;ugo('end')}
};
const strikes=(step,mx,dm,end)=>(U,F,S,O,d,t,col,mid)=>{
 ucam(1.45,mid,360);
 const st=Math.floor(t/step);
 if(st>F.n&&F.n<mx){F.n=st;clUltHit(S,O,d,dm,col,F.n===mx);shake=16}
 if(t>=end)ugo('end');
};
const beam=(lo,hi,dm,end,cy,lift)=>(U,F,S,O,d,t,col,mid,dt)=>{
 ucam(1.55,mid,S.y-cy);
 if(lift)S.y=FL-lift*Math.sin(Math.min(1,t/1.6)*Math.PI);
 if(t>lo&&t<hi){U.acc+=dt;O.jit=3;while(U.acc>=.22&&!over&&F.n<5){U.acc-=.22;F.n++;clUltHit(S,O,d,dm,col,F.n===5)}}
 if(t>=end){if(lift)S.y=FL;O.jit=0;ugo('end')}
};
const spin=(U,F,S,O,d,t,col,mid)=>{
 ucam(1.55,mid,S.y-65);
 const st=Math.floor(t/.24);
 if(st>F.n&&F.n<5){F.n=st;clUltHit(S,O,d,30,col,F.n===5);U.hs=.03}
 if(t>=1.45)ugo('end');
};
const juggle=(U,F,S,O,d,t,col,mid,dt)=>{
 ucam(1.7,O.x,O.y-80);
 O.y=FL-95*Math.sin(Math.min(1,t/1.2)*Math.PI);O.vy=0;O.rot+=d*8*dt;
 const st=Math.floor(t/.26);
 if(st>F.n&&F.n<4){F.n=st;clUltHit(S,O,d,35,col,F.n===4)}
 if(t>=1.3){O.rot=0;ugo('end')}
};

const ACT={
9:slashCombo(.26,1,26,46,1.25),11:slashCombo(.26,.65,26,46,1.25),19:slashCombo(.24,.6,28,42,1.2),
10:jumpSlam(210,.85,50,155,1.55,28),22:jumpSlam(220,.9,48,175,1.6,30),
15:strikes(.28,4,38,1.35),20:strikes(.26,5,32,1.45),21:strikes(.26,5,32,1.45),
12:beam(.25,1.45,30,1.55,65,0),16:beam(.25,1.45,30,1.55,65,0),23:beam(.2,1.55,36,1.65,75,50),
13:spin,18:spin,14:juggle,17:juggle,
27:(U,F,S,O,d,t,col,mid)=>{
 const u=clp(t/1.15,0,1);
 if(u<.45){ucam(1.75,O.x,O.y-60);O.jit=2}
 else{const ku=clp((u-.45)/.55,0,1);S.y=FL-240*4*ku*(1-ku);S.x=F.sx+(O.x-d*42-F.sx)*ku;ucam(1.5,mid,S.y-60)}
 if(u>=1){S.y=FL;O.jit=0;clUltHit(S,O,d,190,col,1);shake=32;ugo('end')}
},
28:(U,F,S,O,d,t,col,mid)=>{
 ucam(1.4,mid,360);S.y=FL-95*ease(clp(t/.35,0,1));
 const st=Math.floor(t/.24);
 if(st>F.n&&F.n<6){F.n=st;clUltHit(S,O,d,32,col,F.n===6);shake=14}
 if(t>=1.55){S.y=FL;ugo('end')}
},
29:(U,F,S,O,d,t,col)=>{
 ucam(1.65,O.x,O.y-65);
 const st=Math.floor(t/.24);
 if(st>F.n&&F.n<5){F.n=st;const sd=(F.n%2?1:-1)*d;S.x=clp(O.x+sd*80,55,AW-55);S.y=FL-(F.n%3)*28;S.face=-sd;S.dla=.55;clUltHit(S,O,-sd,30,col,0);U.hs=.03}
 if(t>=1.35){S.dla=1;S.y=FL;clUltHit(S,O,S.face,50,col,1);ugo('end')}
},
30:(U,F,S,O,d,t,col)=>{
 ucam(1.65,O.x,O.y-65);
 if(t<.35){S.x=F.sx+(O.x-d*52-F.sx)*ease(t/.35)}
 else{
  const st=Math.floor((t-.35)/.3);
  if(st>F.n&&F.n<4){F.n=st;if(F.n<4){O.x=clp(S.x+(F.n%2?-1:1)*d*55,60,AW-60);clUltHit(S,O,F.n%2?-d:d,F.n===3?60:50,col,F.n===3);shake=22}}
 }
 if(t>=1.6)ugo('end');
},
31:(U,F,S,O,d,t,col)=>{
 ucam(1.38,O.x,370);
 if(t>=.95){clUltHit(S,O,d,230,col,1);shake=36;ugo('end')}
}
};

const clUlt=(dt,S,O,d)=>{
 const U=ULT,F=U.cf||(U.cf={}),ph=U.ph,t=U.pt,col=CHS[S.k].cc,k=S.k,q=k>=27,n=k>=19?1:0;
 if(over){endUlt();return}
 if(U.hs>0){U.hs-=dt;U.pt-=dt;return}
 const mid=(S.x+O.x)/2;
 if(ph==='in'){
  ucam(2.0,S.x+d*30,S.y-64);
  O.x+=(clp(O.x,180,AW-180)-O.x)*Math.min(1,dt*6);
  if(Math.random()<dt*(n?45:40))spark(S.x+rnd(-20-2*n,20+2*n),S.y-rnd(20,90+5*n),1,col);
  if(t>=(q?.55:.6)){F.sx=S.x;F.ox=O.x;F.n=0;ugo('act')}
 }else if(ph==='act'){
  O.stun=.3;
  ACT[k](U,F,S,O,d,t,col,mid,dt);
 }else if(ph==='end'){
  ucam(1.6,mid,FL-100);
  S.dla=1;S.y=FL;S.rot=0;
  O.x=clp(O.x+O.kv*dt,51,AW-51);O.kv*=Math.pow(O.kd,dt);O.rot+=O.rv*dt;
  if(t>=(q?.85:.8))endUlt();
 }
};

const clUltPose=(S,o,U)=>{
 const w=Math.sin(T*20),k=ease(clp(U.pt/.35,0,1)),n=S.k;
 if(U.ph==='in')return[1.8+.4*k,2.1+.4*k,-1.4-.5*k,-1.6-.6*k,.45,-.35,.42,.26,-.08*k];
 if(U.ph==='act'){
  if(n===12||n===16||n===23)return[1.55+w*.05,1.58+w*.05,1.44-w*.05,1.50-w*.05,.46,-.36,.38,.24,.10+w*.03];
  if(n===10||n===22){const u=clp(U.pt/.85,0,1);return u<.6?[2.7,2.8,2.5,2.7,.8,-.4,.9,.6,-.1]:[1.2,1.3,1.0,1.1,.5,-.4,.4,.3,.28]}
  if(n===9||n===11||n===13||n===19)return[1.7+w*.7,1.9+w*.8,-1.1-w*.4,-1.3-w*.4,.62,-.44,.42,.30,.20+w*.06];
  return[2.1+w*.15,2.3+w*.15,-1.8-w*.15,-2.0-w*.15,.44,-.36,.38,.24,-.06];
 }
 return o;
};

const cross=(O,w,c,wh)=>{ctx.strokeStyle=c;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(O.x-w,O.y-95);ctx.lineTo(O.x+w,O.y-15);ctx.moveTo(O.x+w,O.y-95);ctx.lineTo(O.x-w,O.y-15);ctx.stroke();if(wh){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke()}};
const beamDraw=(base,amp,fr,a1,a2,thr,c)=>(U,S,O,d,col)=>{
 if(U.pt<=thr)return;
 const w=base+amp*Math.sin(T*fr),y=S.hy;
 ctx.fillStyle=c||col;ctx.globalAlpha=a1;ctx.fillRect(S.hx,y-w,d*(O.x-S.hx),w*2);
 ctx.globalAlpha=a2;ctx.fillRect(S.hx,y-w*.45,d*(O.x-S.hx),w*.9);
 ctx.fillStyle='#fff';ctx.fillRect(S.hx,y-w*.18,d*(O.x-S.hx),w*.36);
};
const rings=(U,S,O,d,col)=>{ctx.strokeStyle=col;ctx.lineWidth=4;for(let i=0;i<4;i++){const y=O.y-15-i*26,rx=34+Math.sin(T*20+i)*12;ctx.beginPath();ctx.ellipse(O.x,y,rx,10,0,0,6.283);ctx.stroke()}};
const spokes=(U,S,O,d,col)=>{ctx.strokeStyle=col;ctx.lineWidth=5;const a=T*10;for(let i=0;i<6;i++){const q=a+i*1.047;ctx.beginPath();ctx.moveTo(O.x+Math.cos(q)*18,O.y-55+Math.sin(q)*18);ctx.lineTo(O.x+Math.cos(q)*64,O.y-55+Math.sin(q)*64);ctx.stroke()}};
const line=(x0,c1,w1,c2,w2)=>(U,S,O,d,col)=>{ctx.strokeStyle=c1||col;ctx.lineWidth=w1;ctx.beginPath();ctx.moveTo(O.x-x0,-20);ctx.lineTo(O.x,O.y-50);ctx.stroke();ctx.strokeStyle=c2;ctx.lineWidth=w2;ctx.stroke()};

const UD={
9:(U,S,O,d,col)=>cross(O,60,col,1),11:(U,S,O,d,col)=>cross(O,60,col,1),19:()=>{},
12:beamDraw(28,8,50,.4,.9,.25),16:beamDraw(28,8,50,.4,.9,.25),23:beamDraw(32,10,55,.45,.95,.2,'#ff2a10'),
14:rings,17:rings,13:spokes,18:spokes,
15:line(120,null,14,'#fde047',5),21:line(110,'#facc15',14,'#fff',4),
20:()=>{ctx.fillStyle='#3b0764';ctx.strokeStyle='#c084fc';ctx.lineWidth=3;for(let i=-2;i<=2;i++){const x=ULT.o.x+i*38;ctx.beginPath();ctx.moveTo(x-12,FL);ctx.lineTo(x,FL-150);ctx.lineTo(x+12,FL);ctx.closePath();ctx.fill();ctx.stroke()}},
27:(U,S,O)=>{if(U.pt<.9){ctx.globalAlpha=.65;ctx.fillStyle='#7dd3fc';ctx.strokeStyle='#e0f2fe';ctx.lineWidth=3.5;ctx.fillRect(O.x-32,O.y-115,64,118);ctx.strokeRect(O.x-32,O.y-115,64,118)}},
28:(U,S,O)=>{ctx.fillStyle='#e0f2fe';ctx.strokeStyle='#60a5fa';ctx.lineWidth=2.5;const y=((U.pt*900)%360);for(let i=-2;i<=2;i++){const ix=O.x+i*42,iy=y+(i%2)*90;ctx.beginPath();ctx.moveTo(ix-8,iy-48);ctx.lineTo(ix+8,iy-48);ctx.lineTo(ix,iy+12);ctx.closePath();ctx.fill();ctx.stroke()}},
29:(U,S,O)=>cross(O,70,'#5eead4',1),
31:(U,S,O)=>{const t=U.pt,u=clp(t/.95,0,1),sy=u<.6?-20:-20+(O.y-20)*ease((u-.6)/.4);ctx.fillStyle='rgba(56,189,248,.65)';ctx.strokeStyle='#e0f7ff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(O.x-22,sy-240);ctx.lineTo(O.x+22,sy-240);ctx.lineTo(O.x+16,sy-40);ctx.lineTo(O.x,sy);ctx.lineTo(O.x-16,sy-40);ctx.closePath();ctx.fill();ctx.stroke()}
};
UD[19]=(U,S,O)=>cross(O,60,'#fb923c',0);
UD[20]=(U,S,O)=>{ctx.fillStyle='#3b0764';ctx.strokeStyle='#c084fc';ctx.lineWidth=3;for(let i=-2;i<=2;i++){const x=O.x+i*38;ctx.beginPath();ctx.moveTo(x-12,FL);ctx.lineTo(x,FL-150);ctx.lineTo(x+12,FL);ctx.closePath();ctx.fill();ctx.stroke()}};

const RA=[[2,x=>x<165,.52],[1,x=>x>95,.78]],RB=[[2,x=>x>115,.52],[1,x=>x>95,.78]],RD=[[2,x=>x>120,.54],[1,x=>x>95,.8]];
const RULES={
5:{m:75,r:[[2,x=>x<150,.55],[1,x=>x>120,.72]]},
6:{m:75,r:[[2,x=>x>130,.55],[1,x=>x>100,.75]]},
7:{m:78,r:[[3,x=>x>180&&x<520,.48],[2,x=>x>110,.65],[1,x=>x>100,.8]]},
8:{m:78,r:[[2,x=>x>170,.52],[3,x=>x>140,.7],[1,x=>x>90,.85]]},
9:{m:78,r:RA},10:{m:78,r:[[2,x=>x<165,.52],[1,x=>x<220,.78]]},11:{m:78,r:RB},12:{m:78,r:RA},13:{m:78,r:[[2,x=>x<220,.52],[1,x=>x>95,.78]]},14:{m:78,r:RA},
15:{m:78,r:RB},16:{m:78,r:RB},17:{m:78,r:RB},18:{m:78,r:RB},
19:{m:78,r:RD},20:{m:78,r:RD},21:{m:78,r:[[2,x=>x<165,.55],[2,x=>x>120,.54],[1,x=>x>95,.8]]},22:{m:78,r:RD},23:{m:78,r:RD},
27:{m:78,r:[[2,x=>x<135,.52],[1,x=>x>120,.78]]},
28:{m:78,r:[[2,x=>x>110,.55],[1,x=>x>110,.8]]},
29:{m:78,r:[[2,(x,O)=>O.blk||x>140,.55],[1,x=>x>100,.8]]},
30:{m:78,r:[[1,x=>x>135&&x<460,.58],[2,x=>x>75&&x<320,.78]]},
31:{m:80,r:[[2,x=>x>120,.54],[1,x=>x>85&&x<280,.8]]}
};

const mkAi=c=>(S,O,dt)=>{
 const a=S.ai||(S.ai={t:0,act:'move',jt:0,bt:0}),dx=O.x-S.x,adx=Math.abs(dx),dir=dx>0?1:-1,b={hit:0,fi:0,lz:0,br:0,jmp:0,blk:0},lv=c.lv(S.k);
 if(c.u&&S.uc>=100&&!(S.off&&S.off.ult>0)&&!ULT.req&&!ULT.on&&!over&&Math.random()<dt*c.u){ULT.req=[S,O];return{mx:0,b}}
 if(S.atk<=0&&!(S.lt>0)&&!(S.stun>0)&&!(S.cbblink>0))S.face=dir;
 if(a.bt>0){a.bt-=dt;b.blk=1;return{mx:0,b}}
 a.t-=dt;
 if(a.t<=0){
  const q=c.rt(lv),r=Math.random(),off=S.off||{},ru=RULES[S.k];a.t=q+Math.random()*q;a.act='move';
  if(O.atk>0&&adx<c.bd&&!(c.gb&&S.gbrk>0)&&r<c.bl(lv)){a.bt=c.bt;b.blk=1;return{mx:0,b}}
  let done=0;
  for(const[sl,fn,th]of ru.r)if(fn(adx,O)&&!(off['ab'+sl]>0)&&S['cb'+sl]<=0&&r<th){cast(S,O,sl);done=1;break}
  if(!done&&adx<ru.m)a.act='melee';
 }
 let mx=0;
 if(S.cbt>0||S.cbblink>0)mx=0;
 else if(a.act==='melee'||adx<c.mm){b.hit=1;if(adx>c.mm-4)mx=dir}
 else if(adx>c.ap)mx=dir;
 else if(c.bk&&adx<42)mx=-dir*.5;
 if(a.jt>0)a.jt-=dt;
 else if(S.y>=FL-2){
  const near=p=>Math.abs(p.x-S.x)<170,inc=lv>=c.il&&(fbs.some(f=>f.t===S&&near(f))||sps.some(s=>s.t===S&&near(s))||(c.ic&&cbP.some(p=>p.tg===S&&near(p)))||(c.is&&snowP.some(p=>p.tg===S&&near(p))));
  if(inc||(O.y<FL-85&&Math.random()<dt*2.4)||(Math.random()<dt*c.jc(lv))){b.jmp=1;a.jt=c.jh+Math.random()*c.jh}
 }
 return{mx,b};
};
const AI1=mkAi({lv:k=>k-3,rt:l=>[0,0,.35,.28,.22,.16][l],bl:l=>l>=3?(l===5?.34:l===4?.22:.12):0,bd:115,bt:.26,u:0,gb:0,mm:66,ap:82,bk:1,il:3,ic:0,is:0,jc:l=>.2+l*.08,jh:.45});
const AI2=mkAi({lv:()=>0,rt:()=>.24,bl:()=>.22,bd:115,bt:.25,u:1.5,gb:0,mm:68,ap:82,bk:1,il:0,ic:1,is:0,jc:()=>.3,jh:.45});
const AI3=mkAi({lv:k=>k>=22?5:k>=20?4:3,rt:l=>[0,0,0,.26,.20,.14][l],bl:l=>l===5?.36:.24,bd:120,bt:.26,u:1.6,gb:0,mm:68,ap:84,bk:1,il:0,ic:1,is:0,jc:()=>.38,jh:.4});
const AI4=mkAi({lv:()=>0,rt:()=>.16,bl:()=>.32,bd:120,bt:.24,u:1.6,gb:1,mm:68,ap:76,bk:0,il:0,ic:1,is:1,jc:()=>.34,jh:.4});

const pz=(S,r)=>{if(S.cbt>0&&!ULT.on&&!(S.lt>0)&&!(S.stun>0)){const k=ease(Math.min(1,S.cbt/.28));r[0]+=(1.55-r[0])*k;r[1]+=(1.6-r[1])*k;r[8]+=.1*k}return r};
const cu=n=>S=>{for(let sl=1;sl<=n;sl++){const v=S['cb'+sl]||0;cdX(S,'bA'+sl,'ab'+sl,v/7,v>0?Math.ceil(v):'','')}cdBlk(S)};
const st0=S=>{S.cb1=S.cb2=S.cb3=S.cbt=S.cbblink=S.pois=S.poist=0;S.dla=1};
const DR=k=>{
 const lw=k>=27?(k===27||k===30?14:k===31?12:10.5):k>=19?(k===22?14:k===20?13:11):k>=9?(k===10?15:k===15?13:k===14||k===11?8:10):10,fl=k===10||k===22||k===27||k===30;
 return S=>{const c=CHS[k];BAND=k>=27?0:c.band;if(k===17){ctx.save();ctx.globalAlpha*=.72;man(S,c.col,fl,lw);ctx.restore()}else man(S,c.col,fl,lw);return 1};
};

for(const k of[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,27,28,29,30,31]){
 const o={start:st0,cast,cdUI:cu(k===7||k===8?3:2),draw:DR(k),head:hd(H[k]),gear:G[k]?gr(G[k]):nop,pose:pz,fx:FX[k]||nop,ai:k<9?AI1:k<19?AI2:k<27?AI3:AI4};
 if(k>=9){
  const ud=UD[k],r=k<27;
  o.ultStart=(S,O)=>{ULT.cf={};S.dla=1};
  o.ultUpd=clUlt;
  o.ultPose=clUltPose;
  o.ultDraw=U=>{if(!U.on||U.ph!=='act'||!ud)return;ctx.save();if(r)ctx.lineCap=ctx.lineJoin='round';ud(U,U.s,U.o,U.dir,CHS[U.s.k].cc);ctx.restore()};
  o.ultEnd=U=>{if(U.s){U.s.dla=1;U.s.y=FL;U.s.rot=0}};
 }
 set(k,o);
}
FIGHTERS[27].hit=(S,target,kt)=>{if(kt!=='soft'&&!over&&!target.blk)target.slow=Math.max(target.slow,.65)};
})();
