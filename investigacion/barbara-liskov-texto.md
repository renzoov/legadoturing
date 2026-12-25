# Barbara Liskov: texto del perfil

Escrito el 2026-12-25. Las fuentes de cada dato están en `barbara-liskov.md`.

## 1. Entrada

**Barbara Liskov**
Premio Turing 2008

Ganó el Turing por enseñar a construir programas enormes con piezas pequeñas que esconden lo que llevan dentro. Hoy casi todo el software se hace así.

## 2. «Por si acaso, mecanografía»

Barbara Liskov nació el 7 de noviembre de 1939 en Los Ángeles y creció en San Francisco. Era la mayor de cuatro hermanos.

Le gustaban las matemáticas y la ciencia. En aquellos años, lo que se esperaba de una chica era que se casara, tuviera hijos y no trabajara. Ella notaba que sus compañeros lo veían raro, y procuraba no llamar la atención.

En casa la animaban. Su padre insistió en que estudiara latín, y también mecanografía: si algún día tenía que mantenerse sola, podría ser secretaria.

En Berkeley era casi siempre la única chica de la clase, o una de dos. Sacaba las mejores notas y nadie le proponía investigar. No le dio muchas vueltas. «Tiendo a no hacer mucho caso de las señales negativas», cuenta. «Me ha ido muy bien así».

## 3. Una postal de Princeton

En 1961 quiso seguir estudiando y escribió a dos universidades. Princeton le contestó con una postal: no admitían mujeres.

Se tomó un descanso y se fue a Boston sin trabajo. Una empresa, MITRE, le hizo una prueba y la contrató para programar. No sabía nada de ordenadores. El primer día le dieron un manual y un problema.

Descubrió que le encantaba y que se le daba muy bien.

Allí se fijó en algo. Contrataron a la vez a un hombre y a una mujer, los dos con máster. Él entró como técnico, un puesto superior; ella, como programadora. «Mmm, esto no me parece del todo bien», pensó.

## 4. El final de la partida

Volvió a estudiar, esta vez en Stanford. Recuerda que el primer día subió unas escaleras junto a John McCarthy, uno de los padres de la inteligencia artificial, le preguntó si podía pagarle los estudios y él dijo que sí. «Es muy improbable que pasara de verdad así», avisa. «La memoria no es de fiar».

Su tesis fue un programa que jugaba finales de ajedrez, cuando quedan pocas piezas. Ella no sabía jugar. McCarthy lo vio como una ventaja: aprendería con libros, como tendría que hacer la máquina.

En 1968 se convirtió en una de las primeras mujeres de Estados Unidos con un doctorado en informática.

## 5. La pared, lo que le dio el Turing

Barbara Liskov ganó el Premio Turing de 2008 **por sus aportaciones a la manera de diseñar lenguajes y sistemas, sobre todo la abstracción de datos, que permite repartir un programa en piezas independientes**.

A finales de los sesenta se hablaba de «la crisis del software». Los programas crecían y nadie podía con ellos. Tocabas una línea y se rompía otra cosa muy lejos.

En los años setenta, Barbara encontró una manera de ordenar aquello. Es como un restaurante:

1. **Hay una carta.** Dice qué puedes pedir. Nada más.
2. **Hay una pared.** No ves la cocina ni puedes entrar a mover las ollas.
3. **La cocina puede cambiar.** Si ponen un horno nuevo, el cliente no se entera. El plato sigue siendo el mismo.

Cada pieza del programa es un restaurante. Las demás solo usan la carta. Así, muchas personas pueden trabajar a la vez sin pisarse.

## 6. CLU

Una idea en un papel no convence a los programadores. Hacía falta un lenguaje que la hiciera cumplir.

En 1973, ya en el MIT, reunió a tres estudiantes. Se veían cada semana para tratar un solo tema. Buscaban lo bueno y lo malo de cada solución antes de elegir.

**El nombre.** Llamaban a sus piezas «clusters», grupos. No se les ocurrió nada mejor y se quedaron con las tres primeras letras: CLU.

**La prueba.** Con el propio CLU escribieron el programa que traduce CLU. Si servía para algo tan grande, serviría para lo demás.

**La herencia.** Llegó a usarse en más de doscientos sitios, y nunca fue famoso. Pero sus ideas pasaron a lenguajes como Java, C++ o C#, que hoy usan millones de personas.

## 7. La regla de Liskov

En los ochenta la invitaron a dar una charla sobre los lenguajes orientados a objetos, que habían crecido en la otra punta del país. Se puso a leer y encontró un error.

Un artículo decía que una pila y una cola eran intercambiables. Las dos guardan cosas y las devuelven. Pero en una pila de platos coges el último que dejaste, y en la cola del pan sale quien llegó primero. «Si esperas una y te dan la otra, te vas a llevar una sorpresa», explica.

De ahí salió su regla: si dices que algo es un tipo de otra cosa, tiene que poder ocupar su sitio sin que nadie note la diferencia. Lo contó en la charla como algo de sentido común.

Hoy se estudia en todo el mundo como «el principio de sustitución de Liskov».

## 8. Cuando los ordenadores fallan

Después se dedicó a los programas que se reparten entre muchos ordenadores.

**Si uno se apaga.** Los datos se copian en varios. Con tres copias se puede perder una; con cinco, dos. Lo resolvió con su alumno Brian Oki en 1988.

**Si uno miente.** Es peor: una máquina estropeada, o en manos de un ladrón, puede decir a cada una algo distinto. En 1999, con Miguel Castro, encontró una manera práctica de que las demás se pongan de acuerdo a pesar de todo.

Aquel trabajo parecía muy teórico. Años más tarde se convirtió en la base de muchas redes de dinero digital.

## 9. Dónde lo encuentras hoy

- **En casi cualquier aplicación.** Está hecha de piezas que solo se hablan a través de su «carta».
- **En las clases de programación.** La L de «SOLID», cinco reglas para escribir buen código, es la de Liskov.
- **En la nube.** Tus fotos siguen ahí aunque se estropee un ordenador, porque hay copias que se ponen de acuerdo.
- **En las cadenas de bloques.** Varias usan variantes de su método para aguantar a los tramposos.

## 10. Para seguir

- **Su consejo:** no hagas demasiado caso de las señales negativas.
- **Otros premios:** la Medalla John von Neumann del IEEE (2004). Es doctora «honoris causa» por la Universidad Politécnica de Madrid (2018).
- **Para leerlo:** «Programming with Abstract Data Types» (1974), con Stephen Zilles, donde empieza todo.
- **También en Legado Turing:** John McCarthy, su director de tesis; Tony Hoare, Edsger Dijkstra y Niklaus Wirth, a quienes leía entonces; y Frances Allen, la primera mujer premiada.
