/* Todo lo que cambia del viaje está en este archivo.
   Punto: [nombre, comentario, búsqueda en Google Maps, place_id opcional] */
const NQ=', Neuquén, Argentina';
const AERO='Aeropuerto Internacional Teniente Luis Candelaria, Bariloche',VLA='Villa La Angostura'+NQ,TRA='Villa Traful'+NQ,SMA='San Martín de los Andes'+NQ,BAR='San Carlos de Bariloche, Río Negro, Argentina';

const PUNTOS={
vla:[
['Bahía Mansa','Playa y muelle, cerca de la entrada a Los Arrayanes','Bahía Mansa, '+VLA,'ChIJUydX4C-_EJYRWIZbBAF300s'],
['Mirador Bahía Brava','Subida corta y empinada','Mirador Bahía Brava, '+VLA,'ChIJM_mf2S2_EJYRFcQ_RJa2wMY'],
['Bosque de Arrayanes','Ida en barco y vuelta a pie, 12 km','Bosque de Arrayanes, '+VLA],
['Mirador Belvedere','Con la cascada Inacayal, unas 3 horas','Mirador Belvedere, '+VLA],
['Lago Correntoso','Playa y mirador','Mirador Lago Correntoso, '+VLA,'ChIJxY4NRLPAEJYRqmxCEN8-EDI']],
tra:[
['Mirador del Traful','El acantilado de la foto, sobre la ruta 65','Mirador del Traful, '+TRA],
['Mirador de la Villa','En el pueblo','Mirador de la Villa, '+TRA,'ChIJf00z0mvtEJYRvoVfQs70hVM'],
['Cascadas Arroyo Blanco y Coa Có','Sendero de unas 2 horas, dificultad baja','Sendero a cascadas Arroyo Blanco y Coa Co, '+TRA,'ChIJCzs1AfbtEJYRxXzqS5jnurc']],
lagos:[
['Lago Villarino','Mirador sobre la ruta','Mirador Del Lago Villarino'+NQ,'ChIJxftrkNjfEJYRISbdq5s66ps'],
['Lago Falkner','Playa para parar a comer','Mirador Lago Falkner'+NQ,'ChIJU3bSWEbgEJYRHqpCIVqVNVQ'],
['Cascada Vuliñanco','Se ve desde la ruta','Mirador Cascada Vuliñanco'+NQ,'ChIJ2zVhBDPgEJYRhfPAsmMdFyA'],
['Lago Machónico','Último mirador antes de San Martín','Mirador Lago Machónico'+NQ,'ChIJJ0jCJZAcEZYRoPUWevU2tZc']],
sma:[
['Mirador Bandurrias','Vista del pueblo y del lago Lácar','Mirador Bandurrias, '+SMA],
['Playa La Islita','Se combina con Bandurrias, unas 4 horas','Playa La Islita, '+SMA]]};

/* ruta: [desde, hasta, ...paradas]. Google admite hasta 3 paradas en el celular. */
const DIAS=[
{d:5,s:'vie',n:'Llegada a La Angostura',t:'Del aeropuerto directo a la villa, con el auto ya retirado.',foto:'angostura',ruta:[AERO,VLA],p:'vla'},
{d:6,s:'sáb',n:'La Angostura',t:'Día libre. Fin de semana de Carnaval: conviene salir temprano.',foto:'angostura',zona:VLA,p:'vla'},
{d:7,s:'dom',n:'La Angostura',t:'Día libre.',foto:'angostura',zona:VLA,p:'vla'},
{d:8,s:'lun',n:'La Angostura',t:'Día libre. Feriado de Carnaval.',foto:'angostura',zona:VLA,p:'vla'},
{d:9,s:'mar',n:'A Villa Traful',t:'El tramo final por la ruta 65 está en obra: puede haber ripio y desvíos. Carguen nafta antes de salir.',foto:'traful',ruta:[VLA,TRA],p:'tra'},
{d:10,s:'mié',n:'Ruta de los 7 Lagos',t:'De Traful a San Martín, parando en el camino.',foto:'falkner',ruta:[TRA,SMA,'Mirador Del Lago Villarino'+NQ,'Mirador Lago Falkner'+NQ,'Mirador Lago Machónico'+NQ],p:'lagos'},
{d:11,s:'jue',n:'San Martín de los Andes',t:'Día libre.',foto:'sanmartin',zona:SMA,p:'sma'},
{d:12,s:'vie',n:'Vuelta a Bariloche',t:'El tramo más largo. Última noche cerca del aeropuerto.',foto:'sanmartin',ruta:[SMA,BAR,VLA]},
{d:13,s:'sáb',n:'Regreso',t:'Al aeropuerto, a devolver el auto.',foto:'portada',ruta:[BAR,AERO]}];

const FOTOS={
portada:['Lago Nahuel Huapi desde el cerro Bayo','Claudio Elias, dominio público'],
angostura:['Istmo de Quetrihué, Villa La Angostura','SoleFabrizio, CC BY-SA 3.0','File:Istmo_de_Quetrihué.JPG'],
traful:['Acantilado del mirador del lago Traful','Claudio Elias, CC BY-SA 4.0, recortada','File:Mirador_Lago_Traful.jpg'],
falkner:['Cerro Buque y lago Falkner','Gabriel Patiño, CC BY-SA 3.0','File:Cerro_Buque_-_Lago_Falkner_-_panoramio.jpg'],
sanmartin:['San Martín de los Andes y el lago Lácar','Albasmalko, dominio público']};

const UTIL=['Estación de servicio','Supermercado','Farmacia','Hospital o centro de salud','Comida sin gluten'];
const LUGARES=[['La Angostura',VLA],['Traful',TRA],['San Martín',SMA],['Bariloche',BAR]];

const FALTA=[
['La noche en Villa Traful','Del martes 9 al miércoles 10. Es la reserva que hay que cerrar antes de viajar.'],
['Las cuatro noches en La Angostura','Es Carnaval: ir sin reserva tiene riesgo.'],
['Los vuelos','Buenos Aires a Bariloche, ida el 5 y vuelta el 13.'],
['El auto','Ocho días, con retiro en el aeropuerto. Preguntar si el seguro cubre ripio.']];
