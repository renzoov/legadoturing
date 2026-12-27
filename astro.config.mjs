// @ts-check
import { readdirSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import { SITIO } from './src/data/sitio.ts';
import { LETRAS } from './src/data/letras.ts';

/** Los bocetos solo existen en `astro dev`: nunca entran en la web publicada. */
const bocetos = {
  name: 'bocetos-locales',
  hooks: {
    /** @param {any} o */
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      injectRoute({ pattern: '/bocetos', entrypoint: './src/bocetos/indice.astro' });
      injectRoute({ pattern: '/bocetos/logo', entrypoint: './src/bocetos/logo.astro' });
      injectRoute({ pattern: '/bocetos/letras', entrypoint: './src/bocetos/letras.astro' });
      injectRoute({ pattern: '/bocetos/colores', entrypoint: './src/bocetos/colores.astro' });
      injectRoute({ pattern: '/bocetos/pie', entrypoint: './src/bocetos/pie.astro' });
      injectRoute({ pattern: '/bocetos/redes', entrypoint: './src/bocetos/redes.astro' });
      injectRoute({ pattern: '/bocetos/tarjeta', entrypoint: './src/bocetos/tarjeta.astro' });
      injectRoute({ pattern: '/bocetos/tarjeta/ver', entrypoint: './src/bocetos/tarjeta-ver.astro' });
      injectRoute({ pattern: '/bocetos/paso', entrypoint: './src/bocetos/paso.astro' });
      injectRoute({ pattern: '/bocetos/paso/ver', entrypoint: './src/bocetos/paso-ver.astro' });
      injectRoute({ pattern: '/bocetos/perfil', entrypoint: './src/bocetos/perfil.astro' });
      injectRoute({ pattern: '/bocetos/perfil/ver', entrypoint: './src/bocetos/perfil-ver.astro' });
      injectRoute({ pattern: '/bocetos/buscador', entrypoint: './src/bocetos/buscador.astro' });
      injectRoute({ pattern: '/bocetos/buscador/ver', entrypoint: './src/bocetos/buscador-ver.astro' });
      injectRoute({ pattern: '/bocetos/404', entrypoint: './src/bocetos/404.astro' });
      injectRoute({ pattern: '/bocetos/404/ver', entrypoint: './src/bocetos/404-ver.astro' });
      injectRoute({ pattern: '/bocetos/fondo', entrypoint: './src/bocetos/fondo.astro' });
      injectRoute({ pattern: '/bocetos/fondo/ver', entrypoint: './src/bocetos/fondo-ver.astro' });
      injectRoute({ pattern: '/bocetos/barra', entrypoint: './src/bocetos/barra.astro' });
      injectRoute({ pattern: '/bocetos/barra/[n]', entrypoint: './src/bocetos/barra-ver.astro' });
      // Bocetos de perfiles: /bocetos/knuth y /bocetos/knuth/1 a 10
      injectRoute({ pattern: '/bocetos/knuth', entrypoint: './src/bocetos/knuth/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/knuth/${n}`, entrypoint: `./src/bocetos/knuth/${String(n).padStart(2, '0')}.astro` });
      injectRoute({ pattern: '/bocetos/ken', entrypoint: './src/bocetos/ken/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/ken/${n}`, entrypoint: `./src/bocetos/ken/${String(n).padStart(2, '0')}.astro` });
      injectRoute({ pattern: '/bocetos/ritchie', entrypoint: './src/bocetos/ritchie/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/ritchie/${n}`, entrypoint: `./src/bocetos/ritchie/${String(n).padStart(2, '0')}.astro` });
      injectRoute({ pattern: '/bocetos/tim', entrypoint: './src/bocetos/tim/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/tim/${n}`, entrypoint: `./src/bocetos/tim/${String(n).padStart(2, '0')}.astro` });
      injectRoute({ pattern: '/bocetos/vint', entrypoint: './src/bocetos/vint/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/vint/${n}`, entrypoint: `./src/bocetos/vint/${String(n).padStart(2, '0')}.astro` });
      injectRoute({ pattern: '/bocetos/bob', entrypoint: './src/bocetos/bob/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/bob/${n}`, entrypoint: `./src/bocetos/bob/${String(n).padStart(2, '0')}.astro` });
      injectRoute({ pattern: '/bocetos/met', entrypoint: './src/bocetos/met/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/met/${n}`, entrypoint: `./src/bocetos/met/${String(n).padStart(2, '0')}.astro` });
      injectRoute({ pattern: '/bocetos/dif', entrypoint: './src/bocetos/dif/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/dif/${n}`, entrypoint: `./src/bocetos/dif/${String(n).padStart(2, '0')}.astro` });
      injectRoute({ pattern: '/bocetos/hel', entrypoint: './src/bocetos/hel/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/hel/${n}`, entrypoint: `./src/bocetos/hel/${String(n).padStart(2, '0')}.astro` });
      injectRoute({ pattern: '/bocetos/riv', entrypoint: './src/bocetos/riv/indice.astro' });
      for (let n = 1; n <= 10; n++) injectRoute({ pattern: `/bocetos/riv/${n}`, entrypoint: `./src/bocetos/riv/${String(n).padStart(2, '0')}.astro` });
      for (const f of readdirSync('./src/bocetos/portada')) {
        const n = f.replace('.astro', '');
        injectRoute({ pattern: `/bocetos/portada/${n}`, entrypoint: `./src/bocetos/portada/${f}` });
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: SITIO,
  // Cada página es un archivo (donald-knuth.html): Cloudflare Pages la sirve sin redirigir
  build: { format: 'file' },
  trailingSlash: 'never',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Las tipografías se descargan al compilar y se sirven desde la propia web.
  // display 'block': mientras llega la letra buena no se enseña otra en su lugar
  fonts: [
    { provider: fontProviders.google(), name: 'Chakra Petch', cssVariable: '--letra-titulo', weights: [700], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'IBM Plex Sans', cssVariable: '--letra-texto', weights: ['400 700'], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Reenie Beanie', cssVariable: '--letra-mano', weights: [400], styles: ['normal'], subsets: ['latin'], display: 'block' },
    // Perfil de Donald Knuth
    { provider: fontProviders.google(), name: 'Cormorant Infant', cssVariable: '--letra-knuth-titulo', weights: [500], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Crimson Pro', cssVariable: '--letra-knuth-texto', weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    // Perfil de Ken Thompson
    { provider: fontProviders.google(), name: 'Yeseva One', cssVariable: '--letra-ken-titulo', weights: [400], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Lora', cssVariable: '--letra-ken-texto', weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Courier Prime', cssVariable: '--letra-ken-codigo', weights: [400, 700], styles: ['normal'], subsets: ['latin'], display: 'block' },
    // Perfil de Dennis Ritchie (el código usa la misma letra que Ken)
    { provider: fontProviders.google(), name: 'Gloock', cssVariable: '--letra-ritchie-titulo', weights: [400], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Literata', cssVariable: '--letra-ritchie-texto', weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    // Perfil de Tim Berners-Lee (el código usa la misma letra que Ken)
    { provider: fontProviders.google(), name: 'IM Fell Double Pica', cssVariable: '--letra-tim-titulo', weights: [400], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Sorts Mill Goudy', cssVariable: '--letra-tim-texto', weights: [400], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    // Perfil de Vint Cerf
    { provider: fontProviders.google(), name: 'Gilda Display', cssVariable: '--letra-vint-titulo', weights: [400], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Source Serif 4', cssVariable: '--letra-vint-texto', weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    // Perfil de Bob Kahn
    { provider: fontProviders.google(), name: 'IM Fell DW Pica', cssVariable: '--letra-bob-titulo', weights: [400], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Sorts Mill Goudy', cssVariable: '--letra-bob-texto', weights: [400], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    // Perfil de Bob Metcalfe
    { provider: fontProviders.google(), name: 'Ibarra Real Nova', cssVariable: '--letra-met-titulo', weights: ['400 700'], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Castoro', cssVariable: '--letra-met-texto', weights: [400], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    // Perfil de Whitfield Diffie
    { provider: fontProviders.google(), name: 'Bona Nova', cssVariable: '--letra-dif-titulo', weights: [400], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Gelasio', cssVariable: '--letra-dif-texto', weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    // Perfil de Martin Hellman
    { provider: fontProviders.google(), name: 'Abhaya Libre', cssVariable: '--letra-hel-titulo', weights: [700], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'STIX Two Text', cssVariable: '--letra-hel-texto', weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Cambo', cssVariable: '--letra-riv-titulo', weights: [400], styles: ['normal'], subsets: ['latin'], display: 'block' },
    { provider: fontProviders.google(), name: 'Caladea', cssVariable: '--letra-riv-texto', weights: [400, 700], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    // Los demás perfiles salen de src/data/letras.ts
    ...LETRAS.flatMap(([dir, titulo, texto, estilos = ['normal', 'italic'], pesos = ['400 700'], pesoTitulo = 400]) => [
      { provider: fontProviders.google(), name: titulo, cssVariable: `--letra-${dir}-titulo`, weights: [pesoTitulo], styles: ['normal'], subsets: ['latin'], display: 'block' },
      { provider: fontProviders.google(), name: texto, cssVariable: `--letra-${dir}-texto`, weights: pesos, styles: estilos, subsets: ['latin'], display: 'block' },
    ]),
  ],
  devToolbar: { enabled: false },
  integrations: [bocetos],
});
