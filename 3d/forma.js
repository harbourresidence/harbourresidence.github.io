// Shared by cars, boats and gulls: a small shape builder and one material that knows paint, glass, metal, lights, deck boards and sailcloth.
import * as T from './three.module.js';
export const K={CAR:0,OWN:1,GLASS:2,MATT:3,CHROME:4,HEAD:5,TAIL:6,TEAK:7,SAIL:8,HOUSE:9,TYRE:10,RIM:11,WINDOW:12,CLOTH:13};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
export class Forma{constructor(){this.p=[];this.n=[];this.c=[];this.e=[]}
 tri(a,b,c,na,nb,nc,k,ea,eb,ec){this.p.push(...a,...b,...c);this.n.push(...na,...nb,...nc);for(let i=0;i<3;i++)this.c.push(Math.round(k[0]*255),Math.round(k[1]*255),Math.round(k[2]*255),k[3]||0);const z=[0,0,0,0];this.e.push(...(ea||z),...(eb||ea||z),...(ec||ea||z))}
 // rings: list of point lists of one length; k(i,j) gives colour and kind of a face, null leaves it out; out = rough centre the faces look away from
 loft(R,k,o={}){const M=R.length,N=R[0].length,G=(i,j)=>R[Math.max(0,Math.min(M-1,i))][o.ring?(j+N-1)%(N-1):Math.max(0,Math.min(N-1,j))],nn=R.map((r,i)=>r.map((_,j)=>{let v=crs(sub(G(i,j+1),G(i,j-1)),sub(G(i+1,j),G(i-1,j)));if(Math.hypot(...v)<1e-9)v=crs(sub(G(i,j+1),G(i,j-1)),sub(G(Math.min(M-1,i+2),j),G(Math.max(0,i-2),j)));return nrm(v)}));
  const f=o.flip?-1:1;for(const r of nn)for(const v of r){v[0]*=f;v[1]*=f;v[2]*=f}
  for(let i=1;i<M;i++)for(let j=1;j<N;j++){const c=typeof k=='function'?k(i-1,j-1):k;if(!c)continue;const q=[[i-1,j-1],[i-1,j],[i,j],[i,j-1]],P=q.map(([a,b])=>R[a][b]),Q=q.map(([a,b])=>nn[a][b]),E=o.e?q.map(([a,b])=>o.e(a,b)):[];
   if(o.flip){this.tri(P[0],P[2],P[1],Q[0],Q[2],Q[1],c,E[0],E[2],E[1]);this.tri(P[0],P[3],P[2],Q[0],Q[3],Q[2],c,E[0],E[3],E[2])}else{this.tri(P[0],P[1],P[2],Q[0],Q[1],Q[2],c,E[0],E[1],E[2]);this.tri(P[0],P[2],P[3],Q[0],Q[2],Q[3],c,E[0],E[2],E[3])}}return this}
 fan(r,n,k,c){const m=c||r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length,a[2]+p[2]/r.length],[0,0,0]);for(let i=1;i<r.length;i++){const w=crs(sub(r[i-1],m),sub(r[i],m)),s=w[0]*n[0]+w[1]*n[1]+w[2]*n[2];s>0?this.tri(m,r[i-1],r[i],n,n,n,k):this.tri(m,r[i],r[i-1],n,n,n,k)}return this}
 geo(g,k,e){g=g.index?g.toNonIndexed():g;const p=g.attributes.position.array,n=g.attributes.normal.array,at=(a,i)=>[a[i*3],a[i*3+1],a[i*3+2]];for(let i=0;i<p.length/3;i+=3)this.tri(at(p,i),at(p,i+1),at(p,i+2),at(n,i),at(n,i+1),at(n,i+2),k,e&&(typeof e=='function'?e(at(p,i)):e),e&&(typeof e=='function'?e(at(p,i+1)):e),e&&(typeof e=='function'?e(at(p,i+2)):e));return this}
 box(x0,y0,z0,x1,y1,z1,k){return this.geo(new T.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),k)}
 rod(a,b,r,k,n=5){const d=sub(b,a),l=Math.hypot(...d),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...nrm(d)));return this.geo(new T.CylinderGeometry(r,r,l,n,1,true).translate(0,l/2,0).applyQuaternion(q).translate(...a),k)}
 get tris(){return this.p.length/9}
 out(){const g=new T.BufferGeometry(),n=new Int8Array(this.n.length/3*4);for(let i=0;i<this.n.length/3;i++)for(let j=0;j<3;j++)n[i*4+j]=Math.round(this.n[i*3+j]*127);g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.BufferAttribute(n,4,true));g.setAttribute('aC',new T.BufferAttribute(new Uint8Array(this.c),4,false));if(this.e.some(v=>v))g.setAttribute('aE',new T.Float32BufferAttribute(this.e,4));return g}}
