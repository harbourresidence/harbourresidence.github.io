// Boats: a motor yacht, a small open boat and a sailing boat, with the foam they leave. Bow looks to -z, waterline at y = 0, sizes in metres.
import * as T from './three.module.js';
import{Forma,K,formaMat}from'./forma.js?v=2712';
const W=[.93,.935,.93],w1=[...W,K.OWN],dk=[.02,.02,.02,K.GLASS],lit=[.02,.02,.02,K.WINDOW],tk=[1,1,1,K.TEAK],cr=[1,1,1,K.CHROME],cush=[.90,.885,.85,K.MATT],navy=[.10,.14,.21,K.OWN];
const mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
/* hull: B half width, L length, h side height at the stern, hb at the bow */
function hull(F,{L,B,h,hb,rake,kel,n,full=2.1,col=w1,band,deck=tk,low=.22,stern=.86}){const st=[],Z=t=>L/2-t*L;const bd=t=>B*(t<.45?mix(stern,1,Math.sin(t/.45*Math.PI/2)):Math.max(.012,1-((t-.45)/.55)**full)),sh=t=>mix(h,hb,t**2.2),bw=t=>bd(t)*(1-.55*ss(.45,1,t))*.94;
 const pt=(t,k)=>{const b=bd(t),w=bw(t),H=sh(t),R=rake*ss(.55,1,t),zz=y=>Z(t)-R*(y/H-1);return[[0,-kel*(1-.75*ss(.6,1,t))],[w*.72,-kel*.45*(1-.6*ss(.6,1,t))],[w,.05],[mix(w,b,.42),H*.34],[mix(w,b,.78),H*.66],[b,H*.93],[b*1.012,H]].map(([x,y])=>[x*k,y,zz(Math.max(-.3*H,y))])};
 for(const s of[-1,1]){const R=[];for(let i=0;i<=n;i++)R.push(pt(i/n*.999,s));F.loft(R,(i,j)=>j<2?[.10,.11,.13,K.OWN]:col,{flip:s<0});if(band){const Q=[];for(let i=0;i<=n;i++){const t=mix(band[0],band[1],i/n),p=pt(t,s),q=ss(0,.12,i/n)*ss(1,.75,i/n),y0=band[2],y1=band[3];const at=y=>{const H=sh(t),v=y;let a=p[4],b=p[5];const k=(v*H-a[1])/(b[1]-a[1]);return[mix(a[0],b[0],k)+s*.025,v*H,mix(a[2],b[2],k)]};Q.push([at(mix((y0+y1)/2,y0,q)),at(mix((y0+y1)/2,y1,q))])}F.loft(Q,lit,{flip:s<0})}}
 const a=pt(0,1),b=pt(0,-1);F.fan([...b.slice().reverse(),...a],[0,0,1],col);
 const D=[],E=[];for(let i=0;i<=n;i++){const t=i/n*.985,p=pt(t,1)[6],y=p[1]-low;D.push([[-p[0]*.965,y,p[2]],[0,y+.02,p[2]],[p[0]*.965,y,p[2]]]);}
 F.loft(D,deck,{flip:true});for(const s of[-1,1]){F.loft(D.map((r,i)=>{const e=r[s<0?0:2];return[e,[e[0],e[1]+low,e[2]],[e[0]+s*.09*(1-i/n*.8),e[1]+low+.02,e[2]]]}),col,{flip:s>0})}
 return{bd,sh,Z,pt}}
/* a deck house: rounded outline drawn up through rings [height, width, front, back, colour of the band below] */
function house(F,o,rings,n=26){const mk=([y,w,f,b])=>{const r=[];for(let i=0;i<=n;i++){const a=i/n*2*Math.PI,c=Math.cos(a),s=Math.sin(a),e=c>0?.62:.32,x=Math.sign(s)*Math.abs(s)**.42*w,z=c>0?-(Math.abs(c)**e)*f:Math.abs(c)**e*b;r.push([x,y,o+z])}return r};
 for(let i=1;i<rings.length;i++)F.loft([mk(rings[i-1]),mk(rings[i])],rings[i][4],{ring:true});const l=rings[rings.length-1];F.fan(mk(l),[0,1,0],l[5]||w1)}
