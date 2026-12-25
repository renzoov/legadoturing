// Las formas de los signos. Punto y coma comparten la misma secuencia de curvas, así una se convierte en la otra.
export const COMA = [50, 0, 78, 0, 100, 22, 100, 52, 100, 100, 70, 136, 20, 150, 18, 147, 16, 144, 14, 141, 45, 126, 62, 108, 64, 92, 58, 97, 52, 99, 46, 99, 18, 98, 0, 77, 0, 50, 0, 22, 22, 0, 50, 0];
export const PUNTO = [50, 0, 78, 0, 100, 22, 100, 50, 100, 68, 90, 84, 75, 93, 73, 94, 72, 95, 70, 96, 65, 98, 60, 99, 55, 99.7, 52, 100, 49, 100, 46, 99.8, 20, 98, 0, 76, 0, 50, 0, 22, 22, 0, 50, 0];
export const trazo = (n: number[]) => `M${n[0]} ${n[1]}C${n.slice(2).join(' ')}Z`;
/** Frases de «Epigrams on Programming» (1982), con su número en la lista. Traducción propia. */
export const FRASES: [number, string][] = [
  [1, 'La constante de una persona es la variable de otra.'], [7, 'Es más fácil escribir un programa mal que entender uno bien hecho.'], [15, 'Todo debería construirse de arriba abajo, menos la primera vez.'],
  [19, 'Un lenguaje que no cambia tu forma de pensar no merece la pena aprenderlo.'], [31, 'La sencillez no va antes que la complejidad, sino después.'], [40, 'Hay dos formas de escribir programas sin errores. Solo funciona la tercera.'],
  [46, 'Programar, como hacer chistes, es un juego de palabras.'], [48, 'El mejor libro para aprender a programar es «Alicia en el país de las maravillas». Pero es que es el mejor libro para aprender cualquier cosa.'], [54, 'Cuidado con el pozo de brea de Turing: allí todo es posible, pero nada interesante es fácil.'],
  [58, 'Los tontos ignoran la complejidad. Los prácticos la sufren. Algunos la evitan. Los genios la eliminan.'], [63, 'Cuando escribimos programas que «aprenden», resulta que aprendemos nosotros y ellos no.'], [79, 'Un año dedicado a la inteligencia artificial basta para creer en Dios.'],
  [93, 'Si alguien pide un lenguaje en el que solo haya que decir lo que quiere, dale una piruleta.'], [95, 'No tengas buenas ideas si no estás dispuesto a hacerte responsable de ellas.'], [101, 'Si fracasas, es fácil: trabaja para mejorar. Si aciertas, también: has resuelto el problema equivocado. Trabaja para mejorar.'], [116, 'Crees que sabes cuando aprendes, estás más seguro cuando escribes, más aún cuando enseñas, y del todo cuando programas.'],
];