/* one material for all of them. vP = place on the model in metres, vO = direction of the face on the model */
export function formaMat({U,std,lampLit},o={}){const m=std(0xffffff,.3,0,{side:T.DoubleSide,envMapIntensity:o.env||1.15});
 m.onBeforeCompile=s=>{s.uniforms.uN=U.uN;s.uniforms.uT=U.uT;
  s.vertexShader='attribute vec4 aC;varying vec4 vC;varying vec3 vP,vO;uniform float uT;\n'+(o.vhead||'')+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+(o.vnormal||'')).replace('#include <begin_vertex>','#include <begin_vertex>\nvC=vec4(aC.rgb/255.,aC.a);vC.rgb*=vC.rgb;vP=position;vO=objectNormal;\n'+(o.vertex||''));
  s.fragmentShader='varying vec4 vC;varying vec3 vP,vO;uniform float uN;\nfloat fk;vec3 fe;\n'+(o.fhead||'')+s.fragmentShader
  .replace('#include <color_fragment>',`#include <color_fragment>
  float kd=floor(vC.a+.5),rg=.30,mt=0.;fe=vec3(0.);vec3 own=vC.rgb;
  ${o.frag||''}
  if(kd<.5){rg=.10;mt=.30;}
  else{vec3 ic=diffuseColor.rgb;diffuseColor.rgb=own;if(kd>12.5){diffuseColor.rgb=ic*own;rg=.92;}else if(kd<1.5){rg=.22;}else if(kd<2.5){diffuseColor.rgb=vec3(.010,.013,.015);rg=.04;}else if(kd<3.5){rg=.72;}else if(kd<4.5){diffuseColor.rgb=vec3(.72,.73,.74);rg=.16;mt=1.;}
  else if(kd<5.5){diffuseColor.rgb=vec3(.70,.74,.78);rg=.08;fe=vec3(1.,.95,.86)*(.10+uN*5.5);}else if(kd<6.5){diffuseColor.rgb=vec3(.30,.012,.012);rg=.12;fe=vec3(1.,.035,.02)*(.05+uN*1.9);}
  else if(kd<7.5){float u=vP.x/.11,f=fract(u);diffuseColor.rgb=vec3(.42,.245,.125)*(.86+.28*fract(sin(floor(u)*12.99)*43758.5));float w=fwidth(u);diffuseColor.rgb*=1.-.55*smoothstep(.10+w,.04,min(f,1.-f))*clamp(1.4-w*1.6,0.,1.);rg=.62;}
  else if(kd<8.5){rg=.85;}else if(kd>11.5&&kd<12.5){diffuseColor.rgb=vec3(.010,.013,.015);rg=.05;fe=vec3(1.,.72,.42)*uN*.85;}}
  fk=kd;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=rg;').replace('#include <metalnessmap_fragment>','float metalnessFactor=mt;')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=fe;if(fk>7.5&&fk<8.5)totalEmissiveRadiance+=diffuseColor.rgb*(.16*(1.-uN)+.012);')};
 m.customProgramCacheKey=()=>'fm'+(o.id||'');return lampLit?lampLit(m,'.2',.7):m}
