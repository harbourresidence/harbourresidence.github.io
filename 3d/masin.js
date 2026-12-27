// Cars: a saloon and a tall estate, each one loft with real wheel arches; windows, lamps, seams and rims are drawn by the shader, so few triangles give clean lines. Front looks to -z, wheels stand on y = 0.
import * as T from './three.module.js';
import{Forma,K,formaMat}from'./forma.js?v=2712';
const cv=(P,z)=>{let i=1;while(i<P.length-1&&P[i][0]<z)i++;const a=P[i-1],b=P[i],t=Math.max(0,Math.min(1,(z-a[0])/(b[0]-a[0])));const s=t*t*(3-2*t);return a[1]+(b[1]-a[1])*(s*.5+t*.5)};
export const NOV={
 sedan:{L:4.86,W:1.88,R:.345,ax:[-1.50,1.43],top:[[-2.43,.655],[-2.36,.745],[-2.10,.815],[-1.55,.885],[-.95,.955],[0,.955],[1.35,.985],[1.95,1.015],[2.30,1.00],[2.43,.90]],low:[[-2.43,.27],[-2.2,.18],[2.1,.19],[2.43,.34]],
  hou:[[-1.10,.93],[-.70,1.17],[-.28,1.37],[.10,1.445],[.55,1.455],[1.00,1.395],[1.45,1.245],[1.95,1.01]],hw:.775,tw:.70,B:.20,zC:1.62},
 suv:{L:4.95,W:1.98,R:.392,ax:[-1.49,1.49],top:[[-2.475,.86],[-2.40,.975],[-2.12,1.035],[-1.55,1.075],[-1.05,1.115],[0,1.12],[1.6,1.14],[2.30,1.12],[2.475,1.00]],low:[[-2.475,.34],[-2.2,.25],[2.15,.26],[2.475,.40]],
  hou:[[-1.22,1.09],[-.86,1.36],[-.50,1.60],[-.12,1.715],[.55,1.745],[1.40,1.715],[1.95,1.62],[2.20,1.40],[2.36,1.12]],hw:.815,tw:.77,B:.18,zC:2.05}};
