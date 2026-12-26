// El método 360: seis fases que vuelven a empezar. Los plazos son orientativos y PROVISIONALES.
export interface Fase {
  t: string;
  hacemos: string;
  tu: string;
  recibes: string;
  duracion: string;
}

export const fases: Fase[] = [
  {
    t: 'Entender',
    hacemos: 'Nos sentamos con quien hace el trabajo y medimos cuántas horas se van en cada tarea.',
    tu: 'Nos enseñas el trabajo real, con sus excepciones.',
    recibes: 'Un mapa del proceso con las horas que se pierden y dónde.',
    duracion: '1 a 2 semanas',
  },
  {
    t: 'Diseñar',
    hacemos: 'Decidimos qué conviene automatizar y qué no, y cuánto tiempo ahorraría cada cosa.',
    tu: 'Eliges por dónde empezar.',
    recibes: 'Una propuesta por escrito: alcance, plazos y horas que se liberan.',
    duracion: '1 semana',
  },
  {
    t: 'Construir',
    hacemos: 'Programamos en entregas cortas y te enseñamos cada una funcionando.',
    tu: 'Pruebas cada entrega con casos reales.',
    recibes: 'Una primera versión con tus datos en pocas semanas.',
    duracion: '3 a 10 semanas',
  },
  {
    t: 'Conectar',
    hacemos: 'Lo unimos al CRM, al ERP, al correo y a lo que ya usáis.',
    tu: 'Nos das acceso a los sistemas, con los permisos justos.',
    recibes: 'Un solo sistema, sin copiar datos de un programa a otro.',
    duracion: '1 a 3 semanas',
  },
  {
    t: 'Acompañar',
    hacemos: 'Formamos al equipo y resolvemos lo que surge en el uso diario.',
    tu: 'Lo usas y nos cuentas lo que estorba.',
    recibes: 'Soporte directo con quien lo ha programado.',
    duracion: 'El primer mes',
  },
  {
    t: 'Mejorar',
    hacemos: 'Comparamos las horas reales con las previstas y ajustamos.',
    tu: 'Decides la siguiente mejora.',
    recibes: 'Un informe de ahorro y la siguiente mejora, propuesta.',
    duracion: 'Cada trimestre',
  },
];
