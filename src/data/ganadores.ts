import crudo from './ganadores.json';
import paises from './paises.json';
import type { ImageMetadata } from 'astro';

const caras = import.meta.glob<ImageMetadata>('../assets/caras/*.webp', { eager: true, import: 'default' });
const nacio = paises as Record<string, { lugar: string | null; pais: string | null; enlace: string }>;

export const ganadores = crudo.map((g, i) => ({
  ...g,
  i,
  url: `/${g.slug}`,
  cara: caras[`../assets/caras/${g.slug}.webp`] ?? null,
  iniciales: g.nombre.split(' ').filter((p) => !p.endsWith('.')).map((p) => p[0]).join('').slice(0, 2),
  decada: Math.floor(g.ano / 10) * 10,
  pais: nacio[g.slug]?.pais ?? null,
}));
export type Ganador = (typeof ganadores)[number];

const agrupar = <K,>(f: (g: Ganador) => K) => [...ganadores.reduce((m, g) => m.set(f(g), [...(m.get(f(g)) ?? []), g]), new Map<K, Ganador[]>())];
export const ediciones = agrupar((g) => g.ano).map(([ano, gente]) => ({ ano, gente }));
export const decadas = agrupar((g) => g.decada).map(([decada, gente]) => ({ decada, gente }));
export const temas = agrupar((g) => g.tema).map(([tema, gente]) => ({ tema, gente })).sort((a, b) => b.gente.length - a.gente.length);
export const total = ganadores.length;
export const ultimaEdicion = ediciones.at(-1)!.ano;
export const por = (nombre: string) => { const g = ganadores.find((x) => x.nombre === nombre); if (!g) throw new Error(`No hay ganador llamado ${nombre}`); return g; };

// Cada tema tiene su color (--c0…--c12) y su dibujo (#p0…#p12). El orden es fijo para que un ganador nuevo no cambie los colores.
export const TEMAS = ['Lenguajes', 'IA', 'Teoría', 'Criptografía', 'Sistemas', 'Hardware', 'Bases de datos', 'Algoritmos', 'Gráficos e interacción', 'Verificación', 'Redes', 'Cálculo numérico', 'Cuántica'];
export const color = (tema: string) => { const i = TEMAS.indexOf(tema); if (i < 0) throw new Error(`El tema «${tema}» no tiene color: añádelo a TEMAS`); return i; };

// El color de la tarjeta es el de su tema. Quienes comparten premio comparten color; si el año anterior ya lleva ese mismo, se usa otro para que no parezcan premiados juntos.
const PARECIDOS: Record<number, number[]> = { 0: [8, 10], 1: [12, 8], 2: [7], 3: [11, 7], 7: [2, 3], 8: [0, 10, 1], 10: [0, 4, 8], 11: [3, 5], 4: [10], 5: [11], 12: [1, 6], 6: [12] };
const choca = (a: number, b: number) => a === b || (PARECIDOS[a] ?? []).includes(b);
const tonos = new Map<string, number>();
{ const anos = [...new Set(crudo.map((g) => g.ano))]; let antes: number[] = []; anos.forEach((ano, i) => { const gente = crudo.filter((g) => g.ano === ano), sig = crudo.filter((g) => g.ano === anos[i + 1]).map((g) => color(g.tema)), ahora: number[] = []; for (const g of gente) { let c = color(g.tema); if (antes.includes(c)) c = [3, 1, 5, 2, 4].find((o) => ![...antes, ...sig].some((v) => choca(v, o))) ?? c; tonos.set(g.slug, c); ahora.push(c); } antes = ahora; }); }
export const tono = (g: { slug: string }) => tonos.get(g.slug)!;
