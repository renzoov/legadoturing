# Leslie Lamport: texto del perfil

Escrito el 2026-12-28. Las fuentes de cada dato están en `leslie-lamport.md`.

## 1. Entrada

**Leslie Lamport**
Premio Turing 2013

Ganó el Turing por poner orden entre muchos ordenadores que trabajan a la vez. Uno de sus inventos funciona como la máquina de números de una panadería.

## 2. Válvulas de segunda mano

Leslie Lamport nació el 7 de febrero de 1941 en Nueva York, hijo de inmigrantes. Su padre quería ser médico, pero llegó la crisis y acabó en una tintorería. Sus compañeros lo llamaban Doc.

En el instituto, Leslie leyó un libro sobre lógica y quiso construir un ordenador. Se presentó en las oficinas de IBM y pidió ayuda. Allí cambiaban las válvulas cada cierto tiempo, aunque siguieran funcionando, y le regalaron un puñado de las viejas.

Con un amigo consiguió montar un contador, y poco más. Pero cuando pidió plaza en el MIT, aquello gustó mucho a quienes lo entrevistaron.

El verano antes de empezar trabajó en la compañía eléctrica de Nueva York, cambiando cintas en un ordenador IBM 705. A la hora de comer, cuando la máquina quedaba libre, aprendió solo a programarla. Su primer programa calculó el número *e* con unos 125 decimales, los que cabían en la máquina.

## 3. La panadería

En 1972 Lamport leyó en una revista una solución a un problema famoso: cómo evitar que dos programas usen lo mismo a la vez. Le pareció complicadísima. Escribió otra muy sencilla y la envió.

El editor se la devolvió con una nota: tenía un fallo. Lamport se enfadó consigo mismo y no paró hasta dar con una buena.

La idea sale de las tiendas con números. Al entrar, coges un número. Te toca cuando el tuyo es el más bajo. Pero hay un truco: aquí nadie reparte los números. Cada cliente mira los de los demás y se pone uno más. Si dos miran a la vez, sacan el mismo, y entonces pasa primero el que va antes por orden alfabético.

Desde entonces, Lamport no se fía de una idea hasta que la demuestra. Enseñó la demostración a un compañero, Anatol Holt. «Eso no puede ser», le dijo. Se fue a casa a buscar el error. Nunca lo encontró.

## 4. ¿Qué pasó antes?

Dos ordenadores guardan cada uno su propia hora, y nunca coinciden del todo. Si los dos anotan una compra, ¿cuál fue la primera?

Lamport había estudiado la relatividad de Einstein. Allí, dos personas pueden no estar de acuerdo en qué pasó antes. Solo hay una cosa segura: si algo causa otra cosa, va antes.

En 1978 lo llevó a los ordenadores. Olvida la hora. Cada máquina lleva un simple contador y lo manda en sus mensajes. Quien recibe un número más alto que el suyo, lo adelanta. Así, la respuesta siempre va después de la pregunta.

Su colega <a href="/jim-gray">Jim Gray</a> le contó que había oído dos opiniones de ese artículo: que era una obviedad y que era brillante. Lamport no discute ninguna de las dos.

## 5. Generales que mienten

Varios generales rodean una ciudad. Tienen que atacar todos o retirarse todos, y solo pueden hablar con mensajeros. Pero alguno es un traidor y manda mensajes falsos. ¿Cómo se ponen de acuerdo los leales?

Es el problema de un avión con varios ordenadores cuando uno se estropea y da datos sin sentido. Lamport, Robert Shostak y Marshall Pease demostraron que con tres no hay solución. Para aguantar a un traidor hacen falta cuatro.

Al principio los generales iban a ser albaneses. Lamport pensó que nadie se ofendería, porque Albania era un país cerrado al mundo. Un compañero le recordó que también hay albaneses fuera de Albania. Y se convirtieron en bizantinos.

## 6. Lo que le dio el Turing

Leslie Lamport ganó el Premio Turing de 2013 **por sus ideas fundamentales sobre los sistemas con muchos ordenadores trabajando a la vez**.

