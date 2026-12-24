# Ken Thompson: texto del perfil

Aprobado por el usuario el 2026-12-24. Las fuentes de cada dato están en `ken-thompson.md`.

## 1. Entrada

**Ken Thompson**
Premio Turing 1983, compartido con Dennis Ritchie

Ganó el Turing por crear Unix, el sistema operativo cuyas ideas siguen dentro de tu teléfono. Lo empezó porque quería una máquina en la que jugar y trabajar a su gusto.

## 2. Un niño que siempre se estaba mudando

Ken Thompson nació en Nueva Orleans, Estados Unidos, el 4 de febrero de 1943. Su padre era de la Marina, y la familia iba detrás de cada destino. Hasta los 20 años, Ken nunca pasó más de uno o dos en el mismo sitio.

Lo que no cambiaba eran los juegos. En la escuela hacía cuentas en binario, solo con ceros y unos, porque le fascinaba la lógica. También abría con ganzúa las máquinas de pinball para estudiar los esquemas que había dentro.

En un pueblo de Texas, sus padres jugaban al bridge una vez por semana en un hotel. En el vestíbulo, unos señores mayores jugaban al ajedrez. Ken tenía casi la misma edad que Bobby Fischer, que ya salía en las revistas, y se preguntó por qué él no era tan bueno. Leyó un par de libros, entró en el equipo del colegio y a los seis meses lo dejó.

No volvió a competir en persona. Años después lo haría con una máquina.

## 3. Las noches de Berkeley

Estudió ingeniería eléctrica en la Universidad de California, en Berkeley. El ordenador ocupaba una sala entera. Ken iba a medianoche, cuando nadie lo usaba.

Allí programó un tres en raya en tres dimensiones. Su profesor, Elwyn Berlekamp, era el mejor jugador que conocía, así que lo despertaba a las dos de la madrugada para que jugara contra el programa. El profesor ganaba, y Ken volvía a intentarlo.

En otro juego no conseguía vencer a un compañero. Hizo el tablero un poco más corto por un lado, sin decir nada. Las pantallas de entonces eran curvas, y el otro tardó un par de derrotas en darse cuenta.

No buscaba trabajo. Un reclutador de los laboratorios Bell lo persiguió una semana y acabó presentándose en su casa. Ken avisó de que no le interesaba el puesto, pero aceptó la entrevista: era un viaje gratis para ver a sus amigos de la costa este. Al volver tenía una carta con la oferta. Entró en 1966.

## 4. Un juego de 75 dólares

En Bell lo pusieron a trabajar en Multics, un sistema enorme pensado para que muchas personas usaran a la vez el mismo ordenador. Era caro y demasiado complicado. En 1969 la empresa lo abandonó, y Ken se quedó casi sin tarea.

Así que hizo un juego, *Space Travel*: pilotabas una nave por el sistema solar e intentabas aterrizar en planetas y lunas. Iba a tirones, y cada partida gastaba unos 75 dólares de ordenador.

Buscando algo mejor encontró un PDP-7, una máquina ya vieja que casi nadie usaba, con una pantalla excelente. Él y Dennis Ritchie reescribieron el juego entero para ella. Al terminar, Ken conocía aquella máquina por dentro.

Llevaba tiempo dándole vueltas a cómo guardar y ordenar archivos. Calculó que estaba a tres semanas de tener un sistema completo. Justo entonces su mujer, Bonnie, se fue tres semanas a California con el hijo de ambos, que era un bebé. Ken dedicó una semana al editor, otra al traductor de programas y otra al núcleo.

Cuando ella volvió, existía Unix.

## 5. Unix, lo que le dio el Turing

Ken Thompson y Dennis Ritchie ganaron el Premio Turing de 1983 **por crear Unix** y por las ideas sobre sistemas operativos que demostraron con él.

Un **sistema operativo** es el programa que manda sobre los demás: guarda tus archivos, reparte la memoria y pone en marcha lo que le pides. Sin él, el ordenador no te hace caso.

En los años sesenta, muchos eran gigantes, y cada fabricante tenía el suyo. Unix fue lo contrario: tan pequeño que una persona podía leerlo entero y entenderlo.

Su idea central es sencilla. Cada programa hace una sola cosa, y puedes conectarlos como tubos: lo que sale de uno entra en el siguiente. Uno busca, otro ordena, otro cuenta. Juntos resuelven algo que nadie había previsto. La propuesta era de su compañero Doug McIlroy, que insistió durante años; Ken y los demás la pusieron en marcha en 1972.

