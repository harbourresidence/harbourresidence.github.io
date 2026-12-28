'use strict';/* Seçilmiş mənzillərin PDF-i: hər mənzilə bir səhifə. Kənar kitabxana yoxdur, fayl elə cihazda yığılır. */
{const sekil=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('şəkil: '+s));i.src=s});
const QZ='#e6bb85',YZ='#f8efe2',SL='#dccdb9',FN='#4a3a2e',DR='#2e231c';
window.pdfVereq=async function({x,im,g:P,qon,tip,tref},{t,nf}){const w=1240,h=1754,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),B=n=>`400 ${n}px "Noto Serif Display",Georgia,serif`,M=(n,q=400)=>`${q} ${n}px Jost,"Segoe UI",sans-serif`,yz=(s,a,b,f,r=YZ,al='left')=>{g.font=f;g.fillStyle=r;g.textAlign=al;g.fillText(s,a,b)};
 const sar=(s,a,b,en,f,r,ad)=>{g.font=f;let l='';for(const q of s.split(' ')){if(l&&g.measureText(l+' '+q).width>en){yz(l,a,b,f,r);b+=ad;l=q}else l=l?l+' '+q:q}yz(l,a,b,f,r);return b+ad};
 g.fillStyle=FN;g.fillRect(0,0,w,h);g.fillStyle=DR;g.fillRect(0,0,w,170);const lg=await sekil('m/logo.webp');g.drawImage(lg,80,24,190,190*lg.naturalHeight/lg.naturalWidth);yz(t(W.yer),w-80,96,M(30,500),QZ,'right');
 yz(t(W.mzl)+' '+x[1],80,280,B(76));yz('Harbour '+x[0]+', '+t(W.mert)(x[2]),80,332,M(32),SL);
 /* mənzilin planı */
 const I=await sekil('m/p/'+im[0]+'.webp'),q=I.naturalWidth/im[1],R=P.map(p=>[p[0]*q,p[1]*q]),X=R.map(p=>p[0]),Y=R.map(p=>p[1]),a=Math.min(...X),b=Math.min(...Y),pw=Math.max(...X)-a,ph=Math.max(...Y)-b;g.fillStyle='#2c2119';g.fillRect(80,372,w-160,600);
 const k=Math.min((w-220)/pw,540/ph);g.save();g.translate(w/2,672);g.scale(k,k);g.translate(-a-pw/2,-b-ph/2);g.beginPath();R.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.closePath();g.save();g.clip();g.drawImage(I,0,0);g.restore();g.lineWidth=4/k;g.strokeStyle=QZ;g.stroke();g.restore();
 const cd=t(W.cd);let y=1030;for(const[n,v]of[[cd[0],nf(x[4])+' m²'],[cd[1],tip],[cd[2],x[2]+' / 9'],[cd[3],tref],[cd[5],t(W.teh)]]){yz(n,80,y,M(28),SL);yz(v,430,y,M(30,500));g.fillStyle='rgba(236,214,184,.26)';g.fillRect(80,y+18,w-160,2);y+=58}
 /* iki şərt yan-yana */
 const Q=[t(W.pt)];if(YIL.var())Q.push(t(W.pn));const bw=Q.length>1?530:w-160;y+=2;Q.forEach((s,i)=>{const u=80+i*(530+20);g.fillStyle=i?QZ:DR;g.fillRect(u,y,bw,196);const r=i?'#2a1f18':QZ,r2=i?'#2a1f18':YZ;yz(s[0],u+26,y+44,M(26,500),r);yz(s[1],u+26,y+96,B(40),r2);sar(s[2],u+26,y+136,bw-52,M(24),r2,30)});y+=234;
 sar(t(W.pdfq),80,y,w-160,M(23),SL,30);
 g.fillStyle=DR;g.fillRect(0,h-88,w,88);yz('*0747',80,h-34,M(30,500),QZ);yz('WhatsApp +994 50 800 07 47',w/2,h-34,M(28,500),YZ,'center');yz('harbourresidence.az',w-80,h-34,M(28,500),YZ,'right');return c};
/* JPEG səhifələrdən sadə PDF */
window.pdfYig=J=>{const en=new TextEncoder(),D=[],of=[];let n=0;const yaz=b=>{const u=typeof b=='string'?en.encode(b):b;D.push(u);n+=u.length},ob=(i,s)=>{of[i]=n;yaz(`${i} 0 obj\n${s}\nendobj\n`)};yaz('%PDF-1.4\n');
 ob(1,'<</Type/Catalog/Pages 2 0 R>>');ob(2,`<</Type/Pages/Count ${J.length}/Kids[${J.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`);
 J.forEach((j,i)=>{const p=3+i*3,s='q 595 0 0 842 0 0 cm /I Do Q';ob(p,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${p+2} 0 R>>>>/Contents ${p+1} 0 R>>`);ob(p+1,`<</Length ${s.length}>>\nstream\n${s}\nendstream`);of[p+2]=n;yaz(`${p+2} 0 obj\n<</Type/XObject/Subtype/Image/Width ${j.w}/Height ${j.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.u.length}>>\nstream\n`);yaz(j.u);yaz('\nendstream\nendobj\n')});
 const x=n,m=3+J.length*3;yaz(`xref\n0 ${m}\n0000000000 65535 f \n${Array.from({length:m-1},(_,i)=>String(of[i+1]).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size ${m}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF\n`);return new Blob(D,{type:'application/pdf'})};
window.pdfTeklif=async function(A,o){if(document.fonts){await Promise.all([document.fonts.load('400 40px "Noto Serif Display"','Əş'),document.fonts.load('400 40px Jost','Əş'),document.fonts.load('500 40px Jost','Əş')]).catch(()=>{});await document.fonts.ready}
 const J=[];for(const a of A){const c=await window.pdfVereq(a,o);J.push({w:c.width,h:c.height,u:Uint8Array.from(atob(c.toDataURL('image/jpeg',.9).split(',')[1]),q=>q.charCodeAt(0))})}
 const b=window.pdfYig(J),ad=A.length>1?'harbour-residence-teklif.pdf':`harbour-residence-${A[0].x[0]}-${A[0].x[1]}.pdf`;
 const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download=ad;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}}
