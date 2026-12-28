<div align="center">

# Legado Turing

**Las personas detrás de la tecnología que usas.**

Los 81 ganadores del Premio Turing, contados en español sencillo.<br>Cada uno con una página diseñada solo para él o ella.

[Qué es](#qué-es) · [Juega con sus ideas](#juega-con-sus-ideas) · [Los 81](#los-81) · [En local](#en-local) · [Licencias](#licencias)

<img src="docs/portada.webp" alt="Portada de Legado Turing: sellos de correos con los retratos de Donald Knuth, Frances Allen, Tim Berners-Lee, Alan Kay, Barbara Liskov y Dennis Ritchie sobre un fondo azul" width="900">

</div>

## Qué es

El Premio Turing es el «Nobel de la informática». Desde 1966 reconoce a las personas cuyas ideas hicieron posible la web, los móviles, los mensajes cifrados o la inteligencia artificial. Casi nadie conoce sus nombres.

Esta web cuenta quiénes son, por qué ganaron y dónde te encuentras hoy con su trabajo. Está escrita para cualquiera: no hace falta saber de ordenadores.

| | |
|---|---|
| **81 perfiles** | todos los premiados, de 1966 a 2025 |
| **81 diseños** | colores, letras y composición propios: no hay plantilla |
| **Más de 500 fuentes** | al pie de cada perfil, de dónde sale cada dato |
| **Unas 1.000 fotos** | cada una con su autor, su licencia y su enlace |

<div align="center"><img src="docs/perfiles.webp" alt="Mosaico con la entrada de 24 perfiles, cada uno con colores y dibujos distintos" width="900"></div>

## Juega con sus ideas

En vez de explicarte la idea que ganó el premio, muchos perfiles te la dejan probar. Los programas funcionan de verdad: no son animaciones grabadas.

| | | |
|---|---|---|
| <img src="public/og/andrew-barto.jpg" alt="Un carro sostiene una escoba de pie"> | <img src="public/og/gilles-brassard.jpg" alt="Dos nadadores se mandan destellos de luz"> | <img src="public/og/charles-h-bennett.jpg" alt="Un billete con diez filtros de luz"> |
| **Andrew Barto**<br>Un carro aprende solo a sostener una escoba. Al principio se le cae siempre. | **Gilles Brassard**<br>Dos nadadores acuerdan una clave hecha de luz. Mete un tiburón a espiar y se nota. | **Charles Bennett**<br>Intenta falsificar un billete cuántico. Cuela uno de cada 18. |
| <img src="public/og/jeffrey-ullman.jpg" alt="Un dragón verde con una cuenta en la tripa"> | <img src="public/og/richard-s-sutton.jpg" alt="Una ardilla en un jardín con arbustos"> | <img src="public/og/alfred-aho.jpg" alt="Un texto con las palabras encontradas en rojo"> |
| **Jeffrey Ullman**<br>Dale una cuenta al dragón y mira cómo la traduce a órdenes. | **Richard Sutton**<br>Una ardilla aprende el camino a la nuez a base de probar. | **Alfred Aho**<br>Busca muchas palabras a la vez leyendo el texto una sola vez. |

## Los 81

<details>
<summary>Ver la lista completa, por décadas</summary>

| Década | Premiados |
|---|---|
| **1960** | Alan Perlis (1966) · Maurice Wilkes (1967) · Richard Hamming (1968) · Marvin Minsky (1969) |
| **1970** | James H. Wilkinson (1970) · John McCarthy (1971) · Edsger W. Dijkstra (1972) · Charles Bachman (1973) · Donald Knuth (1974) · Allen Newell, Herbert A. Simon (1975) · Michael O. Rabin, Dana Scott (1976) · John Backus (1977) · Robert W. Floyd (1978) · Kenneth E. Iverson (1979) |
| **1980** | Tony Hoare (1980) · Edgar F. Codd (1981) · Stephen Cook (1982) · Dennis Ritchie, Ken Thompson (1983) · Niklaus Wirth (1984) · Richard M. Karp (1985) · John Hopcroft, Robert Tarjan (1986) · John Cocke (1987) · Ivan Sutherland (1988) · William Kahan (1989) |
| **1990** | Fernando J. Corbató (1990) · Robin Milner (1991) · Butler Lampson (1992) · Juris Hartmanis, Richard E. Stearns (1993) · Edward Feigenbaum, Raj Reddy (1994) · Manuel Blum (1995) · Amir Pnueli (1996) · Douglas Engelbart (1997) · Jim Gray (1998) · Fred Brooks (1999) |
| **2000** | Andrew Yao (2000) · Ole-Johan Dahl, Kristen Nygaard (2001) · Leonard Adleman, Ron Rivest, Adi Shamir (2002) · Alan Kay (2003) · Vint Cerf, Robert Kahn (2004) · Peter Naur (2005) · Frances Allen (2006) · Edmund M. Clarke, E. Allen Emerson, Joseph Sifakis (2007) · Barbara Liskov (2008) · Charles P. Thacker (2009) |
| **2010** | Leslie Valiant (2010) · Judea Pearl (2011) · Shafi Goldwasser, Silvio Micali (2012) · Leslie Lamport (2013) · Michael Stonebraker (2014) · Whitfield Diffie, Martin Hellman (2015) · Tim Berners-Lee (2016) · John L. Hennessy, David Patterson (2017) · Yoshua Bengio, Geoffrey Hinton, Yann LeCun (2018) · Edwin Catmull, Pat Hanrahan (2019) |
| **2020** | Alfred Aho, Jeffrey Ullman (2020) · Jack Dongarra (2021) · Robert Metcalfe (2022) · Avi Wigderson (2023) · Andrew Barto, Richard S. Sutton (2024) · Charles H. Bennett, Gilles Brassard (2025) |

</details>

## En local

Hace falta [Node.js](https://nodejs.org) 22.23.4 o posterior.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la web en dist/
npm run preview  # enseña lo que se ha generado
```

Está hecha con [Astro](https://astro.build) y [GSAP](https://gsap.com). El resultado son páginas estáticas, sin servidor ni base de datos.

### Dónde está cada cosa

```text
investigacion/        el texto y las fuentes de cada persona
src/
├─ pages/             la portada, el 404 y una página por persona
├─ perfiles/<código>/ los estilos, la lógica y los créditos de cada perfil
├─ perfiles/comun/    lo que comparten: rejilla, lectura del texto y pie
├─ assets/<código>/   las fotos de cada perfil
├─ components/        menú, buscador, sellos y transiciones
└─ data/              ganadores, países y tipografías
public/og/            la imagen que sale al compartir cada perfil
herramientas/         los scripts que traen los datos y recortan los retratos
```

Para corregir un dato basta con editar `investigacion/<persona>-texto.md`: la mayoría de las páginas leen el texto de ahí.

<details>
<summary>Cómo añadir a un nuevo premiado</summary>

1. Añade su ficha a `src/data/ganadores.json`. Desde ese momento sale en la portada, con una página provisional.
2. Escribe `investigacion/<persona>-texto.md` y sus fuentes en `investigacion/<persona>.md`.
3. Elige sus letras en `src/data/letras.ts` y reinicia el servidor.
4. Diseña su página en `src/pages/<persona>.astro`. Al existir, sustituye a la provisional.

</details>

## ¿Has visto un error?

Abre un [aviso](https://github.com/renzoov/legadoturing/issues/new/choose). Hay un formulario para errores en un perfil, otro para fallos de la web y otro para sugerencias. Si es un dato, ayuda mucho que pongas la fuente.

## Licencias

| Qué | Licencia |
|---|---|
| El código | [MIT](LICENSE) |
| Los textos | [CC BY 4.0](LICENSE-CONTENIDO.md): úsalos, tradúcelos y adáptalos citando la fuente |
| Las fotos | **la de cada autor**, indicada al pie de cada perfil. Algunas tienen los derechos reservados: están en [esta lista](LICENSE-CONTENIDO.md#fotos) |
| La letra Computer Modern | [SIL Open Font License](src/assets/knuth/OFL.txt) |

---

<div align="center">

Creado por [Renzo Osorio Valdez](https://github.com/renzoov).

Web independiente, sin relación con la ACM, que concede el Premio Turing.

</div>
