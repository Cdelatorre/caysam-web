// Partners de la portada. Solo EPSA es real; los demás son nombres INVENTADOS para maquetar y no pueden publicarse
// (ver CONTENIDO-PROVISIONAL.md). Cada uno lleva un estilo de logotipo tipográfico para que el mosaico no sea plano.
export interface Socio {
  nombre: string;
  /** Segunda palabra del logotipo, más pequeña */
  apellido?: string;
  sector: string;
  estilo: 'ancha' | 'fina' | 'estrecha' | 'mono' | 'circulo' | 'punto' | 'espaciada' | 'gruesa';
  real: boolean;
  enlace?: string;
}

export const socios: Socio[] = [
  { nombre: 'EPSA', sector: 'Eficiencia energética', estilo: 'ancha', real: true, enlace: '/casos/expedientes-cae/' },
  { nombre: 'velaris', apellido: 'flotas', sector: 'Transporte', estilo: 'fina', real: false },
  { nombre: 'OSTRA', apellido: 'Logística', sector: 'Logística', estilo: 'estrecha', real: false },
  { nombre: 'Quiren', apellido: 'Asesores', sector: 'Asesoría', estilo: 'mono', real: false },
  { nombre: 'Halden', apellido: 'Clínicas', sector: 'Salud', estilo: 'circulo', real: false },
  { nombre: 'teselia', sector: 'Energía', estilo: 'punto', real: false },
  { nombre: 'NUBARIA', sector: 'Seguros', estilo: 'espaciada', real: false },
  { nombre: 'Marbo', apellido: 'Industrial', sector: 'Industria', estilo: 'gruesa', real: false },
];