const rail=(F,P,h,every)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];F.rod([a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.022,cr,4);F.rod([a[0],a[1]+h*.5,a[2]],[b[0],b[1]+h*.5,b[2]],.012,cr,3);if(i%every==0)F.rod(b,[b[0],b[1]+h,b[2]],.016,cr,3)}};
export function yaxta(q=2){const F=new Forma(),n=q>1?30:12,k=q>1?30:14,H=hull(F,{L:31,B:3.35,h:2.05,hb:3.45,rake:3.1,kel:1.3,n,full:2.25,band:[.22,.80,.70,.86],low:.55});
 house(F,1.6,[[1.45,2.75,9.2,6.6],[1.95,2.70,8.9,6.6,w1],[3.15,2.42,6.9,6.5,lit],[3.32,2.62,7.1,8.3,w1],[3.46,2.60,6.9,8.3,w1]],k);
 house(F,2.0,[[3.46,2.15,5.2,4.2],[3.75,2.12,5.0,4.2,w1],[4.85,1.86,3.3,4.1,lit],[5.02,2.05,3.6,6.6,w1],[5.15,2.02,3.5,6.6,w1]],k);
 house(F,2.6,[[5.15,1.5,2.4,1.2],[5.55,1.42,2.1,1.2,w1],[5.9,1.30,1.6,1.1,dk]],k);
 F.box(-1.2,3.46,7.6,1.2,3.85,8.7,cush);F.box(-1.7,1.5,11.4,1.7,1.95,12.6,cush);F.box(-1.1,2.42,-10.6,1.1,2.72,-8.4,cush);F.box(-.75,5.15,4.6,.75,5.5,6.4,cush);
 if(q>1){for(const s of[-1,1]){F.loft([[[s*1.95,5.1,3.1],[s*1.95,5.1,4.2]],[[s*1.45,6.5,3.6],[s*1.45,6.5,4.3]],[[s*.2,6.75,3.7],[s*.2,6.75,4.3]]],w1);F.geo(new T.SphereGeometry(.36,12,8).translate(s*.95,7.05,3.95),w1)}F.rod([0,6.7,4],[0,8.6,4.3],.05,w1,6);F.box(-.9,7.6,4.05,.9,7.72,4.3,w1);
  for(const s of[-1,1]){const P=[];for(let i=0;i<=16;i++){const p=H.pt(mix(.52,.985,i/16),s)[6];P.push([p[0]*.97,p[1],p[2]])}rail(F,P,.75,2)}}
 return F}
export function kater(q=2){const F=new Forma(),n=q>1?18:9;hull(F,{L:8.4,B:1.28,h:.85,hb:1.25,rake:1.15,kel:.5,n,full:2.3,low:.30});
 house(F,-.2,[[.6,.92,1.9,.5],[.98,.86,1.7,.5,w1],[1.42,.72,.9,.35,dk]],16);F.box(-.85,.6,1.6,.85,.98,2.25,cush);F.box(-.85,.98,2.1,.85,1.35,2.25,cush);F.box(-.38,.55,4.05,.38,1.15,4.5,[.12,.12,.13,K.OWN]);return F}