function qur(n,q){const N=NOV[n],F=new Forma(),{L,W,R,ax}=N,hl=L/2,Ra=R+.05,ys=z=>{let y=cv(N.low,z);for(const c of ax){const d=Math.abs(z-c);if(d<Ra)y=Math.max(y,R+Math.sqrt(Ra*Ra-d*d))}return y},w=z=>{const e=Math.abs(z)/hl;return W/2*(1-.25*e**8-.05*e**3)};
 const Z=new Set([-hl,-hl+.02,-hl+.07,-hl+.18,-hl+.34,hl-.34,hl-.18,hl-.07,hl-.02,hl]);const st=q>1?.30:.62,na=q>1?7:3;for(let z=-hl+.5;z<hl-.4;z+=st)if(!ax.some(c=>Math.abs(z-c)<Ra+.02))Z.add(z);for(const c of ax)for(let i=-na;i<=na;i++)Z.add(c+Ra*Math.sin(i/na*Math.PI/2));
 const zs=[...Z].sort((a,b)=>a-b),pr=q>1?[[.93,0],[.975,.12],[1,.36],[1.0,.58],[.985,.76],[.955,.885],[.89,.965],[.72,.995],[.38,1.012],[0,1.018]]:[[.94,0],[1,.36],[.985,.76],[.90,.965],[.45,1.01],[0,1.018]];
 const ring=z=>{const a=w(z),t=cv(N.top,z),b=cv(N.low,z),y0=ys(z),h=pr.map(([x,y],i)=>[x*a,Math.max(b+(t-b)*y,y0+i*.004),z]);return[...h,...h.slice(0,-1).reverse().map(([x,y,k])=>[-x,y,k])]};
 const xc=(x,y,f)=>{const u=Math.min(1,Math.abs(x)/(W/2)),m=f?(n=='suv'?.62:.46):(n=='suv'?.70:.62);return(f?.17:.09)*u**2.4+(f?.05:.04)*Math.min(1.2,((y-m)/.24)**2)},bz=(p,z)=>{const a=Math.max(0,1-(z+hl)/.62),b=Math.max(0,1-(hl-z)/.62);return a?[p[0],p[1],z+xc(p[0],p[1],1)*a]:b?[p[0],p[1],z-xc(p[0],p[1],0)*b]:p};
 const RR=zs.map(z=>ring(z).map(p=>bz(p,z)));F.loft(RR,[1,1,1,K.CAR]);for(const f of[1,0]){const E=ring(f?-hl:hl).slice(0,pr.length),nx=q>1?8:4,rw=E.map(([x,y])=>{const o=[];for(let i=0;i<=nx;i++){const X=x*(1-2*i/nx);o.push([X,y,f?-hl+xc(X,y,1):hl-xc(X,y,0)])}return o});F.loft(rw.slice(0,-1),[1,1,1,K.CAR],{flip:!f})}
 /* one skin: where the face meets the sides both share a direction */
 {const M=new Map(),k=i=>[0,1,2].map(j=>Math.round(F.p[i*3+j]*400)).join();for(let i=0;i<F.p.length/3;i++)if(Math.abs(F.p[i*3+2])>hl-.36){const q=k(i),v=M.get(q)||[0,0,0];for(let j=0;j<3;j++)v[j]+=F.n[i*3+j];M.set(q,v)}
  for(let i=0;i<F.p.length/3;i++){const v=M.get(k(i));if(v){const l=Math.hypot(...v)||1;for(let j=0;j<3;j++)F.n[i*3+j]=v[j]/l}}}
 F.box(-W/2+.24,cv(N.low,0)-.02,-hl+.52,W/2-.24,cv(N.low,0)+.10,hl-.50,[.15,.15,.16,K.MATT]);
 for(const c of ax)for(const s of[-1,1]){const g=new T.CylinderGeometry(Ra,Ra,.30,q>1?16:8,1,true,0,Math.PI).rotateZ(Math.PI/2);F.geo(g.translate(s*(W/2-.20),R,c),[.10,.10,.11,K.MATT])}
 const H=[],hz=N.hou,z0=hz[0][0],z1=hz[hz.length-1][0],nh=q>1?16:7,gp=q>1?[[1,0],[.985,.22],[.955,.50],[.915,.76],[.85,.92],[.70,.99],[.38,1.01],[0,1.016]]:[[1,0],[.955,.50],[.86,.92],[.45,1.0],[0,1.016]];
 for(let i=0;i<=nh;i++){const z=z0+(z1-z0)*i/nh,y=cv(hz,z),b=cv(N.top,z)-.04,e=Math.min(1,Math.min(z-z0,z1-z)/.5+.78),a=N.hw*(1+(1-(y-b)/.6)*.04)*Math.min(1,e);const h=gp.map(([x,t])=>[a*(1-(1-x)*(1.0)),b+(Math.max(y,b+.02)-b)*t,z]);H.push([...h,...h.slice(0,-1).reverse().map(([x,yy,k])=>[-x,yy,k])])}
 F.loft(H,[1,1,1,K.HOUSE]);
 if(q>1)for(const s of[-1,1]){const g=new T.SphereGeometry(1,12,8),P=g.attributes.position;for(let i=0;i<P.count;i++)P.setXYZ(i,Math.sign(P.getX(i))*Math.abs(P.getX(i))**.62,Math.sign(P.getY(i))*Math.abs(P.getY(i))**.62,P.getZ(i)*(P.getZ(i)>0?.45:1.));g.scale(.115,.062,.085).computeVertexNormals();g.translate(s*(W/2+.035),cv(N.top,-.7)+.115,-.70);F.geo(g,[1,1,1,K.CAR]);F.rod([s*(W/2-.10),cv(N.top,-.7)-.01,-.68],[s*(W/2-.02),cv(N.top,-.7)+.075,-.69],.022,[.02,.02,.02,K.MATT],6);if(n=='suv')F.box(s*.66-.016,1.70,-.10,s*.66+.016,1.755,1.45,[1,1,1,K.CHROME])}
 for(const c of ax)for(const s of[-1,1]){const x=s*(W/2-.115),n_=q>1?26:12,prf=[[.60,-.095],[.97,-.10],[1,-.07],[1,.07],[.97,.10],[.76,.105]],RG=prf.map(([r,d])=>{const o=[];for(let i=0;i<=n_;i++){const a=i/n_*2*Math.PI;o.push([x+s*d,R+Math.cos(a)*r*R,c+Math.sin(a)*r*R])}return o}),E=[R,c,1,s];F.loft(RG,[.055,.055,.06,K.TYRE],{flip:s<0,e:()=>E});
  const rim=[];for(let i=0;i<=n_;i++){const a=i/n_*2*Math.PI;rim.push([x+s*.075,R+Math.cos(a)*.765*R,c+Math.sin(a)*.765*R])}const l=F.p.length/3;F.fan(rim,[s,0,0],[.7,.7,.72,K.RIM],[x+s*.045,R,c]);for(let i=l;i<F.p.length/3;i++){F.e[i*4]=E[0];F.e[i*4+1]=E[1];F.e[i*4+2]=1;F.e[i*4+3]=s}}
 return F}
