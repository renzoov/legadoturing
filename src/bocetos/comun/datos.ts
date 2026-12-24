import crudo from '../../data/ganadores.json';

const caras = import.meta.glob<string>('../../assets/caras/*.webp', { eager: true, import: 'default', query: '?url' });
export const ganadores = crudo.map((g, i) => ({
  ...g,
  i,
  cara: caras[`../../assets/caras/${g.slug}.webp`] ?? null,
  iniciales: g.nombre.split(' ').filter((p) => !p.endsWith('.')).map((p) => p[0]).join('').slice(0, 2),
  apellido: g.nombre.split(' ').at(-1)!,
  decada: Math.floor(g.ano / 10) * 10,
}));
export type Ganador = (typeof ganadores)[number];
export const por = (nombre: string) => ganadores.find((g) => g.nombre === nombre)!;
const agrupar = <K,>(f: (g: Ganador) => K) => [...ganadores.reduce((m, g) => m.set(f(g), [...(m.get(f(g)) ?? []), g]), new Map<K, Ganador[]>())];
export const ediciones = agrupar((g) => g.ano).map(([ano, gente]) => ({ ano, gente }));
export const decadas = agrupar((g) => g.decada).map(([decada, gente]) => ({ decada, gente }));
export const temas = agrupar((g) => g.tema).map(([tema, gente]) => ({ tema, gente })).sort((a, b) => b.gente.length - a.gente.length);
export const total = ganadores.length;
export const QUE_ES = 'El Premio Turing es el «Nobel de la informática». Desde 1966 reconoce a las personas cuyas ideas hicieron posible la tecnología que usas cada día.';

export const BOCETOS = [
  { n: '01', id: 'cinta', nombre: 'La cinta', idea: 'La máquina que imaginó Turing: una cinta con todos los ganadores pasa bajo un cabezal que los va leyendo.' },
  { n: '02', id: 'epocas', nombre: 'Seis décadas de pantalla', idea: 'Una línea de tiempo que cambia de aspecto con cada época, de la tarjeta perforada a hoy.' },
  { n: '03', id: 'museo', nombre: 'La galería', idea: 'Una pared de museo que se recorre de lado, con cuadros, cartelas y una sala por década.' },
  { n: '04', id: 'cielo', nombre: 'El cielo', idea: 'Cada tema es una constelación y cada ganador, una estrella.' },
  { n: '05', id: 'muro', nombre: 'El muro', idea: 'Todas las caras a la vez, de borde a borde. Los temas encienden a los suyos.' },
  { n: '06', id: 'nombres', nombre: 'Los nombres', idea: 'Solo letra enorme: los apellidos en un único párrafo, con las caras entre las palabras.' },
  { n: '07', id: 'fichero', nombre: 'El fichero', idea: 'Un cajón de fichas, una por edición. Al bajar, las fichas van cayendo.' },
  { n: '08', id: 'tu-dia', nombre: 'Tu día', idea: 'Empieza por lo que haces con el móvil y descubre quién lo hizo posible.' },
  { n: '09', id: 'sellos', nombre: 'Los sellos', idea: 'Una colección de sellos: un color y un dibujo por tema, el año como valor.' },
  { n: '10', id: 'rueda', nombre: 'La rueda', idea: 'Las 60 ediciones en una rueda gigante que gira al bajar.' },
  { n: '11', id: 'metro', nombre: 'El metro', idea: 'Un plano de metro: cada tema es una línea y cada ganador, una estación.' },
  { n: '12', id: 'ciudad', nombre: 'La ciudad', idea: 'Una ciudad de 81 edificios, uno por ganador, con barrios de color por tema.' },
  { n: '13', id: 'biblioteca', nombre: 'La biblioteca', idea: 'Cada ganador es un libro del estante. Al pasar por el lomo se abre su portada.' },
  { n: '14', id: 'jardin', nombre: 'El jardín', idea: 'Cada ganador es una flor con su cara en el centro, y cada tema, una especie. Crecen al bajar.' },
  { n: '15', id: 'teclado', nombre: 'El teclado', idea: 'Un teclado de 81 teclas. Escribe un apellido con tu teclado y se encienden.' },
  { n: '16', id: 'preguntas', nombre: 'La pregunta', idea: 'La portada te reta: ¿quién hizo posible esto? Eliges una cara y lo descubres.' },
  { n: '17', id: 'canicas', nombre: 'Las canicas', idea: 'Las 81 caras caen como canicas. Se lanzan, chocan y se ordenan por década o tema.' },
];
export const ELEGIDA = '09';
export const ESPECIES = new Map(temas.map((t, i) => [t.tema, i]));
