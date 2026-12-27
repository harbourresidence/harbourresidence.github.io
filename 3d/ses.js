/* Sounds of the place. All of them are made here, no recordings: the calm sea is one small looped file (sakit.mp3), water in the pool, birds, gulls and crickets are made in this file. */
let sd=20261;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296},rr=(a,b)=>a+(b-a)*R(),PI2=Math.PI*2;
const noise=(n)=>{const o=new Float32Array(n);for(let i=0;i<n;i++)o[i]=R()*2-1;return o};
const pink=n=>{const o=new Float32Array(n);let a=0,b=0,c=0,d=0,e=0,f=0,g=0;for(let i=0;i<n;i++){const w=R()*2-1;a=.99886*a+w*.0555179;b=.99332*b+w*.0750759;c=.969*c+w*.153852;d=.8665*d+w*.3104856;e=.55*e+w*.5329522;f=-.7616*f-w*.016898;o[i]=(a+b+c+d+e+f+g+w*.5362)*.11;g=w*.115926}return o};
/* two-pole filter whose centre may move */
function svf(x,sr,fc,q,mode){const o=new Float32Array(x.length);let l=0,b=0;const F=typeof fc=='function';let f=F?0:2*Math.sin(Math.PI*Math.min(fc,sr/6.5)/sr);for(let i=0;i<x.length;i++){if(F&&!(i&31))f=2*Math.sin(Math.PI*Math.min(fc(i/sr),sr/6.5)/sr);l+=f*b;const h=x[i]-l-b/q;b+=f*h;o[i]=mode=='l'?l:mode=='h'?h:b}return o}
/* slow uneven curve that joins its own beginning, so a loop never shows */
const slow=(T,n,lo,hi,p=1)=>{const k=[];for(let i=0;i<n;i++)k.push(lo+(hi-lo)*Math.pow(R(),p));return t=>{const u=((t/T)%1)*n,i=u|0,f=u-i,s=f*f*(3-2*f);return k[i%n]+(k[(i+1)%n]-k[i%n])*s}};
const seam=(x,sr,T,c=1.5)=>{const n=T*sr|0,m=c*sr|0,o=x.slice(0,n);for(let i=0;i<m;i++){const t=i/m;o[i]=x[i]*Math.sin(t*PI2/4)+x[n+i]*Math.cos(t*PI2/4)}return o};
const norm=(L,p)=>{let m=0;for(const x of L)for(let i=0;i<x.length;i++)m=Math.max(m,Math.abs(x[i]));for(const x of L)for(let i=0;i<x.length;i++)x[i]*=p/m;return L};
export const mk={
 /* small slaps and drops against the tiles */
 pool(sr){const T=16,n=(T+1.6)*sr|0,L=[new Float32Array(n),new Float32Array(n)],g=slow(T,9,.3,1);for(let c=0;c<2;c++){const b=svf(svf(pink(n),sr,520,1.1,'b'),sr,1500,.7,'l');for(let i=0;i<n;i++)L[c][i]+=b[i]*.10*g(i/sr+c)}
  const drop=(t0,f,a,d,pn)=>{const i0=t0*sr|0,m=d*7*sr|0;let ph=0;for(let i=0;i<m;i++){const t=i/sr,fr=f*(1+.55*(1-Math.exp(-t/(d*.9))));ph+=PI2*fr/sr;const v=Math.sin(ph)*a*Math.min(1,t*220)*Math.exp(-t/d);for(const s of[0,T]){const j=i0+i+(s*sr|0);if(j<n){L[0][j]+=v*(1-pn);L[1][j]+=v*pn}}}};
  for(let t=.2;t<T-1;){const k=2+R()*7|0,pn=rr(.2,.8),A=rr(.25,1);for(let i=0;i<k;i++)drop(t+R()*.55,rr(310,980),A*rr(.05,.20),rr(.012,.034),pn);t+=rr(.35,1.7)}return norm(L.map(x=>seam(x,sr,T)),.7)},
 crickets(sr){const T=9,n=(T+1.6)*sr|0,L=[new Float32Array(n),new Float32Array(n)];for(const[f,per,k,a,pn,of]of[[4310,.62,3,.5,.25,0],[4650,.71,4,.32,.75,.2],[3980,1.13,5,.22,.5,.5],[5100,.52,2,.16,.9,.1]])for(let t=of;t<T+1.4;t+=per*rr(.97,1.03))for(let j=0;j<k;j++){const i0=(t+j*.034)*sr|0,m=.022*sr|0;for(let i=0;i<m&&i0+i<n;i++){const u=i/m,v=Math.sin(PI2*f*(1-.012*u)*i/sr)*Math.sin(Math.PI*u)**2*a;L[0][i0+i]+=v*(1-pn);L[1][i0+i]+=v*pn}}return norm(L.map(x=>seam(x,sr,T,.4)),.5)}};
