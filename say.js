'use strict';/* Satış ofisinə bildiriş: hansı mərtəbəyə və mənzilə baxıldı, WhatsApp və ya zəng basıldı. Ad, telefon və başqa şəxsi məlumat toplanmır.
   Yalnız əsl saytda işləyir, sınaq səhifəsində susur. #notrack ilə işarələnmiş cihaz sayılmır. */
{const UN='https://harbour-tg.nurlan-karimov888.workers.dev',ls={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};
if(/#notrack\b/.test(location.hash))ls.set('hb_notrack','1');if(/#track\b/.test(location.hash))ls.set('hb_notrack',null);
if(!ls.get('hb_notrack')&&!navigator.webdriver&&/(^|\.)harbourresidence\.(az|github\.io)$/.test(location.hostname)){
 const t0=Date.now(),mob=matchMedia('(pointer:coarse)').matches||innerWidth<760,back=!!ls.get('hb_seen');ls.set('hb_seen','1');
 let ref='';try{ref=new URLSearchParams(location.search).get('utm_source')||'';if(!ref&&document.referrer){const h=new URL(document.referrer).hostname.replace(/^www\./,'');if(!/harbourresidence/.test(h))ref=h}}catch{}
 const floors=[],units=[],acts=[];let sent=false,now='';const add=(a,v)=>{if(v&&!a.includes(v)&&a.length<20)a.push(v)};
 const post=(o,b)=>{o.mob=mob;o.l=(document.documentElement.lang||'az').slice(0,2);const j=JSON.stringify(o);try{if(b&&navigator.sendBeacon){navigator.sendBeacon(UN,new Blob([j],{type:'text/plain'}));return}fetch(UN,{method:'POST',body:j,keepalive:true,headers:{'Content-Type':'text/plain'}}).catch(()=>{})}catch{}};
 const act=k=>{add(acts,k);if(k=='wa'||k=='call')post({t:'act',a:k,u:now})};
 window.__iz={mert(b,f){add(floors,`Harbour ${b} · ${ORD(f)} mərtəbə`)},menz(b,f,u){now=b?`Harbour ${b} · ${ORD(f)} mərtəbə · №${u}`:'';add(units,now)},pdf(){add(acts,'pdf')}};
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';if(/wa\.me/.test(h))act('wa');else if(/^tel:/.test(h))act('call');else if(/instagram\.com/.test(h))act('ig')},true);
 const visit=()=>{if(sent)return;const sec=Math.round((Date.now()-t0)/1000);if(sec<5)return;sent=true;post({t:'visit',sec,ref,back,floors,units,calc:false,acts},true)};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')visit()});addEventListener('pagehide',visit)}}
