// Los anillos de IDS: un producto enlaza sus piezas y una pieza enlaza los productos donde se usa.
export const PRODUCTOS: Record<string, string[]> = { Ventilador: ['Motor', 'Aspas', 'Cable', 'Tornillo'], Lámpara: ['Bombilla', 'Cable', 'Tornillo'], Interruptor: ['Muelle', 'Contacto', 'Tornillo'], Timbre: ['Campana', 'Muelle', 'Cable'] };
export const esProducto = (n: string) => n in PRODUCTOS;
export const anillo = (n: string) => esProducto(n) ? PRODUCTOS[n] : Object.keys(PRODUCTOS).filter((p) => PRODUCTOS[p].includes(n));

// Las dos cintas que hacían de disco: 64 páginas. Hacia delante se pasa hasta la página; hacia atrás hay que llegar al final y empezar otra vez.
export const PAGINAS = 64;
export const pasa = (de: number, a: number) => a > de ? a - de : PAGINAS - 1 - de + a + 1;

// Guardar n piezas recorriendo cada vez el anillo desde el principio, o con una flecha a la última
export const sinFlecha = (n: number) => n * (n - 1) / 2;
