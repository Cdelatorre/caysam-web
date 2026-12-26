// Sectores. Lo que «vemos» y lo que «construimos» son situaciones habituales, no clientes concretos.
// Solo los sectores con «caso» tienen trabajo publicado.
export interface Sector {
  id: string;
  nombre: string;
  vemos: string[];
  construimos: string[];
  caso?: string;
}

export const sectores: Sector[] = [
  {
    id: 'energia',
    nombre: 'Energía y eficiencia',
    vemos: ['Expedientes y certificaciones montados en hojas de cálculo.', 'Datos de consumo repartidos entre telemetría, facturas y contadores.'],
    construimos: ['Plataformas de expedientes con la normativa dentro.', 'Lectura de facturas energéticas con IA.'],
    caso: 'expedientes-cae',
  },
  {
    id: 'inmobiliario',
    nombre: 'Inmobiliario y finanzas',
    vemos: ['Encargos que pasan por muchas manos y muchos correos.', 'Plazos que se controlan de memoria.'],
    construimos: ['Flujos de encargo automáticos, con avisos de plazo.', 'Lectura de escrituras, notas simples y documentación.'],
    caso: 'gestiones-tasacion',
  },
  {
    id: 'medios',
    nombre: 'Medios y telecomunicaciones',
    vemos: ['Muchos sistemas que tienen que entenderse al momento.', 'Aplicaciones con mucha gente conectada a la vez.'],
    construimos: ['Aplicaciones web y móviles a gran escala.', 'Integraciones de catálogo, pagos y clientes.'],
    caso: 'app-television',
  },
  {
    id: 'transporte',
    nombre: 'Transporte y logística',
    vemos: ['Datos de telemetría que nadie aprovecha.', 'Albaranes y partes de entrega en papel.'],
    construimos: ['Telemetría conectada a facturación y mantenimiento.', 'Apps de reparto con firma y foto.'],
  },
  {
    id: 'industria',
    nombre: 'Industria',
    vemos: ['Partes de producción y de calidad en papel o en Excel.', 'Pedidos a proveedores que se repiten a mano.'],
    construimos: ['Registro de producción desde la planta.', 'Avisos de stock y pedidos automáticos.'],
  },
  {
    id: 'comercio',
    nombre: 'Distribución y comercio',
    vemos: ['Pedidos de varios canales que se pasan a mano al ERP.', 'Un stock en la tienda online y otro en el almacén.'],
    construimos: ['Pedidos de todos los canales en un solo sitio.', 'Stock sincronizado y avisos de rotura.'],
  },
  {
    id: 'despachos',
    nombre: 'Asesorías, despachos y consultoras',
    vemos: ['Documentos de clientes que llegan por correo y se archivan a mano.', 'Horas facturables que se apuntan tarde o nunca.'],
    construimos: ['Portal de clientes con lectura de documentos.', 'Registro de horas conectado con la facturación.'],
  },
  {
    id: 'construccion',
    nombre: 'Construcción e instalaciones',
    vemos: ['Mediciones y fotos de obra que se pasan a limpio en la oficina.', 'Certificaciones de obra preparadas a mano.'],
    construimos: ['App de obra que funciona sin conexión, con fotos y firmas.', 'Certificaciones generadas con los datos de la obra.'],
  },
  {
    id: 'salud',
    nombre: 'Salud y clínicas',
    vemos: ['Citas, recordatorios y facturas a aseguradoras gestionados a mano.', 'La información de cada paciente repartida en varios programas.'],
    construimos: ['Recordatorios y confirmaciones automáticas.', 'Agenda, historia y facturación conectadas, con los permisos que exige la ley.'],
  },
  {
    id: 'educacion',
    nombre: 'Educación y formación',
    vemos: ['Matrículas, becas y certificados que se tramitan a mano.', 'El seguimiento del alumnado en hojas sueltas.'],
    construimos: ['Matrícula en línea con su documentación.', 'Certificados que se generan y se envían solos.'],
  },
  {
    id: 'agro',
    nombre: 'Agroalimentación',
    vemos: ['La trazabilidad de los lotes, en papel.', 'Partes de campo que llegan tarde a la oficina.'],
    construimos: ['Trazabilidad del campo al cliente.', 'App de campo con ubicación y fotos.'],
  },
  {
    id: 'turismo',
    nombre: 'Hostelería y turismo',
    vemos: ['Reservas de varios canales cuadradas a mano.', 'Compras sin previsión, según lo que falta ese día.'],
    construimos: ['Reservas de todos los canales en un solo calendario.', 'Previsión de compras con los datos de venta.'],
  },
];
