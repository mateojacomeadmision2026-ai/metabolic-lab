import { METABOLITES } from './metabolites';
import { REACTIONS } from './reactions';
import { PATHWAYS } from './pathways';
import { HORMONES } from './hormones';
import { ORGANS } from './organs';
import { REFERENCES } from './references';

export type LibraryCategory = 'enzima' | 'hormona' | 'metabolito' | 'orgánulo' | 'ruta' | 'concepto' | 'fórmula' | 'órgano' | 'referencia';

export interface LibraryEntry {
  id: string;
  category: LibraryCategory;
  title: string;
  body: string;
  tags: string[];
  /** Módulos de la aplicación donde aparece el concepto. */
  links: { label: string; to: string }[];
}

const ORGANELLES: Omit<LibraryEntry, 'category'>[] = [
  { id: 'org-mitocondria', title: 'Mitocondria', body: 'Orgánulo con doble membrana. La matriz aloja el ciclo de Krebs, la β-oxidación, la PDH, parte del ciclo de la urea y la cetogénesis; la membrana interna, plegada en crestas, contiene la cadena respiratoria y la ATP sintasa. Posee ADN propio (herencia materna).', tags: ['crestas', 'matriz', 'membrana interna', 'ADN mitocondrial'], links: [{ label: 'Laboratorio mitocondrial', to: '/laboratorio' }, { label: 'Atlas', to: '/atlas' }] },
  { id: 'org-citosol', title: 'Citosol', body: 'Fase acuosa del citoplasma. Allí ocurren la glucólisis, la vía de las pentosas, la síntesis de ácidos grasos, la síntesis y degradación del glucógeno y parte de la gluconeogénesis y del ciclo de la urea.', tags: ['citoplasma'], links: [{ label: 'Atlas', to: '/atlas' }] },
  { id: 'org-re', title: 'Retículo endoplásmico', body: 'El retículo liso aloja la glucosa-6-fosfatasa, la HMG-CoA reductasa, la elongación y desaturación de ácidos grasos y la síntesis de fosfolípidos y triacilgliceroles.', tags: ['RE liso', 'G6Pasa'], links: [{ label: 'Atlas', to: '/atlas' }] },
  { id: 'org-peroxisoma', title: 'Peroxisoma', body: 'Realiza la β-oxidación de ácidos grasos de cadena muy larga (> C22) y la síntesis de plasmalógenos. Su primera deshidrogenasa genera H2O2 en lugar de FADH2 (catalasa). Su fallo causa la adrenoleucodistrofia ligada al X y el síndrome de Zellweger.', tags: ['cadena muy larga', 'catalasa'], links: [{ label: 'Patologías', to: '/patologias' }] },
  { id: 'org-lisosoma', title: 'Lisosoma', body: 'Degrada macromoléculas con hidrolasas ácidas, incluida una pequeña fracción del glucógeno (α-glucosidasa ácida; su déficit causa la enfermedad de Pompe).', tags: ['autofagia', 'Pompe'], links: [{ label: 'Patologías', to: '/patologias' }] },
];

