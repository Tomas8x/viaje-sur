/* Todo lo que cambia del viaje está en este archivo.
   ruta: [desde, hasta, ...paradas], hasta 3 paradas. Sin ruta, se muestra la zona.
   puntos: [nombre corto, búsqueda en Google Maps, place_id opcional]
   desde: día de febrero en que la página empieza a abrirse en esa parada */
const NQ=', Neuquén, Argentina';
const AERO='Aeropuerto Internacional Teniente Luis Candelaria, Bariloche',VLA='Villa La Angostura'+NQ,TRA='Villa Traful'+NQ,SMA='San Martín de los Andes'+NQ,BAR='San Carlos de Bariloche, Río Negro, Argentina';
const PARADAS=[
{n:'La Angostura',f:'5 al 9 de febrero',desde:5,foto:'angostura',ruta:[AERO,VLA],puntos:[
['Bahía Mansa','Bahía Mansa, '+VLA,'ChIJUydX4C-_EJYRWIZbBAF300s'],
['Arrayanes','Bosque de Arrayanes, '+VLA],
['Belvedere','Mirador Belvedere, '+VLA],
['Correntoso','Mirador Lago Correntoso, '+VLA,'ChIJxY4NRLPAEJYRqmxCEN8-EDI']]},
{n:'Villa Traful',f:'9 al 10 de febrero',desde:9,foto:'traful',ruta:[VLA,TRA],puntos:[
['Mirador','Mirador del Traful, '+TRA],
['Cascadas','Sendero a cascadas Arroyo Blanco y Coa Co, '+TRA,'ChIJCzs1AfbtEJYRxXzqS5jnurc']]},
{n:'7 Lagos',f:'10 de febrero',desde:10,foto:'falkner',ruta:[TRA,SMA,'Mirador Del Lago Villarino'+NQ,'Mirador Lago Falkner'+NQ,'Mirador Lago Machónico'+NQ],puntos:[
['Villarino','Mirador Del Lago Villarino'+NQ,'ChIJxftrkNjfEJYRISbdq5s66ps'],
['Falkner','Mirador Lago Falkner'+NQ,'ChIJU3bSWEbgEJYRHqpCIVqVNVQ'],
['Machónico','Mirador Lago Machónico'+NQ,'ChIJJ0jCJZAcEZYRoPUWevU2tZc']]},
{n:'San Martín',f:'10 al 12 de febrero',desde:11,foto:'sanmartin',zona:SMA,puntos:[
['Bandurrias','Mirador Bandurrias, '+SMA],
['La Islita','Playa La Islita, '+SMA]]},
{n:'Bariloche',f:'12 al 13 de febrero',desde:12,foto:'portada',ruta:[SMA,BAR,VLA],puntos:[
['Aeropuerto',AERO]]}];
