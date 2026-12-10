import type { PathwayId } from '@/types/domain';

export interface Pathology {
  id: string;
  name: string;
  summary: string;
  pathophysiology: string[];
  biochemistry: string[];
  manifestations: string[];
  labs: string[];
  management: string[];
  pathways: PathwayId[];
  cases: string[];
  simulatorPreset?: string;
}

/** Contenido educativo general. No es una guía clínica ni sustituye la valoración profesional. */
export const PATHOLOGIES: Pathology[] = [
  {
    id: 'dm1', name: 'Diabetes mellitus tipo 1',
    summary: 'Destrucción autoinmune de las células β que causa déficit absoluto de insulina.',
    pathophysiology: ['Autoinmunidad frente a células β (anticuerpos anti-GAD, IA-2, ZnT8, antiinsulina).', 'Sin insulina, el hígado produce glucosa sin freno y los tejidos sensibles captan poca glucosa.', 'La lipólisis aumenta y el hígado produce cuerpos cetónicos en exceso.'],
    biochemistry: ['Cociente insulina/glucagón muy bajo → PKA activa en el hígado.', 'Malonil-CoA bajo → CPT-1 activa → β-oxidación y cetogénesis.', 'Proteólisis → aminoácidos para la gluconeogénesis.'],
    manifestations: ['Poliuria, polidipsia, polifagia', 'Pérdida de peso', 'Cetoacidosis en el debut en una parte de los casos'],
    labs: ['Glucemia y HbA1c', 'Cuerpos cetónicos', 'Autoanticuerpos', 'Péptido C bajo'],
    management: ['Tratamiento sustitutivo con insulina', 'Educación diabetológica y monitorización de glucosa', 'Ajustes en ejercicio y enfermedad intercurrente (individualizados por el equipo sanitario)'],
    pathways: ['cetogenesis', 'gluconeogenesis', 'betaoxidacion'], cases: ['caso-dm1-debut', 'caso-hipo-insulina'], simulatorPreset: 'deficit',
  },
  {
    id: 'dm2', name: 'Diabetes mellitus tipo 2',
    summary: 'Combinación de resistencia a la insulina y fallo progresivo de la célula β.',
    pathophysiology: ['Resistencia a la insulina en músculo, hígado y tejido adiposo.', 'La célula β compensa con hiperinsulinemia hasta que su función declina.', 'Factores genéticos, adiposidad visceral, sedentarismo y envejecimiento.'],
    biochemistry: ['Defectos en la vía IRS-PI3K-Akt.', 'Lipotoxicidad (diacilgliceroles, ceramidas) y glucotoxicidad.', 'Producción hepática de glucosa inadecuadamente elevada.'],
    manifestations: ['A menudo asintomática al inicio', 'Hiperglucemia crónica', 'Complicaciones micro y macrovasculares a largo plazo'],
    labs: ['Glucemia en ayunas ≥ 126 mg/dL, HbA1c ≥ 6,5 % o sobrecarga oral con glucosa ≥ 200 mg/dL a las 2 h (criterios ADA, confirmados)', 'Perfil lipídico', 'Función renal y albuminuria'],
    management: ['Cambios en el estilo de vida (actividad física, alimentación)', 'Fármacos que mejoran la sensibilidad, aumentan la secreción o la excreción de glucosa, según criterio médico', 'Control de factores de riesgo cardiovascular'],
    pathways: ['gluconeogenesis', 'lipogenesis', 'glucogenogenesis'], cases: ['caso-resistencia'], simulatorPreset: 'resistencia',
  },
  {
    id: 'resistencia', name: 'Resistencia a la insulina',
    summary: 'Respuesta disminuida de los tejidos a una concentración dada de insulina.',
    pathophysiology: ['Menor translocación de GLUT4 en músculo y adiposo.', 'Supresión insuficiente de la lipólisis y de la producción hepática de glucosa.', 'Resistencia selectiva: la lipogénesis hepática puede seguir estimulada.'],
    biochemistry: ['Fosforilación inhibitoria de IRS-1 en serinas (PKC, JNK).', 'Acumulación ectópica de lípidos.', 'Inflamación de bajo grado del tejido adiposo.'],
    manifestations: ['Obesidad abdominal', 'Acantosis nigricans', 'Dislipidemia aterogénica', 'Hipertensión'],
    labs: ['Glucosa e insulina en ayunas (índices como HOMA-IR, de uso investigador)', 'Triglicéridos altos, HDL bajo'],
    management: ['Actividad física regular', 'Reducción de la adiposidad visceral', 'Mejorar el sueño'],
    pathways: ['lipogenesis', 'glucogenogenesis'], cases: ['caso-resistencia', 'caso-esteatosis'], simulatorPreset: 'resistencia',
  },
  {
    id: 'hipoglucemia', name: 'Hipoglucemia',
    summary: 'Glucemia baja con síntomas que se corrigen al normalizarla (tríada de Whipple).',
    pathophysiology: ['Exceso de insulina (exógena o endógena) o fármacos secretagogos.', 'Fallo de la contrarregulación.', 'Defectos de producción hepática (alcohol, insuficiencia hepática, errores innatos).'],
    biochemistry: ['El cerebro depende de la glucosa y tiene reservas mínimas.', 'Contrarregulación: glucagón y adrenalina (minutos), cortisol y GH (horas).'],
    manifestations: ['Autonómicas: temblor, sudoración, palpitaciones, hambre', 'Neuroglucopénicas: confusión, alteración del comportamiento, convulsiones'],
    labs: ['Glucosa plasmática', 'Insulina, péptido C y cuerpos cetónicos durante el episodio (ayudan a distinguir causas)'],
    management: ['Corrección inmediata con carbohidratos de absorción rápida o glucagón según la situación', 'Identificar la causa'],
    pathways: ['glucogenolisis', 'gluconeogenesis'], cases: ['caso-hipo-insulina', 'caso-alcohol', 'caso-mcad'],
  },
  {
    id: 'cad', name: 'Cetoacidosis diabética',
    summary: 'Complicación aguda grave por déficit de insulina: hiperglucemia, cetosis y acidosis metabólica.',
    pathophysiology: ['Déficit de insulina con exceso de hormonas contrarreguladoras.', 'Desencadenantes: debut de DM1, infecciones, omisión de insulina.', 'Diuresis osmótica → deshidratación y pérdida de electrolitos.'],
    biochemistry: ['Lipólisis masiva y cetogénesis hepática sin freno.', 'Los cetoácidos consumen bicarbonato → acidosis con anión gap elevado.', 'Hiperventilación compensadora (respiración de Kussmaul).'],
    manifestations: ['Náuseas, vómitos, dolor abdominal', 'Deshidratación', 'Aliento afrutado', 'Alteración del nivel de conciencia'],
    labs: ['Glucosa elevada (puede ser normal en algunos casos «euglucémicos»)', 'pH y bicarbonato bajos', 'β-hidroxibutirato elevado', 'Electrolitos (potasio)'],
    management: ['Urgencia hospitalaria: fluidos, insulina y reposición de electrolitos bajo protocolo médico'],
    pathways: ['cetogenesis', 'betaoxidacion', 'gluconeogenesis'], cases: ['caso-dm1-debut'], simulatorPreset: 'deficit',
  },
  {
    id: 'dislipidemias', name: 'Dislipidemias',
    summary: 'Alteraciones de las lipoproteínas plasmáticas que aumentan el riesgo cardiovascular o de pancreatitis.',
    pathophysiology: ['Primarias (genéticas): hipercolesterolemia familiar, déficit de lipoproteína lipasa.', 'Secundarias: resistencia a la insulina, hipotiroidismo, fármacos, enfermedad renal.'],
    biochemistry: ['LDL elevado por menor captación (receptor de LDL, APOB, PCSK9).', 'Triglicéridos elevados por mayor producción de VLDL o menor aclaramiento (LPL).', 'HDL bajo en la resistencia a la insulina.'],
    manifestations: ['Generalmente asintomáticas', 'Xantomas, arco corneal precoz', 'Pancreatitis con triglicéridos muy altos'],
    labs: ['Perfil lipídico: colesterol total, LDL, HDL, triglicéridos', 'Lp(a) y apoB en contextos específicos'],
    management: ['Hábitos saludables', 'Estatinas y otros hipolipemiantes según riesgo individual valorado por profesionales'],
    pathways: ['colesterol', 'lipogenesis'], cases: ['caso-hipercolesterolemia'],
  },
  {
    id: 'esteatosis', name: 'Esteatosis hepática',
    summary: 'Acumulación de triacilgliceroles en el hígado, frecuentemente asociada a disfunción metabólica.',
    pathophysiology: ['Mayor aporte de ácidos grasos desde el tejido adiposo resistente a la insulina.', 'Lipogénesis de novo aumentada (carbohidratos, fructosa).', 'Exportación insuficiente como VLDL.'],
    biochemistry: ['Desequilibrio entre entrada (captación, síntesis) y salida (oxidación, VLDL).', 'Puede progresar a esteatohepatitis y fibrosis.'],
    manifestations: ['Habitualmente asintomática', 'Hepatomegalia'],
    labs: ['ALT y AST', 'Ecografía', 'Índices de fibrosis'],
    management: ['Pérdida de peso gradual, actividad física, reducción de alcohol y bebidas azucaradas'],
    pathways: ['lipogenesis', 'betaoxidacion'], cases: ['caso-esteatosis'],
  },
  {
    id: 'errores-innatos', name: 'Errores innatos del metabolismo',
    summary: 'Déficits enzimáticos hereditarios que bloquean una ruta, acumulan sustratos o impiden formar productos.',
    pathophysiology: ['Herencia mayoritariamente autosómica recesiva (algunos ligados al X, como OTC).', 'Acumulación tóxica (fenilalanina, amonio), déficit de producto (glucosa) o almacenamiento anómalo (glucogenosis).'],
    biochemistry: ['Aminoacidopatías: fenilcetonuria, jarabe de arce.', 'Ciclo de la urea: OTC, citrulinemia.', 'β-oxidación: MCAD, CPT-2.', 'Glucogenosis: von Gierke (G6Pasa), McArdle (fosforilasa muscular), Pompe (α-glucosidasa ácida).'],
    manifestations: ['Crisis desencadenadas por ayuno o infección', 'Alteración neurológica', 'Hipoglucemia', 'Intolerancia al ejercicio'],
    labs: ['Cribado neonatal (espectrometría de masas en tándem)', 'Amonio, lactato, cuerpos cetónicos, aminoácidos, acilcarnitinas', 'Estudios genéticos'],
    management: ['Dietas específicas, evitar ayunos y suplementos según el trastorno, en unidades especializadas'],
    pathways: ['urea', 'betaoxidacion', 'transaminacion', 'glucogenolisis'], cases: ['caso-mcad', 'caso-otc', 'caso-g6pd'],
  },
  {
    id: 'mitocondriales', name: 'Trastornos mitocondriales',
    summary: 'Defectos de la fosforilación oxidativa por mutaciones en ADN mitocondrial o nuclear.',
    pathophysiology: ['Herencia materna (ADNmt) o mendeliana (genes nucleares).', 'Heteroplasmia: proporción variable de mitocondrias mutadas.', 'Afectan más a tejidos con alta demanda energética: cerebro, músculo, corazón, retina, oído.'],
    biochemistry: ['Menor reoxidación de NADH → cociente lactato/piruvato alto.', 'Déficit de ATP y aumento de especies reactivas de oxígeno.'],
    manifestations: ['Miopatía, intolerancia al ejercicio', 'Episodios tipo ictus (MELAS)', 'Sordera, diabetes, oftalmoplejía'],
    labs: ['Lactato y piruvato', 'Biopsia muscular (fibras rojo-rasgadas)', 'Estudio genético'],
    management: ['Abordaje multidisciplinar y de soporte'],
    pathways: ['cadena', 'krebs', 'fermentacion'], cases: ['caso-mitocondrial'],
  },
];

export const PATHOLOGY_BY_ID: Record<string, Pathology> = Object.fromEntries(PATHOLOGIES.map((p) => [p.id, p]));