/* what the shader draws on the body: lamps, grille, seams, windows */
const FR=n=>{const N=NOV[n],h=(N.L/2).toFixed(3),s=n=='suv',yl=s?.86:.685,yt=s?.96:.855,g=cv(N.top,-N.L/2+.02),b=(z=>cv(N.top,z)-.02);
 return`float ax=abs(vP.x),fw=max(fwidth(vP.y),fwidth(vP.z))+1e-4;
 if(kd<.5){float zf=vP.z+${h},zr=vP.z-${h};
  /* the face: u runs from the middle across the front and round the corner */
  float u=ax*.80+max(zf,0.)*1.05,yy=vP.y,lt=clamp((u-.40)/.56,0.,1.),lc=${s?'.800':'.592'}+.045*lt,lh=(${s?'.050':'.043'})*smoothstep(0.,.10,lt)*(1.-.75*lt*lt),ld=abs(yy-lc)-lh;
  float gw=${s?'.43':'.385'}-(${s?'.84':'.62'}-yy)*.30,gm=${s?'.665':'.485'},gd=max(abs(yy-gm)-${s?'.165':'.125'},ax-gw),cr=max(abs(yy-gm)-${s?'.135':'.095'},ax-gw+.03);if(cr>0.&&ax>gw-.03)gd=max(gd,length(vec2(ax-gw+.03,abs(yy-gm)-${s?'.135':'.095'}))-.03);
  float iw=smoothstep(.80,.60,ax),iy=${s?'.405':'.290'},id=max(abs(yy-iy)-(.030+.020*iw),ax-.80);
  bool fr=zf<.42&&vP.z<0.;
  if(fr&&u>.40&&u<.96&&ld<0.){kd=2.;own=vec3(.02);float q1=length(vec2((u-.545)*1.,yy-lc+.006)),q2=length(vec2((u-.655)*1.,yy-lc+.004));
   if(yy-lc>lh-.013&&lt>.05&&lt<.93)kd=5.;else if(min(q1,q2)<.021)kd=5.;else if(min(q1,q2)<.029)kd=4.;else if(lt>.60&&abs(fract((u-.70)*34.)-.5)<.14&&abs(yy-lc)<lh*.45)kd=4.;}
  else if(fr&&u>.385&&u<.985&&ld<.007){kd=3.;own=vec3(.012);}
  else if(fr&&zf<.16&&gd<0.){kd=3.;own=vec3(.010);if(gd>-.013)kd=4.;else{float n=${s?'vP.x*24.':'yy*34.'},f=abs(fract(n)-.5)*2.,a=fwidth(n);own=mix(vec3(.008),vec3(.16,.165,.17),clamp(smoothstep(.62-a,.62+a,f),0.,1.));own=mix(own,vec3(.055),clamp(a*1.4-.4,0.,1.));}}
  else if(fr&&zf<.30&&id<0.){kd=3.;own=vec3(.010);if(yy<iy-.012-.018*iw)kd=ax<.74?4.:3.;}
  else if(fr&&zf<.5&&vP.y<${s?'.335':'.232'}){kd=3.;own=vec3(.022);}
  else if(zr>-.20&&abs(vP.y-${yt.toFixed(3)})<(ax>.50?.045:.012)&&vO.y<.75){kd=6.;}
  else if(zr>-.12&&vP.y<${s?'.52':'.44'}){kd=3.;own=vec3(.022);}
  else if(zr>-.05&&ax<.27&&abs(vP.y-${s?'.72':'.62'})<.065){kd=3.;own=vec3(.05);}
  else if(vP.y<${s?'.42':'.255'}&&ax>.5){kd=3.;own=vec3(.02);if(vP.y>${s?'.395':'.235'}&&abs(vP.z)<1.05)kd=4.;}
  else if(ax>${(N.W/2*.9).toFixed(3)}){float l=min(min(abs(vP.z+${s?'.86':'.78'}),abs(vP.z-.17)),abs(vP.z-${s?'1.06':'1.02'}+.35*smoothstep(.75,.35,vP.y)));float k=smoothstep(.006+fw,.002,l)*min(1.,.012/fw);diffuseColor.rgb*=1.-.8*k;
   float hd=min(length((vec2(vP.z+.02,vP.y-${s?'.93':'.80'}))/vec2(.095,.017)),length((vec2(vP.z-.90,vP.y-${s?'.95':'.82'}))/vec2(.095,.017)));if(hd<1.)kd=4.;}
  else if(vO.y>.55&&vP.z<-1.0){float l=min(abs(ax-.62-.05*(vP.z+1.)),ax<.62?abs(zf-.075-.10*ax*ax):1.);diffuseColor.rgb*=1.+.10*smoothstep(.05,.0,abs(ax-.36-.06*(vP.z+1.)));diffuseColor.rgb*=1.-.6*smoothstep(.006+fw,.002,l)*min(1.,.012/fw);}
 }else if(kd>8.5&&kd<9.5){kd=0.;float hz=vP.y;vec3 o=normalize(vO);
  if(abs(o.x)>.62){float yb=${b(0).toFixed(3)}+.035,tp=${s?'1.625-.05*smoothstep(1.2,2.2,vP.z)-.55*smoothstep(-.42,-1.15,vP.z)':'1.365-.20*smoothstep(.75,1.6,vP.z)-.50*smoothstep(-.18,-1.05,vP.z)'},d=min(min(hz-yb,tp-hz),min(vP.z+${s?'1.10':'.98'}-(hz-yb)*.2,${N.zC.toFixed(2)}-(hz-yb)*${s?'.35':'1.05'}-vP.z));
   if(d>0.){kd=2.;if(abs(vP.z-${N.B.toFixed(2)})<.035${s?'||abs(vP.z-1.22)<.045':''}){kd=1.;own=vec3(.012);}}else if(d>-.016&&hz<yb+${s?'.02':'.60'})kd=4.;}
  else if(o.z<-.22&&ax<${(N.hw-.085).toFixed(3)}){kd=2.;}else if(o.z>.22&&ax<${(N.hw-.10).toFixed(3)}&&hz>${b(N.L/2-.5).toFixed(3)}+.05){kd=2.;}
  else if(o.y>.9&&vP.z>-.15&&vP.z<${s?'1.5':'.85'}&&ax<.48){kd=2.;}
 }else if(kd>9.5&&kd<10.5){kd=3.;own=vec3(.018);}
 else if(kd>10.5&&kd<11.5){vec2 q=vW.xy;float r=length(q),a=atan(q.y,q.x);float sp=abs(fract(a*${s?'7.':'10.'}/6.28318+.5)-.5);kd=4.;if(r>.24*${(N.R/.345).toFixed(2)}||r<.052){}else if(sp>.17+.10*r){kd=3.;own=vec3(.012);}}`};
