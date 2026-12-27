/* What the official pictures show around the three houses and the bare model lacks:
   the bronze arch at each entrance, the pool bars, hedges, tall grass, plants and chairs on the balconies. */
import * as T from './three.module.js';
const PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z);

/* small builder: triangles with a colour at every point */
class Shape{
  constructor(){this.p=[];this.n=[];this.c=[];this.u=[]}
  tri(a,b,c,k,na,nb,nc){const n=V().crossVectors(b.clone().sub(a),c.clone().sub(a)).normalize();
    for(const[q,m]of[[a,na||n],[b,nb||n],[c,nc||n]]){this.p.push(q.x,q.y,q.z);this.n.push(m.x,m.y,m.z);this.c.push(...k)}}
  quad(a,b,c,d,k,n){this.tri(a,b,c,k,n&&n[0],n&&n[1],n&&n[2]);this.tri(a,c,d,k,n&&n[0],n&&n[2],n&&n[3])}
  box(x0,y0,z0,x1,y1,z1,k){const P=[V(x0,y0,z0),V(x1,y0,z0),V(x1,y1,z0),V(x0,y1,z0),V(x0,y0,z1),V(x1,y0,z1),V(x1,y1,z1),V(x0,y1,z1)];
    for(const[a,b,c,d]of[[1,0,3,2],[4,5,6,7],[0,4,7,3],[5,1,2,6],[3,7,6,2],[0,1,5,4]])this.quad(P[a],P[b],P[c],P[d],k)}
  out(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));return g}
}
const rgb=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]},dim=(k,f)=>k.map(v=>v*f);

