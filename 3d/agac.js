/* Trees: leafy trees, date palms, cypresses and shrubs. Built from leaf pictures drawn by bake.py; same engine, light and shadow as the page. */
import * as T from './three.module.js';
/* the pictures: colour above, shape below; surface directions; bark */
export async function agacPx(F){const g=async(f,w,h)=>{const img=await createImageBitmap(new Blob([await F[f]],{type:'image/webp'}));const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0);return x.getImageData(0,0,w,h).data};
 const[a,b,n,q]=await Promise.all([g('agac-yarpaq.webp',1024,2048),g('agac-palma.webp',1024,2048),g('agac-yon.webp',512,1024),g('agac-qabiq.webp',512,512)]);
 const two=d=>{const o=new Uint8Array(1024*1024*4);for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){const i=((1023-y)*1024+x)*4,j=(y*1024+x)*4;o[i]=d[j];o[i+1]=d[j+1];o[i+2]=d[j+2];o[i+3]=d[j+1024*1024*4]}return o},cut=(d,W,x0,y0,w,h)=>{const o=new Uint8Array(w*h*4);for(let y=0;y<h;y++)o.set(d.subarray(((y0+y)*W+x0)*4,((y0+y)*W+x0+w)*4),(h-1-y)*w*4);return o};
 return{yarpaq:two(a),palma:two(b),yarpaqN:cut(n,512,0,0,512,512),palmaN:cut(n,512,0,512,512,512),qT:cut(q,512,0,0,256,512),qP:cut(q,512,256,0,256,512)}}
export function agac(X){
const{U,std,lampLit,mobile,px}=X;const PI=Math.PI,C=Math.cos,N=Math.sin;
let sd=5;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296},rr=(a,b)=>a+(b-a)*rnd();
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],len=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]),nm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
/* ---- pictures ---- */
const AT=.40;
function tex(d,w,h,o={}){const t=new T.DataTexture(d,w,h);t.colorSpace=o.lin?T.NoColorSpace:T.SRGBColorSpace;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=mobile?4:8;if(o.rep)t.wrapS=t.wrapT=T.RepeatWrapping;
 if(o.cov){/* smaller copies keep the same share of leaf, so crowns stay full from afar */const cnt=a=>{const h=new Uint32Array(256);for(let i=3;i<a.length;i+=4)h[a[i]]++;return h},above=(h,n,k)=>{let s=0;for(let v=255;v>=0&&v*k>AT*255;v--)s+=h[v];return s/n},c0=above(cnt(d),w*h,1),mm=[{data:d,width:w,height:h}];let P=d,pw=w,ph=h;while(pw>1||ph>1){const nw=Math.max(1,pw>>1),nh=Math.max(1,ph>>1),q=new Uint8Array(nw*nh*4);for(let y=0;y<nh;y++)for(let x=0;x<nw;x++)for(let k=0;k<4;k++){const x1=Math.min(pw-1,x*2+1),y1=Math.min(ph-1,y*2+1);q[(y*nw+x)*4+k]=(P[(y*2*pw+x*2)*4+k]+P[(y*2*pw+x1)*4+k]+P[(y1*pw+x*2)*4+k]+P[(y1*pw+x1)*4+k])/4}
  const hh=cnt(q);let lo=.5,hi=6;for(let i=0;i<14;i++){const m=(lo+hi)/2;above(hh,nw*nh,m)<c0*o.cov?lo=m:hi=m}const u=new Uint8Array(q);for(let i=3;i<u.length;i+=4)u[i]=Math.min(255,q[i]*hi);mm.push({data:u,width:nw,height:nh});P=q;pw=nw;ph=nh}t.mipmaps=mm;t.generateMipmaps=false}else t.generateMipmaps=true;t.needsUpdate=true;return t}
const tL=tex(px.yarpaq,1024,1024,{cov:1.04}),tLn=tex(px.yarpaqN,512,512,{lin:1}),tP=tex(px.palma,1024,1024,{cov:1.06}),tPn=tex(px.palmaN,512,512,{lin:1}),tB=tex(px.qT,256,512,{rep:1}),tQ=tex(px.qP,256,512,{rep:1});
/* ---- mesh builder. w = [how far along the limb 0..1, how loose the leaf is 0..1, phase] : zero where a part is held ---- */
class B{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.w=[];this.i=[]}
 v(p,n,u,c,w){this.p.push(...p);this.n.push(...n);this.u.push(...u);this.c.push(...c);this.w.push(...w);return this.p.length/3-1}
 f(a,b,c,d){this.i.push(a,b,c);if(d!==undefined)this.i.push(a,c,d)}
 out(){const g=new T.BufferGeometry();for(const[k,a,n]of[['position',this.p,3],['normal',this.n,3],['uv',this.u,2],['color',this.c,3],['aW',this.w,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,n));g.setIndex(this.i);return g}}
