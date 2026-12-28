/* Todo lo que cambia del viaje está en este archivo.
   ruta: [desde, hasta, ...paradas], hasta 3 paradas. Sin ruta, se muestra la zona.
   acts: n nombre, d resumen, q búsqueda en Google Maps, id place_id (opcional), foto archivo propio o nombre en Wikimedia Commons
   desde: día de febrero en que la página empieza a abrirse en esa localidad */
const NQ=', Neuquén, Argentina';
const AERO='Aeropuerto Internacional Teniente Luis Candelaria, Bariloche',VLA='Villa La Angostura'+NQ,TRA='Villa Traful'+NQ,SMA='San Martín de los Andes'+NQ,BAR='San Carlos de Bariloche, Río Negro, Argentina';
const PARADAS=[
{n:'La Angostura',f:'5 al 9 de febrero',desde:5,ruta:[AERO,VLA],acts:[
{n:'Bosque de Arrayanes',d:'Árboles color canela al final de la península. Son 12 km, unas 3 horas a pie de ida, y se puede volver en barco.',q:'Bosque de Arrayanes, '+VLA,foto:'Pasarela en bosque de arrayanes.JPG'},
{n:'Miradores de Quetrihué',d:'Subida corta con vista a Bahía Mansa y Bahía Brava. Unos 45 minutos, y abajo quedan las dos playas.',q:'Mirador Bahía Brava, '+VLA,id:'ChIJM_mf2S2_EJYRFcQ_RJa2wMY',foto:'fotos/angostura.jpg'},
{n:'Belvedere y cascada Inacayal',d:'Sendero por el bosque hasta la vista del Correntoso y el Nahuel Huapi, con desvío a la cascada. Unas 3 horas.',q:'Cascada Inacayal, '+VLA,id:'ChIJ08bxYZPAEJYR19a_yt1VAb0',foto:'VillaLaAngostura026.JPG'},
{n:'Lago Correntoso',d:'Playa y mirador, para una tarde tranquila.',q:'Mirador Lago Correntoso, '+VLA,id:'ChIJxY4NRLPAEJYRqmxCEN8-EDI',foto:'Lago Correntoso, Provincia del Neuquén.jpg'}]},
{n:'Villa Traful',f:'9 al 10 de febrero',desde:9,ruta:[VLA,TRA],acts:[
{n:'Cascadas Coa Có y Blanco',d:'Dos senderos fáciles por el bosque, cerca del pueblo. Unas 2 horas.',q:'Sendero a cascadas Arroyo Blanco y Coa Co, '+TRA,id:'ChIJCzs1AfbtEJYRxXzqS5jnurc',foto:'Cascada Coa Có.JPG'},
{n:'Bosque sumergido',d:'Árboles que siguen de pie bajo el agua. Solo se llega con una excursión en lancha.',q:'Destino Traful - Bosque Sumergido, '+TRA,id:'ChIJBdY0s1XtEJYR64IJ09AUq1U',foto:'Bosque sumergido, Villa Traful (Neuquén, Argentina).jpg'},
{n:'Playa del lago',d:'Agua transparente y montaña, en el mismo pueblo.',q:TRA,foto:'Lago Traful, Villa Traful, Patagonia Argentina (2).jpg'}]},
{n:'7 Lagos',f:'10 de febrero, camino a San Martín',desde:10,ruta:[TRA,SMA,'Mirador Del Lago Villarino'+NQ,'Mirador Lago Falkner'+NQ,'Mirador Lago Machónico'+NQ],acts:[
{n:'Lago Villarino',d:'Mirador al costado de la ruta, casi enfrente del Falkner.',q:'Mirador Del Lago Villarino'+NQ,id:'ChIJxftrkNjfEJYRISbdq5s66ps',foto:'Lago Villarino.jpg'},
{n:'Lago Falkner',d:'Playa de arena pegada a la ruta. La mejor parada para comer algo.',q:'Mirador Lago Falkner'+NQ,id:'ChIJU3bSWEbgEJYRHqpCIVqVNVQ',foto:'fotos/falkner.jpg'},
{n:'Lago Machónico',d:'Mirador panorámico, el último antes de San Martín.',q:'Mirador Lago Machónico'+NQ,id:'ChIJJ0jCJZAcEZYRoPUWevU2tZc',foto:'Lago Machónico.jpg'}]},
{n:'San Martín',f:'10 al 12 de febrero',desde:11,zona:SMA,acts:[
{n:'Mirador Bandurrias',d:'Balcón sobre el pueblo y el lago Lácar, a unos 5 km. Se llega a pie o en auto. La comunidad Curruhuinca cobra entrada.',q:'Mirador Bandurrias, '+SMA,foto:'Mirador Bandurrias- San Martin de los Andes.jpg'},
{n:'La Islita',d:'Playa chica frente a un islote. Se combina con Bandurrias.',q:'Playa La Islita, '+SMA,foto:'Laislitalacar.JPG'},
{n:'Quila Quina',d:'Villa con playa sobre el Lácar. Se va en auto, con parte de ripio, o en barco desde el muelle. Cobran entrada.',q:'Quila Quina Playa'+NQ,id:'ChIJe2OCTGIREZYRlvDWR6LQrD4',foto:'Quila Quina desde el lago.JPG'}]},
{n:'Bariloche',f:'12 al 13 de febrero',desde:12,ruta:[SMA,BAR,VLA],acts:[
{n:'Cerro Campanario',d:'Aerosilla hasta un mirador del Nahuel Huapi, si llegan con tiempo.',q:'Cerro Campanario, Bariloche',foto:'View from Cerro Campanario - Flickr - Los Paseos.jpg'},
{n:'Al aeropuerto',d:'Unos 15 km desde el centro, para el vuelo del sábado 13.',q:AERO,foto:'fotos/portada.jpg',sinFotos:true}]}];
