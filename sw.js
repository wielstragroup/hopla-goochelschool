// App: verse versie als er internet is, anders de bewaarde. Stemmen veranderen nooit: die komen uit de kast.
const C='hopla-3',STEM='hopla-stem',F=['./','manifest.webmanifest','lilita.woff2','nunito.woff2','icoon-192.png','icoon-180.png','icoon-512.png','geluid/trom.m4a','geluid/tadaa.m4a','geluid/applaus.m4a'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hopla-')&&x!==C&&x!==STEM).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const net=(q,n)=>fetch(q).then(r=>{if(r.status===200){const k=r.clone();caches.open(n).then(c=>c.put(q,k))}return r});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.includes('/stem/'))return e.respondWith(caches.open(STEM).then(c=>c.match(q)).then(r=>r||net(q,STEM)));
 e.respondWith(net(q,C).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