/* ---- wind: trunk first, then limbs, then leaves, each a little later ---- */
const WIND=`
attribute vec3 aW;uniform float uT;uniform float uGust;
vec3 yel(vec3 p,vec3 w,vec2 o){float ph=o.x*.11+o.y*.08,g=.55+.45*sin(uT*.23+ph*.7)*sin(uT*.11+1.3+ph*.4);g*=uGust;
 float h=max(p.y,0.)/7.;vec2 d=vec2(.86,.51);
 float t0=uT*1.05-ph;float trunk=(.35+.65*sin(t0)+.22*sin(t0*2.1+.8))*h*h*.085;
 float t1=uT*1.7-ph-w.z*6.283-w.x*1.1;float limb=w.x*w.x*(sin(t1)+.45*sin(t1*1.83+1.7));
 float t2=uT*5.2-ph*3.-w.z*21.-w.y*1.6-w.x*1.9;float leaf=w.y*w.y*(sin(t2)*.6+sin(t2*1.57+2.1)*.4)*(.45+.55*sin(uT*.9-ph*2.-w.z*9.));
 p.xz+=d*(trunk+limb*.055)*g;p.y+=(limb*WL-abs(trunk)*.12)*g;p.xz+=vec2(-d.y,d.x)*limb*.03*g;p+=vec3(leaf*.035,leaf*.045,-leaf*.03)*g*LF;return p;}
`;
const GUST={value:1};
/* ---- leaves: lit through and through ---- */
function mat(map,nmap,o){const m=std(0xffffff,o.leaf?.62:.95,0,{map,side:o.leaf?T.DoubleSide:T.FrontSide,vertexColors:true,envMapIntensity:o.leaf?.55:.8,...(o.leaf?{alphaTest:AT,alphaToCoverage:true}:{})});if(nmap){m.normalMap=nmap;m.normalScale=new T.Vector2(o.ns,o.ns)}
 m.onBeforeCompile=s=>{s.uniforms.uT=U.uT;s.uniforms.uGust=GUST;s.vertexShader=`#define WL ${o.wl}\n#define LF ${o.lf}\n`+WIND+'varying float vAo;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vec2 oW=vec2(0.);
#ifdef USE_INSTANCING
oW=instanceMatrix[3].xz;
#endif
transformed=yel(transformed,aW,oW);vAo=color.g;`);
 if(o.leaf){s.fragmentShader='#define EG '+o.eg+'\n#define SAT '+(o.sat||'1.')+'\nvarying float vAo;\n'+s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))
  .replace('#include <lights_physical_pars_fragment>',`#include <lights_physical_pars_fragment>
/* sun on leaves: soft edge between light and shade, and light coming through from behind */
void RE_Leaf(const in IncidentLight dl,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 cc,const in PhysicalMaterial mt,inout ReflectedLight rl){
 float d=dot(gn,dl.direction),ao=clamp(vAo*1.15,0.,1.);
 float w=clamp((d+.30)/1.30,0.,1.);w*=w;
 vec3 ir=dl.color*mix(.35,1.,ao);
 rl.directDiffuse+=w*ir*BRDF_Lambert(mt.diffuseColor);
 float back=clamp(-d*.75+.25,0.,1.),see=pow(clamp(dot(gv,-dl.direction),0.,1.),3.);
 rl.directDiffuse+=(back*.46+see*.8)*ir*mix(.35,1.,ao)*BRDF_Lambert(mt.diffuseColor*vec3(1.12,1.12,.66));
 float nl=clamp(d,0.,1.);rl.directSpecular+=nl*ir*BRDF_GGX(dl.direction,gv,gn,mt)*.55*ao;}
#undef RE_Direct
#define RE_Direct RE_Leaf`)
  /* a leaf picture seen edge-on would smear into needles: let it go there */
  .replace('#include <map_fragment>',`#include <map_fragment>
{vec3 fn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));diffuseColor.a*=mix(1.,smoothstep(.03,.30,abs(dot(fn,normalize(vViewPosition)))),EG);}`)
  /* sky light reaches the outside of the crown, little gets in */
  .replace('#include <aomap_fragment>',`{float ao=clamp(vAo*1.1,0.,1.);reflectedLight.indirectDiffuse*=ao*(.62+.38*ao);reflectedLight.indirectSpecular*=ao*ao*.5;}`)
  .replace('#include <color_fragment>','diffuseColor.rgb*=vColor/max(vAo,.02)*mix(.62,1.,vAo);diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,SAT);')
  /* leaves in each other's shadow still get light bounced and let through */
  .replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin.replace(/directLight\.color \*= (\( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*: 1\.0);/,(q,a)=>'directLight.color *= '+o.fl+'+(1.-'+o.fl+')*('+a+');'))}};
 m.customProgramCacheKey=()=>'ag'+(o.leaf?1:0)+o.wl+o.lf+(nmap?1:0);return lampLit(m,'.22',.8)}
