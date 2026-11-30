/* js/audio.js — процедурные звуки (SFX) */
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

