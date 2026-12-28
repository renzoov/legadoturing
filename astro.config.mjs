// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { SITIO } from './src/data/sitio.ts';
import { LETRAS } from './src/data/letras.ts';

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
    { provider: fontProviders.google(), name: 'Crimson Pro', cssVariable: '--letra-knuth-texto', weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin'], display: 'block' },
    // Perfil de Ken Thompson
    { provider: fontProviders.google(), name: 'Courier Prime', cssVariable: '--letra-ken-codigo', weights: [400, 700], styles: ['normal'], subsets: ['latin'], display: 'block' },
    // Los demás perfiles salen de src/data/letras.ts
    ...LETRAS.flatMap(([dir, titulo, texto, estilos = ['normal', 'italic'], pesos = ['400 700'], pesoTitulo = 400]) => [
      { provider: fontProviders.google(), name: titulo, cssVariable: `--letra-${dir}-titulo`, weights: [pesoTitulo], styles: ['normal'], subsets: ['latin'], display: 'block' },
      { provider: fontProviders.google(), name: texto, cssVariable: `--letra-${dir}-texto`, weights: pesos, styles: estilos, subsets: ['latin'], display: 'block' },
    ]),
  ],
  devToolbar: { enabled: false },
});