const CONCEPTS: Omit<LibraryEntry, 'category'>[] = [
  { id: 'c-atp', title: 'ATP como moneda energética', body: 'El ATP transfiere energía mediante la hidrólisis de sus enlaces fosfoanhídrido (ΔG°′ ≈ −30,5 kJ/mol; en la célula, ≈ −50 kJ/mol por las concentraciones reales). Se recicla continuamente: un adulto renueva aproximadamente su propio peso corporal en ATP cada día.', tags: ['energía', 'fosfoanhídrido', 'ADP'], links: [{ label: 'Motor de ATP', to: '/atp' }, { label: 'Academia', to: '/academia/atp' }] },
  { id: 'c-gibbs', title: 'Energía libre de Gibbs', body: 'ΔG indica si un proceso es espontáneo (ΔG < 0, exergónico). ΔG = ΔG°′ + RT ln Q. Una reacción con ΔG°′ positivo puede avanzar si el cociente de productos/sustratos es suficientemente bajo o si se acopla a otra exergónica.', tags: ['termodinámica', 'espontaneidad', 'acoplamiento'], links: [{ label: 'Academia', to: '/academia/gibbs' }] },
  { id: 'c-redox', title: 'Oxidación y reducción', body: 'La oxidación es la pérdida de electrones; la reducción, su ganancia. En el metabolismo, los electrones de los combustibles se transfieren a NAD⁺ y FAD, que los entregan a la cadena respiratoria.', tags: ['electrones', 'NADH', 'FADH2'], links: [{ label: 'Academia', to: '/academia/redox' }, { label: 'Laboratorio mitocondrial', to: '/laboratorio' }] },
  { id: 'c-quimiosmosis', title: 'Teoría quimiosmótica', body: 'Propuesta por Peter Mitchell (Nobel 1978): la cadena respiratoria bombea protones y crea una fuerza protón-motriz (gradiente de pH + potencial eléctrico) que la ATP sintasa utiliza para formar ATP.', tags: ['Mitchell', 'fuerza protón-motriz', 'ATP sintasa'], links: [{ label: 'Laboratorio mitocondrial', to: '/laboratorio' }] },
  { id: 'c-po', title: 'Cociente P/O', body: 'Moléculas de ATP formadas por cada átomo de oxígeno reducido. Valores experimentales actuales ≈ 2,5 (NADH) y ≈ 1,5 (FADH2/succinato), inferiores a los clásicos 3 y 2, porque incluyen el coste del transporte de ADP, ATP y Pi.', tags: ['rendimiento', 'fosforilación oxidativa'], links: [{ label: 'Motor de ATP', to: '/atp' }] },
  { id: 'c-cori', title: 'Ciclo de Cori', body: 'El lactato producido por músculo y eritrocitos llega al hígado, que lo convierte en glucosa (gluconeogénesis) y la devuelve a la sangre. Cuesta energía hepática (6 ATP equivalentes por glucosa) y se gana 2 ATP en el músculo.', tags: ['lactato', 'gluconeogénesis'], links: [{ label: 'Explorador de órganos', to: '/organos' }] },
  { id: 'c-alanina', title: 'Ciclo glucosa-alanina', body: 'El músculo transamina el piruvato a alanina, que transporta nitrógeno al hígado. Allí la alanina se convierte de nuevo en piruvato (gluconeogénesis) y el nitrógeno se excreta como urea.', tags: ['nitrógeno', 'ALT'], links: [{ label: 'Explorador de órganos', to: '/organos' }] },
  { id: 'c-randle', title: 'Ciclo glucosa-ácidos grasos (Randle)', body: 'La oxidación de ácidos grasos aumenta acetil-CoA, NADH y citrato, que inhiben PDH y PFK-1 y reducen la utilización de glucosa. Explica la competencia entre combustibles.', tags: ['competencia de sustratos'], links: [{ label: 'Simulador', to: '/simulador' }] },
  { id: 'c-crossover', title: 'Concepto de cruce (crossover)', body: 'Al aumentar la intensidad del ejercicio, la proporción de energía obtenida de carbohidratos aumenta y la de lípidos disminuye; en esfuerzos prolongados de baja intensidad ocurre lo contrario.', tags: ['ejercicio', 'combustibles'], links: [{ label: 'Metabolismo deportivo', to: '/deporte' }] },
  { id: 'c-tampon', title: 'Tampones fisiológicos', body: 'El sistema bicarbonato/CO2 es el principal tampón extracelular (pKa ≈ 6,1). La ecuación de Henderson-Hasselbalch relaciona pH, pKa y el cociente base/ácido.', tags: ['pH', 'bicarbonato'], links: [{ label: 'Academia', to: '/academia/ph' }] },
  { id: 'c-anaplerosis', title: 'Anaplerosis', body: 'Reacciones que reponen intermediarios del ciclo de Krebs, como la piruvato carboxilasa (oxalacetato) o la glutamato deshidrogenasa (α-cetoglutarato).', tags: ['Krebs', 'oxalacetato'], links: [{ label: 'Atlas', to: '/atlas' }] },
  { id: 'c-cr', title: 'Cociente respiratorio (RQ)', body: 'VCO2/VO2: 1,0 para la oxidación de carbohidratos, ≈ 0,7 para lípidos y ≈ 0,8 para proteínas. Permite estimar la mezcla de combustibles mediante calorimetría indirecta.', tags: ['calorimetría', 'RER'], links: [{ label: 'Simulador', to: '/simulador' }, { label: 'Metabolismo deportivo', to: '/deporte' }] },
  { id: 'c-met', title: 'MET', body: 'Equivalente metabólico: 1 MET ≈ 3,5 mL O2·kg⁻¹·min⁻¹ ≈ 1 kcal·kg⁻¹·h⁻¹, aproximadamente el gasto en reposo sentado.', tags: ['gasto energético'], links: [{ label: 'Metabolismo deportivo', to: '/deporte' }] },
  { id: 'c-ampk', title: 'AMPK', body: 'Sensor del estado energético celular, activado por aumento de AMP/ATP. Activa la captación de glucosa y la oxidación de ácidos grasos e inhibe vías anabólicas (ACC, HMG-CoA reductasa, mTORC1).', tags: ['sensor energético', 'ejercicio'], links: [{ label: 'Sistema endocrino', to: '/endocrino' }] },
];

