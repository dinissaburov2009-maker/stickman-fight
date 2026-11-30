/* js/fighters-main-2.js — бойцы 0/1/2: ульты, отрисовка, FIGHTERS[0..2] */
function dlFin(dt,S,O,d){
 const U=ULT,D=U.df,ph=U.ph,t=U.pt;O.stun=.3;
 if(U.dh>0){U.dh-=dt;U.pt-=dt;return}
 for(const a of[D.st,D.fl,D.tr])for(let i=a.length-1;i>=0;i--){a[i].l-=dt;if(a[i].l<=0)a.splice(i,1)}
 const mid=(S.x+O.x)/2;
 if(ph==='rush'){
  const u=clp(t/.26,0,1),e=1-Math.pow(1-u,2.4),px=S.x;S.x=D.sx+(D.ex-D.sx)*e;O.x=D.ox0+(D.ox1-D.ox0)*ease(u);S.face=u<.8?d:-d;O.jit=2;
  if(Math.abs(S.x-px)>.5){for(let i=0;i<2;i++){const y=S.y-rnd(6,98),x=S.x-d*rnd(0,30);dlSt(D,x,y,x-d*rnd(70,150),y,.2,rnd(1.5,3.5))}if(Math.random()<.6)spark(S.x,FL-3,1,'#b8a8a0')}
  ucam(1.9,(S.x+O.x)/2,S.y-62);
  if(u>=1){S.face=-d;D.fl.push({x:S.x,y:S.y-45,r:42,l:.25,m:.25});shake=Math.max(shake,4);ugo('grab')}}
 else if(ph==='grab'){S.face=-d;O.jit=1.5;
  const c=dlCarry(S,dlLP(S,null,U),D),k=ease(clp((t-.1)/.32,0,1));
  O.x=D.ox1+(c.x-D.ox1)*k;O.y=FL+((c.y+50)-FL)*k;O.rot=c.th*k;
  if(!D.g1&&t>=.12){D.g1=1;spark(c.x,c.y,8,'#ff2a10');D.fl.push({x:c.x,y:c.y,r:34,l:.2,m:.2})}
  ucam(2.2,mid,S.y-62);if(t>=.45)ugo('wind')}
 else if(ph==='wind'){S.face=-d;const c=dlCarry(S,dlLP(S,null,U),D);dlPlace(O,c);O.jit=1.2;D.tr.push({x:c.x,y:c.y,l:.18,m:.18});
  if(!D.w1&&t>=.2&&c.uy>.55&&O.y>FL-20){D.w1=1;shake=Math.max(shake,6);spark(O.x,FL-2,8,'#b8a8a0')}
  ucam(2.0,S.x-d*20,S.y-70);if(t>=.42)ugo('throw')}
 else if(ph==='throw'){S.face=-d;const c=dlCarry(S,dlLP(S,null,U),D);dlPlace(O,c);D.tr.push({x:c.x,y:c.y,l:.18,m:.18});O.jit=0;
  ucam(1.2,D.ox1,312);
  if(t>=.24){D.cx=O.x;D.cy=O.y-50;D.th=D.th0=O.rot;D.y0=D.cy;D.vx=-d*40;D.vy=-2700;
   D.fl.push({x:(S.hx+S.bx)/2,y:(S.hy+S.by)/2,r:50,l:.25,m:.25});spark(S.hx,S.hy,10,'#ff2a10');shake=Math.max(shake,9);ugo('rise')}}
 else if(ph==='rise'){S.face=-d;D.cx=clp(D.cx+D.vx*dt,70,AW-70);D.cy+=D.vy*dt;
  const u=clp((D.y0-D.cy)/(D.y0-58),0,1);D.th=D.th0+(d*6.283-D.th0)*ease(u);dlSetO(O,D);
  dlSt(D,D.cx+rnd(-14,14),D.cy+30,D.cx+rnd(-14,14),D.cy+30+rnd(80,170),.16,rnd(1.5,3));
  ucam(1.2,D.cx,312);
  if(D.cy<=58){D.cy=58;D.vy=0;D.th=d*6.283;dlSetO(O,D);hurt(O,65,d,'ult','#ff2a10',6);
   shake=Math.max(shake,24);D.fl.push({x:D.cx,y:14,r:100,l:.3,m:.3});fx.push({x:D.cx,y:14,r:26,l:.45,m:.45});
   D.cr.push(dlCrack(U,D.cx,0,0));dlDebris(D.cx,18,10,0);spark(D.cx,22,16,'#ff6a4d');spark(D.cx,22,6,'#fff');
   U.dh=.1;ugo('ceil')}}
 else if(ph==='ceil'){S.face=-d;D.cy=58;dlSetO(O,D);O.jit=3;
  if(t>.06){S.dla=1-clp((t-.06)/.14,0,1);
   if(!D.v1){D.v1=1;D.fl.push({x:S.x,y:S.y-50,r:60,l:.25,m:.25});fx.push({x:S.x,y:S.y-50,r:20,l:.35,m:.35});
    for(let i=0;i<8;i++){const x=S.x+rnd(-18,18),y=S.y-rnd(0,100);dlSt(D,x,y,x-d*rnd(10,40),y+rnd(120,240),.22,rnd(1.5,3))}
    for(let i=0;i<5;i++)rbin(S.x,S.y-50,30)}}
  if(Math.random()<dt*28)dlDebris(D.cx,20,1,0);
  ucam(1.2,D.cx,312);
  if(t>=.34){D.vy=40;S.dla=0;ugo('fall')}}
 else if(ph==='fall'){D.vy+=1500*dt;D.cy+=D.vy*dt;D.th+=d*2.6*dt;dlSetO(O,D);S.dla=0;
  ucam(1.35,D.cx,Math.max(330,D.cy));
  if(t>=.2){S.face=-d;D.da=0;S.rot=0;const Tc=.46,cyc=Math.min(D.cy+D.vy*Tc+.5*1500*Tc*Tc+6,FL-80),an=dlKickAnchor(S,U,d,D.cx+d*6,cyc);D.an=an;S.x=an[0];S.y=an[1];const lx=S.x,ly=S.y-50;
   D.fl.push({x:lx,y:ly,r:70,l:.3,m:.3});fx.push({x:lx,y:ly,r:22,l:.4,m:.4});
   for(let i=0;i<7;i++){const sx=lx+d*rnd(110,260),sy=ly-rnd(70,220);dlSt(D,sx,sy,lx+d*rnd(0,22),ly+rnd(-22,22),.3,rnd(1.5,3))}
   shake=Math.max(shake,5);ugo('hover')}}
 else if(ph==='hover'){D.da=Math.min(1,D.da+dt*9);S.dla=D.da;
  D.vy+=1500*dt;D.cy+=D.vy*dt;D.th+=d*2.2*dt;dlSetO(O,D);
  S.face=-d;S.x=D.an[0];S.y=D.an[1]+Math.sin(T*7)*2;S.rot=d*.75*ease(clp(t/.12,0,1));
  ucam(1.45,(D.cx+D.an[0])/2,(D.cy+D.an[1])/2-20);
  if(t>=.26)ugo('kick')}
 else if(ph==='kick'){S.dla=1;
  D.vy+=1500*dt;D.cy+=D.vy*dt;D.th+=d*2*dt;dlSetO(O,D);
  const u=clp(t/.2,0,1),e=ease(u);S.face=-d;S.rot=d*(.75+.2*e);
  S.x=D.an[0];S.y=D.an[1];
  ucam(1.9,(D.cx+D.an[0])/2,D.cy-20);
  if(u>=1){const cx=D.cx+d*6,cy=D.cy;hurt(O,78,d,'ult','#ff2a10',6);
   D.fl.push({x:cx,y:cy,r:115,l:.3,m:.3});fx.push({x:cx,y:cy,r:24,l:.45,m:.45});fx.push({x:cx,y:cy,r:12,l:.3,m:.3});
   for(let i=0;i<9;i++){const a=i/9*6.283+rnd(-.2,.2),r=rnd(60,120);dlSt(D,cx,cy,cx+Math.cos(a)*r,cy+Math.sin(a)*r,.25,2.5)}
   spark(cx,cy,20,'#ff3a24');spark(cx,cy,8,'#fff');shake=Math.max(shake,28);
   D.vx=-d*340;D.vy=2800;D.rv=-d*10;D.lvx=d*110;D.lvy=-70;U.dh=.05;ugo('slam')}}
 else if(ph==='slam'){S.dla=1;
  D.cx=clp(D.cx+D.vx*dt,70,AW-70);D.cy+=D.vy*dt;D.th+=D.rv*dt;dlSetO(O,D);
  S.rot=d*.95*(1-.7*clp(t/.3,0,1));S.x+=D.lvx*dt;S.y+=D.lvy*dt;D.lvx*=Math.pow(.2,dt);D.lvy*=Math.pow(.3,dt);
  {const x=D.cx+rnd(-10,10),y=D.cy-rnd(20,60);dlSt(D,x,y,x,y-rnd(90,180),.18,rnd(1.5,3))}
  ucam(1.5,D.cx,FL-200);
  if(D.cy+55*Math.abs(Math.cos(D.th))+6>=FL){
   U.sc=1;O.x=D.cx;O.y=FL;O.vy=-620;D.ovx=-d*260;D.rv*=.5;S.vy=0;
   shake=Math.max(shake,32);D.fl.push({x:D.cx,y:FL-10,r:130,l:.3,m:.3});fx.push({x:D.cx,y:FL-6,r:30,l:.5,m:.5});fx.push({x:D.cx,y:FL-6,r:14,l:.35,m:.35});
   D.cr.push(dlCrack(U,D.cx,FL+4,1));dlDebris(D.cx,FL-6,14,1);spark(D.cx,FL-6,14,'#ff3a24');spark(D.cx,FL-4,12,'#b8a8a0');
   U.dh=.07;ugo('post')}}
 else if(ph==='post'){S.dla=1;O.jit=0;
  D.ovx*=Math.pow(.15,dt);O.vy+=1500*dt;O.y+=O.vy*dt;O.x=clp(O.x+D.ovx*dt,60,AW-60);
  if(O.y>=FL){O.y=FL;if(O.vy>300){O.vy*=-.3;D.rv*=.5;spark(O.x,FL-4,8,'#9a9aa6');shake=Math.max(shake,8)}else{O.vy=0;D.rv=0;D.land=1;O.nof=0}}
  if(D.land){const b=Math.round(O.rot/6.283)*6.283-d*1.45;O.rot+=(b-O.rot)*Math.min(1,dt*10)}else O.rot+=D.rv*dt;
  S.vy=(S.vy||0)+1100*dt;S.y=Math.min(FL,S.y+S.vy*dt);if(S.y>=FL){S.y=FL;S.vy=0}
  S.x+=D.lvx*dt;D.lvx*=Math.pow(.1,dt);S.rot*=Math.pow(.01,dt);if(Math.abs(S.rot)<.01)S.rot=0;
  ucam(1.6,(S.x+O.x)/2,FL-130);
  if(t>=.9)endUlt()}}