Antes de él, esos sistemas parecían un caos. Lamport les puso nombres, reglas y demostraciones. Con ellas se puede saber qué va antes de qué, seguir funcionando cuando una máquina falla y comprobar que todas las copias digan lo mismo.

Él lo resumió con una broma: un sistema distribuido es aquel en el que un ordenador que ni sabías que existía puede dejar inútil el tuyo.

## 7. La isla de Paxos

A finales de los ochenta quiso demostrar que algo era imposible: que un grupo de ordenadores se pusiera de acuerdo aunque algunos se cayeran. No lo consiguió. En su lugar, encontró la forma de hacerlo.

La contó como un cuento. En la isla griega de Paxos había un parlamento cuyos diputados entraban y salían a su antojo. Aun así, sus leyes nunca se contradecían. Bastaba con que cada ley la aprobara más de la mitad: entre dos mayorías siempre hay alguien que estuvo en ambas y se acuerda.

Para presentarla se vistió de arqueólogo, con sombrero y petaca, al estilo de Indiana Jones. Fue un desastre. La gente recordaba el sombrero y no la idea.

En 1990 envió el artículo. Le pidieron quitar lo de la isla. Se molestó por la falta de humor y lo guardó. Se publicó en 1998, con la isla dentro. Hoy esa idea sostiene sistemas de Google, Microsoft y Amazon.

## 8. El asno que no elige

¿Te has quedado dudando ante un semáforo en ámbar, sin saber si frenar o seguir? Lamport escribió un artículo sobre eso.

Lo llamó «El principio de Buridan», por un cuento antiguo: un asno justo en medio de dos montones de heno se muere de hambre porque no sabe a cuál ir. Decidir entre dos cosas casi iguales puede tardar tanto como se quiera, y a los ordenadores también les pasa.

Lo escribió en 1984. Una revista famosa lo rechazó. Uno de los expertos dijo que quizá fuera una broma muy elaborada. Se publicó en 2012.

## 9. LaTeX, por el camino

A principios de los ochenta Lamport quería escribir un libro. Usaba TeX, el programa de Donald Knuth para componer páginas con fórmulas, y se hizo unos atajos para no pelearse con los detalles.

Los atajos salieron tan bien que un editor le propuso publicar el manual. Aquello se llamó LaTeX. Hoy lo usan los matemáticos, los físicos y los informáticos de medio mundo para escribir sus artículos.

El libro que quería escribir es otra historia. Este se le cruzó por el camino.

## 10. Dónde lo encuentras hoy

- **En la nube.** Cuando guardas algo, hay varias copias en varias máquinas. Un acuerdo como el de Paxos hace que todas digan lo mismo.
- **En los apuntes de ciencias.** Si un artículo tiene fórmulas bonitas, casi seguro que está hecho con LaTeX.
- **En las cadenas de bloques.** Bitcoin y las demás intentan resolver, a su manera, el problema de los generales bizantinos.
- **Antes de programar.** Creó TLA+, un lenguaje para describir un sistema con matemáticas y encontrar los fallos antes de escribirlo. Lo usan en Amazon y en Microsoft.

## 11. Para seguir

- **Su consejo:** pensar y escribir antes de programar. Un sistema sin plan, dice, es solo un montón de código.
- **Un poco más de él:** en la universidad llegó muy flaco y decidió ponerse fuerte: vela, kárate y esquí de fondo. Se jubiló de Microsoft en enero de 2025, a punto de cumplir 84 años.
- **Para leerlo:** «My Writings», su página personal, donde comenta con mucha guasa casi todo lo que ha publicado.
- **También en Legado Turing:** <a href="/edsger-w-dijkstra">Edsger Dijkstra</a>, que planteó el problema de la panadería; <a href="/donald-knuth">Donald Knuth</a>, el autor de TeX; y <a href="/barbara-liskov">Barbara Liskov</a>, que llegó a una idea parecida a Paxos.