export function yelken(q=2,ac=1){const F=new Forma(),n=q>1?22:10;const H=hull(F,{L:13.2,B:1.95,h:1.08,hb:1.42,rake:1.5,kel:.55,n,full:2.0,low:.10,stern:.74,band:[.2,.8,.82,.90]});
 house(F,-.6,[[.95,1.12,3.5,1.7],[1.38,1.02,3.0,1.6,w1],[1.52,.92,2.7,1.5,dk],[1.58,.94,2.7,1.55,w1]],20);
 const my=17.2,mz=-1.1;F.rod([0,1,mz],[0,my,mz+.15],.085,[.80,.81,.82,K.OWN],7);F.rod([0,2.35,mz],[.55,2.45,4.6],.07,[.80,.81,.82,K.OWN],6);F.rod([0,my-.4,mz],[0,1.45,-6.9],.012,cr,3);F.rod([0,my,mz],[0,1.1,6.4],.012,cr,3);for(const s of[-1,1]){F.rod([0,my*.72,mz],[s*1.9,1.15,mz+.3],.012,cr,3);F.rod([-s*.0,my*.55,mz],[s*.85,my*.55,mz+.1],.03,cr,3)}
 const a=q>1?16:7,b=q>1?10:5,sail=(luff,leech,bel,c)=>{const R=[];for(let i=0;i<=a;i++){const v=i/a,A=luff(v),B_=leech(v),r=[];for(let j=0;j<=b;j++){const u=j/b,d=Math.sin(Math.PI*u**.72)*bel*(1-v*.75)*(.35+.65*Math.sin(Math.PI*Math.min(1,v+.35)));r.push([mix(A[0],B_[0],u)+d,mix(A[1],B_[1],u),mix(A[2],B_[2],u)])}R.push(r)}F.loft(R,[c,c*.985,c*.95,K.SAIL],{e:(i,j)=>[i/a,j/b,1,0]})};
 if(ac){sail(v=>[0,mix(2.55,my-.35,v),mz+.12+.13*v],v=>[mix(.55,.02,v)+.25*Math.sin(v*3),mix(2.65,my-.45,v),mix(4.5,mz+.5,v)+.75*Math.sin(Math.PI*v)*.8],.62,.95);
 sail(v=>[0,mix(1.6,my-1.4,v),mix(-6.75,mz-.35,v)],v=>[mix(1.05,.0,v)+.3*Math.sin(v*3),mix(1.9,my-1.5,v),mix(.9,mz-.2,v)-.1*Math.sin(Math.PI*v)],.75,.97)}else F.rod([0,2.5,mz+.2],[.5,2.62,4.4],.16,[.12,.17,.25,K.MATT],7);
 if(q>1)for(const s of[-1,1]){const P=[];for(let i=0;i<=18;i++){const p=H.pt(i/18*.97,s)[6];P.push([p[0]*.97,p[1],p[2]])}rail(F,P,.6,2)}
 return F}