function dlEnd(U){const S=U.s,O=U.o,d=U.dir;dlSpidersAway();
 if(S){S.dla=1;S.rot=0}
 if(O){O.nof=0;if(U.df&&U.df.fin){if(O.rot)O.rot=Math.round(O.rot/6.283)*6.283;
   if(O.y<FL-1||O.hp<=0){O.lt=5;O.rv=O.hp<=0?d*5:0;O.gt=0}
   else if(O.hp>0){O.lt=5;O.gt=0}}}
 U.sc=1;U.man=0;U.dh=0;U.df=null;U.pk=11;U.ck=4.2}
function coUpd(dt,S,O,d){const U=ULT,dist=Math.abs(O.x-S.x),mid=(S.x+O.x)/2;U.wk=U.ph==='walk'?1:0;
 if(U.ph==='in'){ucam(1.6,S.x+d*60,S.y-65);if(U.pt>=.5){const D=Math.max(0,dist-240);U.x0=S.x;U.D=D;U.Tw=D>2?clp(D/110,1.2,5):0;ugo('walk')}}
 else if(U.ph==='walk'){const u=U.Tw>0?Math.min(1,U.pt/U.Tw):1,nx=U.x0+d*U.D*ease(u);S.ph+=Math.abs(nx-S.x)*.06;S.x=nx;ucam(1.6,S.x+d*70,S.y-65);if(u>=1)ugo('burst')}
 else if(U.ph==='burst'){ucam(1.75,mid,S.y-70);S.py=1+2.3*ease(clp(U.pt/.6,0,1));U.ek=ease(clp((U.pt-.3)/.5,0,1));if(U.pt>=.8)ugo('fire')}
 else if(U.ph==='fire'){ucam(1.8,mid,S.y-70);U.fk=Math.min(1,U.fk+dt*5);U.ek=1;S.py=3.3+.15*Math.sin(T*30);O.stun=.3;O.jit=2.5;shake=Math.max(shake,2.5);U.acc+=dt;
  while(U.acc>=.1&&!over){U.acc-=.1;hurt(O,6,d,'ult','#ff7a1a',3);O.flash=.04;spark(O.x-d*10,O.y-58,2,Math.random()<.5?'#ffd23a':'#ff3a22')}
  if(parts.length<120&&Math.random()<.55*QD[Q].pm)parts.push({k:'f',x:O.x+rnd(-14,14),y:O.y-rnd(15,95),vx:rnd(-20,20),vy:-60,l:.45,m:.45,r:rnd(3,7),c:Math.random()<.5?'#ff8a1f':'#ffd23a'});
  if(U.pt>=4)ugo('fade')}
 else if(U.ph==='fade'){ucam(1.8,mid,S.y-70);U.fk=U.ek=Math.max(0,1-U.pt/.5);S.py=1+2.3*U.fk;if(U.pt>=.5)endUlt()}}
