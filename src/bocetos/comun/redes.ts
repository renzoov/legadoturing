export const REDES = [
  { nombre: 'El sello grande', idea: 'Un sello enorme con su matasellos a un lado y el nombre al otro. Lo más directo.' },
  { nombre: 'La hoja completa', idea: 'La colección entera de fondo, de borde a borde, con una pieza que destaca.' },
  { nombre: 'La carta', idea: 'La imagen es un sobre aéreo que te llega a ti, con su sello puesto.' },
  { nombre: 'La cara a sangre', idea: 'El retrato gigante, teñido con el color de su tema.' },
  { nombre: 'El número', idea: 'Una sola cifra enorme: 81 personas en la portada y el año en cada perfil.' },
  { nombre: 'El matasellos', idea: 'El círculo de tinta rodea el retrato y sus ondas cruzan la imagen.' },
  { nombre: 'La pregunta', idea: 'Una pregunta y un sello del revés: hay que entrar para saber quién es.' },
  { nombre: 'La imagen es un sello', idea: 'Toda la vista previa tiene el borde dentado, como un sello apaisado.' },
  { nombre: 'La postal', idea: 'La misma postal del pie de página, con un mensaje a mano para quien la recibe.' },
  { nombre: 'El telegrama', idea: 'Un telegrama con tiras de papel pegadas que cuenta la historia en tres golpes.' },
];
// Las ideas 7, 9 y 10 necesitan una frase propia por persona
export const FRASES: Record<string, { q: string; msj: string; tel: string[] }> = {
  portada: { q: '¿Quién inventó lo que usas cada día?', msj: 'Te mando 81 historias de personas que cambiaron tu día a día sin que lo supieras.', tel: ['81 PERSONAS', 'INVENTARON LO QUE USAS HOY', 'ABRE Y CONÓCELAS'] },
  'tim-berners-lee': { q: '¿Quién inventó la Web?', msj: 'Acabas de tocar un enlace. Esta es la persona que inventó la Web.', tel: ['HOY USASTE LA WEB', 'LA INVENTÓ TIM BERNERS-LEE', 'PREMIO TURING 2016'] },
  'alan-perlis': { q: '¿Quién ganó el primer Premio Turing?', msj: 'Esta es la primera persona que ganó el Premio Turing, en 1966.', tel: ['PRIMER PREMIO TURING', 'LO GANÓ ALAN PERLIS', 'AÑO 1966'] },
};
