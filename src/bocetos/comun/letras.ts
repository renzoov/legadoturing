// Tanda 3. Todas de Google Fonts, con licencia abierta. e = escala del título, para comparar con un tamaño visual parecido.
export interface Letra { nombre: string; idea: string; g: string; t: string; x: string; p?: number; e?: number; il?: number; s?: string }
export const LETRAS: Letra[] = [
  { nombre: 'Passion One y Barlow', idea: 'La provisional: gruesa, compacta y alegre, con un texto estrecho que aprovecha el espacio.', g: 'family=Passion+One&family=Barlow+Semi+Condensed:wght@400;500;600', t: 'Passion One', x: 'Barlow Semi Condensed' },
  { nombre: 'Bowlby One y Work Sans', idea: 'Muy negra y ancha, como un cartel de imprenta. Es la más ruidosa.', g: 'family=Bowlby+One&family=Work+Sans:wght@400;500;600', t: 'Bowlby One', x: 'Work Sans', e: 0.68, il: 1.06, s: '-.02em' },
  { nombre: 'Alfa Slab One y Zilla Slab', idea: 'Remates cuadrados, como los sellos y los telegramas antiguos.', g: 'family=Alfa+Slab+One&family=Zilla+Slab:wght@400;500;600', t: 'Alfa Slab One', x: 'Zilla Slab', e: 0.72, il: 1.06 },
  { nombre: 'Limelight y Josefin Sans', idea: 'Art déco: sellos de correo aéreo de los años treinta.', g: 'family=Limelight&family=Josefin+Sans:wght@400;500;600', t: 'Limelight', x: 'Josefin Sans', e: 0.8, il: 1.04 },
  { nombre: 'Abril Fatface y Karla', idea: 'Contraste elegante entre trazos gruesos y finos, como un sello grabado.', g: 'family=Abril+Fatface&family=Karla:wght@400;500;600', t: 'Abril Fatface', x: 'Karla', e: 0.88, il: 0.98, s: '-.01em' },
  { nombre: 'Big Shoulders e Instrument Sans', idea: 'Alta y estrecha: caben títulos enormes en poco ancho.', g: 'family=Big+Shoulders+Display:wght@800&family=Instrument+Sans:wght@400;500;600', t: 'Big Shoulders Display', x: 'Instrument Sans', p: 800, e: 1.12, il: 0.92 },
  { nombre: 'Bungee y Overpass', idea: 'Letra de rótulo urbano, toda en mayúsculas.', g: 'family=Bungee&family=Overpass:wght@400;500;600', t: 'Bungee', x: 'Overpass', e: 0.64, il: 1.06, s: '-.02em' },
  { nombre: 'Lilita One y Nunito', idea: 'Redondeada y cercana. Es la más amable para quien no sabe del tema.', g: 'family=Lilita+One&family=Nunito:wght@400;500;600;700', t: 'Lilita One', x: 'Nunito', e: 0.88, il: 0.98 },
  { nombre: 'Chakra Petch e IBM Plex Sans', idea: 'Esquinas cortadas, de aire técnico. Es la que más habla de computadoras.', g: 'family=Chakra+Petch:wght@700&family=IBM+Plex+Sans:wght@400;500;600', t: 'Chakra Petch', x: 'IBM Plex Sans', p: 700, e: 0.8, il: 1, s: '-.02em' },
  { nombre: 'Young Serif y Figtree', idea: 'Con remates suaves y cálidos, de libro de historias.', g: 'family=Young+Serif&family=Figtree:wght@400;500;600', t: 'Young Serif', x: 'Figtree', e: 0.8, il: 1.04, s: '-.02em' },
];