function mkVP(){VPA={
 body:new Path2D('M447 215C520 215 545 300 540 380C535 450 510 490 500 540L508 585L488 615L470 598L450 665L430 620L408 650L395 585L385 530C370 480 350 440 350 370C350 290 385 215 447 215Z'),
 legs:new Path2D('M355 418C260 430 205 500 225 560C240 620 290 660 320 680M540 425C620 440 665 500 655 560C645 620 600 660 566 680'),
 wings:new Path2D('M178 68L378 250M755 95L535 268M178 68C45 300 10 600 172 845M755 95C850 300 880 600 693 845')}}
function drawVira(x,y,ang,sz,ph,al){
 if(!VPA)mkVP();const s=sz/900;
 ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);ctx.translate(-450,-450);ctx.globalAlpha=al;ctx.lineCap=ctx.lineJoin='round';
 ctx.fillStyle='rgba(180,20,30,.32)';ctx.beginPath();ctx.ellipse(450,420,95,120,0,0,6.283);ctx.fill();
 const wp=1+.1*Math.sin(T*28+ph);
 ctx.strokeStyle='#ff3a48';ctx.lineWidth=32;
 ctx.save();ctx.translate(450,0);ctx.scale(wp,1);ctx.translate(-450,0);ctx.stroke(VPA.wings);ctx.restore();
 ctx.strokeStyle='#c42838';ctx.lineWidth=34;ctx.stroke(VPA.legs);
 ctx.fillStyle='#9a181c';ctx.lineWidth=36;ctx.fill(VPA.body);ctx.strokeStyle='#ff4a52';ctx.stroke(VPA.body);
 ctx.fillStyle='#ff6a5a';ctx.beginPath();ctx.ellipse(450,280,38,32,0,0,6.283);ctx.fill();
 ctx.fillStyle='#fff';ctx.globalAlpha=al*.7;ctx.beginPath();ctx.arc(435,270,7,0,6.283);ctx.arc(465,270,7,0,6.283);ctx.fill();
 ctx.globalAlpha=al;
 ctx.restore()}
