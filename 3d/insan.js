/* people and bicycles: a few models loaded once, posed on the graphics chip, repeated in other clothes; simple copies far away, none out of view */
import * as T from './three.module.js';
export const adamPx=()=>fetch('adam.dat?v=2712').then(r=>new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
export function adam({YOL,SC,shoreZ,mobile,lampLit,U,SU,sdT,BIAS,YX,ql,bin}){
const PI=Math.PI,H=new Uint32Array(bin,0,1)[0],M=JSON.parse(new TextDecoder().decode(new Uint8Array(bin,4,H))),B0=4+H,un=v=>({value:v});
let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[(rnd()*a.length)|0];
/* the poses: one row for each frame of each movement, three texels a bone */
const an=M.an,tx=(()=>{const n=an.nc*an.nf*an.nb,a=new Uint16Array(bin,B0+an.o,n*12),t=new T.DataTexture(a,an.nb*3,an.nc*an.nf,T.RGBAFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const SKIN=`attribute vec4 aB,aW,iP,iQ;uniform sampler2D aT;
mat4 bM(float b,int r){int x=int(b+.5)*3;vec4 a=texelFetch(aT,ivec2(x,r),0),c=texelFetch(aT,ivec2(x+1,r),0),d=texelFetch(aT,ivec2(x+2,r),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 pose(){float f=mod(iQ.x,${an.nf}.),q=floor(f);int o=int(iQ.z+.5)*${an.nf},r0=o+int(q);float k=f-q;mat4 m=(bM(aB.x,r0)*aW.x+bM(aB.y,r0)*aW.y
#ifdef FINE
+bM(aB.z,r0)*aW.z+bM(aB.w,r0)*aW.w
#endif
);
#ifdef FINE
int r1=o+int(mod(q+1.,${an.nf}.));m=m*(1.-k)+(bM(aB.x,r1)*aW.x+bM(aB.y,r1)*aW.y+bM(aB.z,r1)*aW.z+bM(aB.w,r1)*aW.w)*k;
#else
m/=aW.x+aW.y;
#endif
return m;}
vec3 put(vec3 p){p*=iQ.w;return vec3(iP.x+p.x*iP.w+p.z*iP.z,iQ.y+p.y,iP.y-p.x*iP.z+p.z*iP.w);}
vec3 trn(vec3 p){return vec3(p.x*iP.w+p.z*iP.z,p.y,-p.x*iP.z+p.z*iP.w);}
`;
/* nobody is shown very near: a person who would fill about half of the screen melts away, because at that size the face and the clothes are too simple */
const uK=un(1);const mk=fine=>{const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.82,metalness:0,envMapIntensity:.75,side:T.DoubleSide});if(fine)m.defines={...m.defines,FINE:1};m.onBeforeCompile=s=>{s.uniforms.aT=un(tx);s.uniforms.uK=uK;
  s.vertexShader='#define PEOPLE\n'+SKIN+'attribute float aO;attribute vec4 aC,iK;varying vec4 vB;attribute vec2 iL;uniform float uK;varying float vF;varying vec4 vK,vFc,vHr;vec3 rgb(float c){return vec3(floor(c/65536.),mod(floor(c/256.),256.),mod(c,256.))/255.;}\n'+s.vertexShader
   .replace('#include <beginnormal_vertex>','mat4 pM=pose();vec3 objectNormal=trn(normalize(mat3(pM)*normal));')
   .replace('#include <begin_vertex>',`vec3 transformed=put((pM*vec4(position*2.2,1.)).xyz);vF=smoothstep(.56,.70,uK/max(.5,distance(cameraPosition,vec3(iP.x,iQ.y+.9,iP.y))));{int s=int(aC.w*255.+.5);vec3 c=s==0?rgb(iK.x):s==1?rgb(iK.y):s==2?rgb(iK.z):s==3?rgb(iL.y):s==4?rgb(iK.w):s==6?rgb(iL.x):s>6?rgb(iK.x):vec3(1.);vK=vec4(pow(s>6?c:c*aC.rgb,vec3(2.2)),aO);vHr=vec4(pow(rgb(iK.w),vec3(2.2)),fract(iK.y*.00091+iL.y*.0017));vFc=s>6?vec4((aC.x-.5)*.2,aC.y*.36+1.48,aC.z*.32-.16,float(s-6)):vec4(position*2.2,s==4?-1.:0.);float h=fract(iK.y*.00037+iL.x*.00071+iL.y*.0013);vB=vec4(position*2.2+vec3(0.,h*3.,0.),s==1?(h>.80?3.:1.):s==2?2.:0.);vB.y-=vB.w>2.5?h*3.:0.;}`);
  s.fragmentShader=`varying vec4 vK,vB,vFc,vHr;varying float vF;
float cH(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float cN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cH(i),cH(i+vec2(1,0)),f.x),mix(cH(i+vec2(0,1)),cH(i+vec2(1,1)),f.x),f.y);}
/* the face, in metres on a head of usual size */
vec3 face(vec3 cl,vec3 p,float fp){float ax=abs(p.x),y=p.y,fx=max(fp*.6,.0004),fr=smoothstep(.015,.045,p.z),wo=step(1.5,vFc.w)*step(vFc.w,2.5),ma=step(vFc.w,1.5);vec3 H=vHr.rgb;
 float e2=dot(vec2((ax-.044)/.017,(y-1.633)/.014),vec2((ax-.044)/.017,(y-1.633)/.014)),n2=dot(p.xy-vec2(0.,1.634),p.xy-vec2(0.,1.634))/1.4e-4;
 cl*=mix(vec3(1.),vec3(1.06,.86,.82),fr*(.55*exp(-e2)+.40*exp(-n2))+.5*smoothstep(.070,.078,ax)*step(y,1.69));
 cl*=1.-fr*.26*exp(-pow((ax-.030)/.019,2.)-pow((y-1.6655)/.0095,2.));cl*=1.-fr*.14*exp(-pow((ax-.030)/.016,2.)-pow((y-1.650)/.006,2.));
 cl*=1.-fr*.20*exp(-pow((ax-.0125)/.004,2.)-pow((y-1.640)/.014,2.));
 {float t=(ax-.0325)/.0185,yb=1.6838+.0035*(1.-t*t)-.0012*t,w=mix(.0036,.0026,wo)*(1.-.35*t);float b=smoothstep(1.15,.75,abs(t))*smoothstep(w+fx,w*.35,abs(y-yb));cl=mix(cl,H*.9+cl*.06,.72*b*fr);}
 {float X=(ax-.0305)/.0146,h=mix(.0050,.0058,wo)*(1.-X*X),yy=y-1.6602-.0012*X,in_=step(abs(X),1.),m=smoothstep(fx*.7,-fx*.7,abs(yy)-max(h,0.))*in_*fr,q=length(vec2(ax-.0303,yy-.0004));
  vec3 ec=mix(vec3(.50,.46,.43),vec3(.060,.033,.019),smoothstep(.0060+fx*.4,.0050-fx*.4,q));ec=mix(ec,vec3(.006),smoothstep(.0028+fx*.4,.0020-fx*.4,q));ec*=mix(.42,1.,smoothstep(h,h-.0045,yy))*(1.-.35*X*X);ec+=.5*smoothstep(.0011+fx*.3,.0004,length(vec2(p.x-sign(p.x)*.0303-.0018,yy-.0022)));
  cl=mix(cl,ec,m*smoothstep(.012,.005,fx));float l=smoothstep(.0014+wo*.0006+fx*.7,0.,abs(yy-h))*smoothstep(1.12,.92,abs(X))*fr;cl*=1.-(.72+.12*wo)*l;cl*=1.-.24*fr*smoothstep(.0012+fx,0.,abs(yy+h))*smoothstep(1.1,.9,abs(X));cl*=1.-.20*fr*smoothstep(.0016+fx,0.,abs(yy-h-.0042))*smoothstep(1.1,.8,abs(X));}
 cl*=1.-.60*smoothstep(.07,.082,p.z)*exp(-pow((ax-.0072)/.0036,2.)-pow((y-1.6243)/.0020,2.));cl*=1.-.16*fr*exp(-pow(p.x/.013,2.)-pow((y-1.6205)/.0035,2.));
 float X=p.x/.0230,k=max(0.,1.-X*X),ym=1.6032+.0010*cos(X*5.),up=.0056*k*(.86+.14*smoothstep(0.,.30,abs(X))),lo=.0074*k,md=y-ym,lp=smoothstep(fx*.6+.0010,-fx*.4-.0006,max(md-up,-md-lo))*step(abs(X),1.)*fr;
 {/* a short beard on some of the men, a slight shade on the others */float jaw=smoothstep(1.622,1.612,y-smoothstep(.034,.066,ax)*.045)*smoothstep(1.535,1.552,y)*smoothstep(-.02,.012,p.z)*ma,g=.65+.6*cN(p.xy*vec2(900.,500.)+p.z*400.),st=step(.58,vHr.w)*.52;jaw*=1.-lp;jaw*=1.-.5*exp(-pow(ax/.010,2.)-pow((y-1.590)/.004,2.));cl=mix(cl,cl*vec3(.86,.88,.90),jaw*.6);cl=mix(cl,H*1.1+cl*.08,clamp(jaw*st*g,0.,1.));}
 cl=mix(cl,cl*mix(vec3(.84,.60,.56),vec3(.80,.40,.38),wo),lp*.9);cl*=1.+.22*lp*exp(-pow((md+.0040)/.0016,2.)-X*X*3.);
 cl*=1.-.62*fr*smoothstep(.0011+fx*.6,0.,abs(md))*smoothstep(1.12,.85,abs(X));cl*=1.-.17*fr*exp(-pow(p.x/.014,2.)-pow((y-1.5905)/.0032,2.));
 /* the hair begins softly */vec3 c0=wo>.5?vec3(.012,1.614,.098):vec3(0.,1.622,.092),r0=wo>.5?vec3(.066,.092,.072):vec3(.080,.078,.075);float e=length((p-c0)/r0)+.09*(cN(vec2(p.x*420.,y*60.))-.5);cl=mix(cl,H*.8,.85*smoothstep(.93,1.03,e)*smoothstep(1.646,1.668,y));
 return cl;}
/* strands that run from the crown */
vec3 hair(vec3 cl,vec3 p,float px){float a=atan(p.x,p.z+.03),f=1.-smoothstep(.0035,.011,px),n=cN(vec2(a*34.,p.y*9.)),q=cN(vec2(a*95.+n*2.,p.y*16.));cl*=mix(1.,mix(.45,1.75,n*.55+q*.45),f)*1.12;return cl;}
/* creases of worn cloth, in metres */
float crs(vec3 p,float k){vec2 q=vec2(p.x+p.z*.8,p.y);float a=cN((q+vec2(0.,q.x*.9))*vec2(15.,8.)),b=cN((q-vec2(0.,q.x*1.2))*vec2(11.,17.)),c=cN(q*vec2(46.,30.));a=1.-abs(a*2.-1.);b=1.-abs(b*2.-1.);return k*(.0044*a*a+.0032*b*b+.0004*c);}
`+s.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=vFc.w>.98?.52:vFc.w<-.98?.62:roughness;').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>

if(vB.w>.5){float px=length(fwidth(vB.xyz)),f=1.-smoothstep(.007,.030,px);if(f>0.){float h=crs(vB.xyz,f*(vB.w>1.5&&vB.w<2.5?.45:1.));vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);normal=normalize(abs(dt)*normal-g);}}`).replace('#include <color_fragment>','if(vF>0.&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<vF)discard;vec3 cl=vK.rgb;if(vB.w>2.5){float u=vB.y/.038,w=fwidth(u),s=mix(smoothstep(.5-w,.5+w,abs(fract(u)*2.-1.)),.5,smoothstep(.35,.9,w));cl=mix(cl,cl.r>.3?vec3(.035,.055,.11):vec3(.72,.70,.66),s*.92);}float fp=length(fwidth(vFc.xyz));if(vFc.w>.98)cl=face(cl,vFc.xyz,fp);else if(vFc.w<-.98)cl=hair(cl,vFc.xyz,fp);diffuseColor.rgb=cl*mix(.42,1.,vK.a);')};m.customProgramCacheKey=()=>'adam'+fine;return lampLit(m,'.10',.85)};
const mat=[mk(true),mk(false)];
/* the shade a person throws on the ground: the same body laid flat along the light. Its depth is worked out from the ground alone, so parts that overlap never darken twice */
const mSh=new T.ShaderMaterial({uniforms:{uK,aT:un(tx),sd:SU.sd,sm:SU.sm,uN:U.uN,sdT:un(sdT),uI:un(new T.Matrix4()),uP:un(new T.Matrix4()),vp:un(new T.Vector4())},vertexShader:SKIN+`uniform vec3 sd;uniform float uN,uK;varying vec4 vW;varying float vH,vF;void main(){vF=smoothstep(.56,.70,uK/max(.5,distance(cameraPosition,vec3(iP.x,iQ.y+.9,iP.y))));vec3 p=put((pose()*vec4(position*2.2,1.)).xyz);vec3 d=normalize(sd);d.y=max(d.y,.30);d=mix(d,vec3(.12,1.,.08),uN);float h=max(p.y-iQ.y,0.);p-=d*(h/d.y);p.y=iQ.y+.022;vH=h;vW=vec4(p,iQ.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`precision highp sampler2DShadow;uniform mat4 sm,uI,uP;uniform vec4 vp;uniform float uN;uniform sampler2DShadow sdT;varying vec4 vW;varying float vH,vF;void main(){/* from the pixel alone, so every part of the body gives the very same number */vec4 n=uI*vec4((gl_FragCoord.xy-vp.xy)/vp.zw*2.-1.,1.,1.);vec3 r=n.xyz/n.w-cameraPosition;r*=(vW.w+.022-cameraPosition.y)/r.y;vec4 c=uP*vec4(cameraPosition+r,1.);float d=c.z/c.w*.5+.5;gl_FragDepth=clamp(d-(abs(dFdx(d))+abs(dFdy(d)))*7.-2e-6,0.,1.);
 vec4 q=sm*vec4(vW.xyz+vec3(0.,.28,0.),1.);q.xyz/=q.w;float l=q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.?texture(sdT,vec3(q.xy,q.z+${BIAS.toFixed(6)})):1.;float k=mix(.42*l,.18,uN)*(1.-.25*smoothstep(0.,1.8,vH))*(1.-vF);gl_FragColor=vec4(vec3(1.)-k*vec3(1.06,1.,.88),1.);}`,
 blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,blendEquation:T.AddEquation,transparent:true,depthWrite:true,depthFunc:T.LessDepth,side:T.DoubleSide,toneMapped:false,fog:false});
/* meshes: five models, near and far, and the far one again as the shade */
const G=new T.Group();G.name='adam';const names=['kisi','qadin','ana','usaq','vel','kisi2','qadin2','it','vel2'],MAX=mobile?48:96,SET=names.map(n=>[0,1].map(l=>{const m=M.m[n+l],g=new T.InstancedBufferGeometry(),at=(A,o,k,nm)=>new T.BufferAttribute(new A(bin,B0+o,m.nv*4),4,nm);
 g.setAttribute('position',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int16Array(bin,B0+m.p,m.nv*4),4),3,0,true));const ib=new T.InterleavedBuffer(new Int8Array(bin,B0+m.n,m.nv*4),4);g.setAttribute('normal',new T.InterleavedBufferAttribute(ib,3,0,true));g.setAttribute('aO',new T.InterleavedBufferAttribute(ib,1,3,true));
 g.setAttribute('aC',at(Uint8Array,m.c,4,true));g.setAttribute('aB',at(Uint8Array,m.b,4,false));g.setAttribute('aW',at(Uint8Array,m.w,4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(bin,B0+m.i,m.ni),1));
 const I={};for(const[k,n_]of[['iP',4],['iQ',4],['iK',4],['iL',2]]){const a=I[k]=new T.InstancedBufferAttribute(new Float32Array(MAX*n_),n_);a.setUsage(T.DynamicDrawUsage);g.setAttribute(k,a)}g.instanceCount=0;const o=new T.Mesh(g,mat[l]);o.frustumCulled=false;o.receiveShadow=true;o.raycast=()=>{};o.name='adam-'+n+l;G.add(o);return{o,g,I,n:0}}));
const SH=SET.map(s=>{const f=s[1],g=new T.InstancedBufferGeometry();for(const k of['position','aB','aW'])g.setAttribute(k,f.g.getAttribute(k));g.setIndex(f.g.index);const I={};for(const k of['iP','iQ']){const a=I[k]=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4);a.setUsage(T.DynamicDrawUsage);g.setAttribute(k,a)}g.instanceCount=0;const o=new T.Mesh(g,mSh);o.frustumCulled=false;o.renderOrder=6;o.onBeforeRender=(r,s,c)=>{const u=mSh.uniforms;u.uP.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);u.uI.value.copy(u.uP.value).invert();r.getCurrentViewport(u.vp.value);mSh.uniformsNeedUpdate=true};o.raycast=()=>{};G.add(o);return{o,g,I,n:0}});
/* the soft dark spot right under a body, also where no sun falls */
const DB=(()=>{const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(2,2).rotateX(-PI/2);g.index=q.index;g.setAttribute('position',q.attributes.position);const a=new T.InstancedBufferAttribute(new Float32Array(MAX*8),4),b=new T.InstancedBufferAttribute(new Float32Array(MAX*8),4);for(const v of[a,b])v.setUsage(T.DynamicDrawUsage);g.setAttribute('iP',a);g.setAttribute('iR',b);g.instanceCount=0;
 const o=new T.Mesh(g,new T.ShaderMaterial({vertexShader:'attribute vec4 iP,iR;varying vec2 u;void main(){u=position.xz;vec2 p=u*iR.yz;p.y+=iR.w;gl_Position=projectionMatrix*viewMatrix*vec4(iP.x+p.x*iP.w+p.y*iP.z,iR.x+.016,iP.y-p.x*iP.z+p.y*iP.w,1.);}',fragmentShader:'varying vec2 u;void main(){float d=max(0.,1.-dot(u,u));gl_FragColor=vec4(vec3(1.-.40*d*d),1.);}',blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,blendEquation:T.AddEquation,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6,toneMapped:false,fog:false}));o.frustumCulled=false;o.renderOrder=5;o.raycast=()=>{};G.add(o);return{o,g,a,b,n:0}})();