export const RENG=[0x565b62,0x3a3e44,0xf0efeb,0xe9e8e4,0x9da1a6,0x6d7277,0x2b2f34,0x14202e];
export function masin(ctx){const M={};for(const n in NOV)M[n]=formaMat(ctx,{id:'m'+n,env:1.35,vhead:'attribute vec4 aE;varying vec3 vW;\n#ifdef USE_INSTANCING\nattribute float iS;\n#endif\n',
  vnormal:'float sA=0.;\n#ifdef USE_INSTANCING\nsA=iS;\n#endif\nmat2 rT=mat2(cos(sA),sin(sA),-sin(sA),cos(sA));if(aE.z>.5)objectNormal.yz=rT*objectNormal.yz;',vertex:'vW=vec3(position.yz-aE.xy,aE.w);if(aE.z>.5)transformed.yz=aE.xy+rT*(position.yz-aE.xy);',fhead:'varying vec3 vW;\n',frag:FR(n)});
 const C={};const geo=(n,q=2)=>C[n+q]??=qur(n,q).out();
 /* n = kind, l = places [x,y,z,turn], c = colours; the group's stretch is undone with sc */
 return{geo,mat:M,R:n=>NOV[n].R,set(n,N_,q=2){const g=geo(n,q).clone();g.setAttribute('iS',new T.InstancedBufferAttribute(new Float32Array(N_),1));const o=new T.InstancedMesh(g,M[n],N_);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.name='masin-'+n+q;return o}}}