function ultDL(U){const S=U.s;if(!GS)mkGS();const gx=S.hx-S.face*6,gy=S.hy,base=U.bg*(.55+.25*Math.sin(T*14));
 if(base>.02){const r=12+8*U.bg;ctx.globalAlpha=base;ctx.drawImage(GS.muzzle,gx-r*1.5,gy-r*1.5,r*3,r*3);ctx.globalAlpha=1}
 if(U.gl>.02){const q=1-U.gl;ctx.strokeStyle=`rgba(255,60,40,${U.gl})`;ctx.lineWidth=3*U.gl+1;ctx.beginPath();ctx.arc(gx,gy,6+34*q,0,6.283);ctx.stroke();
  const r=16+10*U.gl;ctx.globalAlpha=U.gl;ctx.drawImage(GS.hit,gx-r,gy-r,r*2,r*2);ctx.globalAlpha=1}}
function dlFxDraw(U){const D=U.df;if(!D)return;if(!GS)mkGS();
 ctx.save();ctx.lineCap=ctx.lineJoin='round';
 for(const c of D.cr){const g=clp((U.t-c.t0)/.14,0,1);
  for(const pass of[0,1]){ctx.strokeStyle=pass?'#ff4a2a':'#0a0408';ctx.lineWidth=pass?1.6:4.2;ctx.beginPath();
   for(const pts of c.rays){const n=Math.max(1,Math.ceil((pts.length-1)*g));ctx.moveTo(c.x+pts[0][0],c.y+pts[0][1]);for(let i=1;i<=n;i++)ctx.lineTo(c.x+pts[i][0],c.y+pts[i][1])}ctx.stroke()}}
 for(let i=1;i<D.tr.length;i++){const a=D.tr[i-1],b=D.tr[i],q=clp(b.l/b.m,0,1);ctx.globalAlpha=q*.7;ctx.strokeStyle='#ff3a24';ctx.lineWidth=12*q+1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
 for(const s of D.st){const q=s.l/s.m;ctx.globalAlpha=q*.8;ctx.strokeStyle='#ff3a24';ctx.lineWidth=s.w*2.2;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.ex,s.ey);ctx.stroke();ctx.globalAlpha=q;ctx.strokeStyle='#ffe0d0';ctx.lineWidth=s.w*.7;ctx.stroke()}
 for(const p of D.fl){const q=p.l/p.m,r=p.r*(1.5-q*.5);ctx.globalAlpha=q;ctx.drawImage(GS.hit,p.x-r,p.y-r,r*2,r*2)}
 ctx.restore();ctx.globalAlpha=1}
function ultCO(U){const S=U.s,O=U.o,d=U.dir;if(!GS)mkGS();
 const hi=QD[Q].bgd,fl=1+.12*Math.sin(T*70),eyes=[[S.cx+d*8,S.cy-3],[S.cx+d*4,S.cy+2]];
 if(U.ek>.01)for(const[x,y]of eyes){const r=(7+8*U.ek)*(1+.2*Math.sin(T*50));ctx.drawImage(GS.muzzle,x-r*1.6,y-r*1.6,r*3.2,r*3.2);ctx.fillStyle='#ff2a1a';ctx.beginPath();ctx.arc(x,y,2.2,0,6.283);ctx.fill()}
 if(U.fk<=.01)return;
 const k=U.fk,tx=O.x-d*12;
 ctx.save();ctx.lineCap='round';if(hi>1)ctx.globalCompositeOperation='lighter';
 const lay=hi?[['rgba(255,30,10,.2)',30],['rgba(255,30,10,.45)',17],['#ff2a1a',8],['#ffd8c8',3.4]]:[['#ff2a1a',8],['#fff',3]];
 eyes.forEach(([x,y],i)=>{const ty=O.y-(i?50:66);
  for(const[c,w]of lay){ctx.strokeStyle=c;ctx.lineWidth=w*fl*k;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(tx,ty);ctx.stroke()}
  const r=(24+8*Math.sin(T*50+i))*k;ctx.drawImage(GS.hit,tx-r*1.6,ty-r*1.6,r*3.2,r*3.2)});
 ctx.restore();
 ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';
 const tx2=O.x-d*18,ty2=O.y-48;
 [[S.hx,S.hy],[S.bx,S.by]].forEach(([x0,y0],h)=>{const vx=tx2-x0,vy=ty2-y0,L=Math.hypot(vx,vy)||1,nx=-vy/L,ny=vx/L,N=hi?12:7;
  for(let i=0;i<N;i++){const p=(T*2.1+i/N+h*.31)%1,a=p*1.04,tb=Math.sin(T*22+i*2.7+h)*(4+p*22);
   const x=x0+vx*a+nx*tb,y=y0+vy*a+ny*tb-p*p*16,r=(4+p*30)*k*(.8+.4*Math.sin(T*30+i));
   ctx.globalAlpha=Math.max(0,1-p*.75)*.85*k;ctx.fillStyle=p<.2?'#fff4c0':p<.45?'#ffd23a':p<.72?'#ff8a1f':'#ff3a10';
   ctx.beginPath();ctx.arc(x,y,Math.max(.5,r),0,6.283);ctx.fill()}});
 ctx.restore();ctx.globalAlpha=1}
