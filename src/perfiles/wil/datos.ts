/** Lo que hay colgado en el tendedero: el nombre de cada cinta y lo que imprime la máquina. */
export const CINTAS: { nombre: string; que: string; sale: string[] }[] = [
  { nombre: 'Cuadrados', que: 'El primer cálculo, el 6 de mayo de 1949.', sale: ['0  1  4  9  16', '25  36  49  64', '81  100  121', '144  169  196'] },
  { nombre: 'Primos', que: 'De los primeros días: números que solo se dividen por uno y por sí mismos.', sale: ['2  3  5  7  11', '13  17  19  23', '29  31  37  41', '43  47  53  59'] },
  { nombre: 'Tres en raya', que: 'De 1952, de Sandy Douglas. Uno de los primeros videojuegos.', sale: ['O  X  ·', '·  O  X', '·  ·  O', 'GANA EDSAC'] },
  { nombre: 'Programa de Ken', que: 'Una broma del 1 de abril: alguien hizo un agujero de más en su cinta.', sale: ['AFLOJA, KEN.', 'LLEVO TODA LA', 'NOCHE TRABAJANDO.', 'EDSAC'] },
];
/** Cajones de la biblioteca: las clases de trozos que ya había en 1951. */
export const CAJONES = ['Leer números', 'Imprimir', 'Dividir', 'Raíces', 'Potencias', 'Logaritmos', 'Senos y cosenos', 'Contar vueltas', 'Comprobar'];
/** Una cuerda que cuelga: a es la altura en los extremos y s cuánto baja en el centro, en píxeles. */
export const cuerda = (a: number, s: number) => ({ d: `M0 ${a}Q50 ${a + 2 * s} 100 ${a}`, y: (x: number) => a + (4 * s * x * (100 - x)) / 1e4 });
