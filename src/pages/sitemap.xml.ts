import type { APIRoute } from 'astro';
import { ganadores } from '../data/ganadores';
// La lista de páginas para los buscadores, cada una con su imagen. Solo entran los perfiles que ya tienen página propia
const propias = new Set(Object.keys(import.meta.glob('./*.astro')).map((f) => f.slice(2, -6)));
const paginas = [{ ruta: '/', img: 'portada' }, ...['temas', 'conexiones', 'sobre-el-premio', 'creditos'].map((p) => ({ ruta: `/${p}`, img: p })), ...ganadores.filter((g) => propias.has(g.slug)).map((g) => ({ ruta: g.url, img: g.slug }))];
export const GET: APIRoute = ({ site }) => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${paginas.map((p) => `  <url><loc>${new URL(p.ruta, site)}</loc><image:image><image:loc>${new URL(`/og/${p.img}.jpg`, site)}</image:loc></image:image></url>`).join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