const mL=mat(tL,tLn,{leaf:1,eg:'1.',fl:'.16',sat:'.80',ns:.9,wl:'.05',lf:'1.'}),mP=mat(tP,tPn,{leaf:1,eg:'.6',fl:'.27',ns:.8,wl:'.085',lf:'.55'}),mB=mat(tB,null,{wl:'.05',lf:'0.'}),mQ=mat(tQ,null,{wl:'.085',lf:'0.'});
mB.color.setRGB(1.35,1.36,1.42);mL.color.setRGB(1.46,1.38,1.50);mP.color.setRGB(1.42,1.36,1.20);
/* ---- tube along points, r = radius at each ---- */
function tube(b,P,R,W,seg,vs,us,sh=()=>1,cap){let pr=null,ref=[1,0,0],y=0;for(let j=0;j<P.length;j++){const d=nm(sub(P[Math.min(j+1,P.length-1)],P[Math.max(0,j-1)]));let s=nm(sub(ref,d.map(x=>x*dot(ref,d))));if(!isFinite(s[0])||len(s)<.5)s=[0,0,1];ref=s;const t=cr(d,s);if(j)y+=len(sub(P[j],P[j-1]));const row=[];for(let i=0;i<=seg;i++){const a=i/seg*2*PI,n=[s[0]*C(a)+t[0]*N(a),s[1]*C(a)+t[1]*N(a),s[2]*C(a)+t[2]*N(a)],r=R(j,a),k=sh(j);row.push(b.v(add(P[j],n,r),n,[i/seg*us,y*vs],[k,k,k],W(j)))}
 if(pr)for(let i=0;i<seg;i++)b.f(pr[i],pr[i+1],row[i+1],row[i]);pr=row}}
