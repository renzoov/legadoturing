export const BUSCADORES = [
  { nombre: 'La barra', idea: 'Buscador y tres desplegables en una línea que te acompaña al bajar.' },
  { nombre: 'Las etiquetas', idea: 'Todos los temas y décadas a la vista, con su color y cuántas personas hay en cada uno.' },
  { nombre: 'El casillero', idea: 'El mueble de una oficina de correos: cada tema tiene su casilla llena de sellos. Elegido, con las bandejas pequeñas.' },
  { nombre: 'La frase', idea: 'Se filtra completando una frase, como si se lo pidieras a alguien.' },
  { nombre: 'El panel', idea: 'Una columna a la izquierda con todas las opciones y los resultados al lado.' },
  { nombre: 'La línea de años', idea: 'Las 60 ediciones en una gráfica de sellos. Arrastra los extremos para elegir los años.' },
  { nombre: 'La gran pregunta', idea: 'Un solo campo enorme. Entiende nombres, temas, países y años, y sugiere mientras escribes.' },
  { nombre: 'El mapa', idea: 'Un mapa hecho de sellos: cada país es uno, con las personas que nacieron allí.' },
  { nombre: 'Ordenar la colección', idea: 'No esconde a nadie: vuelve a ordenar los sellos por década, tema, país o nombre.' },
  { nombre: 'La mesa', idea: 'Las 81 caras siempre a la vista en pequeño. Al filtrar, se quedan encendidas las que coinciden.' },
];
// Columna y fila de cada país en el mapa de sellos (12 × 6), en su posición aproximada
export const MAPA: Record<string, [number, number]> = { 'Canadá': [2, 2], 'Estados Unidos': [1, 3], Venezuela: [3, 5], Noruega: [6, 1], 'Reino Unido': [5, 2], Dinamarca: [6, 2], Letonia: [8, 2], 'Países Bajos': [6, 3], Polonia: [7, 3], Francia: [5, 4], Suiza: [6, 4], 'Hungría': [7, 4], Italia: [6, 5], Grecia: [7, 5], Israel: [8, 5], India: [10, 5], China: [11, 4], 'Sri Lanka': [10, 6] };
