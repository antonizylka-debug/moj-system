// Podaje zdjęcia i numer wersji z prywatnego repozytorium oraz otwiera stronę bez internetu.
const D='https://api.github.com/repos/'+location.hostname.split('.')[0]+'/moj-system-dane/contents/',B=new URL('./',location).pathname;
addEventListener('install',e=>e.waitUntil(caches.open('moj-system-start').then(c=>c.addAll(['./','ikona.png','manifest.json'])).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
const poc=async p=>fetch(D+p+'?ref=main',{cache:'no-store',headers:{Authorization:'Bearer '+await(await caches.match('klucz',{cacheName:'moj-system-klucz'})).text(),Accept:'application/vnd.github.raw+json'}});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(B))return;const p=u.pathname.slice(B.length);
 if(p==='wersja.js')return e.respondWith(poc(p).then(async r=>new Response(r.ok?await r.text():'',{headers:{'Content-Type':'text/javascript'}})).catch(()=>new Response('',{headers:{'Content-Type':'text/javascript'}})));
 if(p.startsWith('zdjecia/'))return e.respondWith((async()=>{const c=await caches.open('moj-system-zdjecia'),m=await c.match(p);if(m)return m;const r=await poc(p);if(!r.ok)return new Response('',{status:404});const t={jpg:'image/jpeg',png:'image/png',webp:'image/webp'}[p.split('.').pop()]||'application/octet-stream',o=new Response(await r.blob(),{headers:{'Content-Type':t}});await c.put(p,o.clone());return o})());
 e.respondWith((async()=>{const c=await caches.open('moj-system-start');try{const r=await fetch(e.request);if(r.ok)c.put(p||'./',r.clone());return r}catch(x){return await c.match(p||'./')||Response.error()}})())});