/* ---- bird calls: each a few notes with a moving pitch, overtones, a touch of breath ---- */
function notes(sr,N,p=.8){const T=N.reduce((m,q)=>Math.max(m,q.t+q.d),0)+.03,o=new Float32Array(T*sr|0);for(const q of N){const i0=q.t*sr|0,m=q.d*sr|0;let ph=0,lp=0;const vb=q.vb||0,vf=q.vf||28,H=q.h||[1,.10,.03];for(let i=0;i<m;i++){const u=i/m,f=typeof q.f=='function'?q.f(u):q.f,fr=f*(1+vb*Math.sin(PI2*vf*i/sr))*(1+.004*Math.sin(PI2*61*i/sr));ph+=PI2*fr/sr;const e=(q.e?q.e(u):Math.sin(Math.PI*Math.pow(u,.75)))*Math.min(1,i/(sr*.003))*Math.min(1,(m-i)/(sr*.004));let v=0;for(let k=0;k<H.length;k++)if(fr*(k+1)<sr*.45)v+=H[k]*Math.sin(ph*(k+1));lp+=.35*((R()*2-1)-lp);o[i0+i]+=(v+lp*(q.n||.03))*e*(q.a||1)}}return norm([o],p)[0]}
const G=(a,b,c)=>u=>u<.5?a+(b-a)*(1-Math.cos(u*2*Math.PI))/2*1:b+(c-b)*(1-Math.cos((u-.5)*2*Math.PI))/2;
export const birds={
 /* small soft falling phrase, slow notes with air between */
 robin(sr){const N=[];let t=0,f=rr(2500,2900);for(let i=0,k=3+R()*3|0;i<k;i++){const d=rr(.16,.30),g=f*rr(.90,1.04);N.push({t,d,f:G(g,g*rr(1.03,1.10),g*.94),h:[1,.03],a:rr(.55,1)*(1-i*.09),n:.01,e:u=>Math.sin(Math.PI*u)**1.6});t+=d+rr(.06,.18);f*=rr(.90,.97)}return notes(sr,N)},
 /* blackbird: slow round phrase, thin end */
 blackbird(sr){const N=[];let t=0;const S=[1750,1960,2200,2350,2620,2940];for(let i=0,k=3+R()*3|0;i<k;i++){const a=S[R()*6|0],b=S[R()*6|0],d=rr(.14,.34);N.push({t,d,f:G(a,(a+b)/2*rr(.97,1.03),b),h:[1,.06,.02],a:rr(.7,1),vb:R()<.3?.018:0,vf:rr(18,30),e:u=>Math.min(1,u*7)*Math.min(1,(1-u)*4)});t+=d+rr(.02,.09)}return notes(sr,N)},
 gull(sr){const N=[];let t=0;const k=2+R()*5|0,f=rr(880,1060);for(let i=0;i<k;i++){const long=i<1,d=long?rr(.45,.75):rr(.20,.32),g=f*rr(.96,1.05);N.push({t,d,f:G(g*.86,g*(long?1.42:1.30),g*.90),h:[.55,1,.72,.42,.26,.14,.08],a:rr(.75,1),vb:.012,vf:47,n:.22,e:u=>Math.min(1,u*9)*Math.pow(1-u,.6)});t+=d+rr(.06,.13)}return notes(sr,N)}};
/* ---- the mix ----
 ses(where, away, {at, change})
  where() -> {y: height over the ground, sea: metres to the water, pool: metres to a pool, green 0..1, night 0..1, in: 0 outside .. 1 inside a room}
  away()  -> true when the picture is not on the screen
  at      -> folder of the two mp3 files; change() is called when .on or .live changes
 The phone allows sound only from a finished tap (a drag does not count), so every tap tries again until it really plays. */