/* ======== leafy tree ======== */
function leafy({seed=3,H=7.25,R=2.25,y0=1.85,pads=34,per=9,size=1.12,seg=8,minR=.016,bend=true,soft=0,pr=1,tilt=1}){sd=seed;for(let i=0;i<9;i++)rnd();
 /* 1. where the leaves are: loose pads over an uneven crown, each pad a small cloud of leafy branches */
 const cy=(H+y0)/2+.15,ry=(H-y0)/2,pd=[],bump=[...Array(5)].map(()=>[nm([rr(-1,1),rr(-.3,1),rr(-1,1)]),rr(.12,.30)]);
 const env=d=>{let k=.86;for(const[b,h]of bump)k+=h*Math.pow(Math.max(0,dot(b,d)),5);return k*(d[1]<0?1+.06*d[1]:1)};
 for(let i=0;i<pads;i++){const u=1-(i+.5)/pads*1.72,a=i*2.39996+rr(-.35,.35),q=Math.sqrt(Math.max(0,1-u*u)),d=nm([C(a)*q,u,N(a)*q]),k=env(d)*rr(.80,.98);pd.push({d,p:[d[0]*R*k,cy+d[1]*ry*k,d[2]*R*k],r:rr(.36,.70)*R/2.35})}
 for(let i=0;i<pads*.32;i++){const u=rr(-.6,.7),a=rnd()*2*PI,q=Math.sqrt(1-u*u),d=[C(a)*q,u,N(a)*q],k=rr(.25,.55);pd.push({d,p:[d[0]*R*k,cy+d[1]*ry*k,d[2]*R*k],r:.6,inn:1})}
 /* a pad left apart from the crown moves in until it touches the next one */
 for(const g of pd)for(let t=0;t<14;t++){let m=9,near=0;for(const h of pd)if(h!==g){const e=len(sub(g.p,h.p))-g.r-h.r;if(e<m)m=e;if(e<.22)near++}if(m<.06&&near>1)break;g.p=[g.p[0]*.95,cy+(g.p[1]-cy)*.95,g.p[2]*.95]}
 /* 2. limbs grow toward the pads and join the way branches do */
 const nodes=[{p:[0,-.12,0],par:-1}];const T0=[[.02,.35,.01],[.05,.8,.02],[.05,1.25,.05],[.02,1.7,.04],[-.02,2.15,.0],[0,2.65,-.03],[.05,3.2,0],[.06,3.8,.05],[.02,4.4,.04]];for(const p of T0)nodes.push({p,par:nodes.length-1});
 const order=pd.map((q,i)=>i).sort((a,b)=>len(sub(pd[a].p,[0,2.4,0]))-len(sub(pd[b].p,[0,2.4,0])));
 for(const i of order){const g=pd[i];let best=-1,bd=1e9;for(let k=3;k<nodes.length;k++){const n=nodes[k],v=sub(g.p,n.p),l=len(v),pen=v[1]<l*.12?1.2+(l*.12-v[1])*1.6:1;const e=l*pen+(n.end?.5:0);if(e<bd){bd=e;best=k}}
  let k=best,p=nodes[k].p,dir=nodes[k].par>=0?nm(sub(p,nodes[nodes[k].par].p)):[0,1,0];const L=len(sub(g.p,p)),n=Math.max(2,Math.round(L/.42));for(let j=1;j<=n;j++){const to=nm(add(sub(g.p,p),[0,L*.10*(1-j/n),0]));dir=nm(add(dir,to,1.25));const left=len(sub(g.p,p))/(n-j+1);p=j==n?g.p:add(add(p,dir,left),[rr(-.05,.05),rr(-.04,.04),rr(-.05,.05)]);nodes.push({p,par:k});k=nodes.length-1}nodes[k].end=1;g.node=k}
 const kids=nodes.map(()=>[]);nodes.forEach((n,i)=>{if(n.par>=0)kids[n.par].push(i)});for(let i=nodes.length-1;i>=0;i--){const n=nodes[i];n.a=n.a||.00030;n.r=Math.sqrt(n.a);if(n.par>=0)nodes[n.par].a=(nodes[n.par].a||0)+n.a*1.02}
 const rk=.128/nodes[2].r;nodes.forEach(n=>{n.r*=rk;const h=n.p[1],o=Math.hypot(n.p[0],n.p[2]);n.w=cl((o-.12)/(R*.95));n.ph=0});
 const main=i=>kids[i].slice().sort((a,b)=>nodes[b].r-nodes[a].r);nodes.forEach((n,i)=>{const m=main(i);m.forEach((k,j)=>{nodes[k].ph=j?rnd():n.ph})});
 const deep=p=>p[1]<cy-ry*.35?0:Math.hypot(p[0]/R,(p[1]-cy)/ry,p[2]/R);const b=new B();const run=(i0,i1)=>{const id=[i0,i1];let k=i1;while(1){const m=main(k);if(!m.length||nodes[m[0]].r<minR||deep(nodes[m[0]].p)>.80)break;id.push(m[0]);for(const q of m.slice(1))if(nodes[q].r>=minR&&deep(nodes[q].p)<.80)run(k,q);k=m[0]}
  const P=id.map(i=>nodes[i].p),rs=id.map((i,j)=>j?nodes[i].r:Math.min(nodes[i].r*.92,nodes[i1].r*1.12)),root=i0==0;const s=root?seg:Math.max(3,Math.round(seg*cl(rs[1]/.085,.38,.8)));
  tube(b,P,(j,a)=>root&&j<2?rs[1]*(j?1.16+.10*N(a*3+1):1.75+.35*N(a*3+1)+.2*N(a*5)):rs[j],j=>[nodes[id[j]].w,0,nodes[id[j]].ph],s,.55,root?2:1,j=>{const y=P[j][1],o=len(sub(P[j],[0,cy,0]));return mix(1,.42,cl((y-2.0)/1.6)*cl(1.25-o/R*.5))*(y<.2?.72:1)})};run(0,1);
 const wood=b.out();
 /* 3. leafy branches. each card starts inside its pad and points out and up; four different pictures */
 const cards=[];for(const g of pd){const m=g.inn?Math.round(per*.6)||1:per;for(let j=0;j<m;j++){const u=1-(j+.5)/m*1.75,a=j*2.39996+rnd()*1.2,q=Math.sqrt(Math.max(0,1-u*u)),e=[C(a)*q,u,N(a)*q],o=nm(add(e.map(x=>x*.9),g.d,.75));const c=add(g.p,[e[0]*g.r,e[1]*g.r*.62,e[2]*g.r],rr(.62,1)),rad=j%4==3,up=nm(add(add(o.map(x=>x*(rad?.95:.30)),[0,rad?.3:.62,0]),[rr(-.75,.75),rr(-.45,.35),rr(-.75,.75)]));cards.push({c,up,o,h:size*rr(.80,1.18)*(g.inn?1.12:1),k:(rnd()*4)|0,g})}}
 /* how much sky each spot sees: thinned by the leaves in the way */
 const dirs=[];for(let i=0;i<20;i++){const u=1-(i+.5)/20*1.45,a=i*2.39996,q=Math.sqrt(1-u*u);dirs.push([C(a)*q,u,N(a)*q,.35+.65*Math.max(0,u)])}
 const sky=p=>{let s=0,ws=0;for(const d of dirs){let tau=0;for(const g of pd){const v=sub(g.p,p),t=dot(v,d);if(t<-.2)continue;const q=len(sub(v,[d[0]*t,d[1]*t,d[2]*t])),rad=g.r*1.05;if(q<rad)tau+=(1-q*q/rad/rad)*Math.min(1,(t+.35)/.7)}s+=Math.exp(-tau*.62)*d[3];ws+=d[3]}return s/ws};
 const l=new B(),cc=[0,cy-.35,0];for(const q of cards){let n=nm(add(add(q.o,[0,.35,0]),[rr(-.42,.42),rr(-.2,.45),rr(-.42,.42)]));let s=nm(cr(q.up,n));n=cr(s,q.up);if(dot(n,q.o)<0){s=s.map(x=>-x);n=n.map(x=>-x)}
  const w=q.h*1.02,b0=add(q.c,q.up,-q.h*.5),nd=q.g.node!=null?nodes[q.g.node]:{w:.3,ph:0},ph=nd.ph,tn=rr(.88,1.12),wm=rr(-.05,.09),k=q.k,u0=(k%2)*.5,v0=k<2?.5:0,fl=rnd()<.5,rows=bend?[0,.52,1]:[0,1],cup=.10*q.h;let pr=null;
  for(const t of rows){const row=[];for(const e of[-1,1]){const p=add(add(add(b0,q.up,q.h*t),s,e*w*.5),n,-(t-.4)*(t-.4)*cup*2.2);const v=nm([(p[0]-cc[0])/R,(p[1]-cc[1])/ry,(p[2]-cc[2])/R]),pl=nm(sub(p,q.g.p)),nn=nm(add(add(v.map(x=>x*(.75+.35*soft)),pl,.55-.30*soft),n,.38-.12*soft)),A=cl(Math.pow(sky(p),1.15)*1.42*mix(mix(.66,.86,soft),mix(1.10,1.03,soft),pl[1]*.5+.5),mix(.09,.20,soft),1),g=A*tn;
    row.push(b_(l,p,nn,[u0+.5*(fl?(1-e)/2:(1+e)/2),v0+.5*t],[g*(1+wm),g,g*(1-wm*1.5)],[cl(Math.hypot(p[0],p[2])/R*.8+.05),t*.85+.10,ph]))}
   if(pr)l.f(pr[0],pr[1],row[1],row[0]);pr=row}}
 return[wood,l.out(),{cards:cards.length}]}