const SEAM=`if(kd>7.5&&kd<8.5&&vS.z>.5){float r=vS.x*13.+.25*sin(vS.y*3.),l=abs(fract(r)-.5),w=fwidth(r);float k=smoothstep(.03+w,.01,abs(l-.5))*min(1.,.05/w);float b=smoothstep(.014,.004,abs(fract(vS.x*3.3+.4)-.5))*step(.35,vS.y);own*=1.-.16*k-.10*b;own*=.93+.10*fract(sin(floor(r+.5)*7.3)*913.);}`;
/* foam: two wings from the bow, a churned strip behind, breaking into lace and fading; bend = turn of the path (1/radius) */
const FOAM=`varying vec2 p;varying float vB;uniform float uT,uN;varying float vF;float h(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
uniform vec4 uB;uniform vec3 uC;
void main(){float L=uB.x,B=uB.y,V=uB.z,z=p.y,x=abs(p.x);/* z: metres behind the bow */vec2 q=vec2(p.x,z-uT*V);float a=n(q*.9)*.5+n(q*2.3)*.3+n(q*5.1)*.2,lace=1.-smoothstep(.0,.16,abs(n(q*1.15+7.)-.5)),lac2=1.-smoothstep(0.,.13,abs(n(q*2.6)-.5));
 float s=z-L,fade=exp(-max(s,0.)/(uB.w)),f=0.;
 float c=B*.55+.10*max(s,0.)*.55+.12*sqrt(max(s,0.));float st=smoothstep(c,c*.35,x)*step(0.,s)*smoothstep(0.,1.,s);f+=st*mix(.35+.9*a,lace*.75+.2*a,smoothstep(0.,uB.w*.55,s))*exp(-max(s,0.)/(uB.w*.8));
 float e=B*(.25+.80*smoothstep(0.,L*.45,z))+.24*max(0.,z-L*.12)*(.75);float wd=.18*B+.045*z,ed=x-e;float ar=smoothstep(wd,0.,abs(ed))*smoothstep(0.,L*.10,z);f+=ar*mix(.30+.95*a,lace*.8,smoothstep(L*.4,L*1.6,z))*exp(-z/(uB.w*.9))*1.1;
 float in_=smoothstep(e,e*.55,x)*step(B*.8,x+step(0.,s)*9.)*smoothstep(L*.15,L*.5,z);f+=in_*(lac2*.34+lace*.28)*fade*.8*smoothstep(.35,.75,a+.12);
 f*=smoothstep(0.,L*.06,z)*vF;f=clamp(f*1.15,0.,.94);if(f<.012)discard;gl_FragColor=vec4(uC*mix(.80,1.,a)*mix(1.,.16,uN),f);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
export function gemi(ctx){const{U,mobile}=ctx,mB=formaMat(ctx,{id:'gemi',env:1.05,vhead:'attribute vec4 aE;varying vec4 vS;\n',vertex:'vS=aE;',fhead:'varying vec4 vS;\n',frag:SEAM}),mP=formaMat(ctx,{id:'gemi0',env:1.05});const C={},G={yaxta,kater,yelken,direk:q=>yelken(q,0)},geo=(n,q)=>C[n+q]??=G[n](q).out();
 const LB={yaxta:[31,3.3,3.1],kater:[8.4,1.25,1.15],yelken:[13.2,1.7,1.5]};
 /* a boat on the move: path(t) gives [x,z]; heel leans it, bob lets it breathe on the swell */
 function hereket(n,{y=0,path,speed=1,heel=0,q=2,wake=1}){const g=new T.Group(),b=new T.Mesh(geo(n,q),n=='yelken'?mB:mP);b.castShadow=true;b.receiveShadow=true;g.add(b);g.name='gemi-'+n;const[L,B,k]=LB[n],len=L*(n=='yaxta'?7:n=='kater'?9:4.2),wg=new T.PlaneGeometry(1,1,mobile?6:10,mobile?26:48),P=wg.attributes.position;for(let i=0;i<P.count;i++){const v=.5-P.getY(i),z=v*(len),w=(B*2.2+z*.62);P.setXYZ(i,P.getX(i)*2*w*.5,0,z)}
  const u={uT:U.uT,uN:U.uN,uB:{value:new T.Vector4(L,B,2.2*speed,len*.26)},uC:{value:new T.Color(.93,.96,.97)},uK:{value:0},uF:{value:wake}},wm=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:'varying vec2 p;varying float vB,vF;uniform float uK,uF;void main(){p=position.xz;vF=uF;vec3 q=position;q.x+=uK*q.z*q.z*.5;q.z-='+(L/2-k-.25).toFixed(2)+';vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_Position.z-=.0004*gl_Position.w;}',fragmentShader:FOAM});
  const w=new T.Mesh(wg,wm);w.frustumCulled=false;w.renderOrder=3;w.position.y=.06;g.add(w);let t0=0;const at=[0,0];g.userData.step=t=>{const e=.6,a=path(t),b_=path(t+e),c=path(t-e),h=Math.atan2(-(b_[0]-c[0]),-(b_[1]-c[1])),h1=Math.atan2(-(b_[0]-a[0]),-(b_[1]-a[1])),h0=Math.atan2(-(a[0]-c[0]),-(a[1]-c[1])),ds=Math.hypot(b_[0]-c[0],b_[1]-c[1])/2||1;let d=h1-h0;d=Math.atan2(Math.sin(d),Math.cos(d));u.uK.value=d/ds;g.position.set(a[0],y,a[1]);g.rotation.y=h;b.position.y=.05*Math.sin(t*.9+a[0]);b.rotation.set(.010*Math.sin(t*.8+1),0,heel+.018*Math.sin(t*.63)+d*(n=='kater'?-3:-.8))};g.userData.step(0);return g}
 function dayan(n,L,q=1,y=0){const o=new T.InstancedMesh(geo(n,q),n=='yelken'?mB:mP,L.length),m=new T.Matrix4(),e=new T.Euler();L.forEach(([x,z,a,s=1],i)=>{m.compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(e.set(0,a,0)),new T.Vector3(s,s,s));o.setMatrixAt(i,m)});o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.name='gemi-'+n;return o}
 return{geo,hereket,dayan,mat:mB}}
