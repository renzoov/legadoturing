// El telar: reparte la máquina entre cuatro personas y pinta cada turno como una raya
export const TURNOS = [{ ms: 5200, d: 'Uno escribe. Los otros tres miran la pared.' }, { ms: 2000, d: 'Te toca, te quedas a medias y a esperar.' }, { ms: 640, d: 'Va a tirones, pero va.' }, { ms: 170, d: 'Casi no se nota que se ha ido.' }, { ms: 40, d: 'Los cuatro creen que la tienen para ellos solos.' }];
const COLOR = ['#a11d3b', '#e0a13a', '#24406f', '#8fb6dc'];
const TEXTO = ['Querida tesis: hoy tampoco te he terminado, pero ya tienes título. ', 'Calcular la órbita del satélite. Repetir. Volver a repetir. ', 'Receta de galletas para doscientas personas, sin quemarlas. ', 'Un juego de naves. Que no se entere el profesor. '];
export function telar(c: HTMLCanvasElement) {
  const x = c.getContext('2d')!, W = c.width, H = c.height, INC = H * 0.45, V = 0.075, letras = [0, 0, 0, 0]; let n = 0, q = 0, queda = TURNOS[0].ms, rayas: { q: number; a: number }[] = [];
  const pinta = () => { x.fillStyle = '#e6dcc6'; x.fillRect(0, 0, W, H); let d = W + INC; for (let i = rayas.length - 1; i >= 0 && d > 0; i--) { const { q, a } = rayas[i]; x.fillStyle = COLOR[q]; x.beginPath(); x.moveTo(d - a - 0.6, 0); x.lineTo(d, 0); x.lineTo(d - INC, H); x.lineTo(d - INC - a - 0.6, H); x.fill(); d -= a; } };
  return {
    turno: (v: number) => { n = v; queda = Math.min(queda, TURNOS[n].ms); }, quien: () => q,
    // La máquina escribe siempre al mismo ritmo; lo que cambia es a quién atiende
    avanza: (ms: number) => { while (ms > 0) { const p = Math.min(ms, queda); letras[q] += p / 22; const u = rayas.at(-1); if (u && u.q === q) u.a += p * V; else rayas.push({ q, a: p * V }); queda -= p; ms -= p; if (queda <= 0) { q = (q + 1) % 4; queda = TURNOS[n].ms; } } if (rayas.length > 1400) rayas = rayas.slice(-1100); pinta(); },
    texto: (k: number) => { const L = Math.floor(letras[k]), t = TEXTO[k]; return t.repeat(2).slice(0, L % (t.length + 14)).slice(0, t.length); },
  };
}