export function heyet(X){
  const{S,U,std,lampLit,night,mobile,DATA,PLT}=X;
  let seed=41;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},rr=(a,b)=>a+(b-a)*rnd();
  const show=(geo,mat,name,cast=true)=>{const m=new T.Mesh(geo,mat);m.castShadow=cast;m.receiveShadow=true;m.name=name;return m};

  /* ---------- plants go to the common garden ---------- */
  DATA.bu.forEach(([x,y,z],i)=>{if(mobile&&i%2)return;const s=rr(.62,1.12);PLT.push(['bush',x,y-.03,z,s,s*rr(.72,1.05)])});
  /* low palms: the crown of the same date palm stands just above the ground */
  DATA.lp.forEach(([x,y,z],i)=>{if(mobile&&i%3)return;const s=rr(.50,.72);PLT.push(['low',x,y-5.15*s,z,s,s])});
  DATA.he.forEach(([x,y,z,a])=>PLT.push(['hedge',x,y-.02,z,1,1,a]));

  /* ---------- tall feathery grass ---------- */
  {const blades=(n,far)=>{const s=new Shape();for(let i=0;i<n;i++){const a=rnd()*2*PI,r=Math.sqrt(rnd())*.20,h=rr(.62,1.12),out=rr(.16,.62),w=far?.034:.013,d=V(Math.cos(a),0,Math.sin(a)),sd=V(-d.z,0,d.x),plume=rnd()<.30;
      const at=t=>d.clone().multiplyScalar(r+out*Math.pow(t,1.9)).add(V(0,h*(t-.30*Math.pow(t,3)*out/.6),0)),k0=[.075,.10,.028],k1=plume?[.52,.40,.24]:[.24,.27,.095],N=3;
      let q=null;for(let j=0;j<=N;j++){const t=j/N,p=at(t),ww=w*(plume&&j==N-1?1.7:1-t*.82),L=p.clone().addScaledVector(sd,-ww),R=p.clone().addScaledVector(sd,ww),c=k0.map((v,m)=>v+(k1[m]-v)*Math.pow(t,1.3)),nn=d.clone().multiplyScalar(.45).add(V(0,.9,0)).normalize();
        if(q){const e=[nn,nn,nn,nn];s.quad(q[0],q[1],R,L,c,e)}q=[L,R]}}return s.out()};
   const mat=lampLit(std(0xffffff,.85,0,{vertexColors:true,side:T.DoubleSide}),'.2'),old=mat.onBeforeCompile;
   mat.onBeforeCompile=(s,r)=>{old.call(mat,s,r);s.uniforms.uT=U.uT;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     {vec2 at=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz;float h=max(position.y,0.);float w=sin(uT*1.15+at.x*.35+at.y*.22)*.6+sin(uT*2.6+at.x*1.3)*.25;transformed.xz+=vec2(.10,.06)*w*h*h;}`)};
   const L=DATA.gr.filter((_,i)=>!mobile||i%2==0),i=new T.InstancedMesh(blades(mobile?22:52,mobile),mat,L.length),m=new T.Matrix4(),q=new T.Quaternion(),up=V(0,1,0),c=new T.Color();
   L.forEach(([x,y,z],j)=>{const s=rr(.62,1.05);i.setMatrixAt(j,m.compose(V(x,y-.02,z),q.setFromAxisAngle(up,rnd()*6.28),V(s*1.15,s,s*1.15)));const t=rr(.80,1.12);i.setColorAt(j,c.setRGB(t*rr(.95,1.1),t,t*.95))});
   i.castShadow=!mobile;i.receiveShadow=true;i.frustumCulled=false;i.name='y-ot';S.add(i)}

  /* ---------- the arch ---------- */
  const mBr=lampLit(std(0xffffff,.36,.30,{vertexColors:true,envMapIntensity:.75}),'.25',.7),mGl=new T.MeshStandardMaterial({color:0x2a1a0c,emissive:0xffe2b8,emissiveIntensity:1.15,roughness:.6});night.push([mGl,1.15,1.25]);
  /* outline of a doorway with round shoulders, from one foot over the top to the other */
  const door=(w,h,r)=>{const o=[[-w,0]],n=mobile?6:10;o.push([-w,h-r]);for(let i=1;i<n;i++){const a=PI-i/n*PI/2;o.push([-w+r+Math.cos(a)*r,h-r+Math.sin(a)*r])}o.push([-w+r,h]);const m=o.length;for(let i=m-1;i>=0;i--)o.push([-o[i][0],o[i][1]]);return o};
  /* a band of thickness t along the outline between two depths */
  const band=(s,w,h,r,t,d0,d1,kOut,kIn,kFace)=>{const A=door(w,h,r),B=door(w-t,h-t,Math.max(.05,r-t)),n=A.length,nr=(P,i,s_)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],x=b[1]-a[1],y=-(b[0]-a[0]),l=Math.hypot(x,y)||1;return V(-x/l*s_,-y/l*s_,0)};
    for(let i=0;i<n-1;i++){const a=A[i],b=A[i+1],c=B[i],e=B[i+1];if(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6)continue;
      s.quad(V(a[0],a[1],d0),V(a[0],a[1],d1),V(b[0],b[1],d1),V(b[0],b[1],d0),kOut,[nr(A,i,1),nr(A,i,1),nr(A,i+1,1),nr(A,i+1,1)]);
      s.quad(V(c[0],c[1],d1),V(c[0],c[1],d0),V(e[0],e[1],d0),V(e[0],e[1],d1),kIn,[nr(B,i,-1),nr(B,i,-1),nr(B,i+1,-1),nr(B,i+1,-1)]);
      s.quad(V(a[0],a[1],d1),V(c[0],c[1],d1),V(e[0],e[1],d1),V(b[0],b[1],d1),kFace)}};
  const glow=new Shape(),arch=new Shape(),pan=new Shape(),bronze=rgb(0x8a6a4e),copper=rgb(0xb98253),champ=rgb(0xe6cfae),dark=rgb(0x4a3a2f);
  {const N=6,D0=-1.35,D1=2.95,st=(D1-D0)/N;for(let i=0;i<N;i++){const f=i/(N-1),w=3.12+.46*f,h=6.42+.80*f,d=D0+i*st;
     band(arch,w+(i==N-1?.10:0),h+(i==N-1?.08:0),1.25+.12*f,i==N-1?.44:.30,d,d+st-.022,dim(bronze,.72+.22*f),dim(copper,.72+.40*f),i==N-1?champ:dim(champ,.86));
     if(i<N-1)band(glow,w-.262,h-.262,1.1+.12*f,.03,d+st-.024,d+st+.002,[1,1,1],[1,1,1],[1,1,1])}
   /* the inner doorway */
   band(arch,2.16,4.75,.62,.34,-1.0,.72,dark,dim(bronze,.75),dim(bronze,.95));
   arch.box(-1.82,3.05,-.55,1.82,4.41,.20,[.012,.011,.010]);
   for(const x of[-1.82,-1.22,-.035,1.14,1.75])arch.box(x,0,-.10,x+.07,x==-.035?2.42:3.05,0,[.012,.011,.010]);arch.box(-1.22,2.42,-.10,1.21,2.49,.01,[.012,.011,.010]);arch.box(-1.82,0,-.10,1.82,.05,0,[.02,.018,.016]);arch.box(-1.82,2.98,-.12,1.82,3.05,.02,[.012,.011,.010]);
   for(const x of[-.15,.105])arch.box(x,.75,0,x+.045,1.85,.05,rgb(0xc9a56a));
   /* floor between the feet, a shallow step */
   /* pale timber cladding between the doorway and the arch */
   for(let x=-2.86;x<2.84;x+=.715){const X1=Math.min(2.86,x+.707),e_=v=>5.13+Math.sqrt(1.54-Math.pow(Math.min(1.24,Math.max(0,Math.abs(v)-1.87)),2))-.12,n=7;for(let i=0;i<n;i++){const u=x+(X1-x)*i/n,w=x+(X1-x)*(i+1)/n,k=dim(rgb(0xe9cfaa),.94+.10*rnd()),y0=Math.min(Math.abs(u),Math.abs(w))>1.80?0:3.05;pan.quad(V(u,y0,-.145),V(w,y0,-.145),V(w,e_(w),-.145),V(u,e_(u),-.145),k)}}
   arch.box(-2.86,3.05,-.26,2.86,5.9,-.23,rgb(0x4a3626));
   /* cacti between the two arches */
   const cact=(cx,cz,R_,H)=>{const n=mobile?16:28,L=H>1?[[0,.92],[.3,1],[.6,.98],[.82,.90],[.90,.76],[.955,.54],[.99,.25],[1,.02]]:[[0,.55],[.15,.86],[.38,1],[.62,.95],[.82,.72],[.94,.42],[1,.04]],P=(i,j)=>{const a=i/n*2*PI,r=R_*L[j][1]*(i%2?.84:1.06);return V(cx+Math.cos(a)*r,H*L[j][0],cz+Math.sin(a)*r)},
      N=(i,j)=>{const a=i/n*2*PI,k=L[Math.max(0,j-1)],l=L[Math.min(L.length-1,j+1)];return V(Math.cos(a),R_*(k[1]-l[1])/(H*(l[0]-k[0])),Math.sin(a)).normalize()};
     for(let i=0;i<n;i++)for(let j=0;j<L.length-1;j++)arch.quad(P(i+1,j),P(i,j),P(i,j+1),P(i+1,j+1),i%2?[.075,.105,.045]:[.105,.145,.062],[N(i+1,j),N(i,j),N(i,j+1),N(i+1,j+1)])};
   cact(2.72,1.55,.15,2.05);cact(2.62,2.15,.27,.50);cact(2.86,2.55,.17,.32);cact(-2.72,1.45,.15,1.75);cact(-2.60,1.95,.13,1.05);cact(-2.68,2.45,.26,.48);
  }
  const gPan=pan.out(),mPan=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,emissive:0xffffff,emissiveIntensity:.34});night.push([mPan,.34,.42]);mPan.onBeforeCompile=s=>{s.vertexShader='varying vec3 vL;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;');s.fragmentShader='varying vec3 vL;float hp(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}float np(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hp(i),hp(i+vec2(1,0)),f.x),mix(hp(i+vec2(0,1)),hp(i+vec2(1,1)),f.x),f.y);}\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float b=floor((vL.x+2.86)/.715);vec2 q=vec2(vL.x*26.+b*9.,vL.y*1.1+b*3.);float g=np(q)*.5+np(q*vec2(2.7,2.2))*.3+np(vec2(vL.x*7.+3.*np(vec2(vL.x,vL.y)*1.4),vL.y*.6+b))*.4;diffuseColor.rgb*=vec3(.74,.70,.66)+.46*g;float d=max(0.,vL.y-3.);vec2 c=vec2(vL.x,vL.y)/.085;float o=length(fract(c)-.5),fw=fwidth(c.x);diffuseColor.rgb*=1.-.55*smoothstep(.24+fw,.20,o)*smoothstep(4.9,5.4,vL.y)*step(fw,.6);}').replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=diffuseColor.rgb*(.55+.9*smoothstep(3.,6.,vL.y))*vec3(1.,.90,.74);')};const gArch=arch.out(),gGlow=glow.out(),txt=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
  /* the lobby behind the glass, seen in depth: travertine and marble walls, two lifts, lamps like clouds, sofa, desk */
  const mHall=new T.MeshStandardMaterial({color:0x050505,emissive:0xffffff,emissiveIntensity:.62,roughness:.04,metalness:0,envMapIntensity:1.5});night.push([mHall,.62,.58]);
  mHall.onBeforeCompile=s=>{s.vertexShader='varying vec3 vL,vE;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;vE=(vec4(cameraPosition-modelMatrix[3].xyz,0.)*modelMatrix).xyz;');
    s.fragmentShader=`varying vec3 vL,vE;
    float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}
    float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
    float ell(vec3 o,vec3 d,vec3 c,vec3 r){o=(o-c)/r;d/=r;float a=dot(d,d),b=dot(o,d),q=b*b-a*(dot(o,o)-1.);return q<0.?1e3:(-b-sqrt(q))/a;}
    /* upright rounded block with a flat top */
    float cyl(vec3 o,vec3 d,vec2 c,vec2 r,float H){vec2 p=(o.xz-c)/r,q=d.xz/r;float a=dot(q,q)+1e-6,b=dot(p,q),k=b*b-a*(dot(p,p)-1.);if(k<0.)return 1e3;float t=(-b-sqrt(k))/a;if(t>0.&&o.y+d.y*t<H)return t;if(d.y<0.){t=(H-o.y)/d.y;p+=q*t;if(t>0.&&dot(p,p)<1.)return t;}return 1e3;}
    /* z runs into the room */
    vec3 walls(vec3 o,vec3 d,out float t,out float fl){const vec3 lo=vec3(-4.2,0.,0.),hi=vec3(4.2,3.35,11.);vec3 q=mix(lo,hi,step(0.,d)),e=(q-o)/(abs(d)+1e-5)*sign(d+1e-6);e.z=d.z>0.?e.z:1e3;t=min(e.x,min(e.y,e.z));vec3 h=o+d*t;fl=0.;float up=smoothstep(3.35,1.2,h.y);vec3 c;
      if(t==e.y){if(d.y<0.){fl=1.;float m=nn(h.xz*vec2(.8,1.7))*.6+nn(h.xz*5.)*.25;c=vec3(.66,.57,.46)*(.82+.25*m);}else{vec2 k=(h.xz-vec2(0.,5.))/vec2(3.,3.3);float r=length(k);c=r<1.?vec3(.95,.80,.60)*(.75+.35*r):vec3(.045,.033,.026);}}
      else if(t==e.z){float dx=min(abs(h.x+1.05),abs(h.x-1.05));c=vec3(.36,.175,.075)*(.55+.75*(1.-up));if(dx<.62&&h.y<2.35)c=vec3(.50,.28,.125)*(.75+.35*h.y/2.35)*(1.-.6*smoothstep(.02,.0,dx));if(dx>.62&&dx<.67&&h.y<2.40)c*=.35;}
      else if(h.x<0.){float rb=abs(fract(h.z/.16)-.5);c=vec3(.78,.60,.39)*(.62+.55*smoothstep(.5,.12,rb))*(.85+.25*nn(vec2(h.z*3.,h.y*6.)));c*=.75+.75*(1.-up);}
      else{c=h.z>7.4?vec3(.30,.125,.065)*(1.-.45*smoothstep(.44,.5,max(abs(fract(h.z/.2)-.5),abs(fract(h.y/.1)-.5)))):vec3(.80,.71,.59)*(.86+.2*nn(h.zy*vec2(.7,1.2)));c*=.80+.55*(1.-up);}
      return c*(1.12-.035*h.z);}
    vec3 things(vec3 o,vec3 d,float t,vec3 c){float e;
      e=ell(o,d,vec3(-.95,2.72,4.0),vec3(1.55,.21,1.0));if(e<t){t=e;c=vec3(1.75,1.55,1.24)*(.80+.20*clamp((2.80-(o+d*e).y)*4.,0.,1.));}
      e=ell(o,d,vec3(1.45,2.86,6.2),vec3(1.5,.20,1.0));if(e<t){t=e;c=vec3(1.65,1.46,1.17);}
      e=cyl(o,d,vec2(-2.6,6.2),vec2(.80,2.4),.74);if(e<t){t=e;vec3 h=o+d*e;c=vec3(.27,.092,.052)*(.50+.95*h.y+.4*step(.735,h.y))*(1.-.5*smoothstep(.46,.5,abs(fract(h.z/.95)-.5)));}
      e=cyl(o,d,vec2(2.6,5.0),vec2(.75,1.9),1.06);if(e<t){t=e;vec3 h=o+d*e;c=vec3(.74,.58,.38)*(.58+.42*h.y+.35*step(1.055,h.y))*(.85+.3*nn(h.zy*vec2(3.,9.)));}
      e=cyl(o,d,vec2(-2.35,3.1),vec2(.46,.46),.80);if(e<t){t=e;c=vec3(.42,.29,.14)*(.5+.7*(o+d*e).y);}
      for(int i=0;i<6;i++){float a=float(i)*1.05;vec3 k=vec3(-2.35+.34*cos(a),1.55+.16*sin(a*2.3),3.1+.34*sin(a));e=ell(o,d,k,vec3(.10+.10*abs(sin(a)),.72,.10+.10*abs(cos(a))));if(e<t){t=e;c=vec3(.050,.085,.032)*(.5+.6*(o+d*e).y);}}
      return c;}
    vec3 lobby(){vec3 o=vec3(vL.x,vL.y,0.),d=normalize(vL-vE);d.z=max(-d.z,.02);float t,f,t2,f2;vec3 w=walls(o,d,t,f),c=things(o,d,t,w);if(f>.5&&c==w){vec3 h=o+d*t+vec3(0.,.002,0.),b=vec3(d.x,-d.y,d.z);vec3 g=walls(h,b,t2,f2);g=things(h,b,t2,g);c=c*.80+g*(.10+.45*pow(1.-b.y,4.));}return c;}
    `+s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=lobby();')};
  const sign=n=>{const m=new T.MeshStandardMaterial({color:0x070605,emissive:0xffffff,emissiveIntensity:1.2,roughness:.4,emissiveMap:txt(512,190,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#ffd993';g.font='300 92px Jost, "Helvetica Neue", Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Harbor .'+n,w/2,h/2+4)})});night.push([m,1.25,1.35]);return m};
  /* building number, wall line, the way out, middle of the opening */
  for(const[n,x,s,z]of[[1,74.9,1,15.1],[2,-12.7,-1,15.1],[3,-49.3,1,15.1]]){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=s>0?PI/2:-PI/2;
    g.add(show(gPan,mPan,'arch-p',false),show(gArch,mBr,'arch'),show(gGlow,mGl,'arch-l',false));
    const h=show(new T.PlaneGeometry(3.64,3.0).translate(0,1.5,-.14),mHall,'arch-h',false),q=show(new T.PlaneGeometry(3.1,1.15).translate(0,3.73,.215),sign(n),'arch-s',false);g.add(h,q);S.add(g);ARC.push(g);
    for(const e of[-1,1])for(let i=0;i<9;i++)PLT.push(['hedge2',x+s*1.70,.05,z+e*(5.35+i*1.24),1,1,PI/2])}
  {const s=new Shape(),wh=rgb(0xe6e1d8),gr=[.016,.034,.010];for(const[x,q,z]of[[74.9,1,15.1],[-12.7,-1,15.1],[-49.3,1,15.1]])for(const e of[-1,1]){const B=(a,b,y0,y1,c,d,k)=>s.box(Math.min(x+q*a,x+q*b),y0,Math.min(z+e*c,z+e*d),Math.max(x+q*a,x+q*b),y1,Math.max(z+e*c,z+e*d),k);
     B(2.24,2.40,-.04,.36,4.70,16.1,wh);B(1.36,2.04,0,1.86,4.86,15.8,gr);if(e>0)B(-1.4,3.0,-.05,.02,-3.3,3.3,rgb(0xa39583));
     let P0=null;for(let i=0;i<=6;i++){const a=i/6*PI/2,X=t=>x+q*(1.55+Math.cos(a)*t),Z=t=>z+e*(4.70-Math.sin(a)*t*.62),P=[V(X(.85),-.04,Z(.85)),V(X(.85),.36,Z(.85)),V(X(.69),.36,Z(.69)),V(X(.69),-.04,Z(.69))];if(P0)for(let j=0;j<3;j++){const f=q*e>0;f?s.quad(P0[j],P[j],P[j+1],P0[j+1],wh):s.quad(P[j],P0[j],P0[j+1],P[j+1],wh)}P0=P}}
   const m=show(s.out(),lampLit(std(0xffffff,.8,0,{vertexColors:true,side:T.DoubleSide}),'.25'),'c-bort');S.add(m)}

  /* ---------- flowering shrubs, as in the picture from above: white, pink and lilac, yellow round the small circle ---------- */
  {const s=new Shape(),n=mobile?20:48;for(let i=0;i<n;i++){const a=rnd()*2*PI,u=rr(.18,1),c=Math.sqrt(1-u*u),d=V(Math.cos(a)*c,u,Math.sin(a)*c),p=V(d.x*.66,.16+d.y*.70,d.z*.66),t=V().crossVectors(d,V(.3,1,.2)).normalize(),b=V().crossVectors(d,t),w=(mobile?.078:.064)*rr(.7,1.3),k=rr(.8,1.1),F=o=>p.clone().addScaledVector(t,Math.cos(o*1.2566)*w).addScaledVector(b,Math.sin(o*1.2566)*w);
     for(const o of[1,2,3])s.tri(F(0),F(o),F(o+1),[k,k,k],d,d,d)}
   const L=DATA.bu.filter(([x,y,z],i)=>!(mobile&&i%2)&&Math.sin(x*.19+1.1*Math.sin(z*.13))+Math.sin(z*.21+x*.05)>-.35),i=new T.InstancedMesh(s.out(),lampLit(std(0xffffff,.8,0,{vertexColors:true,side:T.DoubleSide}),'.2'),L.length),m=new T.Matrix4(),q=new T.Quaternion(),up=V(0,1,0),c=new T.Color(),KK=[[.86,.82,.76],[.78,.34,.50],[.80,.74,.72],[.50,.33,.66],[.84,.56,.62]];
   L.forEach(([x,y,z],j)=>{const g=Math.abs(Math.floor(x/7)*3+Math.floor(z/6)*5)%5,k=rnd()<.72?KK[g]:KK[(g+1)%5],w=rr(.8,1.1);i.setMatrixAt(j,m.compose(V(x,y,z),q.setFromAxisAngle(up,rnd()*6.28),V(w,w*.95,w)));i.setColorAt(j,c.setRGB(...k))});
   i.receiveShadow=true;i.frustumCulled=false;i.name='gul';S.add(i)}

  /* ---------- pool bars: white roof with round corners over a timber back and a counter ---------- */
  const mBar=lampLit(std(0xffffff,.72,0,{vertexColors:true}),'.25');
  {const bar=(cx,cz,w,d,face)=>{const s=new Shape(),wh=rgb(0xe9e4da),wd=rgb(0x9a7350),dk=rgb(0x2b241f);
     const rr_=(hw,hd,r,n=7)=>{const o=[];for(const[a,b,k]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(k+i/n)*PI/2;o.push([a*(hw-r)+Math.cos(t)*r,b*(hd-r)+Math.sin(t)*r])}return o};
     const slab=(P,y0,y1,k)=>{const n=P.length,c0=V(0,y1,0),c1=V(0,y0,0);for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];s.quad(V(b[0],y0,b[1]),V(a[0],y0,a[1]),V(a[0],y1,a[1]),V(b[0],y1,b[1]),k);s.tri(c0,V(b[0],y1,b[1]),V(a[0],y1,a[1]),k);s.tri(c1,V(a[0],y0,a[1]),V(b[0],y0,b[1]),dim(wd,.8))}};
     slab(rr_(w/2+.55,d/2+.75,1.1),2.95,3.32,wh);
     s.box(-w/2,0,-d/2,w/2,2.95,-d/2+.18,wh);/* back wall */
     for(const e of[-1,1]){const x=e*(w/2-.02);s.box(Math.min(x,x-e*.16),0,-d/2,Math.max(x,x-e*.16),2.95,d/2-.7,wd);for(let i=0;i<14;i++){const z=-d/2+.12+i*(d-.9)/13;s.box(x-(e>0?0:.07),0,z,x+(e>0?.07:0),2.95,z+.09,dim(wd,.85+.3*rnd()))}}
     s.box(-w/2+.2,0,-d/2+.2,w/2-.2,2.2,-d/2+.55,dk);for(let k=0;k<3;k++)s.box(-w/2+.4,1.15+k*.42,-d/2+.55,w/2-.4,1.18+k*.42,-d/2+.80,wd);
     for(let k=0;k<3;k++)for(let i=0;i<(w-1)/.16;i++)if(rnd()<.8)s.box(-w/2+.5+i*.16,1.18+k*.42,-d/2+.60,-w/2+.56+i*.16,1.18+k*.42+rr(.16,.30),-d/2+.66,[rr(.05,.5),rr(.08,.35),rr(.04,.2)]);
     s.box(-w/2+.25,0,d/2-.95,w/2-.25,1.02,d/2-.55,wd);s.box(-w/2+.15,1.02,d/2-1.05,w/2-.15,1.08,d/2-.35,wh);
     for(let x=-w/2+.8;x<w/2-.5;x+=.95){s.box(x-.02,0,d/2+.05,x+.02,.74,d/2+.09,dk);s.box(x-.17,.74,d/2-.10,x+.17,.79,d/2+.24,wd);s.box(x-.13,0,d/2-.06,x+.13,.02,d/2+.20,dk)}
     const m=show(s.out(),mBar,'h-bar');m.position.set(cx,.0,cz);m.rotation.y=face;S.add(m);
     const l=show(new T.PlaneGeometry(w-.6,1.6).translate(0,1.9,-d/2+.57),mGl,'h-barl',false);l.scale.y=.02;l.position.set(cx,2.78,cz);l.rotation.y=face;S.add(l)};
   for(const[x0,z0,x1,z1,f]of DATA.bars)bar((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,f)}

  /* ---------- balconies: pots, chairs, a table ---------- */
  {const pot=new Shape(),wh=rgb(0xd8d2c6);{const n=8;for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,P=(t,r,y)=>V(Math.cos(t)*r,y,Math.sin(t)*r);pot.quad(P(b,.13,0),P(a,.13,0),P(a,.19,.36),P(b,.19,.36),wh);pot.tri(V(0,.33,0),P(b,.18,.33),P(a,.18,.33),[.05,.035,.02])}}
   const leaf=(s,n,h,o,w,k)=>{for(let i=0;i<n;i++){const a=i*2.4+rr(-.3,.3),d=V(Math.cos(a),0,Math.sin(a)),sd=V(-d.z,0,d.x),H=h*rr(.7,1.1),O=o*rr(.6,1.15),t0=rr(.75,1.1);let q=null;for(let j=0;j<=4;j++){const t=j/4,p=d.clone().multiplyScalar(O*Math.pow(t,1.5)).add(V(0,.33+H*(t-.38*t*t*t),0)),ww=w*Math.sin(PI*Math.min(1,t*.86+.12)),L=p.clone().addScaledVector(sd,-ww),R=p.clone().addScaledVector(sd,ww),nn=d.clone().multiplyScalar(-.3).add(V(0,1,0)).normalize();if(q)s.quad(q[0],q[1],R,L,k.map(v=>v*(.45+.7*t)*t0),[nn,nn,nn,nn]);q=[L,R]}}};
   const p1=new Shape();p1.p=[...pot.p];p1.n=[...pot.n];p1.c=[...pot.c];leaf(p1,mobile?11:18,1.05,.62,.055,[.085,.17,.045]);
   const p2=new Shape();p2.p=[...pot.p];p2.n=[...pot.n];p2.c=[...pot.c];leaf(p2,mobile?12:22,.62,.44,.075,[.11,.20,.05]);
   const ch=new Shape(),fr=rgb(0x3a322c),cu=rgb(0xc9bfae);for(const x of[-.26,.23])for(const z of[-.26,.23])ch.box(x,0,z,x+.03,.40,z+.03,fr);ch.box(-.28,.38,-.28,.28,.47,.28,cu);ch.box(-.28,.47,-.30,.28,.86,-.22,cu);for(const x of[-.30,.26])ch.box(x,.40,-.28,x+.04,.62,.26,fr);
   const tb=new Shape();tb.box(-.02,0,-.02,.02,.46,.02,fr);tb.box(-.24,.46,-.24,.24,.49,.24,fr);tb.box(-.16,0,-.16,.16,.02,.16,fr);
   const L={a:[],b:[],c:[],t:[]},ev=x=>x>31?1:x>-31?2:3,m=new T.Matrix4(),q=new T.Quaternion(),up=V(0,1,0);
   DATA.ba.forEach(([x,y,z,nx,nz,l],i)=>{const tx=nz?1:0,tz=nx?1:0,at=(u,d)=>V(x+tx*u-nx*d,y,z+tz*u-nz*d),put=(k,u,d,a,s)=>L[k].push([at(u,d),a,s,ev(x)]),e=rnd()<.5?-1:1;
     if(rnd()<.66)put(rnd()<.55?'a':'b',e*(l/2-.42),.42,rnd()*6,rr(.85,1.2));if(l>3.4&&rnd()<.45)put('b',-e*(l/2-.45),.42,rnd()*6,rr(.8,1.1));
     if(l>2.4&&rnd()<.50){const f=Math.atan2(nx,nz),o=-e*rr(.1,.4);put('c',o-.62,.78,f+.35,1);put('c',o+.62,.78,f-.35,1);put('t',o,.70,f,1)}});
   const mP=lampLit(std(0xffffff,.78,0,{vertexColors:true,side:T.DoubleSide}),'.05');
   for(const[k,g]of[['a',p1],['b',p2],['c',ch],['t',tb]]){const G=g.out();for(const b of[1,2,3]){const l=L[k].filter(q=>q[3]==b);if(!l.length)continue;const o=new T.InstancedMesh(G,mP,l.length);o.userData.b=b;l.forEach(([p,a,s],i)=>o.setMatrixAt(i,m.compose(p,q.setFromAxisAngle(up,a),V(s,s,s))));o.castShadow=false;o.receiveShadow=true;o.frustumCulled=false;o.name='eyv-'+k;S.add(o);BAL.push(o)}}}
  function lod(cam){const p=cam.position,n=Math.hypot(p.x,Math.max(0,p.y-30),p.z)<(mobile?150:260);for(const o of BAL)o.visible=n&&!X.cut()&&X.on(o.userData.b);ARC.forEach((g,i)=>g.visible=X.cut()!=i+1&&X.on(i+1))}
  return{lod}
}
const BAL=[],ARC=[];
