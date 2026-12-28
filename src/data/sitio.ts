// Direcciones del sitio y del repositorio, en un solo lugar.
// Al comprar el dominio propio, se cambia SITIO aquí.
export const SITIO = 'https://legadoturing.pages.dev';
export const REPO = 'https://github.com/renzoov/legadoturing';
export const PERFIL = 'https://github.com/renzoov';
export const NOMBRE = 'Legado Turing';
/** Código que da Google Search Console al elegir «Etiqueta HTML»: solo lo que va dentro de content="…". Vacío, no se pone nada. */
export const VERIFICA_GOOGLE = 'McwpwESwYo4q7OFdGEw4CE0jT2RRsDECF_Nkye1Trrs';
export const QUE_ES = 'El Premio Turing es el «Nobel de la informática». Desde 1966 reconoce a las personas cuyas ideas hicieron posible la tecnología que usas cada día.';

export const NAV = [
  { texto: 'Ganadores', url: '/#ganadores' },
  { texto: 'Temas', url: '/temas' },
  { texto: 'Conexiones', url: '/conexiones' },
  { texto: 'El premio', url: '/sobre-el-premio' },
];

/** Página para elegir qué tipo de problema reportar (formularios en .github/ISSUE_TEMPLATE/) */
export const REPORTAR = `${REPO}/issues/new/choose`;

/** Abre el formulario «Error en un perfil» con la página y el título ya completados. */
export function reportarPerfil(ruta: string, nombre: string): string {
  const q = new URLSearchParams({ template: '1-error-perfil.yml', title: `[Perfil] ${nombre}: `, pagina: `${SITIO}${ruta}` });
  return `${REPO}/issues/new?${q}`;
}