function b_(b,p,n,u,c,w){return b.v(p,n,u,c,w)}
/* ======== date palm: 6 m to the crown, like the present one ======== */
function palm({seed=4,n=46,L=3.05,W=.56,seg=7,tseg=12,dry=5,crest=true}){sd=seed;for(let i=0;i<7;i++)rnd();const top=[.10,6.0,.05],w=new B(),l=new B();
 const TP=[],TR=[];for(let j=0;j<=11;j++){const t=j/11,y=-.12+t*6.02;TP.push([.10*t*t+.05*N(t*3),y,.05*t]);TR.push(j==0?.36:j==1?.245:t>.84?mix(.19,.30,Math.sin(cl((t-.84)/.16)*PI*.62)):.185+.012*N(j*2.1))}
 tube(w,TP,(j,a)=>TR[j]*(1+.035*N(a*5+j*2.4)),j=>[0,0,0],tseg,1.0,3,j=>j>9?.45:j>8?.7:j<1?.7:1);
 /* cut stubs under the crown */
 for(let i=0;i<(tseg>8?22:12);i++){const a=i*2.39996,y=5.18+i/(tseg>8?22:12)*.72,d=[C(a),0,N(a)],s=[-N(a),0,C(a)],p0=add([top[0]*.9,y,top[2]*.9],d,.17),p1=add(p0,[d[0]*.17,.26,d[2]*.17]),k=rr(.55,.9),c=[k,k*.93,k*.82],id=[];for(const[p,h]of[[p0,.075],[p1,.035]])for(const e of[-1,1])id.push(w.v(add(p,s,e*h),nm(add(d,s,e*.5)),[.1+.25*(e+1)/2,p==p0?0:.12],c,[0,0,0]));w.f(id[0],id[1],id[3],id[2])}
 const all=n+dry;for(let i=0;i<all;i++){const dd=i>=n,q=dd?1:i/n,a=i*2.39996+rr(-.16,.16),ph=rnd();
  /* young ones stand up in the middle, older ones arch out and hang */
  let el=dd?rr(-1.22,-.95):mix(1.42,-.50,Math.pow(q,.92))+rr(-.10,.10);const Ln=(dd?L*.72:L*mix(.80,1.06,Math.sin(q*PI*.8+.35)))*rr(.90,1.08),sag=(dd?.30:mix(.55,1.30,q))*rr(.85,1.2),tw=rr(-.35,.35),row=dd?1:(rnd()<.5?3:2),v0=(3-(dd?2:row==3?0:1))/4,k0=(dd?.70:mix(1.06,.84,q))*rr(.90,1.10),wm=dd?0:rr(-.04,.10)-(q<.12?-.08:0);
  let p=add(top,[C(a)*.13,-.10-.38*q,N(a)*.13]),P=[p],D=[],az=a;const ds=Ln/seg;for(let s=0;s<=seg;s++){const t=s/seg,e=el-sag*Math.pow(t,1.5);const d=[C(az)*C(e),N(e),N(az)*C(e)];D.push(d);if(s<seg){p=add(p,d,ds);P.push(p)}az+=tw/seg*.6}
  let pr=null;for(let s=0;s<=seg;s++){const t=s/seg,d=D[s],sr=[-N(a),0,C(a)];let sd_=nm(sub(sr,d.map(x=>x*dot(sr,d)))),up=nm(cr(sd_,d));if(up[1]<0&&!dd)up=up.map(x=>-x);const ro=tw*t*1.1,s2=add(sd_.map(x=>x*C(ro)),up,N(ro)),u2=add(up.map(x=>x*C(ro)),sd_,-N(ro));
   const vee=dd?-.35:mix(.62,-.10,t)*mix(1,.35,q),hw=W*(dd?.62:1),wd=[cl(t),0,ph],we=[cl(t),.55+.35*t,ph],inA=mix(.46,1,cl(t*1.6+.05)),k=k0*inA,cE=[k*(1+wm),k,k*(1-wm)],cR=[k*.92,k*.90,k*.86],ou=nm([P[s][0]-top[0],P[s][1]-top[1]+.9,P[s][2]-top[2]]);
   const Lp=add(add(P[s],s2,-hw*C(vee)),u2,hw*N(vee)),Rp=add(add(P[s],s2,hw*C(vee)),u2,hw*N(vee)),nn=e=>nm(add(add(u2.map(x=>x*.75),s2,e*-.35*N(vee)+e*.22),ou,.45)),U0=t*.985+.004,r=[l.v(Lp,nn(-1),[U0,v0+.004],cE,we),l.v(P[s],nn(0),[U0,v0+.125],cR,wd),l.v(Rp,nn(1),[U0,v0+.246],cE,we)];
   if(crest&&!dd){const cz=mix(1.05,.55,t),Cp=add(add(P[s],s2,(i%2?1:-1)*hw*.80*C(cz)),u2,hw*.80*N(cz)),v1=row==3?.5:.75;r.push(l.v(Cp,nn((i%2?1:-1)*.6),[U0,v1+.03+(i%2?.216:0)],cE,we),l.v(P[s],nn(0),[U0,v1+.125],cR,wd))}
   if(pr){l.f(pr[0],r[0],r[1],pr[1]);l.f(pr[1],r[1],r[2],pr[2]);if(r[3]!==undefined)l.f(pr[4],r[4],r[3],pr[3])}pr=r}}
 return[w.out(),l.out(),{fronds:all}]}
