/* ilk ekranda real dönmə: hazır kadrlar barmaqla və ya siçanla çevrilir. Şəkil HTML-dədir: kadrlar heç gəlməsə belə o qalır. */
{const N=61,ILK=18,$i=id=>document.getElementById(id),don=$i('don'),lov=$i('lov'),ev=$i('giris'),gt=$i('giris-t');
let cx=null;try{cx=lov.getContext('2d',{alpha:false})}catch{}
const mq=q=>window.matchMedia?matchMedia(q):{matches:false},dik=mq('(max-aspect-ratio:9/10)'),sakit=mq('(prefers-reduced-motion:reduce)').matches;
/* yazının hündürlüyü: şəkil və işarə onun üstündə dayanır */
const olc=()=>{const h=gt.querySelector('h1');if(!h||!ev.clientHeight)return;const y=Math.round(ev.getBoundingClientRect().bottom-h.getBoundingClientRect().top);if(y>40)ev.style.setProperty('--gt',y+'px')};
olc();addEventListener('resize',olc);addEventListener('load',olc);if(window.ResizeObserver)new ResizeObserver(olc).observe(gt);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(olc);
let qov,K=[],hal=[],nov=0,yol=0,hedef=ILK,indi=ILK,suret=0,son_k=-1,sehv=[],say=0,tut=false,isl=false,tox=false,hami=false,basladi=false,evv=0;
const hedd=v=>Math.max(0,Math.min(N-1,v)),yaxin=[...Array(N).keys()].sort((a,b)=>Math.abs(a-ILK)-Math.abs(b-ILK));
/* əvvəl az kadr: ortadakılar və hər dördüncü. Qalanı yalnız adam çevirəndə gəlir, ona görə baxmayan yüklənmir */
const az=yaxin.filter(i=>Math.abs(i-ILK)<=4||(i-ILK)%4==0);
function novbeti(){const L=hami?yaxin.filter(i=>!hal[i]):az.filter(i=>!hal[i]);if(!L.length)return -1;if(!hami)return L[0];const g=Math.round(hedef),c=L.filter(i=>(i-ILK)%2==0),M=c.length?c:L;return M.reduce((a,b)=>Math.abs(b-g)<Math.abs(a-g)?b:a)}
function yukle1(){if(!cx)return;while(yol<3&&!window.__d3yuk){const i=novbeti();if(i<0)return;hal[i]=1;yol++;const m=new Image(),v=nov;m.decoding='async';
 const bit=ok=>{if(v!=nov)return;yol--;if(ok){K[i]=m;hal[i]=2;ev.classList.add('doner');ciz()}else{hal[i]=3;sehv[i]=(sehv[i]||0)+1;if(sehv[i]<3)setTimeout(()=>{if(v==nov){hal[i]=0;yukle1()}},2500)}yukle1()};
 m.onload=()=>{if(m.decode)m.decode().then(()=>bit(1),()=>bit(m.naturalWidth>0));else bit(1)};m.onerror=()=>bit(0);m.src=qov+String(i).padStart(2,'0')+'.webp'}}
function sifirla(){nov++;yol=0;K=[];hal=[];sehv=[];son_k=-1;don.classList.remove('hazir');qov='don/'+(dik.matches?'p/':'w/');if(basladi)yukle1()}
function basla(){if(basladi||!cx)return;basladi=true;yukle1();gozle()}
function gozle(){if(tox||sakit)return;const h=[1,2,3,4].every(d=>K[ILK+d]);if(!h){if(++say<60)setTimeout(gozle,400);return}if(scrollY>innerHeight*.5||document.hidden||document.body.classList.contains('kilid'))return;
 don.classList.add('isare');hedef=ILK+4;oyat();setTimeout(()=>{if(!tox&&!tut){hedef=ILK;oyat()}},950)}
function ciz(){const m=Math.round(indi);let i=-1;for(let d=0;d<N&&i<0;d++)i=K[m-d]?m-d:K[m+d]?m+d:-1;
 if(i>=0&&i!=son_k&&cx&&(tox||isl)){const s=K[i];try{if(lov.width!=s.naturalWidth){lov.width=s.naturalWidth;lov.height=s.naturalHeight}cx.drawImage(s,0,0);son_k=i;don.classList.add('hazir')}catch{}}
 ev.style.setProperty('--yer',(indi/(N-1)*100).toFixed(2)+'%')}
function addim(t){const dt=Math.min(48,t-evv||16)/16.7;evv=t;if(!tut){hedef=hedd(hedef+suret*dt);suret*=Math.pow(.91,dt);if(hedef<=0||hedef>=N-1)suret=0}
 indi+=(hedef-indi)*(1-Math.pow(sakit?.2:.8,dt));if(Math.abs(hedef-indi)<.004&&Math.abs(suret)<.004&&!tut){indi=hedef;suret=0;isl=false;ciz();don.setAttribute('aria-valuenow',Math.round(indi))}else{ciz();const m=Math.round(indi),y=Math.sign(hedef-indi)||1;for(let d=1;d<=3;d++){const s=K[m+y*d];if(s&&s.decode)s.decode().catch(()=>{})}requestAnimationFrame(addim)}}
function oyat(){if(!isl){isl=true;evv=performance.now();requestAnimationFrame(addim)}}
function toxun(){if(tox)return;tox=true;ev.classList.add('toxundu');hami=true;basla();yukle1()}
let x0=0,h0=0,son=0,sonT=0;const px=()=>Math.max(4,don.clientWidth/52);
don.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&e.button||tut)return;tut=e.pointerId+1;x0=son=e.clientX;sonT=e.timeStamp;h0=hedef=indi;suret=0;don.classList.add('tut')});
don.addEventListener('pointermove',e=>{if(tut!==e.pointerId+1)return;const k=px(),dt=Math.max(1,e.timeStamp-sonT);if(!tox&&Math.abs(e.clientX-x0)<=6)return;toxun();try{don.setPointerCapture(e.pointerId)}catch{}
 hedef=hedd(h0-(e.clientX-x0)/k);suret=suret*.6-(e.clientX-son)/k/dt*16.7*.4;son=e.clientX;sonT=e.timeStamp;oyat()});
const burax=e=>{if(tut!==e.pointerId+1)return;tut=false;don.classList.remove('tut');if(e.type=='pointercancel'||e.timeStamp-sonT>90||sakit)suret=0;suret=Math.max(-1.1,Math.min(1.1,suret));if(tox)oyat()};
for(const n of['pointerup','pointercancel'])addEventListener(n,burax);
don.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();toxun();hedef=hedd(hedef+e.deltaX/26);suret=0;oyat()},{passive:false});
don.addEventListener('keydown',e=>{const d={ArrowRight:2,ArrowLeft:-2,Home:-N,End:N}[e.key];if(!d)return;e.preventDefault();toxun();suret=0;hedef=hedd(hedef+d);oyat()});
don.addEventListener('dragstart',e=>e.preventDefault());
const dey=()=>{olc();sifirla()};if(dik.addEventListener)dik.addEventListener('change',dey);else if(dik.addListener)dik.addListener(dey);
sifirla();ciz();addEventListener('d3bos',()=>{if(basladi)yukle1()});
/* səhifə tam açılandan sonra; zəif şəbəkədə yalnız toxunanda */
const c=navigator.connection,zeif=c&&(c.saveData||/2g|3g/.test(c.effectiveType||''));
if(zeif&&cx)ev.classList.add('doner');if(!zeif){const g=()=>setTimeout(basla,900);if(document.readyState=='complete')g();else addEventListener('load',g)}}
