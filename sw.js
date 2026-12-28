/* Guarda la página para verla sin señal. Con señal siempre busca la versión nueva. */
const C='sur-2',F=['./','index.html','creditos.html','estilo.css','datos.js','app.js','manifest.json','icono-192.png',...['portada','angostura','traful','falkner','sanmartin'].map(n=>`fotos/${n}.jpg`)];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