/* cypress and shrub: the same leafy branches on other bodies */
function clump({seed=1,n=60,R=1,H=1.2,size=.7,col=false}){sd=seed;for(let i=0;i<5;i++)rnd();const l=new B();for(let i=0;i<n;i++){const t=(i+.5)/n;let c,o;if(col){const y=H*(.03+.93*t),q=R*(.30+.70*Math.pow(Math.sin(PI*Math.pow(t*.93+.05,.62)),.8))*rr(.42,.70)*(1-.35*t),a=i*2.39996;c=[C(a)*q,y,N(a)*q];o=nm([C(a),.25,N(a)])}else{const u=1-t*1.25,a=i*2.39996+rr(-.3,.3),q=Math.sqrt(Math.max(0,1-u*u))*rr(.55,.95),h=rr(.72,1);c=[C(a)*q*R*.8,Math.max(.12,H*.42+u*H*.42*h),N(a)*q*R*.8];o=nm([c[0],(c[1]-H*.2),c[2]])}
  const up=nm(add(add(o.map(x=>x*(col?.18:.45)),[0,col?1.5:.7,0]),[rr(-.5,.5),0,rr(-.5,.5)].map(x=>x*(col?.35:1))));let n_=nm(add(o,[rr(-.4,.4),rr(-.1,.4),rr(-.4,.4)])),s=nm(cr(up,n_));n_=cr(s,up);if(dot(n_,o)<0){s=s.map(x=>-x);n_=n_.map(x=>-x)}const h=size*rr(.8,1.2),k=(rnd()*4)|0,u0=(k%2)*.5,v0=k<2?.5:0,tn=rr(.88,1.12),ph=rnd(),row=[];
  for(const tt of[0,1])for(const e of[-1,1]){const p=add(add(add(c,up,h*(tt-.5)),s,e*h*(col?.36:.5)),n_,0),y=cl(p[1]/H),g=(col?mix(.50,1,cl(Math.hypot(p[0],p[2])/R*1.1))*mix(.7,1,y):mix(.38,1,Math.pow(y,.8)))*tn;row.push(l.v(p,nm(add([p[0]/R,(p[1]-H*.35)/H*1.2,p[2]/R],n_,.35)),[u0+.5*(1+e)/2,v0+.5*tt],[g*1.02,g,g*.97],[col?y*.5:.15,tt*.8,ph]))}l.f(row[0],row[1],row[3],row[2])}return l.out()}