const FT=[[.30,.42,0],[.27,.38,0],[.34,.82,.50],[.20,.28,0],[.20,.95,.05],[.30,.42,0],[.30,.42,0],[.52,.62,.12],[.20,.95,.05]];
/* the paths, in metres, with the turning added up along them */
const Zk=[138.4,151.6],kecY0=(x,z)=>{if(z<Zk[0]-.4||z>Zk[1]+.4)return .115;let k=0;for(const[a,b]of YOL.kec)if(x>a-1&&x<b+1){const d=Math.min(z-Zk[0],Zk[1]-z);k=Math.max(k,Math.min(1,Math.max(0,(d+.25)/.5)))}return .115-.103*k};
function path(p,cl,yy){const kecY=yy===undefined?kecY0:()=>yy;const P=p.map(q=>[q[0]*SC,q[1]*SC]),n=P.length,X=[],Z=[],Q_=[],st=.4,cum=[0];for(let i=1;i<n;i++)cum.push(cum[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=cum[n-1],N=Math.round(L/st),h=L/N;let j=0;for(let i=0;i<=N;i++){const s=Math.min(L-1e-6,i*h);while(cum[j+1]<s)j++;const f=(s-cum[j])/(cum[j+1]-cum[j]);X.push(P[j][0]+(P[j+1][0]-P[j][0])*f);Z.push(P[j][1]+(P[j+1][1]-P[j][1])*f);if(p[0].length>2)Q_.push(p[j][2]+(p[j+1][2]-p[j][2])*f)}
 const F=[],Y=[],g=i=>cl?((i%N)+N)%N:Math.max(0,Math.min(N,i));let pr=0;for(let i=0;i<=N;i++){let a=0,b=0;for(let k=1;k<=4;k++){a+=X[g(i+k)]-X[g(i-k)];b+=Z[g(i+k)]-Z[g(i-k)]}let q=Math.atan2(a,b);if(i){while(q-pr>PI)q-=2*PI;while(pr-q>PI)q+=2*PI}F.push(q);pr=q;Y.push(Q_.length?Q_[i]:kecY(X[i]/SC,Z[i]/SC))}
 return{X,Z,F,Y,N,h,L,cl,W:cl?Math.round((F[N]-F[0])/(2*PI))*2*PI:0}}
const o4=[0,0,0,0];function look(p,s){const lap=Math.floor(s/p.L);s-=lap*p.L;const u=s/p.h,i=Math.min(p.N-1,u|0),f=u-i;o4[0]=p.X[i]+(p.X[i+1]-p.X[i])*f;o4[1]=p.Z[i]+(p.Z[i+1]-p.Z[i])*f;o4[2]=p.F[i]+(p.F[i+1]-p.F[i])*f+lap*p.W;o4[3]=p.Y[i]+(p.Y[i+1]-p.Y[i])*f;return o4}
const SK=[0xd9a583,0xcf9873,0xe2b494,0xc08a66],HR=[0x1d1512,0x2a1c14,0x3a281c,0x15110f,0x4a3524,0x6d6660],
 TP=[0xefebe3,0x2f3e54,0xe9e2d4,0x93a9bd,0xd8cab0,0xefebe3,0x3a4450,0xb98a86,0xe4ddd0,0x6f8ca6,0xb5b09f,0x2a2e36,0xefebe3,0xa8463f],BT=[0x33435a,0x4a5f7a,0xb9a888,0x2b2d33,0xcfc4ae,0x5b6f88,0xe3dccd],DR=[0xefe8da,0x3d5470,0xcfa9a1,0xe9e2d6,0x2f3a4e,0xa9b3a0,0xb2493f],AC=[0x36485c,0xb39668,0x8f9b8c,0xd8cfbe,0x2c2f35,0x9a5a3c],SHO=[0xe8e6e1,0xe8e6e1,0x3a3632,0x9a7650,0xc9b698];
const man=(m,clip,x={})=>({m:names.indexOf(m),c:M.c[clip][0],st:M.c[clip][1],d:0,a:0,ph:rnd()*an.nf,sc:m=='usaq'?rr(.90,1.06):rr(.965,1.035),k:[pick(SK),m=='qadin'?pick(DR):pick(TP),m=='usaq'?pick(BT.slice(0,3)):pick(BT),pick(m=='kisi'||m=='vel'?HR:HR.slice(0,5))],l:[pick(AC),pick(SHO)],...x});
/* who walks together; d = metres to the right, a = metres ahead */
const KIND={aile:()=>[man('kisi','ata_yeri',{sc:1,d:-.24,a:0}),man('usaq','usaq_yeri',{sc:1,d:.24,a:0})],
 araba:()=>rnd()<.55?[man('ana','ana_yeri',{d:.42}),man('kisi','kisi_yeri',{d:-.34,a:.1})]:[man('ana','ana_yeri')],
 cut:()=>[man('kisi','kisi_yeri',{d:-.33}),man('qadin','qadin_yeri',{d:.33,a:.05})],
 iki:()=>[man('qadin','qadin_yeri',{d:-.31}),man('qadin','qadin_yeri',{d:.31,a:-.08})],
 dord:()=>[man('kisi','ata_yeri',{sc:1,d:-.24}),man('usaq','usaq_yeri',{sc:1,d:.24}),man('qadin','qadin_yeri',{d:.1,a:-1.5})]};
/* now and then somebody else of the same height takes the place: a shirt and shorts with a bag on the back, a straw hat, a dog */
const BSQ={kisi:'kisi2',qadin:'qadin2'},SW=(m,c)=>{const b=BSQ[m],q=c.slice(m.length);return b&&(q=='_yeri'||q=='_dur')&&rnd()<.48?[b,b+q]:[m,c]},LGT=[0xefebe3,0xd9ccb2,0xb9a888,0x4a5f7a];
const mn=(m,c,x)=>{const[a,b]=SW(m,c),q=man(a,b,x);if(a=='kisi2')q.k[2]=pick([0xc9bb9d,0xb9a888,0x3b4a60,0xd8d0c0]);if(a=='qadin2'){q.k[1]=pick([0xefebe3,0xefebe3,0x2f3e54,0xcfa9a1,0xb2493f]);q.k[2]=pick(LGT)}return q};
KIND.iki=()=>{const a=man('qadin','qadin_yeri',{d:-.31,sc:1.02}),b=man('qadin2','qadin2_yeri',{d:.34,a:-.1,sc:.975});a.k[1]=pick([0x3d5470,0xcfa9a1,0xa9b3a0,0xb2493f]);b.k[1]=pick([0xefebe3,0x2f3e54]);b.k[2]=pick(LGT);return rnd()<.5?[a,b]:[b,a]};for(const n of['araba','cut','dord']){const f=KIND[n];KIND[n]=()=>f().map(q=>{const m=names[q.m];if(!BSQ[m]||q.c==M.c.ata_yeri[0]||rnd()>.5)return q;const z=mn(m,m+(q.c==M.c[m+'_dur'][0]?'_dur':'_yeri'),{d:q.d,a:q.a});return z})}
KIND.bir=()=>{const m=rnd()<.5?'kisi':'qadin';return[mn(m,m+'_yeri')]};KIND.it=()=>{const q=man('it','it_yeri');q.k[1]=pick([0xe4ddd0,0x3d5470,0x93a9bd,0xb98a86]);return[q]};
const later=[],g_=(YOL.gez||[]).map(([p,c])=>path(p,c)),vp=YOL.velo?path(YOL.velo,1):null,GR=[],add=(p,dir,v,list)=>{const n=list.length,gap=p.L/n;list.forEach((k,i)=>GR.push({p,dir,v,s:(i+rr(-.28,.28))*gap+3,w:KIND[k](),i:GR.length}))};
const F=mobile?.62:1,cutTo=a=>a.slice(0,Math.max(1,Math.round(a.length*F)));
if(YOL.qrup)for(const q of YOL.qrup){const l=q.kim.map(k=>k);later.push(()=>add(path(q.p.map(([x,z,...h])=>[x/SC,z/SC,...h]),q.bagli?1:0,q.y),q.ist||1,q.v||1.02,cutTo(l)))}else{add(g_[0],1,1.02,cutTo(['aile','araba','cut','it','dord','iki','araba','bir','aile','cut','bir','araba','iki','dord','bir','cut','aile','bir','cut','araba','dord','iki']));
add(g_[2],-1,1.06,cutTo(['cut','aile','it','araba','iki','bir']));add(g_[1],-1,1.0,cutTo(['bir','cut','araba']));
for(let i=3;i<6;i++)add(g_[i],i%2?1:-1,1.05,cutTo(['bir','cut']));
add(g_[6],1,1.04,cutTo(['cut','aile','bir','iki','araba','bir','cut','dord','bir','cut']));add(g_[7],-1,1.0,cutTo(['it','iki','cut','araba','bir','aile','cut','bir','iki']))}
/* cyclists keep to the right of the path, all at one pace each way */
{const v=(x={})=>{const m=rnd()<.45?'vel2':'vel',q=man(m,m,{d:.50,sc:1,l:[pick(AC),pick(SHO)],...x});if(m=='vel2')q.k[1]=pick(TP);return q};KIND.vel=()=>[v()];KIND.vel2=()=>[v(),v({a:-rr(2.7,3.4),d:.56})];KIND.vel3=()=>[v(),v({a:-rr(2.6,3.1),d:.44}),v({a:-rr(5.6,6.6),d:.54})]}
if(vp&&!YOL.qrup){add(vp,1,3.9,cutTo(['vel2','vel','vel3','vel']));add(vp,-1,3.6,cutTo(['vel','vel3','vel','vel2']))}
/* along the wet sand, and the riders keep out of step */
if(shoreZ&&!YOL.qrup){const sp=[];for(let x=-150;x<=330;x+=6)sp.push([x,shoreZ(x)+2.2+.9*Math.sin(x*.05)]);const w=path(sp,0);w.Y.fill(-.86);add(w,1,.92,cutTo(['cut','it','bir','aile']));const w2=path(sp.map(([x,z])=>[x,z+2.4]),0);w2.Y.fill(-.86);add(w2,-1,.98,cutTo(['bir','iki','it']))}
/* on the benches nearest to us, and standing in talk by the entrances */
for(const f of later)f();const ST=[];for(const d of YOL.duranlar||[])ST.push({x:d.x,z:d.z,f:d.f,y:d.y,r:rr(5,7.5),q:man(d.kim,d.ne,{sc:1})});if(YOL.bench){const near=YOL.bench.map((b,i)=>[Math.hypot(b[0]+8,b[1]-10),b,i]).sort((a,b)=>a[0]-b[0]).slice(0,mobile?18:30).filter((q,i)=>i%3!=1);near.slice(0,mobile?7:14).forEach(([,b],i)=>{const two=i%3==0;for(let k=0;k<(two?2:1);k++){const m=(i+k)%2?'qadin':'kisi',o=two?(k?-.42:.42):(i%2?.3:-.35),fx=Math.sin(b[2]),fz=Math.cos(b[2]);ST.push({x:b[0]*SC+fz*o-fx*.03,z:b[1]*SC-fx*o-fz*.03,f:b[2],y:.10,r:rr(4.5,6.5),q:man(m,m+'_otur',{sc:1})})}})}
for(const[x,z,a]of YOL.dur||[])for(let k=0;k<2;k++){const m=k?'qadin':'kisi',s=k?1:-1;ST.push({x:x*SC+Math.sin(a)*.46*s,z:z*SC+Math.cos(a)*.46*s,f:a+(k?PI:0),y:.10,r:rr(4.6,7),q:man(m,m+'_dur')})}
/* two riders resting beside the path, bicycles between the knees; a few people who only look at the sea */
if(vp&&!YOL.qrup){const p=vp,put=(x,z,f,y,m,c,e={})=>ST.push({x,z,f,y,r:rr(5,7.5),q:Object.assign(man(m,c,{sc:1}),e)});const far=[];for(let i=0;i<p.N;i+=3){const x=p.X[i],z=p.Z[i];far.push([Math.hypot(x/SC-31,z/SC+62),i])}far.sort((a,b)=>a[0]-b[0]);{const i=far[0][1],f=p.F[i],nx=-Math.cos(f),nz=Math.sin(f),x=p.X[i],z=p.Z[i];const s=x*nx+z*nz>0?1:-1;for(const[k,m,a]of[[0,'vel','vel_dur'],[1,'vel2','vel2_dur']]){const u=k*2-1;put(x+nx*s*(2.1+.25*k)+Math.sin(f)*u*.62,z+nz*s*(2.1+.25*k)+Math.cos(f)*u*.62,f+u*-.38,.10,m,a)}}
if(shoreZ){const w=(x,d,f,m,c)=>put(x*SC,(shoreZ(x)+d)*SC,PI+f,-.865,m,c);w(52,1.0,.22,'kisi','kisi_dur');w(52.8,1.15,-.10,'qadin2','qadin2_dur');w(-6,1.6,-.25,'kisi2','kisi2_dur');w(-7,1.4,.35,'usaq','usaq_dur');w(96,.9,.1,'qadin','qadin_dur');w(97,1.0,-.4,'qadin2','qadin2_dur')}}
/* everyone, once a frame */
const fr=new T.Frustum(),pm=new T.Matrix4(),sp=new T.Sphere(new T.Vector3(),1.7);let tm=0;const pos=[0,0,0,0,0];
const hid=g=>ql()>0&&g.i%2==1;
function where(g,q){const s=g.s+g.dir*(g.v*tm+q.a);const b=look(g.p,s),f=b[2]+(g.dir<0?PI:0),c=Math.cos(f),n=Math.sin(f);pos[0]=b[0]-c*q.d;pos[1]=b[1]+n*q.d;pos[2]=f;pos[3]=b[3];/* the outer one of a pair goes a little further in a bend, so the feet still hold */pos[4]=g.v*tm+q.a+q.d*b[2];return pos}
let hpx=900;function draw(cam,H_){hpx=H_;pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);fr.setFromProjectionMatrix(pm);for(const s of SET)s[0].n=s[1].n=0;for(const s of SH)s.n=0;DB.n=0;const K=1.75*H_/(2*Math.tan(cam.fov*PI/360)),c=cam.position;uK.value=K/H_;const big=mobile?150:120,lo=mobile?5:3.4;
 const one=(q,x,z,f,y,k)=>{sp.center.set(x,y+.9,z);if(!fr.intersectsSphere(sp))return;const h=K/Math.max(1,Math.hypot(x-c.x,y+1-c.y,z-c.z));if(h<lo||h>H_*.66)return;const l=h>big?0:1,s=SET[q.m][l];if(s.n>=MAX)return;const j=s.n++,a=s.I.iP.array,b=s.I.iQ.array,e=s.I.iK.array,g=s.I.iL.array,S_=Math.sin(f),C_=Math.cos(f);a[j*4]=x;a[j*4+1]=z;a[j*4+2]=S_;a[j*4+3]=C_;b[j*4]=k;b[j*4+1]=y;b[j*4+2]=q.c;b[j*4+3]=q.sc;for(let i=0;i<4;i++)e[j*4+i]=q.k[i];g[j*2]=q.l[0];g[j*2+1]=q.l[1];
  if(h>(mobile?22:14)&&h<H_*.46&&DB.n<MAX*2){const i=DB.n++*4,u=FT[q.m];DB.a.array.set(a.subarray(j*4,j*4+4),i);DB.b.array[i]=y;DB.b.array[i+1]=u[0]*q.sc;DB.b.array[i+2]=u[1]*q.sc;DB.b.array[i+3]=u[2]}if(h>(mobile?16:9)){const w=SH[q.m];if(w.n<MAX){const i=w.n++;w.I.iP.array.set(a.subarray(j*4,j*4+4),i*4);w.I.iQ.array.set(b.subarray(j*4,j*4+4),i*4)}}};
 for(const g of GR){if(hid(g))continue;for(const q of g.w){const p=where(g,q);let k=(p[4]/(q.st*q.sc)*an.nf+q.ph)%an.nf;if(k<0)k+=an.nf;one(q,p[0],p[1],p[2],p[3],k)}}
 for(const s of ST)one(s.q,s.x,s.z,s.f,s.y,((tm/s.r)*an.nf+s.q.ph)%an.nf);
 DB.g.instanceCount=DB.n;DB.o.visible=DB.n>0;for(const v of[DB.a,DB.b]){v.clearUpdateRanges();v.addUpdateRange(0,DB.n*4);v.needsUpdate=true}
 for(const s of[...SET.flat(),...SH]){s.g.instanceCount=s.n;s.o.visible=s.n>0;if(s.n)for(const k in s.I){const a=s.I[k];a.clearUpdateRanges();a.addUpdateRange(0,s.n*a.itemSize);a.needsUpdate=true}}}
/* is anyone on that half of the crossing now or within the next T seconds */
const KR=[];if(YOL.kec&&g_[0]&&vp)for(const[p]of[[g_[0]],[vp]]){YOL.kec.forEach(([x0,x1],i)=>{for(const h of[0,1]){const za=h?144.4:137.6,zb=h?152.4:145.6;let a=-1,b=-1;for(let k=0;k<p.N;k++){const x=p.X[k]/SC,z=p.Z[k]/SC;if(x>x0-.3&&x<x1+.3&&z>za&&z<zb){if(a<0)a=k;b=k}}if(a>=0)KR.push({p,i,h,a:a*p.h-1.2,b:b*p.h+1.2})}})}
function busy(i,h,T_){for(const r of KR)if(r.i==i&&r.h==h)for(const g of GR){if(g.p!==r.p||hid(g))continue;const L=r.p.L,s=(((g.s+g.dir*g.v*tm)%L)+L)%L,md=v=>((v%L)+L)%L;if(md(s-r.a)<=r.b-r.a)return true;const d=g.dir>0?md(r.a-s):md(s-r.b);if(d<g.v*T_)return true}return false}
if(YX)YX.busy=busy;
return{G,step:dt=>{tm+=dt},draw,GR,ST,where,SET,SH,busy,get t(){return tm},set t(v){tm=v},n:()=>GR.reduce((a,g)=>a+g.w.length,0)+ST.length}}
