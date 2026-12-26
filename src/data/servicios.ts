// Los seis servicios de CAYSAM. Los ejemplos son ilustrativos: describen lo que construimos, no proyectos entregados.
// Los plazos de las respuestas son PROVISIONALES (ver CONTENIDO-PROVISIONAL.md).
export interface Servicio {
  slug: string;
  titulo: string;
  h1: string;
  resumen: string;
  entrada: string;
  antes: string;
  despues: string;
  senales: string[];
  construimos: { t: string; d: string }[];
  conecta: string[];
  medimos: string;
  caso: string;
  preguntas: { p: string; r: string }[];
}

export const servicios: Servicio[] = [
  {
    slug: 'automatizacion',
    titulo: 'Automatización de procesos',
    h1: 'Que lo repetitivo se haga solo.',
    resumen: 'Altas, conciliaciones, avisos e informes que hoy alguien hace a mano cada semana.',
    entrada:
      'Buscamos las tareas que se repiten igual cada semana y las convertimos en procesos que se ejecutan solos. Tu equipo solo interviene cuando hay algo que decidir.',
    antes: 'Cada mañana, alguien descarga los pedidos de la web, los copia en el ERP y avisa por correo al almacén.',
    despues:
      'Los pedidos entran solos en el ERP, el almacén recibe la lista a las 8:00 y a una persona solo le llegan los que tienen algún problema.',
    senales: [
      'Copiáis los mismos datos en dos o más programas.',
      'Hay tareas que solo sabe hacer una persona, y cuando falta se paran.',
      'Los informes de cada semana se preparan a mano con varias hojas de cálculo.',
      'Os enteráis tarde de lo que falla: un cobro, un plazo o un pedido.',
    ],
    construimos: [
      { t: 'Altas sin teclear', d: 'Clientes, proveedores, pedidos o empleados dados de alta en todos los sistemas a la vez.' },
      { t: 'Conciliaciones', d: 'Banco contra facturas, albaranes contra pedidos, horas contra partes. Solo ves lo que no cuadra.' },
      { t: 'Avisos a tiempo', d: 'Un plazo que vence, un stock bajo o una factura sin cobrar, avisados a quien tiene que actuar.' },
      { t: 'Informes que se preparan solos', d: 'El informe del lunes, listo el lunes a primera hora y con las mismas cifras para todos.' },
    ],
    conecta: ['ERP', 'CRM', 'Correo y calendario', 'Hojas de cálculo', 'Banca', 'Tienda online'],
    medimos: 'Las horas que el equipo dedica a cada tarea antes y después, y los errores que hay que corregir a mano.',
    caso: 'gestiones-tasacion',
    preguntas: [
      {
        p: '¿Hay que cambiar los programas que usamos?',
        r: 'Casi nunca. Automatizamos sobre lo que ya tenéis y solo proponemos cambiar algo si ahorra más de lo que cuesta el cambio.',
      },
      {
        p: '¿Qué pasa cuando la automatización se encuentra un caso raro?',
        r: 'Se detiene y se lo pasa a una persona con lo que ha encontrado. Nada se resuelve a ciegas.',
      },
      {
        p: '¿Cuánto se tarda en tener la primera automatización funcionando?',
        r: 'Las sencillas, entre dos y tres semanas. Empezamos por la que más horas libera para que se note pronto.',
      },
    ],
  },
  {
    slug: 'inteligencia-artificial',
    titulo: 'Inteligencia artificial',
    h1: 'IA para el trabajo pesado. Las decisiones, para las personas.',
    resumen: 'Lectura de documentos, agentes que vigilan fuentes y asistentes que responden con tus datos.',
    entrada:
      'Usamos modelos de lenguaje donde de verdad ahorran tiempo: leer, clasificar, resumir y buscar. Lo que propone la IA queda pendiente hasta que una persona lo revisa.',
    antes: 'Una persona abre cada factura, contrato o albarán que llega por correo y copia sus datos en una hoja de cálculo.',
    despues:
      'La IA lee el documento, propone los datos y marca los que no tiene claros. La persona revisa y confirma en segundos.',
    senales: [
      'Recibís muchos documentos distintos: facturas, contratos, partes o pedidos.',
      'Alguien dedica horas a leer boletines, webs o correos buscando algo concreto.',
      'Las mismas preguntas internas se responden a mano una y otra vez.',
      'Tenéis mucha información escrita y nadie encuentra nada.',
    ],
    construimos: [
      { t: 'Lectura de documentos', d: 'Los datos de facturas, contratos o certificados, con el fragmento del documento del que sale cada uno.' },
      { t: 'Agentes que vigilan', d: 'Cada mañana, las ayudas, licitaciones o noticias que os afectan, con su enlace y una persona responsable.' },
      { t: 'Asistente interno', d: 'Preguntas en lenguaje normal sobre vuestros procedimientos y datos, con la respuesta y su fuente.' },
      { t: 'Clasificación de correo', d: 'Solicitudes ordenadas por tema y urgencia, con un borrador de respuesta listo para revisar.' },
    ],
    conecta: ['Correo', 'Gestor documental', 'Carpetas compartidas', 'CRM', 'Webs y boletines públicos', 'Gestor de tareas'],
    medimos: 'Qué parte de lo que propone la IA se confirma sin cambios, el tiempo por documento y los errores que detecta la revisión.',
    caso: 'expedientes-cae',
    preguntas: [
      {
        p: '¿La IA decide algo por su cuenta?',
        r: 'No. Propone y una persona confirma. Cada dato que entra en tus sistemas queda registrado con quién lo validó y cuándo.',
      },
      {
        p: '¿Adónde van nuestros documentos?',
        r: 'Los tratamos solo para lo acordado y trabajamos con proveedores que no usan tus datos para entrenar sus modelos. Te lo dejamos por escrito.',
      },
      {
        p: '¿Y si se equivoca?',
        r: 'Antes de ponerla en marcha medimos cuánto acierta con tus documentos. Lo que no tiene claro lo marca para que lo mire una persona.',
      },
    ],
  },
  {
    slug: 'software-a-medida',
    titulo: 'Software a medida',
    h1: 'Si ningún programa encaja, lo hacemos a tu medida.',
    resumen: 'Plataformas web para tu equipo o tus clientes, cuando el mercado no tiene lo que necesitas.',
    entrada:
      'Hay procesos que son la razón de ser de una empresa y no caben en un programa estándar. Para esos construimos plataformas propias, con el código y los datos a tu nombre.',
    antes: 'El proceso principal de la empresa vive en un Excel de 30 pestañas que solo entiende quien lo creó.',
    despues:
      'Una plataforma web con cada paso del proceso, sus permisos y su historial. Cualquiera del equipo sabe en qué punto está cada caso.',
    senales: [
      'Vuestro proceso principal vive en hojas de cálculo enormes.',
      'Habéis probado programas estándar y ninguno se adapta sin forzarlo.',
      'Queréis ofrecer a vuestros clientes un portal o un servicio digital.',
      'Necesitáis saber quién hizo qué y cuándo, por normativa o por calidad.',
    ],
    construimos: [
      { t: 'Plataformas de gestión', d: 'Expedientes, proyectos, obras o pedidos con sus estados, permisos por papel e historial de cambios.' },
      { t: 'Portales para clientes', d: 'Para que tus clientes suban documentos, sigan su caso y descarguen lo suyo sin llamarte.' },
      { t: 'Motores de cálculo', d: 'Reglas de negocio o normas convertidas en cálculos que explican de dónde sale cada cifra.' },
      { t: 'Documentos generados', d: 'Informes, contratos o expedientes que se rellenan solos con los datos del sistema.' },
    ],
    conecta: ['ERP', 'CRM', 'Firma electrónica', 'Pasarela de pago', 'API públicas', 'Identidad y accesos'],
    medimos: 'El tiempo de cada caso de principio a fin, los casos que se atascan y en qué paso, y el uso real de cada función.',
    caso: 'expedientes-cae',
    preguntas: [
      {
        p: '¿De quién es el código?',
        r: 'Tuyo. El código, los datos y la documentación quedan a tu nombre, y puedes llevártelos a otro proveedor cuando quieras.',
      },
      {
        p: '¿Cuánto tarda un proyecto así?',
        r: 'Depende del alcance. Trabajamos en entregas cortas: en pocas semanas ves una primera versión con tus datos y decides cómo seguir.',
      },
      {
        p: '¿Quién lo mantiene después?',
        r: 'Nosotros, si quieres, con un acuerdo de mantenimiento. Si prefieres hacerlo con tu equipo, te lo dejamos todo documentado.',
      },
    ],
  },
  {
    slug: 'integraciones',
    titulo: 'Integraciones',
    h1: 'Que tus programas hablen entre sí.',
    resumen: 'CRM, ERP, banco, tienda o telemetría conectados: cada dato se escribe una sola vez.',
    entrada:
      'Conectamos los sistemas que ya usáis para que la información pase sola de uno a otro. Si un dato cambia en un sitio, cambia en todos.',
    antes:
      'El cliente se da de alta en el CRM, luego en el ERP y luego en el programa de facturación. Tres veces, con tres erratas distintas.',
    despues: 'Se da de alta una vez. Los demás sistemas lo reciben al momento y, si algo no encaja, avisan.',
    senales: [
      'El mismo cliente o producto aparece distinto en cada programa.',
      'Exportáis a Excel para importar en otro sitio.',
      'Un proveedor os da sus datos por API, pero nadie los aprovecha.',
      'Cambiar de programa da miedo porque todo está atado a mano.',
    ],
    construimos: [
      { t: 'Conexiones entre sistemas', d: 'CRM con ERP, tienda con almacén, banco con contabilidad: al momento o cada noche, según convenga.' },
      { t: 'Datos de plataformas externas', d: 'Telemetría, logística, pagos o administración pública, traídos solos a tus sistemas.' },
      { t: 'Migraciones', d: 'Pasar de un programa a otro sin perder el historial ni parar la empresa.' },
      { t: 'Registro de cada intercambio', d: 'Qué se envió, cuándo y qué contestó el otro sistema, para encontrar un fallo en minutos.' },
    ],
    conecta: ['ERP', 'CRM', 'Banca', 'Tienda online', 'Telemetría y sensores', 'Administración pública'],
    medimos: 'Los datos que todavía se teclean, los errores de sincronización y lo que tarda un cambio en llegar a todos los sistemas.',
    caso: 'expedientes-cae',
    preguntas: [
      {
        p: '¿Y si uno de nuestros programas no tiene API?',
        r: 'Hay otras vías: exportaciones automáticas, correo, acceso a la base de datos o, como último recurso, automatizar la pantalla. Lo vemos en el diagnóstico.',
      },
      {
        p: '¿Qué pasa si un sistema se cae?',
        r: 'Los intercambios se guardan y se reintentan solos. Si algo falla varias veces, avisa a una persona con el detalle.',
      },
    ],
  },
  {
    slug: 'datos',
    titulo: 'Datos e informes',
    h1: 'Las cifras de la empresa, juntas y fiables.',
    resumen: 'Cuadros de mando, informes automáticos y preguntas a tus datos en lenguaje normal.',
    entrada:
      'Reunimos la información que hoy está repartida entre programas y hojas de cálculo, la limpiamos y la llevamos a donde se toman las decisiones.',
    antes: 'Cada departamento llega a la reunión con su cifra de ventas, y ninguna coincide.',
    despues: 'Una sola cifra, actualizada cada mañana, con el origen de cada número y los permisos de quién puede verla.',
    senales: [
      'Cada departamento tiene su versión de los números.',
      'Preparar el informe mensual lleva días.',
      'Las decisiones se toman con datos de hace semanas.',
      'Para responder una pregunta sencilla hay que pedírsela a alguien de sistemas.',
    ],
    construimos: [
      { t: 'Almacén de datos', d: 'La información de la empresa en un solo sitio, limpia y actualizada sola.' },
      { t: 'Cuadros de mando', d: 'Las cifras que importan a cada área, con su definición escrita para que todos midan lo mismo.' },
      { t: 'Informes automáticos', d: 'El cierre de mes, el informe para el banco o el de dirección, generados el día que tocan.' },
      { t: 'Preguntas en lenguaje normal', d: '«¿Qué clientes han comprado menos este trimestre?», con la tabla y la consulta que la respalda.' },
    ],
    conecta: ['ERP', 'CRM', 'Hojas de cálculo', 'Bases de datos', 'Herramientas de analítica', 'Carpetas compartidas'],
    medimos: 'Los días que tarda el informe de cierre, las cifras que no cuadran entre áreas y el uso real de cada cuadro de mando.',
    caso: 'gestiones-tasacion',
    preguntas: [
      {
        p: '¿Necesitamos un equipo de datos?',
        r: 'No. Montamos el sistema para que se mantenga solo y os enseñamos a leerlo y a hacerle preguntas.',
      },
      {
        p: '¿Quién puede ver qué?',
        r: 'Cada persona ve lo que le corresponde por su papel. Lo definimos contigo al principio y queda registrado.',
      },
    ],
  },
  {
    slug: 'aplicaciones',
    titulo: 'Aplicaciones web y móviles',
    h1: 'Aplicaciones que la gente quiere usar.',
    resumen: 'Para tu equipo en la calle o para tus clientes, en el móvil o en el navegador.',
    entrada:
      'Diseñamos y programamos aplicaciones pensadas para quien las usa de verdad: el técnico con guantes, el cliente con prisa o el comercial entre dos visitas.',
    antes: 'Los técnicos apuntan en papel las mediciones de la obra y alguien las pasa a limpio por la tarde.',
    despues:
      'Las suben desde el móvil con foto y ubicación, aunque no haya cobertura. Cuando el técnico vuelve, ya están en la oficina.',
    senales: [
      'Parte de tu equipo trabaja fuera de la oficina y apunta en papel.',
      'Tus clientes te llaman para cosas que podrían consultar solos.',
      'Tenéis una aplicación que nadie usa porque es lenta o complicada.',
      'Queréis lanzar un servicio digital nuevo.',
    ],
    construimos: [
      { t: 'Apps para equipos de campo', d: 'Partes, inspecciones, fotos y firmas desde el móvil, con o sin conexión.' },
      { t: 'Apps para clientes', d: 'Reservas, seguimiento de pedidos, pagos y avisos, con tu marca.' },
      { t: 'Aplicaciones web', d: 'Herramientas internas que funcionan en cualquier navegador, sin instalar nada.' },
      { t: 'Mejora de apps existentes', d: 'Revisamos la que ya tenéis: rendimiento, accesibilidad y lo que impide que se use.' },
    ],
    conecta: ['Tu plataforma o ERP', 'Mapas y ubicación', 'Pagos', 'Notificaciones', 'Cámara y documentos', 'Identidad y accesos'],
    medimos: 'Las personas que la usan cada semana, las tareas que se completan sin ayuda y el tiempo que lleva cada una.',
    caso: 'app-television',
    preguntas: [
      {
        p: '¿iOS, Android o web?',
        r: 'Lo que use tu gente. Muchas veces basta una aplicación web que se instala en el móvil, y es más barata de mantener.',
      },
      {
        p: '¿Funciona sin cobertura?',
        r: 'Si hace falta, sí: guarda los datos en el teléfono y los envía cuando vuelve la conexión.',
      },
    ],
  },
];

export const servicioPorSlug = (slug: string) => servicios.find((s) => s.slug === slug)!;