/* ======== the garden: every tree of the page in its own place, near ones full, far ones light ======== */
const NEAR=mobile?62:105,K=[],mk=(near,far,ml,mw)=>({g:[near,far],m:[mw,ml],a:[],c:[]});
const LS=[{seed:3,H:7.25,R:2.25,y0:1.85},{seed:14,H:7.9,R:1.95,y0:1.9},{seed:27,H:6.7,R:2.45,y0:1.8},{seed:41,H:7.4,R:2.15,y0:2.1}],PS=[{seed:4},{seed:19,L:3.2,dry:3},{seed:33,L:2.9,dry:6}];
for(const q of LS)K.push(mk(leafy({...q,pads:40,...(mobile?{per:6,size:1.18,seg:6,minR:.024}:{per:10,size:1.02,seg:9,minR:.014})}),leafy({...q,pads:40,per:mobile?4:5,size:mobile?1.14:1.10,seg:4,minR:.05,bend:false,soft:1}),mL,mB));
for(const q of PS){const d=q.dry||5;K.push(mk(palm(mobile?{...q,n:36,seg:5,tseg:8,dry:Math.min(4,d)}:{...q,n:48,seg:8,tseg:14,dry:d}),palm({...q,n:mobile?26:30,seg:4,tseg:5,dry:0,crest:false,W:.70}),mP,mQ))}
K.push(mk([null,clump({n:mobile?96:170,R:.66,H:5.2,size:mobile?.95:.78,col:true})],[null,clump({n:46,R:.66,H:5.2,size:1.30,col:true})],mL));
K.push(mk([null,clump({seed:9,n:mobile?26:46,R:1,H:1.15,size:mobile?.86:.72})],[null,clump({seed:9,n:mobile?11:14,R:1,H:1.15,size:1.2})],mL));
/* a metre of clipped hedge: leafy cards laid over a box */
function hedge({seed=2,n=70,X=.66,Y=1.05,Z=.40,size=.42,tp=4,sp=7}){sd=seed;for(let i=0;i<5;i++)rnd();const l=new B();for(let i=0;i<n;i++){const f=i%10,q=f<tp?[rr(-1,1)*X,Y*rr(.94,1.0),rr(-1,1)*Z,0,1,0]:f<sp?[rr(-1,1)*X,rr(.05,.97)*Y,Z*rr(.92,1.02),0,.1,1]:[rr(-1,1)*X,rr(.05,.97)*Y,-Z*rr(.92,1.02),0,.1,-1],o=[q[3],q[4],q[5]],n_=nm(add(o,[rr(-.28,.28),rr(-.12,.28),rr(-.28,.28)]));let s=nm(cr(n_,[rr(-.3,.3)+.01,o[1]>.5?.05:1,o[1]>.5?1:.05])),up=nm(cr(n_,s));const h=size*rr(.85,1.2),k=(rnd()*4)|0,u0=(k%2)*.5,v0=k<2?.5:0,g=mix(.34,1,cl(q[1]/Y))*rr(.82,1.1),ph=rnd(),r=[];for(const t of[0,1])for(const e of[-1,1]){const p=add(add([q[0],q[1],q[2]],up,h*(t-.5)),s,e*h*.5);r.push(l.v(p,nm(add(o,n_,.35)),[u0+.5*(1+e)/2,v0+.5*t],[g*1.02,g,g*.97],[.03,t*.4,ph]))}l.f(r[0],r[1],r[3],r[2])}return l.out()}
K.push(mk([null,hedge({n:mobile?44:110})],[null,hedge({n:26,size:.72})],mL));
/* low palms among the shrubs: only the crown shows */
K.push(mk(palm({seed:52,n:mobile?18:30,seg:mobile?4:6,tseg:4,dry:0,L:2.9,W:.60}),palm({seed:52,n:14,seg:3,tseg:3,dry:0,crest:false,L:2.9,W:.80}),mP,mQ));K[K.length-1].nr=.55;
K.push(mk([null,hedge({seed:9,n:mobile?92:250,Y:2.0,Z:.44,size:mobile?.44:.36,tp:2,sp:7})],[null,hedge({seed:9,n:46,Y:2.0,Z:.44,size:.74,tp:2,sp:7})],mL));
/* round crowns of the roof gardens */
K.push(mk([null,clump({seed:21,n:mobile?46:84,R:1,H:1.55,size:mobile?.74:.62})],[null,clump({seed:21,n:mobile?17:24,R:1,H:1.55,size:mobile?1.12:1.0})],mL));
/* low clipped rim of a bed, and small flowers that sit on a shrub */
K.push(mk([null,hedge({seed:5,n:mobile?30:88,X:.60,Y:.44,Z:.25,size:mobile?.30:.21,tp:5,sp:8})],[null,hedge({seed:5,n:18,X:.60,Y:.44,Z:.25,size:.44,tp:5,sp:8})],mL));
function petals(n,sz,seed){sd=seed;for(let i=0;i<5;i++)rnd();const l=new B();for(let i=0;i<n;i++){const u=1-(i+.5)/n*.98,a=i*2.39996+rr(-.3,.3),q=Math.sqrt(1-u*u),h=rr(.95,1.08),c=[C(a)*q*.98*h,.30+u*.80*h,N(a)*q*.98*h],o=nm([c[0],u*1.1+.25,c[2]]),nn=nm(add(o,[rr(-.5,.5),rr(0,.5),rr(-.5,.5)])),s=nm(cr(nn,[.3,.1,1])),t=cr(nn,s),r=sz*rr(.75,1.2),g=rr(.80,1.05)*mix(.72,1,u),ph=rnd(),m=5,id=[l.v(add(c,nn,-r*.25),nn,[.5,.5],[g*.86,g*.78,g*.55],[.12,.5,ph])];
  for(let k=0;k<m*2;k++){const b=k/m*PI,R_=k%2?r*.70:r;id.push(l.v(add(add(c,s,C(b)*R_),t,N(b)*R_),nn,[.5,.5],[g,g,g],[.12,.6,ph]))}for(let k=0;k<m;k++){const e=1+k*2;l.f(id[0],id[1+(k*2+m*2-1)%(m*2)],id[e],id[1+(k*2+1)])}}return l.out()}