const db=x=>Math.pow(10,x/20);
const LEN={sea:52};
/* Quiet on purpose: the phone may be at full volume. Sea only at the water, no wind, few far birds. */
export const BAL={sea:.11,pool:.050,crickets:.014,birds:{blackbird:.040,robin:.034,gull:.022},out:1};
const ease=(v,a,b)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t)};
/* how loud each sound is at a place: used by the page and by the level check. shore=[whole up to, silent from] in metres */
export function levels(w,shore=[20,110]){const hi=Math.max(0,w.y-8),up=1-ease(hi,10,130),day=1-w.night,near=Math.pow(1-ease(w.sea,shore[0],shore[1]),1.6);
 return{near,up,loop:{sea:near,pool:Math.pow(1-ease(w.pool,3,32),1.5),crickets:w.night*up*w.green*(1-near)},
  /* [seconds between calls, how loud, dullness] */
  bird:{blackbird:[15,(.35+.65*up)*day*w.green*(1-.7*near)],robin:[19,(.35+.65*up)*day*w.green*(1-.7*near)],gull:[26,day*near]}}}
export function ses(where,away=()=>false,{at='./',change=()=>{},shore}={}){const SR=32000;let C=null,M=null,ROOM=null,hall=null,on=true,rs=false,was=null,ready=false,EL=null,busy=0;const ls={},nx={},B={};
 const buf=L=>{const b=C.createBuffer(L.length,L[0].length,SR);L.forEach((x,i)=>b.copyToChannel(x,i));return b},wait=()=>new Promise(r=>setTimeout(r,12));
 const live=()=>!!C&&on&&C.state=='running'&&ready,tell=()=>{const k=on+'|'+live();if(k!=was){was=k;change()}};
 /* On an iPhone sound made in a page follows the silent switch, sound from an audio element does not. So the page is marked as playing media (allowed only when the page is not inside another site's frame), and a nearly silent element plays beside the mix. */
 const touch=()=>navigator.maxTouchPoints>0;
 function media(){for(const w of[window,window.parent,window.top])try{const s=w.navigator.audioSession;if(s&&s.type!='playback')s.type='playback'}catch(e){}
  if(!touch())return;if(!EL){EL=document.createElement('audio');EL.loop=true;EL.preload='auto';EL.setAttribute('playsinline','');EL.src=quiet();EL.disableRemotePlayback=true}if(EL.paused)EL.play()?.catch?.(()=>{})}
 function quiet(){const n=8000,b=new DataView(new ArrayBuffer(44+n*2)),t=(o,s)=>{for(let i=0;i<4;i++)b.setUint8(o+i,s.charCodeAt(i))};t(0,'RIFF');b.setUint32(4,36+n*2,true);t(8,'WAVE');t(12,'fmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,8000,true);b.setUint32(28,16000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);t(36,'data');b.setUint32(40,n*2,true);for(let i=0;i<n;i++)b.setInt16(44+i*2,(Math.random()*2-1)*2,true);let s='';const u=new Uint8Array(b.buffer);for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return'data:audio/wav;base64,'+btoa(s)}
 /* call from inside a tap */
 function start(){if(!on)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;media();
  if(!C||C.state=='closed'){C=(()=>{try{return new A({latencyHint:'playback'})}catch(e){return new A()}})();ready=false;C.onstatechange=tell;build()}
  if(C.state!='running'){const s=C.createBufferSource();s.buffer=C.createBuffer(1,1,22050);s.connect(C.destination);s.start(0);C.resume()?.then?.(tell,()=>{})}tell()}
 async function load(n){const d=await(await fetch(at+n)).arrayBuffer(),O=window.OfflineAudioContext||window.webkitOfflineAudioContext;const dec=c=>new Promise((y,n)=>{const p=c.decodeAudioData(d.slice(0),y,n);p?.catch?.(n)});try{return await dec(new O(1,1,SR))}catch(e){return dec(C)}}
 const put=(k,b,out,a)=>{const s=C.createBufferSource(),g=C.createGain();s.buffer=b;s.loop=true;if(a){s.loopStart=a;s.loopEnd=a+LEN[k]}g.gain.value=0;s.connect(g).connect(out);s.start(0,(a||0)+Math.random()*Math.min(4,b.duration/2));ls[k]=g;mix(.8)};
 async function build(){const c=C;M=C.createGain();M.gain.value=0;ROOM=C.createBiquadFilter();ROOM.type='lowpass';ROOM.frequency.value=7000;ROOM.Q.value=.3;ROOM.connect(M).connect(C.destination);
  M.gain.linearRampToValueAtTime(0,C.currentTime+.03);M.gain.linearRampToValueAtTime(BAL.out,C.currentTime+4);
  /* open air between buildings: a short, soft tail *//* its buffer must have the page's own rate, any other rate is an error and nothing plays */const Q=C.sampleRate,n=Q*1.8|0,h=[0,1].map(()=>{const x=noise(n);for(let i=0;i<n;i++)x[i]*=Math.pow(1-i/n,3.2)*(i<Q*.02?.2:1);return svf(x,Q,2600,.7,'l')}),hb=C.createBuffer(2,n,Q);h.forEach((x,i)=>hb.copyToChannel(x,i));hall=C.createConvolver();hall.buffer=hb;const hg=C.createGain();hg.gain.value=.20;hall.connect(hg).connect(ROOM);
  ready=true;tell();
  await Promise.all([['sea','sakit.mp3?v=2712',ROOM]].map(async([k,f,o])=>{for(let i=0;i<3;i++)try{const b=await load(f);if(c==C)put(k,b,o,.1);return}catch(e){await new Promise(r=>setTimeout(r,1500*(i+1)))}}));
  await wait();if(c==C)put('pool',buf(mk.pool(SR)),ROOM)}
 function call(k,v,far){const key=k+(Math.random()*5|0),b=B[key]||(B[key]=buf([birds[k](SR)])),s=C.createBufferSource(),g=C.createGain(),f=C.createBiquadFilter(),p=C.createStereoPanner?C.createStereoPanner():null;s.buffer=b;s.playbackRate.value=.95+Math.random()*.1;f.type='lowpass';f.frequency.value=4600-2600*far;g.gain.value=v*(1-.5*far);if(p)p.pan.value=(Math.random()*2-1)*.85;s.connect(f).connect(g);const o=p?g.connect(p):g;o.connect(ROOM);const w=C.createGain();w.gain.value=1.2+2*far;o.connect(w).connect(hall);s.start()}
 function mix(tc=.6){if(!C||!M)return;const w=where(),t=C.currentTime,L=levels(w,shore),q=w.in||0;for(const k in ls)ls[k].gain.setTargetAtTime(L.loop[k]*BAL[k],t,tc);
  /* behind glass: quieter and duller */ROOM.frequency.setTargetAtTime(q?2400:7000,t,.25);if(on&&t>4.2)M.gain.setTargetAtTime(BAL.out*(1-.3*q),t,.3);
  if(!live())return;if(w.night>.3&&!ls.crickets)put('crickets',buf(mk.crickets(SR)),ROOM);
  for(const k in L.bird){const[e,a]=L.bird[k];if(nx[k]===undefined)nx[k]=t+(k=="robin"?1:4)+Math.random()*(k=="robin"?2:e*.7);if(t>nx[k]){nx[k]=t+e*(.6+.9*Math.random());if(a>.04)call(k,BAL.birds[k]*a,.35+Math.random()*.6)}}}
 function tick(){if(!C||!on)return;const a=document.hidden||away();if(a!=rs){rs=a;if(a){C.suspend();EL?.pause()}}
  if(!a){if(C.state!='running'&&++busy%4==1){C.resume()?.then?.(tell,()=>{});}if(touch()&&EL?.paused&&C.state=='running')EL.play()?.catch?.(()=>{});mix()}tell()}
 setInterval(tick,300);document.addEventListener('visibilitychange',tick);
 /* every finished tap, until it plays */
 const tap=e=>{if(on&&!live()&&!(e.target&&e.target.closest&&e.target.closest('[data-ses]')))start()};for(const n of['touchend','pointerup','click','keydown'])window.addEventListener(n,tap,{passive:true,capture:true});
 return{start,get on(){return on},get live(){return live()},get ctx(){return C},get el(){return EL},
  /* the button: when nothing plays yet it starts, otherwise it turns off or on */
  toggle(){if(on&&!live()){start();return true}on=!on;if(on){start();if(M)M.gain.setTargetAtTime(BAL.out,C.currentTime,.3)}else if(C){M.gain.cancelScheduledValues(C.currentTime);M.gain.setTargetAtTime(0,C.currentTime,.1);setTimeout(()=>{if(!on){C.suspend();EL?.pause()}},500)}tell();return on}}}
