/* Guarda la página y las fotos para verlas sin señal. Con señal siempre busca la versión nueva. */
const C='sur-7',W='https://commons.wikimedia.org/wiki/Special:FilePath/';
const F=['./','index.html','creditos.html','estilo.css','datos.js','app.js','manifest.json','icono-192.png','fotos/portada.jpg','fotos/angostura.jpg','fotos/falkner.jpg'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const foto=async u=>{const c=await caches.open(C),h=await c.match(u);if(h)return h;const r=await fetch(u,{mode:'no-cors'});c.put(u,r.clone());return r};
addEventListener('message',e=>{if(Array.isArray(e.data))e.waitUntil(Promise.allSettled(e.data.filter(u=>u.startsWith(W)).map(foto)))});
addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET')return;
if(u.startsWith(W))return e.respondWith(foto(u));
if(new URL(u).origin!==location.origin)return;
e.respondWith(fetch(u,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