const FORMULAS: Omit<LibraryEntry, 'category'>[] = [
  { id: 'f-gibbs', title: 'ΔG = ΔG°′ + RT ln Q', body: 'R = 8,314 J·mol⁻¹·K⁻¹; T en kelvin (310 K a 37 °C); Q = cociente [productos]/[sustratos].', tags: ['termodinámica'], links: [{ label: 'Academia', to: '/academia/gibbs' }] },
  { id: 'f-nernst', title: 'ΔG°′ = −n F ΔE°′', body: 'Relaciona la energía libre con la diferencia de potencial redox. n = electrones transferidos; F = 96,485 kJ·V⁻¹·mol⁻¹.', tags: ['redox'], links: [{ label: 'Academia', to: '/academia/potencial-redox' }] },
  { id: 'f-hh', title: 'pH = pKa + log([A⁻]/[HA])', body: 'Ecuación de Henderson-Hasselbalch.', tags: ['pH', 'tampón'], links: [{ label: 'Academia', to: '/academia/ph' }] },
  { id: 'f-pmf', title: 'Δp = Δψ − (2,303 RT/F) ΔpH', body: 'Fuerza protón-motriz (en mV): componente eléctrico más químico del gradiente de protones.', tags: ['quimiosmosis'], links: [{ label: 'Laboratorio mitocondrial', to: '/laboratorio' }] },
  { id: 'f-atwater', title: 'Energía (kcal) = 4·CHO + 4·Proteína + 9·Grasa (+ 2·Fibra)', body: 'Factores de Atwater generales (g). Son promedios: la energía metabolizable real varía con el alimento.', tags: ['nutrición'], links: [{ label: 'Nutrición', to: '/nutricion' }] },
  { id: 'f-mm', title: 'v = Vmax [S] / (Km + [S])', body: 'Ecuación de Michaelis-Menten: Km es la concentración de sustrato que produce la mitad de Vmax.', tags: ['enzimas', 'cinética'], links: [{ label: 'Academia', to: '/academia/enzimas' }] },
];

const enzymeEntries: LibraryEntry[] = REACTIONS.map((r) => ({
  id: `enz-${r.id}`,
  category: 'enzima',
  title: r.enzyme.charAt(0).toUpperCase() + r.enzyme.slice(1),
  body: `${r.context}${r.regulation ? ` Regulación: ${r.regulation}` : ''} Compartimento: ${r.compartment}. Cofactores: ${r.cofactors.length ? r.cofactors.join(', ') : 'ninguno destacado'}. ${r.reversible ? 'Reacción reversible.' : 'Reacción irreversible en condiciones fisiológicas.'}`,
  tags: [r.pathway, r.compartment, ...r.cofactors],
  links: [{ label: 'Ver en el atlas', to: `/atlas?r=${r.id}` }],
}));

export const LIBRARY: LibraryEntry[] = [
  ...enzymeEntries,
  ...HORMONES.map<LibraryEntry>((h) => ({ id: `hor-${h.id}`, category: 'hormona', title: h.name, body: `${h.producer}. Receptor: ${h.receptor} (${h.receptorType}). ${h.metabolicEffects.join('. ')}. ${h.feedback}`, tags: [h.chemicalClass, ...h.stimuli], links: [{ label: 'Sistema endocrino', to: `/endocrino?h=${h.id}` }] })),
  ...METABOLITES.map<LibraryEntry>((m) => ({ id: `met-${m.id}`, category: 'metabolito', title: m.name, body: `${m.description}${m.formula ? ` Fórmula: ${m.formula}.` : ''} Carbonos: ${m.carbons}.`, tags: [m.kind], links: [{ label: 'Ver en el atlas', to: `/atlas?m=${m.id}` }] })),
  ...PATHWAYS.map<LibraryEntry>((p) => ({ id: `ruta-${p.id}`, category: 'ruta', title: p.name, body: `${p.summary} Ecuación global: ${p.netEquation}. ${p.physiologicalContext}`, tags: [p.role, ...p.compartments, ...p.tissues], links: [{ label: 'Atlas', to: `/atlas?p=${p.id}` }, { label: 'Academia', to: '/academia' }] })),
  ...ORGANS.map<LibraryEntry>((o) => ({ id: `organo-${o.id}`, category: 'órgano', title: o.name, body: `${o.role} Combustibles: ${o.fuels.join(', ')}.`, tags: o.pathways, links: [{ label: 'Explorador de órganos', to: `/organos/${o.id}` }] })),
  ...ORGANELLES.map<LibraryEntry>((e) => ({ ...e, category: 'orgánulo' })),
  ...CONCEPTS.map<LibraryEntry>((e) => ({ ...e, category: 'concepto' })),
  ...FORMULAS.map<LibraryEntry>((e) => ({ ...e, category: 'fórmula' })),
  ...REFERENCES.map<LibraryEntry>((r) => ({ id: `ref-${r.id}`, category: 'referencia', title: r.citation.split('.')[0], body: r.citation, tags: [r.type], links: r.url ? [{ label: 'Enlace externo', to: r.url }] : [] })),
];