Dennis Ritchie creó el lenguaje **C** a partir de **B**, uno anterior de Ken. En 1973 reescribieron Unix en C, y eso permitió llevarlo después a máquinas de otras marcas. Las copias se mandaban a las universidades por unos 100 dólares, más o menos lo que costaba grabar la cinta.

Se repartían el trabajo y casi nunca tocaban lo mismo. Solo una vez se despistaron y escribieron los dos el mismo programa de 20 líneas. Ken comparó las dos versiones: coincidían letra por letra.

Eso fue lo que premió el Turing: demostrar que un sistema operativo podía ser pequeño, claro y servir en máquinas distintas. Ken tenía 40 años.

## 6. Un mantel, una reina y un truco

**Todas las letras del mundo.** Una noche de septiembre de 1992, cenando en Nueva Jersey con su compañero Rob Pike, Ken resolvió en un mantel individual cómo guardar cualquier alfabeto sin estropear los textos que ya existían. En unos días funcionaba. Se llama **UTF-8**. Pike lamenta no haber guardado el mantel.

**Belle, la máquina que jugaba al ajedrez.** La construyó con Joe Condon. En 1980 ganó el campeonato mundial de ordenadores, y después fue la primera en alcanzar el nivel de maestro. Cuando Ken quiso llevarla a Moscú, la aduana de Estados Unidos la retuvo por si servía para fabricar armas. Él le dijo a un periodista que solo podría matar a alguien si la tirabas desde un avión. La frase salió en la prensa y le devolvieron la máquina, con una multa de 500 dólares.

**El truco del discurso.** Al recoger el Turing contó cómo esconder una puerta trasera en un programa sin dejar rastro en su código. La lección: «No puedes fiarte de un código que no hayas creado tú por completo. Sobre todo si viene de empresas que contratan a gente como yo».

**Go.** En 2007, ya en Google, empezó este lenguaje con Rob Pike y Robert Griesemer. La regla era que nada entraba si no convencía a los tres.

*Aviso junto a la pieza interactiva: el premio fue por Unix. UTF-8 y Go llegaron después.*

## 7. Dónde lo encuentras hoy

- **En tu teléfono.** Android funciona sobre Linux, un sistema escrito desde cero siguiendo las ideas de Unix. El iPhone y el Mac llevan dentro una parte que desciende del Unix de Berkeley.
- **En esta página.** La ñ y las tildes que estás leyendo llegan en UTF-8, igual que en el 99 % de las webs.
- **En la palabra «grep».** Es su programa para buscar texto dentro de archivos. Se lo pidieron un día, dijo que lo pensaría esa noche y lo entregó por la mañana. En realidad ya lo tenía: era una herramienta suya que no había enseñado a nadie.

## 8. Lo que hace Ken cuando no programa

**Pilotó un caza ruso.** En diciembre de 1994 viajó a Moscú con un compañero de Bell para volar en un MiG-29. Subió a 11.000 metros, rompió la barrera del sonido y le dejaron los mandos para dar una vuelta completa. «Pasó tan rápido que mi mente seguía sentada en la pista», escribió.

**Su contraseña era una jugada de ajedrez.** En 2019, unos aficionados descifraron la que aparecía en un archivo antiguo de Unix. Era `p/q2-q4!`: avanzar dos casillas el peón de la reina.

**Solo cambiaría una letra.** Una de las órdenes de Unix se llama `creat`, sin la «e» final. Cuando le preguntaron qué haría distinto si empezara otra vez, respondió: «Escribiría *creat* con e».

**Coleccionaba canciones.** En 1999 llevaba unas 20.000 de una lista de 35.000. Los abogados de Bell le dijeron que lo defenderían, pero que no irían a la cárcel por él.

Se jubiló de Bell en 2000 y en 2006 entró en Google. De su trabajo dijo en 1999: «Casi todo lo que he hecho ha sido por interés personal».

## 9. Para seguir

- **Otros premios:** Medalla Richard W. Hamming (1990), Medalla Nacional de Tecnología de Estados Unidos (1998) y Premio Japón (2011), los tres con Dennis Ritchie.
- **Para leerlo:** su discurso del Turing, «Reflections on Trusting Trust». Son tres páginas.
- **Para oírlo contar su vida:** entrevista del Computer History Museum, 2024.
- **También en Legado Turing:** Dennis Ritchie, con quien compartió el premio.
