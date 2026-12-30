// Звуки синтезуються в браузері. Кожен звук: make(ctx,out) -> функція plan(from,to), що розкладає ноти в часі.
const Sound=(()=>{
 const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
 const noise=(c,brown)=>{const n=c.sampleRate*7,f=c.sampleRate/2|0,r=new Float32Array(n+f);let l=0;
  for(let i=0;i<n+f;i++){const w=Math.random()*2-1;r[i]=brown?(l=(l+.02*w)/1.02)*3.5:w*.5}
  const b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++){const k=i<f?i/f:1;d[i]=r[i]*Math.sqrt(k)+(i<f?r[n+i]*Math.sqrt(1-k):0)} // безшовна петля
  const s=c.createBufferSource();s.buffer=b;s.loop=true;s.start();return s};
 const filt=(c,type,f,q=.5)=>{const x=c.createBiquadFilter();x.type=type;x.frequency.value=f;x.Q.value=q;return x};
 const gain=(c,v)=>{const g=c.createGain();g.gain.value=v;return g};
 const chain=(...a)=>a.reduce((x,y)=>(x.connect(y),y));
 const hall=(c,out,sec=4)=>{const n=c.sampleRate*sec|0,b=c.createBuffer(2,n,c.sampleRate);
  for(let k=0;k<2;k++){const d=b.getChannelData(k);let l=0;for(let i=0;i<n;i++){l+=.25*(Math.random()*2-1-l);d[i]=l*Math.pow(1-i/n,3)}}
  const v=c.createConvolver();v.buffer=b;const i=gain(c,1);i.connect(out);chain(i,v,gain(c,.9),out);return i};
 const tone=(c,out,f,t,len,vol,att=.02,type='sine')=>{const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+len);chain(o,g,out);o.start(t);o.stop(t+len+.05)};
 const hz=m=>440*2**((m-69)/12);
 const melody=(scale,chords,gap)=>(c,out)=>{const h=hall(c,out);let next=0,k=2,n=0;return(a,b)=>{next=Math.max(next,a+.1);while(next<b){
  if(n%8===0)for(const m of chords[(n/8|0)%chords.length])tone(c,h,hz(m),next,gap*11,.045,gap*2,'triangle');
  if(Math.random()<.8){k=Math.max(0,Math.min(scale.length-1,k+pick([-2,-1,-1,1,1,2])));const f=hz(scale[k]);tone(c,h,f,next,4.5,.13);tone(c,h,f*2,next,2,.03);tone(c,h,f*3,next,.9,.012)}
  n++;next+=gap*rnd(.97,1.03)}}};
 const list=[
 {id:'dawn',n:'Світанок',d:'повільна світла мелодія',make:melody([60,62,64,67,69,72,74,76],[[48,55,64],[45,52,60],[41,48,57],[43,50,59]],1.15)},
 {id:'dusk',n:'Вечір',d:'тиха мелодія перед сном',make:melody([57,60,62,64,67,69,72],[[45,52,60],[41,48,57],[48,55,64],[40,47,55]],1.6)},
 {id:'bowl',n:'Співочі чаші',d:'довгі глибокі звуки',make:(c,out)=>{const h=hall(c,out,5);let next=0;return(a,b)=>{next=Math.max(next,a+.1);while(next<b){const f=pick([131,147,165,196,220]);[[1,.2,13],[1.006,.12,13],[2.71,.06,8],[5.1,.018,4]].forEach(([r,v,l])=>tone(c,h,f*r,next,l,v,.06));next+=rnd(6,10)}}}},
 {id:'rain',n:'Дощ',d:'рівний шелест за вікном',make:(c,out)=>{chain(noise(c),filt(c,'highpass',500),filt(c,'lowpass',5200),gain(c,.28),out);chain(noise(c,1),filt(c,'lowpass',500),gain(c,.3),out);let next=0;return(a,b)=>{next=Math.max(next,a);while(next<b){tone(c,out,rnd(900,2600),next,.07,rnd(.004,.02),.002);next+=rnd(.04,.25)}}}},
 {id:'sea',n:'Море',d:'хвилі, що приходять і йдуть',make:(c,out)=>{const low=gain(c,.35),hi=gain(c,.02);chain(noise(c,1),filt(c,'lowpass',420),low,out);chain(noise(c),filt(c,'bandpass',1100,.4),hi,out);let next=0;return(a,b)=>{next=Math.max(next,a+.05);while(next<b){const L=rnd(8,12),v=rnd(.14,.24);
   hi.gain.setTargetAtTime(v,next,L*.16);low.gain.setTargetAtTime(.75,next,L*.16);hi.gain.setTargetAtTime(.02,next+L*.45,L*.17);low.gain.setTargetAtTime(.35,next+L*.45,L*.17);next+=L}}}},
 {id:'fire',n:'Вогнище',d:'тепле потріскування',make:(c,out)=>{chain(noise(c,1),filt(c,'lowpass',260),gain(c,.6),out);const cr=noise(c),g=gain(c,0);chain(cr,filt(c,'bandpass',2300,.8),g,out);let next=0;return(a,b)=>{next=Math.max(next,a+.05);while(next<b){g.gain.setValueAtTime(rnd(.1,.7),next);g.gain.exponentialRampToValueAtTime(.0005,next+rnd(.015,.06));next+=Math.random()<.25?rnd(.7,2.2):rnd(.08,.4)}}}}];
 let ctx,master,timer;const on={};
 const tick=()=>{for(const k in on)on[k].plan(ctx.currentTime,ctx.currentTime+4)};
 return{list,on,
  async play(id,vol){if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();master=gain(ctx,.8);chain(master,ctx.createDynamicsCompressor(),ctx.destination)}
   const wait=ctx.resume();const g=gain(ctx,0);g.connect(master);g.gain.setTargetAtTime(vol,ctx.currentTime,.7);on[id]={g,plan:list.find(s=>s.id===id).make(ctx,g)};master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(.8,ctx.currentTime,.3);tick();timer??=setInterval(tick,1000);await wait},
  stop(id){const s=on[id];if(!s)return;delete on[id];s.g.gain.setTargetAtTime(0,ctx.currentTime,.4);setTimeout(()=>s.g.disconnect(),2500);if(!Object.keys(on).length){clearInterval(timer);timer=null}},
  vol(id,v){on[id]?.g.gain.setTargetAtTime(v,ctx.currentTime,.1)},
  fade(sec){if(ctx)master.gain.setTargetAtTime(0,ctx.currentTime,sec/4)}};
})();
