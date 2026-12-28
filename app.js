{
const $=s=>document.querySelector(s),e=encodeURIComponent;
const ir=(q,id)=>`https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${e(q)}${id?'&destination_place_id='+id:''}`;
const buscar=q=>`https://www.google.com/maps/search/?api=1&query=${e(q)}`;
const abrirRuta=([a,b,...m])=>`https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${e(a)}&destination=${e(b)}${m.length?'&waypoints='+e(m.join('|')):''}`;
const mapaRuta=([a,b,...m])=>`https://www.google.com/maps?output=embed&hl=es&dirflg=d&saddr=${e(a)}&daddr=${[...m,b].map(e).join('+to:')}`;
const mapaPunto=(q,z)=>`https://www.google.com/maps?output=embed&hl=es&z=${z}&q=${e(q)}`;
const link=(u,t,c='')=>`<a class="${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`;

/* Lo ya visitado se guarda en cada celular */
let vistos;try{vistos=JSON.parse(localStorage.getItem('sur-vistos'))||[]}catch{vistos=[]}
const guardar=()=>{try{localStorage.setItem('sur-vistos',JSON.stringify(vistos))}catch{}};

const hoy=new Date(),faltan=Math.round((new Date(2027,1,5)-new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()))/864e5);
const enViaje=faltan<=0&&faltan>=-8;
if(faltan>0)$('#cuando').textContent+=faltan===1?'. Salen mañana':`. Faltan ${faltan} días`;
let i=0;
const h=+location.hash.replace('#dia-','');
if(DIAS.some(x=>x.d===h))i=DIAS.findIndex(x=>x.d===h);else if(enViaje)i=-faltan;

$('#dias').innerHTML=DIAS.map((x,j)=>`<button type="button" id="b${x.d}" data-dia="${j}"><small>${enViaje&&j===-faltan?'hoy':x.s}</small>${x.d}</button>`).join('');

const poner=(src,q)=>{const c=$('#mapa');c.innerHTML=navigator.onLine?`<iframe title="Google Maps: ${q}" src="${src}" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`:'<p>Sin señal no se ve el mapa. Los botones igual abren la app de Google Maps, que funciona si descargaron la zona.</p>'};
const base=x=>x.ruta?poner(mapaRuta(x.ruta),x.n):poner(mapaPunto(x.zona,12),x.n);

const dibujar=()=>{const x=DIAS[i],f=FOTOS[x.foto],P=PUNTOS[x.p]||[];
$('#dia').innerHTML=`<div class="info"><figure><img src="fotos/${x.foto}.jpg" alt="${f[0]}"><figcaption>${f[0]}</figcaption></figure>
<h2>${x.n}</h2><p>${x.t}</p>${x.duerme?`<p><b>Dormimos en:</b> ${link(ir(x.duerme),x.duerme)}</p>`:''}
${link(x.ruta?abrirRuta(x.ruta):buscar(x.zona),x.ruta?'Abrir el recorrido en Google Maps':'Abrir la zona en Google Maps','boton')}</div>
<div class="mapa"><div id="mapa"></div>${P.length?'<button type="button" id="volver" hidden>Volver al mapa del día</button>':''}</div>
${P.length?`<ul class="puntos">${P.map((p,k)=>`<li><label><input type="checkbox" id="v-${x.p}-${k}" data-v="${p[0]}" ${vistos.includes(p[0])?'checked':''}><span><b>${p[0]}</b>${p[1]}</span></label><div><button type="button" data-ver="${k}">Ver en el mapa</button>${link(ir(p[2],p[3]),'Ir')}</div></li>`).join('')}</ul>`:''}`;
base(x);
document.querySelectorAll('#dias button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
const b=$('#b'+x.d),n=$('#dias');n.scrollLeft=b.offsetLeft-n.clientWidth/2+b.clientWidth/2};

$('#dias').addEventListener('click',ev=>{const b=ev.target.closest('[data-dia]');if(!b)return;i=+b.dataset.dia;history.replaceState(null,'','#dia-'+DIAS[i].d);dibujar()});
$('#dia').addEventListener('click',ev=>{const b=ev.target.closest('[data-ver],#volver');if(!b)return;
if(b.id==='volver'){base(DIAS[i]);b.hidden=true;return}
const p=PUNTOS[DIAS[i].p][+b.dataset.ver];poner(mapaPunto(p[2],14),p[0]);$('#volver').hidden=false;$('#mapa').scrollIntoView({block:'center'})});
$('#dia').addEventListener('change',ev=>{const n=ev.target.dataset.v;if(!n)return;vistos=vistos.filter(v=>v!==n);if(ev.target.checked)vistos.push(n);guardar()});
addEventListener('online',dibujar);

$('#util').innerHTML=LUGARES.map(([n,q])=>`<div><h3>${n}</h3>${UTIL.map(u=>link(buscar(u+' en '+q),u)).join('')}</div>`).join('');
$('#falta').innerHTML=FALTA.map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join('');
$('#creditos').innerHTML='Fotos de Wikimedia Commons. '+Object.values(FOTOS).map(f=>`${f[0]}: ${f[2]?link('https://commons.wikimedia.org/wiki/'+encodeURI(f[2]),f[1]):f[1]}`).join('. ')+'.';
dibujar();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
}
