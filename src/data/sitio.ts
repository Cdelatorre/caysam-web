// Datos de contacto y navegación. Todo lo marcado PROVISIONAL está inventado: ver CONTENIDO-PROVISIONAL.md.
export const sitio = {
  nombre: 'CAYSAM',
  url: 'https://caysam.es', // PROVISIONAL: dominio sin registrar
  correo: 'hola@caysam.es', // PROVISIONAL
  ciudad: 'Madrid', // PROVISIONAL
  respuesta: 'Respondemos en un día laborable.', // PROVISIONAL
};

export const navegacion = [
  { href: '/servicios/', texto: 'Servicios' },
  { href: '/metodo/', texto: 'Método 360' },
  { href: '/sectores/', texto: 'Sectores' },
  { href: '/casos/', texto: 'Casos' },
  { href: '/nosotros/', texto: 'Nosotros' },
  { href: '/diagnostico/', texto: 'Diagnóstico' },
];

export const piePagina = [
  {
    titulo: 'Servicios',
    enlaces: [
      { href: '/servicios/automatizacion/', texto: 'Automatización' },
      { href: '/servicios/inteligencia-artificial/', texto: 'Inteligencia artificial' },
      { href: '/servicios/software-a-medida/', texto: 'Software a medida' },
      { href: '/servicios/integraciones/', texto: 'Integraciones' },
      { href: '/servicios/datos/', texto: 'Datos e informes' },
      { href: '/servicios/aplicaciones/', texto: 'Aplicaciones' },
    ],
  },
  {
    titulo: 'Cómo trabajamos',
    enlaces: [
      { href: '/metodo/', texto: 'Método 360' },
      { href: '/sectores/', texto: 'Sectores' },
      { href: '/casos/', texto: 'Casos' },
    ],
  },
  {
    titulo: 'CAYSAM',
    enlaces: [
      { href: '/nosotros/', texto: 'Nosotros' },
      { href: '/contacto/', texto: 'Contacto' },
    ],
  },
  {
    titulo: 'Empezar',
    enlaces: [
      { href: '/diagnostico/', texto: 'Calcula tus horas' },
      { href: '/contacto/', texto: 'Reserva una llamada' },
    ],
  },
];
