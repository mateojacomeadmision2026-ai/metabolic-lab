/** Datos compartidos entre la escena 3D y la vista 2D del laboratorio mitocondrial. */
export type StructureId = 'externa' | 'interna' | 'crestas' | 'matriz' | 'imm' | 'c1' | 'c2' | 'c3' | 'c4' | 'atpasa' | 'q' | 'cytc';

export interface Structure {
  id: StructureId;
  name: string;
  color: string;
  description: string;
}

export const STRUCTURES: Structure[] = [
  { id: 'externa', name: 'Membrana externa', color: '#94a3b8', description: 'Bicapa lisa con porinas (VDAC) que dejan pasar moléculas pequeñas (< 5 kDa): es permeable a iones y metabolitos.' },
  { id: 'imm', name: 'Espacio intermembrana', color: '#fbbf24', description: 'Compartimento entre ambas membranas. Recibe los protones bombeados por los complejos I, III y IV; aloja el citocromo c.' },
  { id: 'interna', name: 'Membrana interna', color: '#60a5fa', description: 'Impermeable a protones; rica en cardiolipina. Contiene la cadena respiratoria, la ATP sintasa y transportadores (ANT, transportador de fosfato).' },
  { id: 'crestas', name: 'Crestas', color: '#3b82f6', description: 'Pliegues de la membrana interna que aumentan su superficie. Los dímeros de ATP sintasa se concentran en los bordes curvados de las crestas.' },
  { id: 'matriz', name: 'Matriz', color: '#a78bfa', description: 'Contiene el ciclo de Krebs, la PDH, la β-oxidación, ADN mitocondrial y ribosomas. Aquí se regeneran NADH y FADH2.' },
  { id: 'c1', name: 'Complejo I (NADH deshidrogenasa)', color: '#f97316', description: 'Oxida NADH, reduce ubiquinona y bombea 4 H⁺ por par de electrones. Inhibido por rotenona.' },
  { id: 'c2', name: 'Complejo II (succinato deshidrogenasa)', color: '#fb923c', description: 'Enzima del ciclo de Krebs. Transfiere electrones del FADH2 unido a la ubiquinona. No bombea protones.' },
  { id: 'q', name: 'Ubiquinona (coenzima Q)', color: '#facc15', description: 'Transportador liposoluble que difunde dentro de la membrana desde los complejos I y II hasta el III.' },
  { id: 'c3', name: 'Complejo III (citocromo bc1)', color: '#ef4444', description: 'Transfiere electrones del ubiquinol al citocromo c mediante el ciclo Q; libera 4 H⁺ al espacio intermembrana por par de electrones.' },
  { id: 'cytc', name: 'Citocromo c', color: '#ec4899', description: 'Proteína soluble del espacio intermembrana que lleva un electrón cada vez del complejo III al IV.' },
  { id: 'c4', name: 'Complejo IV (citocromo c oxidasa)', color: '#dc2626', description: 'Reduce O2 a H2O y bombea 2 H⁺ por par de electrones. Inhibido por cianuro y monóxido de carbono.' },
  { id: 'atpasa', name: 'ATP sintasa (complejo V)', color: '#eab308', description: 'El flujo de H⁺ por Fo hace girar el rotor; los cambios conformacionales de F1 sintetizan ATP (catálisis rotacional). ≈ 8 H⁺ por vuelta en humanos (anillo c8), 3 ATP por vuelta.' },
];

export const STRUCTURE_BY_ID = Object.fromEntries(STRUCTURES.map((s) => [s.id, s])) as Record<StructureId, Structure>;

export interface MitoStep {
  title: string;
  text: string;
  focus: StructureId[];
  /** Qué partículas se muestran en la animación conceptual. */
  show: { electrons: boolean; protonsOut: boolean; protonsIn: boolean; atp: boolean };
}

export const STEPS: MitoStep[] = [
  { title: '1 · Entrada de NADH y FADH2', text: 'El ciclo de Krebs, la PDH y la β-oxidación generan NADH y FADH2 en la matriz. Son los donadores de electrones de la cadena.', focus: ['matriz', 'c1', 'c2'], show: { electrons: false, protonsOut: false, protonsIn: false, atp: false } },
  { title: '2 · Transporte de electrones', text: 'Los electrones pasan de NADH al complejo I (o de FADH2 al II), luego a la ubiquinona, al complejo III, al citocromo c y al complejo IV, siguiendo potenciales redox crecientes.', focus: ['c1', 'c2', 'q', 'c3', 'cytc', 'c4'], show: { electrons: true, protonsOut: false, protonsIn: false, atp: false } },
  { title: '3 · Bombeo de protones', text: 'La energía liberada por los electrones impulsa el bombeo de protones desde la matriz al espacio intermembrana: 4 (CI) + 4 (CIII) + 2 (CIV) = 10 H⁺ por NADH.', focus: ['c1', 'c3', 'c4', 'imm'], show: { electrons: true, protonsOut: true, protonsIn: false, atp: false } },
  { title: '4 · Gradiente electroquímico', text: 'Se crea la fuerza protón-motriz (Δp ≈ 150–200 mV): componente eléctrico (Δψ, matriz negativa) y químico (ΔpH ≈ 0,5–1, matriz más alcalina).', focus: ['imm', 'interna'], show: { electrons: false, protonsOut: true, protonsIn: false, atp: false } },
  { title: '5 · Flujo por la ATP sintasa', text: 'Los protones regresan a la matriz a favor del gradiente a través de Fo, que gira como un rotor. Es el único camino significativo si la membrana está intacta (salvo fugas y desacoplantes).', focus: ['atpasa'], show: { electrons: false, protonsOut: false, protonsIn: true, atp: false } },
  { title: '6 · Síntesis de ATP', text: 'La rotación del eje γ cambia la conformación de las subunidades β de F1 (abierta, laxa, tensa) y se forma ATP a partir de ADP + Pi. El ANT intercambia ATP por ADP con el citosol.', focus: ['atpasa', 'matriz'], show: { electrons: false, protonsOut: false, protonsIn: true, atp: true } },
];
