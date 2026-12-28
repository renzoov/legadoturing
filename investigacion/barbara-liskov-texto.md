# Barbara Liskov: texto del perfil

Escrito el 2026-12-25 y rehecho el 2026-12-27. Las fuentes de cada dato están en `barbara-liskov.md`.

## 1. Entrada

**Barbara Liskov**
Premio Turing 2008

Ganó el Turing por enseñar a construir programas enormes con piezas que esconden lo que llevan dentro, como un restaurante esconde su cocina.

## 2. «Por si acaso, mecanografía»

Nació en 1939 en Los Ángeles y creció en San Francisco. Era la mayor de cuatro hermanos y le gustaban las matemáticas.

Su padre insistió en que aprendiera a escribir a máquina: si un día tenía que mantenerse sola, podría ser secretaria.

En la universidad, en Berkeley, era casi siempre la única chica de la clase, o una de dos. «Tiendo a no hacer mucho caso de las señales negativas», cuenta. «Me ha ido muy bien así».

## 3. Princeton dijo que no

En 1961 quiso seguir estudiando y escribió a dos universidades. Princeton le contestó que no admitía mujeres.

Se fue a Boston sin trabajo. Una empresa, MITRE, le hizo una prueba y la contrató para programar. No sabía nada de ordenadores: el primer día le dieron un manual y un problema.

Descubrió que le encantaba, y que se le daba muy bien.

## 4. El final de la partida

Volvió a estudiar, en Stanford. Su tesis fue un programa que jugaba finales de ajedrez, cuando quedan pocas piezas.

Ella no sabía jugar. A John McCarthy, su director, le pareció una ventaja: aprendería con libros, como tendría que hacer la máquina.

En 1968 se convirtió en una de las primeras mujeres de Estados Unidos con un doctorado en informática.

## 5. Una carta y una pared

Barbara Liskov ganó el Premio Turing de 2008 **por sus aportaciones a la manera de diseñar lenguajes y sistemas, sobre todo la abstracción de datos, que permite hacer un programa con piezas independientes**.

A finales de los sesenta los programas crecían y nadie podía con ellos. Tocabas una línea y se rompía otra cosa muy lejos. Su solución se parece a un restaurante:

1. **Hay una carta.** Dice qué puedes pedir. Nada más.
2. **Hay una pared.** No puedes entrar a mover las ollas.
3. **La cocina puede cambiar.** Si ponen un horno nuevo, el plato sigue siendo el mismo.

Cada pieza del programa es un restaurante, y las demás solo usan la carta. Así pueden trabajar muchas personas a la vez sin pisarse.

## 6. CLU

Una idea en un papel no convence a los programadores. Hacía falta un lenguaje que la hiciera cumplir. En 1973, ya en el MIT, reunió a tres estudiantes y empezaron a inventarlo.

- **El nombre.** Llamaban a sus piezas «clusters», grupos. Se quedaron con las tres primeras letras.
- **La prueba.** Con el propio CLU escribieron el programa que traduce CLU.
- **La herencia.** Nunca fue famoso, pero sus ideas pasaron a Java, C++ y C#, que hoy usan millones de personas.

## 7. La regla que lleva su nombre

En los ochenta la invitaron a dar una charla. Para prepararla leyó lo que hacían otros, y encontró un error: un artículo decía que una pila y una cola eran intercambiables.

No lo son. En una pila de platos coges el último que dejaste. En la cola del pan sale quien llegó primero. Si esperas una y te dan la otra, te llevas una sorpresa.

De ahí salió su regla: si algo dice ser un tipo de otra cosa, tiene que poder ocupar su sitio sin que nadie lo note.

Años después le llegó un correo: «¿Es este el significado correcto del principio de sustitución de Liskov?». Así se enteró de que su regla tenía nombre.

## 8. Cuando un ordenador miente

Después se dedicó a los programas repartidos entre muchos ordenadores. Si uno se apaga, los otros tienen copias. Eso lo resolvió en 1988 con su alumno Brian Oki.

Lo peor es que uno mienta: que siga encendido, parezca sano y dé respuestas falsas. En 1999, con Miguel Castro, encontró una manera práctica de aguantarlo. Con cuatro ordenadores, puede mentir uno.

## 9. «Será mejor que te sientes»

Un día sonó el teléfono. Era Brian Randell, un colega al que no veía desde hacía años. «Será mejor que te sientes», le dijo. Había ganado el Turing.

Su marido se puso a leer lo que se decía en internet. Alguien se quejaba: «¿Por qué le han dado el premio? Si esto ya lo sabe todo el mundo».

A Barbara le pareció el mejor de los elogios. Sus alumnos ni siquiera sabían que hubo un tiempo en que se programaba de otra manera.

## 10. Dónde la encuentras hoy

- **En casi cualquier aplicación.** Está hecha de piezas que solo se hablan a través de su «carta».
- **En las clases de programación.** La L de «SOLID», cinco reglas para escribir buen código, es la de Liskov.
- **En la nube.** Tus fotos siguen ahí aunque se estropee un ordenador, porque hay copias que se ponen de acuerdo.
- **En las cadenas de bloques.** Varias usan variantes de su método para aguantar a los tramposos.

## 11. Para seguir

- **En sus palabras:** la <a href="https://amturing.acm.org/pdf/LiskovTuringTranscript.pdf" target="_blank" rel="noopener">entrevista del Premio Turing</a>, en inglés.
- **Donde empieza todo:** «Programming with Abstract Data Types» (1974), escrito con Stephen Zilles.
- **También en Legado Turing:** <a href="/john-mccarthy">John McCarthy</a>, su director de tesis; <a href="/edsger-w-dijkstra">Edsger Dijkstra</a> y <a href="/niklaus-wirth">Niklaus Wirth</a>, a quienes leía entonces; y <a href="/frances-allen">Frances Allen</a>, la primera mujer premiada.
