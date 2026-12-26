// Casos. «proyecto» es trabajo de CAYSAM; «experiencia» es trabajo previo de una persona del equipo, contado sin datos
// de la empresa. Nombres de terceros solo con permiso escrito: ver CONTENIDO-PROVISIONAL.md.
export interface Caso {
  slug: string;
  sector: string;
  tipo: 'proyecto' | 'experiencia';
  titulo: string;
  resumen: string;
  entrada: string;
  cifras: { valor: string; texto: string }[];
  partida: string;
  construimos: { t: string; d: string }[];
  resultado: string;
  servicios: string[];
}

export const tipoCaso = {
  proyecto: 'Proyecto de CAYSAM',
  experiencia: 'Experiencia del equipo',
};

export const casos: Caso[] = [
  {
    slug: 'expedientes-cae',
    sector: 'Energía',
    tipo: 'proyecto',
    titulo: 'Expedientes de ahorro energético en 8 horas en lugar de 40.',
    resumen:
      'Una plataforma que prepara los expedientes de Certificados de Ahorro Energético con la fórmula oficial y deja al consultor revisar y firmar.',
    entrada:
      'Un expediente de Certificados de Ahorro Energético (CAE) obliga a reunir meses de datos de cada vehículo o edificio, aplicar la fórmula de la ficha oficial y justificar cada exclusión. Con EPSA, consultora de eficiencia energética, convertimos ese trabajo en una plataforma.',
    cifras: [
      { valor: '8 h', texto: 'por expediente, frente a unas 40 a mano (estimación hasta cerrar los primeros)' },
      { valor: '119', texto: 'fichas oficiales del catálogo recogidas en la plataforma' },
      { valor: '6', texto: 'pasos, del alta del cliente al paquete para la verificadora' },
    ],
    partida:
      'Cada expediente se montaba en hojas de cálculo: exportaciones de telemetría, tickets de combustible, los requisitos de la ficha comprobados uno a uno y documentos oficiales rellenados a mano. Un error en un vehículo obligaba a repasarlo todo.',
    construimos: [
      { t: 'Datos que llegan solos', d: 'La flota, los kilómetros y los litros llegan de las plataformas de telemetría, sin exportar nada.' },
      { t: 'La fórmula oficial, explicada', d: 'El cálculo sigue la ficha al pie de la letra y enseña de dónde sale cada cifra.' },
      { t: 'Exclusiones con su motivo', d: 'Cada vehículo que no cumple queda fuera con el requisito de la ficha que incumple.' },
      { t: 'Documentos que lee la IA', d: 'Facturas y certificados leídos con IA, pendientes de que una persona los confirme.' },
      { t: 'El paquete listo', d: 'Los documentos oficiales rellenados conservando sus fórmulas, listos para la verificadora.' },
    ],
    resultado:
      'El consultor deja de copiar datos y dedica su tiempo a lo que exige criterio: revisar, decidir y conseguir las firmas. La plataforma está en piloto; las horas son una estimación hasta cerrar los primeros expedientes.',
    servicios: ['software-a-medida', 'integraciones', 'inteligencia-artificial'],
  },
  {
    slug: 'gestiones-tasacion',
    sector: 'Inmobiliario y finanzas',
    tipo: 'experiencia',
    titulo: '9.878 gestiones resueltas solas en un mes.',
    resumen: 'Automatizaciones en el departamento tecnológico de una sociedad de tasación homologada por el Banco de España.',
    entrada:
      'Ángel Guzmán, socio de CAYSAM, dirige el departamento tecnológico de una sociedad de tasación homologada por el Banco de España. Allí ha montado automatizaciones que resuelven solas buena parte de las gestiones diarias.',
    cifras: [{ valor: '9.878', texto: 'gestiones resueltas por automatizaciones en septiembre de 2026' }],
    partida:
      'Una tasación pasa por muchas manos: el encargo, la documentación, la visita, la revisión y la entrega. Cada paso generaba correos, comprobaciones y avisos que alguien hacía a mano.',
    construimos: [
      { t: 'Encargos que se ordenan solos', d: 'Cada solicitud entra, se clasifica y llega a quien le corresponde.' },
      { t: 'Plazos vigilados', d: 'Avisos antes de que un plazo venza, no después.' },
      { t: 'Comprobaciones automáticas', d: 'Los datos se revisan antes de pasar al siguiente paso.' },
    ],
    resultado:
      'Las personas se dedican a los casos que necesitan criterio. El resto se resuelve solo y queda registrado.',
    servicios: ['automatizacion', 'datos', 'integraciones'],
  },
  {
    slug: 'app-television',
    sector: 'Medios y telecomunicaciones',
    tipo: 'experiencia',
    titulo: 'Nueve años construyendo una aplicación de televisión a gran escala.',
    resumen: 'Desarrollo de la aplicación de televisión en streaming de una gran operadora de telecomunicaciones.',
    entrada:
      'Carlos de la Torre, socio de CAYSAM, lleva nueve años desarrollando software en una gran operadora de telecomunicaciones, en la aplicación con la que sus clientes ven la televisión.',
    cifras: [{ valor: '9 años', texto: 'desarrollando software en producción, a gran escala' }],
    partida:
      'Una aplicación que usa mucha gente a la vez no puede fallar en directo ni tardar en abrir. Cada cambio tiene que probarse, medirse y publicarse sin que nadie lo note.',
    construimos: [
      { t: 'Rendimiento', d: 'Que abra rápido y responda igual con mucha gente conectada a la vez.' },
      { t: 'Publicaciones sin cortes', d: 'Cambios frecuentes que llegan a los usuarios sin interrupciones.' },
      { t: 'Muchos sistemas conectados', d: 'Catálogo, derechos, pagos y recomendaciones trabajando juntos.' },
    ],
    resultado:
      'Esa forma de trabajar, probar, medir y publicar a menudo, es la que aplicamos en cada proyecto de CAYSAM, sea grande o pequeño.',
    servicios: ['aplicaciones', 'software-a-medida', 'integraciones'],
  },
];

export const casoPorSlug = (slug: string) => casos.find((c) => c.slug === slug)!;
