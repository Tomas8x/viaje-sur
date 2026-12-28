{
const $=s=>document.querySelector(s),e=encodeURIComponent,G='https://www.google.com/maps';
const ir=([,q,id])=>`${G}/dir/?api=1&travelmode=driving&destination=${e(q)}${id?'&destination_place_id='+id:''}`;
const recorrido=([a,b,...m])=>`${G}/dir/?api=1&travelmode=driving&origin=${e(a)}&destination=${e(b)}${m.length?'&waypoints='+e(m.join('|')):''}`;
const enPunto=(q,z)=>`${G}?output=embed&hl=es&z=${z}&q=${e(q)}`;
const enRuta=([a,b,...m])=>`${G}?output=embed&hl=es&dirflg=d&saddr=${e(a)}&daddr=${[...m,b].map(e).join('+to:')}`;
const base=p=>p.ruta?{ver:enRuta(p.ruta),abrir:recorrido(p.ruta),t:'Abrir recorrido'}:{ver:enPunto(p.zona,13),abrir:ir(['',p.zona]),t:'Cómo llegar'};

$('#paradas').innerHTML=PARADAS.map((p,i)=>`<article data-i="${i}"><img src="fotos/${p.foto}.jpg" alt=""><div class="txt"><p>${p.f}</p><h2>${p.n}</h2></div>
<div class="puntos">${p.puntos.map((x,k)=>`<button type="button" id="p${i}-${k}" data-k="${k}" aria-pressed="false">${x[0]}</button>`).join('')}</div>
<a class="abrir" target="_blank" rel="noopener"></a></article>`).join('')+'<a class="cred" href="creditos.html">Fotos</a>';
const tira=$('#paradas'),T=[...tira.querySelectorAll('article')];

/* Cada mapa ya visto queda cargado, así volver a una tarjeta es inmediato */
const mapas={};
const mostrar=(src,t)=>{const c=$('#mapa');
if(!navigator.onLine&&!mapas[src]){c.dataset.sin='';Object.values(mapas).forEach(f=>f.hidden=true);return}
delete c.dataset.sin;
if(!mapas[src]){const f=document.createElement('iframe');f.src=src;f.title='Google Maps: '+t;f.allowFullscreen=true;f.referrerPolicy='no-referrer-when-downgrade';c.append(f);mapas[src]=f}
Object.entries(mapas).forEach(([k,f])=>f.hidden=k!==src)};

let sel=-1,punto=-1;
const pintar=()=>{const p=PARADAS[sel],x=p.puntos[punto],b=base(p);
mostrar(x?enPunto(x[1],14):b.ver,x?x[0]:p.n);
T.forEach((a,j)=>{const act=j===sel,bb=base(PARADAS[j]),l=a.querySelector('.abrir');a.classList.toggle('on',act);
l.href=act&&x?ir(x):bb.abrir;l.textContent=act&&x?'Ir a '+x[0]:bb.t;
a.querySelectorAll('[data-k]').forEach((c,k)=>c.setAttribute('aria-pressed',act&&k===punto))})};
const elegir=(i,k=-1)=>{if(i===sel&&k===punto)return;sel=i;punto=k;pintar()};
const centrar=(i,suave=true)=>tira.scrollTo({left:T[i].offsetLeft-(tira.clientWidth-T[i].offsetWidth)/2,behavior:suave&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'});
const alCentro=()=>{const c=tira.scrollLeft+tira.clientWidth/2,d=T.map(a=>Math.abs(a.offsetLeft+a.offsetWidth/2-c));return d.indexOf(Math.min(...d))};

let reloj;
tira.addEventListener('scroll',()=>{clearTimeout(reloj);reloj=setTimeout(()=>{const i=alCentro();if(i!==sel)elegir(i)},180)});
tira.addEventListener('click',ev=>{const a=ev.target.closest('article');if(!a||ev.target.closest('.abrir'))return;const i=+a.dataset.i,b=ev.target.closest('[data-k]');
elegir(i,b&&!(i===sel&&+b.dataset.k===punto)?+b.dataset.k:-1);centrar(i)});
addEventListener('keydown',ev=>{const d={ArrowRight:1,ArrowLeft:-1}[ev.key];if(d&&PARADAS[sel+d]){ev.preventDefault();elegir(sel+d);centrar(sel)}});
addEventListener('resize',()=>centrar(sel,false));
addEventListener('online',()=>pintar());

/* Durante el viaje abre en la parada del día */
const h=new Date(),dia=h.getFullYear()===2027&&h.getMonth()===1&&h.getDate()<=13?h.getDate():0;
elegir(Math.max(0,PARADAS.findLastIndex(p=>p.desde<=dia)));centrar(sel,false);
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