function drHK(){if(!HKG)mkHKG();
 if(hkg.length){ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';for(const g of hkg){const q=g.l/g.m;ctx.globalAlpha=q;const tx=g.rd&&RGL?RGL:HKG;if(g.c)ctx.drawImage(tx,g.x-g.r*.7,g.y-g.r*1.9,g.r*1.4,g.r*2.8);else{const r=g.r*(1.4-q*.4);ctx.drawImage(tx,g.x-r,g.y-r,r*2,r*2)}}ctx.restore()}
 if(hkb.length){ctx.save();ctx.font='700 15px ui-monospace,Consolas,monospace';ctx.textAlign='center';ctx.lineJoin='round';for(const b of hkb){const a=Math.min(1,b.l/b.m*1.4);if(b.c){ctx.globalAlpha=a*.4;ctx.strokeStyle='#ff1a10';ctx.lineWidth=5;ctx.strokeText(b.ch,b.x,b.y);ctx.fillStyle=b.c}else ctx.fillStyle='#34d4ff';ctx.globalAlpha=a;ctx.fillText(b.ch,b.x,b.y)}ctx.restore()}
 if(hkn.length){ctx.save();ctx.font="900 26px 'Cinzel Decorative',Georgia,serif";ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='#001826';ctx.fillStyle='#27c8ff';for(const n of hkn){ctx.globalAlpha=Math.min(1,n.l/n.m*1.6);ctx.strokeText(n.s,n.x,n.y);ctx.fillText(n.s,n.x,n.y)}ctx.restore()}
 ctx.globalAlpha=1}
function drDL(){
 if(sps.length||dlSpks.length){if(!RGL)mkRGL()}
 for(const s of sps){if(s.age<0||s.sc<=.01)continue;
  ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.scale(s.sc,s.sc);
  ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.85;ctx.drawImage(RGL,-96,-36,192,72);ctx.restore();
  ctx.beginPath();ctx.moveTo(64,0);ctx.lineTo(26,-8);ctx.lineTo(-28,-12);ctx.lineTo(-58,-5);ctx.lineTo(-47,0);ctx.lineTo(-58,5);ctx.lineTo(-28,12);ctx.lineTo(26,8);ctx.closePath();
  ctx.fillStyle='#14030a';ctx.strokeStyle='#ff2a10';ctx.lineWidth=2.6;ctx.lineJoin='round';ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-38,0);ctx.lineTo(56,0);ctx.strokeStyle='rgba(255,140,120,'+(.75+.25*Math.sin(T*40+s.ph))+')';ctx.lineWidth=1.7;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-8,-11);ctx.lineTo(-26,-22);ctx.lineTo(-24,-10);ctx.moveTo(-8,11);ctx.lineTo(-26,22);ctx.lineTo(-24,10);ctx.strokeStyle='#ff2a10';ctx.lineWidth=2;ctx.stroke();
  ctx.restore()}
 if(dlSpks.length){
  ctx.save();ctx.lineJoin=ctx.lineCap='round';
  for(const sp of dlSpks){
   if(sp.age<0||sp.h<=2)continue;
   const h=sp.h,w=sp.w,al=sp.age>.45?clp(1-(sp.age-.45)/.2,0,1):1;
   ctx.save();ctx.translate(sp.x,FL+3);ctx.globalAlpha=al;
   if(Q>0){ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.7*al;ctx.drawImage(RGL,-w*2.2,-h*1.1,w*4.4,h*1.2);ctx.restore()}
   ctx.fillStyle='rgba(255,42,16,.65)';ctx.beginPath();ctx.ellipse(0,0,w*1.15,6,0,0,6.283);ctx.fill();
   ctx.rotate(sp.tilt);
   ctx.fillStyle='#080306';ctx.strokeStyle='#ff2a10';ctx.lineWidth=2.6;
   ctx.beginPath();ctx.moveTo(-w*.95,0);ctx.lineTo(-w*.55,-h*.42);ctx.lineTo(-w*.72,-h*.32);ctx.lineTo(0,-h);ctx.lineTo(w*.68,-h*.36);ctx.lineTo(w*.5,-h*.45);ctx.lineTo(w*.95,0);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.strokeStyle='#ff6a4d';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,-h*.86);ctx.lineTo(-w*.12,-h*.42);ctx.lineTo(w*.08,-h*.15);ctx.stroke();
   ctx.restore()}
  ctx.restore()}
 const trails=ULT.on?0:(QD[Q].bgd>1?1:0);
 for(const s of VS){if(s.st==='wait')continue;let sz=70,al=1;
  if(s.st==='bite')sz=62*(1+.08*Math.sin(T*38+s.ph));else if(s.st==='away')al=s.al;
  if(s.st!=='bite'&&trails){const dx=Math.sin(s.ang),dy=-Math.cos(s.ang);for(let g=1;g<=trails;g++)drawVira(s.x-dx*g*22,s.y-dy*g*22,s.ang,sz,s.ph,.18*al/g)}
  drawVira(s.x,s.y,s.ang,sz,s.ph,al)}
 if(unums.length){ctx.font="700 16px ui-monospace,Consolas,monospace";ctx.textAlign='center';ctx.lineWidth=6;ctx.lineJoin='round';ctx.strokeStyle='rgba(255,30,20,.4)';ctx.fillStyle='#ff6a5a';
  for(const n of unums){ctx.globalAlpha=Math.min(1,n.l/n.m*1.6);ctx.strokeText(n.s,n.x,n.y);ctx.fillText(n.s,n.x,n.y)}ctx.globalAlpha=1}}
