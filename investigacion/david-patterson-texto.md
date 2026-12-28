# David Patterson: texto del perfil

Escrito el 2026-12-25. Las fuentes de cada dato están en `david-patterson.md`.

## 1. Entrada

**David Patterson**
Premio Turing 2017, junto a John Hennessy

Ganó el Turing por demostrar, con John Hennessy, que un procesador va más rápido si solo sabe hacer cosas sencillas. Casi todos los móviles del mundo funcionan así.

## 2. Una clase cancelada

David Patterson nació el 16 de noviembre de 1947 y creció en Evergreen Park, cerca de Chicago. Después se mudó a California. En el instituto practicaba lucha y conoció a Linda. Siguen casados.

Pensaba estudiar matemáticas y ser actuario, la profesión que soñaba su padre. No sabía muy bien qué era eso.

En 1967, en la Universidad de California en Los Ángeles, le cancelaron una asignatura. Para llenar el hueco se apuntó a una de ordenadores. Había que programar con tarjetas de cartón. «Aquí está. Esto es lo mío», pensó. Y se apuntó a todas las que encontró.

## 3. Un doctor por accidente

Se había casado muy joven y pagaba las facturas trabajando en una fábrica. Un día le dijo a un profesor que ojalá pudiera ganarse la vida con los ordenadores. El profesor fue de despacho en despacho hasta encontrarle un trabajo.

«Si no lo hubiera hecho, no estaría donde estoy», dice. En su familia, acabar la carrera ya era un acontecimiento.

La misma semana de su graduación nació su primer hijo. Siguió estudiando un poco más, y luego otro poco. Cuando le preguntó a Linda si debía hacer el doctorado, ella contestó: «Si eres lo bastante listo, adelante».

## 4. «Pobres, pero con orgullo»

Al terminar, en 1976, envió solicitudes a muchas universidades. Alguien le dijo en una cena que Stanford «no era para gente como tú y como yo».

Linda, que era de la zona, tenía una corazonada: acabarían en Berkeley. Él le explicó que eso no funcionaba así. Berkeley no llamaba. «Llama tú», insistió ella. Llamó, y le dieron el puesto.

El sueldo era bajo y sus hermanas ya tenían casa. Le propuso a Linda buscar trabajo en una empresa. Ella le hizo dos preguntas. ¿Se puede pasar de la empresa a Berkeley? No. ¿Y de Berkeley a la empresa? Sí. «Entonces seremos pobres, pero con orgullo».

Se quedó allí cuarenta años.

## 5. Menos es más, lo que le dio el Turing

David Patterson ganó el Premio Turing de 2017, con John Hennessy, **por crear una forma de diseñar procesadores midiendo en lugar de opinando, y por los procesadores RISC que salieron de ella**.

Un procesador obedece órdenes muy simples: suma, copia, compara. En los años setenta, los fabricantes añadían órdenes cada vez más complicadas. Parecía lógico: cuanto más supiera hacer, mejor.

En 1979, David pasó unos meses en una de esas empresas y vio el problema. Las órdenes complicadas estaban llenas de errores. Escribió un artículo sobre cómo repararlas y se lo rechazaron: era una forma tonta de hacer procesadores.

«Las dos cosas son verdad», pensó. Así que le dio la vuelta:

1. **Medir.** Con sus alumnos contó qué órdenes usaban los programas de verdad. Casi siempre, las más simples.
2. **Quitar.** Se quedó con unas pocas órdenes sencillas, todas parecidas.
3. **Encadenar.** Como todas tardan lo mismo, el procesador puede ir empezando una antes de acabar la anterior.

Hacen falta más órdenes, pero cada una tarda mucho menos. Al final se gana. Lo llamó RISC: ordenador con pocas órdenes.

## 6. La colada

¿Por qué encadenar va más rápido? En los libros que escribió con John Hennessy lo explican con la ropa sucia.

Cuatro amigos tienen que lavar, secar, doblar y guardar. Si cada uno espera a que el anterior acabe del todo, se les hace de madrugada. Pero, en cuanto la lavadora queda libre, el siguiente ya puede meter su ropa.

Nadie lava más deprisa. Solo se aprovecha cada máquina. Un procesador hace lo mismo con las órdenes, miles de millones de veces por segundo.

## 7. Un chip hecho en clase

David quería fabricar el procesador, pero una universidad no es una fábrica. Se le ocurrió un truco: convertirlo en asignatura. En las clases hay fechas de entrega de verdad.

Sus alumnos lo diseñaron en unos meses. Se llamó RISC-I y en 1981 ya era un chip real. Cuando funcionó, le pareció magia.

La industria se enfadó. «La gente nos gritaba», recuerda. Les decían que aquellas ideas eran peligrosas y que hacían daño. Para él, tanta pelea fue la mejor publicidad.

Entre sus alumnas de aquellos años estaba Shafi Goldwasser, que contó qué órdenes usaban más los programas. Ganó el Turing cinco años antes que él.

## 8. Muchos discos baratos

A finales de los ochenta miró hacia otra pieza: los discos donde se guardan los datos. Los grandes eran carísimos. ¿Y si se usaran muchos pequeños y baratos?

**La pega.** Con cuarenta discos hay cuarenta veces más averías.

**La solución.** Repartir los datos y añadir unos cuantos de más, calculados a partir de los otros. Si un disco se rompe, se reconstruye lo que tenía.

**El nombre.** Lo hizo con Randy Katz y Garth Gibson, y lo llamaron RAID. Se usa en servidores de todo el mundo.

## 9. Trabajar en equipo

Dice que lo aprendió luchando. Aunque en la lucha se compite solo, él siempre estuvo en buenos equipos. Casi todos sus libros y artículos llevan más de una firma.

**La pesa.** En 2013, con 65 años, batió récords de levantamiento de peso de California para su edad.

**La bicicleta.** Su padre tardaba una hora en llegar al trabajo. Él decidió vivir a distancia de bici del suyo. También pedaleó durante años en una carrera solidaria contra la esclerosis múltiple, y varias veces fue quien más dinero reunió.

**Google.** Se jubiló de Berkeley en 2016 y se fue a Google, donde trabajó con procesadores para inteligencia artificial.

## 10. Dónde lo encuentras hoy

- **En tu móvil.** Casi seguro que lleva un procesador ARM, que es un RISC.
- **En casi todos los chips nuevos.** Cuando le dieron el premio, más del 99 % de los que se fabricaban seguían estas ideas.
- **En los servidores.** Los discos en RAID evitan que se pierdan datos cuando uno falla.
- **En RISC-V.** Un diseño nacido en Berkeley que cualquiera puede usar gratis para hacer su propio procesador.

## 11. Para seguir

- **Su consejo:** haz algo que te apasione. Si no te importa mucho, es difícil que salga bien.
- **Otros premios:** el Fronteras del Conocimiento de la Fundación BBVA (2020) y el Premio Charles Stark Draper (2022), los dos con John Hennessy.
- **Para leerlo:** «Computer Organization and Design», con John Hennessy, donde está el ejemplo de la colada.
- **También en Legado Turing:** <a href="/john-l-hennessy">John Hennessy</a>, su compañero; <a href="/shafi-goldwasser">Shafi Goldwasser</a>, que trabajó en su proyecto; y <a href="/john-cocke">John Cocke</a>, que tuvo antes una idea parecida en IBM.
