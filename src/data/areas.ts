// Áreas de una empresa: lo que solemos ver en cada una y lo que construimos. Ejemplos habituales, no clientes concretos.
export interface Area {
  id: string;
  nombre: string;
  vemos: string[];
  construimos: string[];
  servicios: string[];
}

export const areas: Area[] = [
  {
    id: 'comercial',
    nombre: 'Comercial',
    vemos: [
      'El CRM se actualiza tarde y a medias.',
      'Cada oferta se prepara copiando la anterior.',
      'Nadie sabe qué clientes llevan meses sin comprar.',
    ],
    construimos: [
      'Informes de visita dictados al salir del cliente que actualizan el CRM.',
      'Ofertas que se generan con los precios vigentes.',
      'Avisos de clientes que dejan de comprar.',
    ],
    servicios: ['automatizacion', 'inteligencia-artificial', 'datos'],
  },
  {
    id: 'operaciones',
    nombre: 'Operaciones',
    vemos: [
      'Pedidos y partes que se pasan a mano de un programa a otro.',
      'Incidencias de las que os enteráis por teléfono.',
      'La planificación, en una pizarra o en un Excel.',
    ],
    construimos: [
      'Pedidos que entran solos en el ERP.',
      'Una app para el equipo que trabaja fuera.',
      'Un panel con el estado de cada trabajo al momento.',
    ],
    servicios: ['integraciones', 'aplicaciones', 'automatizacion'],
  },
  {
    id: 'finanzas',
    nombre: 'Finanzas',
    vemos: [
      'El banco se concilia a mano cada semana.',
      'Las facturas de proveedores se teclean una a una.',
      'El cierre de mes lleva días.',
    ],
    construimos: [
      'Conciliación automática: solo ves lo que no cuadra.',
      'Lectura de facturas con IA y revisión de una persona.',
      'El informe de cierre, listo el día 1.',
    ],
    servicios: ['automatizacion', 'inteligencia-artificial', 'datos'],
  },
  {
    id: 'personas',
    nombre: 'Personas',
    vemos: [
      'Cada alta de empleado se repite en cinco sitios.',
      'Las vacaciones y ausencias se piden por correo.',
      'Las mismas preguntas internas, cada semana.',
    ],
    construimos: [
      'Un alta única que llega a todos los sistemas.',
      'Un portal del empleado para vacaciones y documentos.',
      'Un asistente que responde con vuestros procedimientos.',
    ],
    servicios: ['automatizacion', 'aplicaciones', 'inteligencia-artificial'],
  },
  {
    id: 'clientes',
    nombre: 'Atención al cliente',
    vemos: [
      'Correos que se pierden o se contestan tarde.',
      'Clientes que llaman para saber cómo va lo suyo.',
      'Respuestas distintas a la misma pregunta.',
    ],
    construimos: [
      'Una bandeja ordenada por tema y urgencia.',
      'Un portal para que el cliente siga su caso.',
      'Borradores de respuesta listos para revisar.',
    ],
    servicios: ['inteligencia-artificial', 'software-a-medida', 'integraciones'],
  },
  {
    id: 'direccion',
    nombre: 'Dirección',
    vemos: [
      'Cada área llega a la reunión con su propia cifra.',
      'Se decide con datos de hace semanas.',
      'Proyectos de tecnología de los que nadie sabe si ahorran.',
    ],
    construimos: [
      'Un cuadro de mando con una sola versión de los números.',
      'Informes que llegan solos el día que tocan.',
      'Las horas medidas antes y después de cada mejora.',
    ],
    servicios: ['datos', 'software-a-medida', 'automatizacion'],
  },
];