function drCO(){
 if(!COP)mkCoSprites();
 const PATH=P=>{ctx.beginPath();for(let i=0;i<P.length;i++)i?ctx.lineTo(P[i][0],P[i][1]):ctx.moveTo(P[i][0],P[i][1])};
 const TIMES=[.35,.72,1.09,1.46],fk=Math.floor(T*40)%2?1:.72;
 for(const S of[F1,F2]){
  if(!S||S.k!==1||S.co4t<=0)continue;
  const el=1.9-S.co4t,al=Math.min(1,S.co4t/.3)*Math.min(1,el/.25),cx=S.co4cx,cy=92,sc=.55+.45*Math.min(1,el/.4),fl=S.coFl||0;
  ctx.save();ctx.lineCap=ctx.lineJoin='round';
  // --- warning on the ground before each strike
  const nx=S.co4n;
  if(nx<4){const rem=TIMES[nx]-el;if(rem>0&&rem<.42){
   const pr=1-rem/.42;ctx.globalAlpha=al*(.25+.55*pr);
   ctx.fillStyle='rgba(255,220,80,.16)';ctx.beginPath();ctx.ellipse(cx,FL-3,95,20,0,0,6.283);ctx.fill();
   ctx.strokeStyle='#ffe46b';ctx.lineWidth=2.5;ctx.setLineDash([14,10]);ctx.lineDashOffset=-T*60;
   ctx.beginPath();ctx.ellipse(cx,FL-3,95*(1.15-.15*pr),20*(1.15-.15*pr),0,0,6.283);ctx.stroke();ctx.setLineDash([]);
   ctx.globalAlpha=al*pr*.5;ctx.strokeStyle='#cfd6ff';ctx.lineWidth=1.6;PATH(coJag(cx,cy+30,cx+rnd(-6,6),FL-6,Math.floor(T*28),9,16));ctx.stroke()}}
  // --- channel arcs from the hands into the cloud
  if(S.co4lock>0){ctx.globalAlpha=al*.8*fk;
   for(const p of[[S.hx,S.hy],[S.bx,S.by]]){const J=coJag(p[0],p[1],cx+rnd(-40,40),cy+34,Math.floor(T*26)+p[0],7,14);
    ctx.strokeStyle='rgba(150,160,255,.45)';ctx.lineWidth=5;PATH(J);ctx.stroke();ctx.strokeStyle='#fff6c0';ctx.lineWidth=1.6;PATH(J);ctx.stroke()}}
  // --- storm cloud: dark puffs drifting + inner flashes
  const PF=[[-96,14,46],[-58,-6,56],[-16,-22,66],[28,-18,62],[68,-4,56],[102,14,44],[-34,20,52],[26,22,54],[-2,-2,58],[60,22,40],[-70,24,38]];
  ctx.globalAlpha=al;
  for(let i=0;i<PF.length;i++){const p=PF[i],r=p[2]*sc*1.25,px=cx+p[0]*sc+Math.sin(T*1.5+i)*5,py=cy+p[1]*sc+Math.cos(T*1.2+i*1.7)*3;ctx.drawImage(COP,px-r,py-r,r*2,r*2)}
  const gl=Q===2?'lighter':'source-over',amb=.14+.1*Math.sin(T*23)*Math.sin(T*7.3);
  ctx.globalCompositeOperation=gl;
  for(let i=0;i<4;i++){const p=PF[(i*3+Math.floor(T*9))%PF.length],r=(34+22*fl)*sc;ctx.globalAlpha=al*Math.min(1,amb*(.6+i*.15)+fl*.85);ctx.drawImage(YGL,cx+p[0]*sc-r,cy+p[1]*sc-r*.8,r*2,r*1.6)}
  ctx.globalAlpha=al*(.25+.5*fl);const rb=130*sc;ctx.drawImage(YGL,cx-rb,cy+14-rb*.35,rb*2,rb*.8);
  ctx.globalCompositeOperation='source-over';
  // --- thin crackles crawling over the cloud bottom
  ctx.globalAlpha=al*.55*fk;ctx.strokeStyle='#e9ecff';ctx.lineWidth=1.4;
  for(let i=0;i<2;i++){const a=cx+(Math.sin(T*3+i*2.1))*70*sc;PATH(coJag(a,cy+22,a+rnd(-26,26),cy+58+rnd(0,16),Math.floor(T*18)+i*7,4,10));ctx.stroke()}
  ctx.restore()}
 for(const b of coBolts){
  const q=b.l/b.m,al=Math.min(1,q*1.5)*fk;
  ctx.save();ctx.lineCap=ctx.lineJoin='round';
  if(q>.82){ctx.globalAlpha=(q-.82)/.18*.2;ctx.fillStyle='#fff8d0';ctx.fillRect(-300,-300,AW+600,AH+600)}
  if(Q===2)ctx.globalCompositeOperation='lighter';
  for(const[c,w,a]of[['#7a8cff',30*q+8,.26],['#ffd23a',13*q+3,.6],['#fffbe0',5.5*q+1.2,1],['#fff',2*q+.6,1]]){ctx.globalAlpha=al*a;ctx.strokeStyle=c;ctx.lineWidth=w;PATH(b.pts);ctx.stroke()}
  for(const o of b.br){for(const[c,w,a]of[['#ffd23a',5*q+1,.55],['#fff',1.4*q+.5,1]]){ctx.globalAlpha=al*a;ctx.strokeStyle=c;ctx.lineWidth=w;PATH(o);ctx.stroke()}}
  // impact: glow, ground ring, rays
  const p=1-q,ix=b.x,iy=b.y1,r=(70+80*q)*(b.hit?.8:1);
  ctx.globalAlpha=Math.min(1,q*1.4);ctx.drawImage(YGL,ix-r,iy-r*.75,r*2,r*1.5);
  if(!b.hit||iy>=FL-4){ctx.globalAlpha=q*.9;ctx.strokeStyle='#ffe46b';ctx.lineWidth=4*q+1;ctx.beginPath();const rr=24+130*p;ctx.ellipse(ix,FL-4,rr,rr*.26,0,0,6.283);ctx.stroke()}
  ctx.globalAlpha=q;ctx.strokeStyle='#fffbe0';ctx.lineWidth=2.2;ctx.beginPath();
  for(let i=0;i<9;i++){const a=-Math.PI*(i/8),L=(24+((Math.sin(b.sd*7+i*3.1)*.5+.5)*60))*(.4+.6*p),s0=14+10*p;ctx.moveTo(ix+Math.cos(a)*s0,iy+Math.sin(a)*s0*.8);ctx.lineTo(ix+Math.cos(a)*(s0+L),iy+Math.sin(a)*(s0+L)*.8)}
  ctx.stroke();
  if(b.hit){ctx.globalAlpha=al;ctx.strokeStyle='#ffe46b';ctx.lineWidth=2.4;ctx.beginPath();
   for(let i=0;i<5;i++){const J=coJag(ix,iy,ix+Math.cos(i*1.26+T*9)*58,iy+Math.sin(i*1.26+T*9)*72,Math.floor(T*30)+i*5,3,12);J.forEach((pp,k)=>k?ctx.lineTo(pp[0],pp[1]):ctx.moveTo(pp[0],pp[1]))}
   ctx.stroke()}
  ctx.restore()}}
