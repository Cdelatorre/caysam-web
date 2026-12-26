// Datos de contacto y navegación. Todo lo marcado PROVISIONAL está inventado: ver CONTENIDO-PROVISIONAL.md.
export const sitio = {
  nombre: 'CAYSAM',
  url: 'https://caysam.es', // PROVISIONAL: dominio sin registrar
  correo: 'hola@caysam.es', // PROVISIONAL
  ciudad: 'Madrid', // PROVISIONAL
  respuesta: 'Respondemos en un día laborable.', // PROVISIONAL
};

export const navegacion = [
  { href: '/software-cae/', texto: 'Software de CAE' },
  { href: '/soluciones/', texto: 'Soluciones' },
  { href: '/consultores/', texto: 'Consultoras' },
  { href: '/empresas/', texto: 'Empresas' },
  { href: '/proyectos/', texto: 'Proyectos' },
  { href: '/nosotros/', texto: 'Nosotros' },
];

export const piePagina = [
  {
    titulo: 'Software de CAE',
    enlaces: [
      { href: '/software-cae/', texto: 'Cómo funciona' },
      { href: '/software-cae/#estimador', texto: 'Estimador' },
      { href: '/fichas/', texto: 'Las 119 fichas' },
    ],
  },
  {
    titulo: 'A medida',
    enlaces: [
      { href: '/soluciones/', texto: 'Soluciones' },
      { href: '/proyectos/', texto: 'Proyectos' },
    ],
  },
  {
    titulo: 'Para',
    enlaces: [
      { href: '/consultores/', texto: 'Consultoras de CAE' },
      { href: '/empresas/', texto: 'Empresas' },
    ],
  },
  {
    titulo: 'CAYSAM',
    enlaces: [
      { href: '/nosotros/', texto: 'Nosotros' },
      { href: '/contacto/', texto: 'Contacto' },
    ],
  },
];
