{
const $=s=>document.querySelector(s),e=encodeURIComponent,G='https://www.google.com/maps';
const ir=(q,id)=>`${G}/dir/?api=1&travelmode=driving&destination=${e(q)}${id?'&destination_place_id='+id:''}`;
const recorrido=([a,b,...m])=>`${G}/dir/?api=1&travelmode=driving&origin=${e(a)}&destination=${e(b)}${m.length?'&waypoints='+e(m.join('|')):''}`;
const enPunto=(q,z)=>`${G}?output=embed&hl=es&z=${z}&q=${e(q)}`;
const enRuta=([a,b,...m])=>`${G}?output=embed&hl=es&dirflg=d&saddr=${e(a)}&daddr=${[...m,b].map(e).join('+to:')}`;
const img=f=>f.startsWith('fotos/')?f:`https://commons.wikimedia.org/wiki/Special:FilePath/${e(f)}?width=960`;
const fotos=(a,p)=>`https://www.google.com/search?udm=2&q=${e(a.n+' '+(p.n==='7 Lagos'?'Neuquén':p.n))}`;
const lugar=(n,p,id)=>`${G}/search/?api=1&query=${e(n+', '+(p.n==='Bariloche'?BAR:p.n==='Villa Traful'?TRA:p.n==='San Martín'?SMA:VLA))}${id?'&query_place_id='+id:''}`;
const link=(n,p,id)=>`<a href="${lugar(n,p,id)}" target="_blank" rel="noopener">${n}</a>`;
const comer=(c,p)=>`<h2>Comer sin TACC</h2>${c.nota?`<p>${c.nota}</p>`:''}${c.excl.length?`<h3>Todo el local sin TACC</h3><ul>${c.excl.map(([n,d,id])=>`<li>${link(n,p,id)}<span>${d}</span></li>`).join('')}</ul>`:''}${c.opc.length?`<h3>Con opciones</h3><p>Pregunten por la contaminación cruzada.</p><div>${c.opc.map(([n,id])=>link(n,p,id)).join('')}</div>`:''}`;
const nav=$('#paradas');
nav.innerHTML=PARADAS.map((p,i)=>`<button type="button" id="p${i}" data-i="${i}">${p.n}</button>`).join('');

const mapa=(src,t)=>{$('#mapa').innerHTML=navigator.onLine?`<iframe src="${src}" title="Google Maps: ${t}" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`:'<p>Sin señal no se ve el mapa. El botón abre igual la app de Google Maps.</p>'};
let sel=-1,act=-1;
const pintarMapa=()=>{const p=PARADAS[sel],a=p.acts[act],b=$('#abrir');
if(a){mapa(enPunto(a.q,13),a.n);b.href=ir(a.q,a.id);b.textContent=a.sinFotos?'Ir al aeropuerto':'Ir a '+a.n}
else if(p.ruta){mapa(enRuta(p.ruta),p.n);b.href=recorrido(p.ruta);b.textContent='Abrir recorrido'}
else{mapa(enPunto(p.zona,13),p.n);b.href=ir(p.zona);b.textContent='Cómo llegar'}
document.querySelectorAll('[data-ver]').forEach((x,k)=>{x.setAttribute('aria-pressed',k===act);x.textContent=k===act?'Volver al recorrido':'Ver en el mapa'})};
const elegir=i=>{sel=i;act=-1;const p=PARADAS[i];
$('h1').textContent=p.n;$('.tit p').textContent=p.f;
$('#acts').innerHTML=p.acts.map((a,k)=>`<article><img src="${img(a.foto)}" alt="${a.n}" loading="lazy"><h2>${a.n}</h2><p>${a.d}</p><div><button type="button" id="v${i}-${k}" data-ver="${k}"></button>${a.sinFotos?'':`<a href="${fotos(a,p)}" target="_blank" rel="noopener">Más fotos</a>`}</div></article>`).join('');
$('#comer').innerHTML=comer(p.comer,p);
nav.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
const b=$('#p'+i);nav.scrollLeft=b.offsetLeft-(nav.clientWidth-b.clientWidth)/2;pintarMapa()};
nav.addEventListener('click',ev=>{const b=ev.target.closest('[data-i]');if(b){elegir(+b.dataset.i);scrollTo(0,0)}});
$('#acts').addEventListener('click',ev=>{const b=ev.target.closest('[data-ver]');if(!b)return;act=act===+b.dataset.ver?-1:+b.dataset.ver;pintarMapa();
const r=$('#mapa').getBoundingClientRect();if(r.top<56||r.bottom>innerHeight)$('#lado').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
addEventListener('online',pintarMapa);

/* Durante el viaje abre en la localidad del día */
const h=new Date(),dia=h.getFullYear()===2027&&h.getMonth()===1&&h.getDate()<=13?h.getDate():0;
let ini=0;PARADAS.forEach((p,i)=>{if(p.desde<=dia)ini=i});elegir(ini);
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>r.active.postMessage(PARADAS.flatMap(p=>p.acts.map(a=>img(a.foto))).filter(u=>u.startsWith('http')))).catch(()=>{});
}