FIGHTERS[0]={
 start(S){S.dl4cd=0;S.dl4w=0;S.dl4h=0;S.dl4dir=0;S.hold=0},
 cast(S,O,n){
  if(n===1){const p=P;P=S;toggleBlade();P=p;return 1}
  if(n===2)return castFire(S);
  if(n===3){const c=sps.length;dlSpikes(S);return sps.length>c}
  if(n===4){const c=S.dl4cd;dlGroundSpikes(S);return S.dl4cd>c}},
 cdUI(S){
  cdX(S,'bBlade','blade',S.bcd/CD.bladeCd,S.bcd>0?Math.ceil(S.bcd):'',S.bt?Math.max(0,S.bdt).toFixed(1):'');
  cdFire(S);cdBlk(S);
  cdX(S,'bSpk','spk',S.skcd/CD.dlSpk,S.skcd>0?Math.ceil(S.skcd):'','');
  if(S.has4){cdX(S,'bDl4','dl4',(S.dl4cd||0)/CD.dl4,S.dl4cd>0?Math.ceil(S.dl4cd):'','');$('#bDl4').classList.toggle('on',S.dl4w>0||S.dl4h>0)}},
 pose(S,r){if(S.skk>.02&&!ULT.on){const k=ease(clp(S.skk,0,1));r[0]+=(2.5-r[0])*k;r[1]+=(2.7-r[1])*k;r[2]+=(2.2-r[2])*k;r[3]+=(2.5-r[3])*k;r[8]-=.05*k}return r},
 fx(S){if(S.skc>0){if(!RGL)mkRGL();const k=S.skc/.6;ctx.save();if(Q===2)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,k*1.2)*(.7+.3*Math.sin(T*40));for(const p of[[S.hx,S.hy],[S.bx,S.by]]){const r=18+22*k;ctx.drawImage(RGL,p[0]-r,p[1]-r,r*2,r*2)}ctx.restore()}},
 ai(S,O,dt){if(S.dl4w>0||S.dl4h>0)return{mx:0,b:{}}},
 pick(S,O,a,adx,r,bl){if(S.has4&&S.dl4cd<=0&&!(S.off&&S.off.dl4>0)&&adx>70&&adx<780&&r<.38){dlGroundSpikes(S);return{mx:0,b:{}}}},
 aiTail(S,O,adx,dt){if(S.skcd<=0&&adx>140&&adx<800&&Math.random()<dt*.45)dlSpikes(S)},
 ultStart(S,O){ULT.df=null;ULT.dh=0},
 ultUpd:dlUpd,
 ultPose(S,o,U){
  if(S===U.o&&(U.ph==='fly'||U.ph==='bite')){const k=U.ph==='bite'?1:ease(clp(U.pt/.5,0,1)),a=dlSeat(),r=[];for(let i=0;i<9;i++)r[i]=o[i]+(a[i]-o[i])*k;return r}
  if(U.df&&U.df.fin){if(S===U.s)return dlLP(S,o,U);if(S===U.o)return dlOP(S,o,U);return}
  if(S===U.s){const RDY=[.35,.95,-.30,-.15,.30,-.28,.22,.16,.04],PT=[1.62,1.62,-.45,-.55,.55,-.42,.42,.26,.22],t=RDY.slice();let p=0;
   if(U.ph==='in'){const u=ease(clp(U.pt/.5,0,1));t[0]+=.35*u;t[1]+=.45*u;t[8]-=.04*u}
   if(U.ph==='press'){const tp=pls(U.pt,.28,.5)+pls(U.pt,.78,1)+pls(U.pt,1.08,1.3);t[2]-=.25*tp;t[3]+=.35*tp;t[8]+=.05*tp}
   if(U.ph==='point')p=ease(clp(U.pt/.55,0,1));else if(U.ph==='fly'||U.ph==='bite')p=1;
   for(let i=0;i<9;i++)t[i]+=(PT[i]-t[i])*p;
   if(U.ph==='fly'||U.ph==='bite'){const w=Math.sin(T*7)*.03;t[2]-=w;t[8]+=w*.5}
   return t}},
 ultDraw(U){ultDL(U);if(U.df)dlFxDraw(U)},
 ultEnd(U){dlEnd(U)},
 ultReset(){ULT.df=null;ULT.sc=1;ULT.man=0;for(const f of[F1,F2])if(f){f.dla=1;f.nof=0}}};
