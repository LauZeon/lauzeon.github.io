/* Original 16-bar sketch for electric piano, bass and brushed percussion.
   Render the loop entirely on the device, only on a play gesture. */
(()=>{
'use strict';
const btn=document.querySelector('.player'),mini=document.querySelector('.mini-play');
const levels=[22,42,68,39,98,58,83,48,25,36,56,87,40,61,100,72,39,60,30,52,82,39,62,29,15];
for(const strip of document.querySelectorAll('.meter')){
 const main=strip.closest('.player');
 strip.setAttribute('aria-hidden','true');
 for(const n of main?levels:levels.slice(2,7)){
  const i=document.createElement('i');
  i.style.cssText='--h:'+n+'%;--d:'+(290+n*3)+'ms;--p:-'+(n*15)+'ms';
  strip.append(i)
 }
}
let ctx,source,bus,buffer,playing=false,busy=false,offset=0,started=0;
function compose(ctx){
 const sr=24000,beat=60/75,bar=beat*4,samples=sr*bar*16;
 const out=ctx.createBuffer(2,samples,sr),L=out.getChannelData(0),R=out.getChannelData(1);
 const chords=[
  [41,53,57,60,64,67],[43,55,59,62,65,69],[40,52,55,59,62,67],[45,52,55,59,60,64],
  [38,53,57,60,64,65],[43,53,57,60,62,67],[36,52,55,59,62,67],[36,52,55,57,62,64],
  [41,53,57,60,64,69],[43,53,55,59,62,69],[40,52,55,59,62,67],[45,52,55,60,64,67],
  [38,50,53,57,60,64],[43,53,57,60,62,67],[36,52,55,59,60,64],[36,52,55,59,62,64]];
 const motifs=[[76,72,69],[71,74],[71,67,64],[69,72],[72,69,65],[67,69],[64,67,71],[67]];
 const table=Float32Array.from({length:16384},(_,k)=>Math.sin(k*Math.PI*2/16384));
 function note(start,midi,gain,pan,len,decay){
  const f=440*2**((midi-69)/12)*16384/sr;
  const dur=Math.round(sr*len);
  let amp=gain,fall=Math.exp(-1/(sr*decay)),attack=1,step=Math.exp(-1/(sr*.015));
  for(let j=0,k=Math.floor(start*sr)%samples;j<dur;j++,k=(k+1===samples?0:k+1)){
   const p=j*f,a=amp*(1-attack)*Math.min(1,(dur-j)/3000);
   const y=(table[p&16383]+.19*table[(2.002*p)&16383]+.054*table[(3.004*p)&16383])*a;
   L[k]+=y*(1-pan);R[k]+=y*(1+pan);
   attack*=step;amp*=fall
  }
 }
 function hit(time,bass,level){
  let n=0;
  for(let j=0,k=Math.round(time*sr)%samples;j<sr*.36;j++,k=(k+1===samples?0:k+1)){
   const t=j/sr;
   n=.72*n+.28*(Math.random()-.5);
   const v=bass?Math.sin(335*t+9*(1-Math.exp(-45*t)))*Math.exp(-17*t):n*Math.exp(-25*t);
   const y=v*level*Math.min(1,130*t);
   L[k]+=y;R[k]+=y
  }
 }
 chords.forEach(([bass,...chord],i)=>{
  const t=i*bar;
  note(t,bass,.099,0,3.5,1.2);
  chord.forEach((n,k)=>note(t+.02*k,n,.037,(k%3-1)*.24,4.8,1.22));
  motifs[i%8].forEach((n,k)=>note(t+beat*([.5,1.75,2.5][k]+(i>7?.46:0)),n,.043,-.11,3.4,.8));
  if(i>1&&i<15){
   hit(t,true,.075);hit(t+beat*2.53,true,.041);
   hit(t+beat*1.04,false,.106);hit(t+beat*3.03,false,.091)
  }
 });
 // Opposing short echoes also wrap across the end of the phrase.
 const dryL=L.slice(),dryR=R.slice();
 for(let i=0;i<samples;i++){
  for(const [lag,gain] of [[14400,.16],[28800,.071],[1272,.093]]){
   const j=(i+samples-lag)%samples;
   L[i]+=dryR[j]*gain;R[i]+=dryL[(j+samples-533)%samples]*gain
  }
 }
 return out
}
function indicate(){
 btn.setAttribute('aria-pressed',String(playing));
 btn.dispatchEvent(new Event('score-change'))
}
async function toggle(){
 if(busy)return;
 busy=true;
 try{
  if(playing){
   bus.gain.cancelScheduledValues(ctx.currentTime);
   bus.gain.setTargetAtTime(.0001,ctx.currentTime,.028);
   offset=(ctx.currentTime-started+offset)%buffer.duration;
   source.stop(ctx.currentTime+.18);playing=false;
  }else{
   ctx??=new (window.AudioContext||window.webkitAudioContext)();
   await ctx.resume();
   buffer??=compose(ctx);
   source=ctx.createBufferSource();
   source.buffer=buffer;source.loop=true;
   bus=ctx.createGain();bus.gain.value=0;
   source.connect(bus).connect(ctx.destination);
   started=ctx.currentTime;source.start(0,offset);bus.gain.setValueAtTime(0,started);bus.gain.linearRampToValueAtTime(.84,ctx.currentTime+.45);
   playing=true;
   document.querySelector('#music-error').textContent=''
  }
 }catch{
  playing=false;
  document.querySelector('#music-error').textContent=document.documentElement.lang==='en'?'Audio unavailable':'当前无法播放'
 }finally{busy=false;indicate()}
}
btn.disabled=false;
btn.addEventListener('click',toggle);
mini.addEventListener('click',()=>{if(playing)toggle()});
window.addEventListener('pagehide',()=>{if(playing)toggle()})
})();