const mF=mat(null,null,{leaf:1,eg:'0.',fl:'.30',sat:'1.',wl:'.05',lf:'.6'});mF.alphaToCoverage=false;mF.alphaTest=0;
K.push(mk([null,petals(mobile?26:70,mobile?.080:.052,31)],[null,petals(mobile?9:16,.13,31)],mF));K[K.length-1].nr=.62;
const LK=0,PK=LS.length,CK=PK+PS.length,BK=CK+1,HK_=BK+1,LO_=HK_+1,HB_=LO_+1,DM_=HB_+1,RM_=DM_+1,GU_=RM_+1;
function grow(S,L){let q=77;const rn=()=>{q=(q*1664525+1013904223)>>>0;return q/4294967296},m4=new T.Matrix4(),P=new T.Vector3(),Q=new T.Quaternion(),Z=new T.Vector3(),UP=new T.Vector3(0,1,0);
 const put=(k,x,y,z,s,sy,c,ang)=>{m4.compose(P.set(x,y,z),Q.setFromAxisAngle(UP,ang===undefined?rn()*6.2832:ang),Z.set(s,sy,s));K[k].a.push(...m4.elements);K[k].c.push(...c)},tint=(d=.26,h=.16)=>{const t=1-d*.55+rn()*d,w=(rn()-.42)*h;return[t*(1+w),t,t*(1-w*.8)]};
 for(const[t,x,y,z,s,sy,ang,kc]of L){if(t=='rim'){put(RM_,x,y,z,s,sy,kc,ang);continue}if(t=='gul'){put(GU_,x,y,z,s,sy,ang);continue}if(t=='kol'){put(BK,x,y,z,s,sy,ang);continue}if(t=='dam')put(DM_,x,y,z,s,sy,ang);else if(t=='tree')put(LK+((rn()*LS.length)|0),x,y,z,s*1.04,sy*(.94+rn()*.12),tint().map((v,i)=>v*[.80,.88,.86][i]));else if(t=='palm')put(PK+((rn()*PS.length)|0),x,y,z,s*1.05,sy,tint(.20,.10));else if(t=='low')put(LO_,x,y,z,s*1.1,sy,tint(.24,.10));else if(t=='hedge2')put(HB_,x,y,z,s,sy,[.60,.74,.50],ang);else if(t=='hedge')put(HK_,x,y,z,s,sy,tint(.16,.1).map(v=>v*.80),ang);else put(BK,x,y,z,s*1.08,sy*1.2,tint(.3,.2).map(v=>v*.86))}
 for(const k of K){k.n=k.a.length/16;k.a=new Float32Array(k.a);k.c=new Float32Array(k.c);k.f=new Uint8Array(k.n).fill(9);k.s=[0,1].map(j=>{const M=new T.InstancedBufferAttribute(new Float32Array(k.n*16),16),Cc=new T.InstancedBufferAttribute(new Float32Array(k.n*3),3);M.setUsage(T.DynamicDrawUsage);const ms=[0,1].map(i=>{if(!k.g[j][i]||!k.n)return null;const o=new T.InstancedMesh(k.g[j][i],k.m[i],0);o.instanceMatrix=M;if(i)o.instanceColor=Cc;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.name=j?'y-agf':'ag-n';S.add(o);return o});return{M,Cc,ms}})}
 lx=1e9}
/* near and far copies change places as the camera moves; a little slack, so nothing flips back and forth */
let lx=1e9,ly=0,lz=0;function lod(cam){const p=cam.position;if(Math.hypot(p.x-lx,p.y-ly,p.z-lz)<4)return false;lx=p.x;ly=p.y;lz=p.z;let any=false;for(const k of K){if(!k.n)continue;let ch=false;for(let i=0;i<k.n;i++){const e=i*16,d=Math.hypot(k.a[e+12]-lx,k.a[e+13]+3-ly,k.a[e+14]-lz),f=d<(k.f[i]===0?NEAR*1.08:NEAR)*(k.nr||1)?0:1;if(f!==k.f[i]){k.f[i]=f;ch=true}}if(!ch)continue;any=true;const n=[0,0];for(let i=0;i<k.n;i++){const f=k.f[i],s=k.s[f],j=n[f]++;s.M.array.set(k.a.subarray(i*16,i*16+16),j*16);s.Cc.array.set(k.c.subarray(i*3,i*3+3),j*3)}for(const f of[0,1]){const s=k.s[f];s.M.needsUpdate=s.Cc.needsUpdate=true;for(const o of s.ms)if(o)o.count=n[f]}}return any}
const stats=()=>K.map((k,i)=>[i,k.n,...[0,1].map(j=>(k.g[j][0]?k.g[j][0].index.count/3:0)+k.g[j][1].index.count/3)]);
return{grow,lod,stats,K,GUST}}
