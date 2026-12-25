# Tony Hoare: texto del perfil

Escrito el 2026-12-25. Las fuentes de cada dato están en `tony-hoare.md`.

## 1. Entrada

**Tony Hoare**
Premio Turing 1980

Ganó el Turing por enseñar a definir y diseñar lenguajes de programación con la exactitud de las matemáticas. También inventó una de las formas más rápidas de ordenar una lista. Había estudiado latín, griego y filosofía.

## 2. De Ceilán a los clásicos

Charles Antony Richard Hoare nació el 11 de enero de 1934 en Colombo, en la actual Sri Lanka, que entonces era colonia británica. Su abuelo materno cultivaba té.

En casa lo llamaban Antony. Usó Tony casi toda la vida, pero no lo hizo oficial hasta jubilarse. La reina lo había nombrado caballero y pensó que «sir Tony» sonaba mejor que «sir Antony».

Estudió en Oxford lo que allí llaman «Greats»: latín, griego, historia y filosofía. Le atrapó la lógica. Quería saber cuándo un razonamiento es seguro del todo.

En el servicio militar tenía un tío capitán de la Marina que le ayudó a entrar en un curso. No era de barcos. Era de ruso.

## 3. Un sofá en Moscú

Gracias a ese ruso consiguió una beca en la Universidad de Moscú. Allí trabajó en un problema muy nuevo: que un ordenador tradujera de un idioma a otro.

Para traducir una frase había que ordenar sus palabras y buscarlas después en un diccionario enorme. ¿Cómo se ordenan muy deprisa?

Lo pensó en el sofá de su habitación. La primera idea fue ir cambiando parejas vecinas. Demasiado lento. La segunda le gustó más: elegir un elemento y repartir los demás en dos montones, los menores a un lado y los mayores al otro. Después, repetir lo mismo con cada montón.

Escribió la primera parte. No supo cómo llevar la cuenta de los montones que quedaban pendientes. Tendría que esperar.

## 4. Una apuesta de seis peniques

En 1960 volvió a Inglaterra y entró en Elliott Brothers, que fabricaba ordenadores pequeños. Su jefe le encargó programar un método para ordenar que ya existía.

Tony lo hizo y, al entregarlo, dijo: «Creo que conozco una manera más rápida». «Te apuesto seis peniques a que no», contestó el jefe. Tony se la explicó. Ganó la moneda.

La pieza que faltaba la encontró en un curso, leyendo cómo funcionaba un lenguaje nuevo, Algol 60: un programa podía llamarse a sí mismo. Escribió el suyo allí mismo y se lo enseñó con timidez a uno de los profesores. Lo miró, lo volvió a mirar y llamó a otro: «Peter, ven aquí».

Lo llamó Quicksort. Cuando le preguntaban si echaba de menos no tener un doctorado, decía que Quicksort había sido un buen sustituto.

## 5. Si, haz, entonces: lo que le dio el Turing

Tony Hoare ganó el Premio Turing de 1980 **por sus aportaciones fundamentales a la definición y el diseño de los lenguajes de programación**.

Casi todo el mundo prueba un programa así: lo ejecuta y mira si falla. Tony quería algo más firme. Un puente no se comprueba solo pasando camiones por encima; antes se calcula.

En 1969 propuso describir cada trozo de programa con tres partes:

1. **Si...** Lo que tiene que ser verdad antes de empezar.
2. **Haz...** El programa.
3. **Entonces...** Lo que será verdad al terminar.

Con ese trío y unas pocas reglas se puede demostrar que un programa hace lo que promete, como se demuestra un teorema. Se llama «lógica de Hoare».

## 6. Cinco filósofos con hambre

A veces muchos programas trabajan a la vez y se estorban. Hay un cuento famoso para explicarlo. La idea fue de Edsger Dijkstra, y Tony le dio la forma con la que se conoce hoy.

Cinco filósofos se sientan a una mesa redonda. Hay un plato de espaguetis para cada uno y un solo tenedor entre cada dos platos. Para comer hacen falta dos tenedores.

Todos cogen a la vez el de su izquierda. Todos esperan el de su derecha. Nadie lo suelta. Se mueren de hambre con la comida delante.

Tony buscó cómo organizar programas para que eso no pase, y en 1978 publicó una manera de hacerlo: que no compartan nada y se manden mensajes. La usan hoy lenguajes como Go.

## 7. «Mi error de mil millones de dólares»

En 1965 diseñaba un lenguaje y le tentó una idea muy cómoda: permitir que una referencia no apuntara a nada. La llamó «null».

Era tan fácil de poner que la puso. Desde entonces, millones de programas se han cerrado de golpe al buscar algo donde no había nada.

En 2009 pidió perdón en público: «Lo llamo mi error de mil millones de dólares». Pocas personas con tantos premios han contado un fallo así, delante de todos.

También se equivocó, decía, en algo más. Creyó que las empresas correrían a demostrar sus programas. No pasó. Con los años lo reconoció sin problema.

## 8. Belfast, Oxford y Cambridge

En 1968 se fue de la empresa a dar clases en Belfast. Allí escribió sus trabajos más conocidos, en años muy duros para la ciudad.

En 1977 volvió a Oxford como profesor de informática. Todavía le imponía un poco.

Se jubiló de Oxford y, en vez de descansar, se marchó a Cambridge, al laboratorio de Microsoft. Al fundador de aquel centro solo le importaba una cosa al contratar: que la persona quisiera cambiar el mundo. «Puede que yo quisiera», decía.

Se había casado en 1962 con Jill Pym, que programaba con él en Elliott. Tuvieron tres hijos. Murió el 5 de marzo de 2026, a los 92 años.

## 9. Dónde lo encuentras hoy

- **Cuando ordenas una lista.** Muchos lenguajes usan Quicksort, o un pariente suyo, para ordenar.
- **En los programas que no pueden fallar.** Trenes, aviones y chips se comprueban con ideas que vienen de su lógica.
- **En los lenguajes modernos.** Algunos, como Rust, Kotlin o Swift, obligan a tener en cuenta que puede no haber nada, para no repetir su error.
- **En los servidores.** Miles de tareas trabajan a la vez mandándose mensajes.

## 10. Para seguir

- **Su consejo:** hay dos formas de diseñar un programa. Una es hacerlo tan sencillo que esté claro que no tiene fallos. La otra, tan complicado que no se vean. La primera es mucho más difícil.
- **Otros premios:** el Premio Kioto (2000) y la Medalla John von Neumann del IEEE (2011).
- **Para leerlo:** «The Emperor's Old Clothes», su discurso del Turing, donde cuenta sus fracasos con humor.
- **También en Legado Turing:** Edsger Dijkstra y Peter Naur, sus profesores en aquel curso; Niklaus Wirth, con quien diseñó un lenguaje; y Robert Floyd, que abrió el camino.
