# Legado Turing

Las personas detrás de la tecnología que usas: una web sobre todos los ganadores del Premio Turing, con un perfil de diseño propio para cada una.

Web independiente, sin relación con la ACM. Hecha con [Astro](https://astro.build) y [GSAP](https://gsap.com).

## Trabajar en local

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

Los bocetos de diseño están en `/bocetos` y solo existen con `npm run dev`.

## Dónde está cada cosa

- `src/data/ganadores.json`: nombre, año, aporte, tema y foto (con autor, licencia y enlace) de cada persona.
- `src/data/paises.json`: lugar de nacimiento, según Wikidata.
- `src/data/sitio.ts`: dirección de la web y del repositorio.
- `src/pages/`: portada, 404 y perfiles. `[slug].astro` es la página provisional de quien aún no tiene la suya.
- `src/components/Marco.astro`: menú, fuentes y vecinos comunes a todos los perfiles.
- `herramientas/`: scripts que traen los datos y las fotos.