FIGHTERS[1]={
 start(S){S.co4cd=0;S.co4t=0;S.co4lock=0;S.co4n=0;S.co4cx=0;S.hold=0},
 cast(S,O,n){
  if(n===1)return castFire(S);
  if(n===2)return coHold(S,'br');
  if(n===3)return coHold(S,'lz');
  if(n===4){const t=S.co4t;coLightning(S);return S.co4t>t}},
 cdUI(S){
  cdFire(S);
  cdX(S,'bLaser','laser',S.lzC/CD.laserCd,S.lzC>0?Math.ceil(S.lzC):'',S.lzC<=0&&S.lzE<CD.laserT-.05?S.lzE.toFixed(1):'');
  cdX(S,'bBreath','breath',S.brC/CD.breathCd,S.brC>0?Math.ceil(S.brC):'',S.brC<=0&&S.brE<CD.breathT-.05?S.brE.toFixed(1):'');
  cdBlk(S);
  if(S.has4){cdX(S,'bCo4','ab4',(S.co4cd||0)/CD.co4,S.co4cd>0?Math.ceil(S.co4cd):'',S.co4t>0?S.co4t.toFixed(1):'');$('#bCo4').classList.toggle('on',S.co4t>0)}},
 pose(S,r){if(!ULT.on&&!(S.lt>0)&&!(S.stun>0)&&S.co4lock>0){const w=Math.sin(T*18)*.04;r[0]=2.05+w;r[1]=2.25;r[2]=1.85-w;r[3]=2.05;r[8]=-.05}return r},
 fx(S){
  if(S.co4lock>0&&!ULT.on){
   const sd=Math.floor(T*26),R=i=>{const v=Math.sin(sd*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};
   ctx.save();ctx.lineCap=ctx.lineJoin='round';
   for(const[px,py,bi]of[[S.hx,S.hy,0],[S.bx,S.by,1]]){
    ctx.fillStyle='rgba(255,220,70,.75)';ctx.beginPath();ctx.arc(px,py,11+Math.sin(T*36+bi)*3,0,6.283);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px,py,4.5,0,6.283);ctx.fill();
    for(let b=0;b<2;b++){
     let a=R(bi*11+b)*6.283,x=px,y=py;const pts=[[x,y]];
     for(let j=0;j<3;j++){a+=(R(bi*11+b*4+j+5)-.5)*1.5;x+=Math.cos(a)*10;y+=Math.sin(a)*10;pts.push([x,y])}
     ctx.strokeStyle='#ffd23a';ctx.lineWidth=3;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
     ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke()}}
   ctx.restore()}},
 ai(S,O,dt){
  if(S.co4lock>0)return{mx:0,b:{}};
  if(S.has4&&S.co4cd<=0&&S.co4t<=0&&!(S.off&&S.off.ab4>0)&&!S.lz&&!S.br&&!over&&Math.random()<dt*.5){coLightning(S);return{mx:0,b:{}}}},
 ultUpd:coUpd,
 ultPose(S,o,U){
  if(S===U.s){
   if(U.ph==='burst'){const u=clp(U.pt/.8,0,1);if(u<.35){const k=ease(u/.35);return[.72-.3*k,1.05-.4*k,-.72+.3*k,-1.05+.4*k,.32+.15*k,-.3-.1*k,.18+.35*k,.16+.3*k,.04+.14*k]}
    const k=ease((u-.35)/.65);return[.42+1.7*k,.65+1.75*k,-.42-1.6*k,-.65-1.6*k,.47,-.4,.53-.22*k,.46-.2*k,.18-.34*k]}
   if(U.ph==='fire'||U.ph==='fade'){const w=Math.sin(T*24)*.04;return[1.56+w,1.58+w,1.44-w,1.50-w,.48,-.40,.42,.26,.08+w*.4]}}},
 ultDraw(U){ultCO(U)}};
FIGHTERS[2]={cast(){return 0},cdUI(S){cdBlk(S)},noUlt(){return 1}};
WORLD_TICKERS.push(tkF1);
WORLD_DRAWERS.push(drHK,drDL,drCO);
