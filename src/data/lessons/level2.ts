import type { Lesson } from '@/types/domain';

export const LEVEL2: Lesson[] = [
  {
    id: 'gibbs', level: 2, title: 'Energía libre de Gibbs', visual: 'gibbs',
    summary: 'ΔG decide la dirección de una reacción; depende de ΔG°′ y de las concentraciones reales.',
    sections: [
      { heading: 'Definición', body: 'ΔG = ΔH − TΔS. Si ΔG < 0 la reacción es espontánea (exergónica); si ΔG > 0 no ocurre sin aporte de energía; si ΔG = 0 está en equilibrio. «Espontánea» no significa rápida: la velocidad depende de la energía de activación (enzimas).' },
      { heading: 'Estándar y real', body: 'ΔG°′ se define a 1 M, pH 7 y 25 °C. En la célula, ΔG = ΔG°′ + RT ln Q. Por ejemplo, la aldolasa tiene ΔG°′ ≈ +23,8 kJ/mol, pero en el eritrocito su ΔG real es cercano a 0 porque los productos se consumen rápidamente.' },
      { heading: 'Reacciones cerca y lejos del equilibrio', body: 'Las reacciones cerca del equilibrio (ΔG ≈ 0) son reversibles y compartidas por glucólisis y gluconeogénesis. Las que están lejos (ΔG ≪ 0) son irreversibles y suelen ser puntos de regulación (hexocinasa, PFK-1, piruvato cinasa).' },
    ],
    keyPoints: ['ΔG < 0: espontánea.', 'ΔG real depende de Q.', 'Pasos irreversibles = puntos de control.'],
    example: { problem: 'Una reacción tiene ΔG°′ = +7,5 kJ/mol y Q = 0,01 a 310 K. ¿Es espontánea? (RT ≈ 2,58 kJ/mol)', steps: ['ΔG = ΔG°′ + RT ln Q.', 'ln 0,01 = −4,61.', 'RT ln Q = 2,58 × (−4,61) ≈ −11,9 kJ/mol.', 'ΔG = 7,5 − 11,9 = −4,4 kJ/mol.'], answer: 'Sí: ΔG ≈ −4,4 kJ/mol' },
    questions: [
      { prompt: 'Una reacción con ΔG°′ positivo puede ocurrir en la célula si…', options: ['La temperatura es baja', 'El cociente Q es suficientemente pequeño', 'Hay más enzima', 'Nunca'], answer: 1, explanation: 'RT ln Q negativo puede compensar un ΔG°′ positivo.' },
      { prompt: 'Las enzimas modifican…', options: ['ΔG', 'ΔG°′', 'La energía de activación', 'Keq'], answer: 2, explanation: 'Solo reducen la barrera cinética.' },
    ],
    related: [{ label: 'Biblioteca: fórmulas', to: '/biblioteca?c=fórmula' }],
  },
  {
    id: 'exergonicas', level: 2, title: 'Reacciones exergónicas y endergónicas',
    summary: 'Las reacciones exergónicas liberan energía libre; las endergónicas la requieren.',
    sections: [
      { heading: 'Ejemplos', body: 'Exergónicas: hidrólisis del ATP, oxidación de NADH por O2 (ΔG°′ ≈ −220 kJ/mol), reacción de la piruvato cinasa. Endergónicas: síntesis de glucosa a partir de piruvato, síntesis de proteínas, bombeo de iones contra gradiente.' },
      { heading: 'El metabolismo como red', body: 'El catabolismo es globalmente exergónico y el anabolismo endergónico. El ATP y las coenzimas reducidas actúan como intermediarios que transfieren energía entre ambos.' },
    ],
    keyPoints: ['Exergónica: ΔG < 0.', 'Endergónica: ΔG > 0.', 'El ATP conecta ambos tipos.'],
    questions: [
      { prompt: 'La síntesis de glucosa desde piruvato es…', options: ['Exergónica sin aporte', 'Endergónica y requiere ATP/GTP', 'Neutra', 'Espontánea en el músculo'], answer: 1, explanation: 'Consume 4 ATP + 2 GTP + 2 NADH por glucosa.' },
      { prompt: 'La transferencia de electrones de NADH al O2 es…', options: ['Muy exergónica', 'Endergónica', 'Neutra', 'Imposible'], answer: 0, explanation: 'ΔE°′ ≈ 1,14 V, ΔG°′ ≈ −220 kJ/mol.' },
    ],
    related: [{ label: 'Acoplamiento energético', to: '/academia/acoplamiento' }],
  },
  {
    id: 'acoplamiento', level: 2, title: 'Acoplamiento energético',
    summary: 'Una reacción desfavorable avanza si se acopla a otra favorable que comparte un intermediario.',
    sections: [
      { heading: 'Principio', body: 'Los ΔG de reacciones consecutivas se suman. La fosforilación de glucosa con Pi (ΔG°′ ≈ +13,8 kJ/mol) no es favorable, pero acoplada a la hidrólisis del ATP (−30,5) el balance es ≈ −16,7 kJ/mol: la reacción de la hexocinasa.' },
      { heading: 'Intermediario común', body: 'El acoplamiento real no es una «suma contable»: requiere un mecanismo químico, normalmente un intermediario compartido (un grupo fosforilado o un tioéster) o un gradiente (fuerza protón-motriz).' },
      { heading: 'Pirofosfato', body: 'Muchas activaciones liberan PPi, que la pirofosfatasa hidroliza inmediatamente; esto hace prácticamente irreversible la activación de ácidos grasos y la síntesis de UDP-glucosa.' },
    ],
    keyPoints: ['Los ΔG se suman.', 'Se necesita un intermediario común.', 'La hidrólisis del PPi impulsa activaciones.'],
    example: { problem: 'Glucosa + Pi → G6P (ΔG°′ = +13,8) acoplada a ATP → ADP + Pi (−30,5). ¿ΔG°′ global?', steps: ['Suma de ΔG°′: 13,8 + (−30,5).', '= −16,7 kJ/mol.'], answer: 'ΔG°′ ≈ −16,7 kJ/mol' },
    questions: [
      { prompt: 'La activación de un ácido graso consume el equivalente a…', options: ['1 ATP', '2 ATP', '3 ATP', '0 ATP'], answer: 1, explanation: 'ATP → AMP + PPi y PPi → 2 Pi: se hidrolizan dos enlaces fosfoanhídrido.' },
      { prompt: '¿Qué se necesita para acoplar dos reacciones?', options: ['Solo que estén en la misma célula', 'Un intermediario o mecanismo compartido', 'Que ambas sean reversibles', 'Oxígeno'], answer: 1, explanation: 'Sin mecanismo común, la energía no se transfiere.' },
    ],
    related: [{ label: 'Motor de ATP', to: '/atp' }],
  },
  {
    id: 'redox', level: 2, title: 'Oxidación y reducción', visual: 'redox',
    summary: 'El metabolismo energético es, en esencia, una transferencia ordenada de electrones desde los combustibles al oxígeno.',
    sections: [
      { heading: 'Conceptos', body: 'Oxidarse es perder electrones; reducirse, ganarlos. En bioquímica, las oxidaciones suelen implicar la pérdida de hidrógenos (un protón y un electrón) o la ganancia de oxígeno. Un compuesto más reducido (ácido graso) contiene más energía oxidable que uno más oxidado (glucosa).' },
      { heading: 'Transportadores', body: 'Los electrones no se transfieren directamente al oxígeno: pasan por transportadores solubles (NAD⁺, FAD unido a enzimas) y luego por la cadena respiratoria. Esta liberación escalonada permite capturar la energía de forma eficiente.' },
      { heading: 'Estado de oxidación del carbono', body: 'El carbono del CH4 está totalmente reducido; el del CO2, totalmente oxidado. Los ácidos grasos, con muchos –CH2–, liberan más energía por carbono que la glucosa, que ya tiene un oxígeno por carbono.' },
    ],
    keyPoints: ['OIL RIG: oxidación = pérdida, reducción = ganancia de e⁻.', 'Los e⁻ viajan por transportadores.', 'Más reducido = más energía.'],
    questions: [
      { prompt: 'En la reacción de la GAPDH, el NAD⁺…', options: ['Se oxida', 'Se reduce', 'Se fosforila', 'Se hidroliza'], answer: 1, explanation: 'Acepta un hidruro y se convierte en NADH.' },
      { prompt: '¿Qué combustible tiene el carbono más reducido?', options: ['Glucosa', 'Palmitato', 'Piruvato', 'CO2'], answer: 1, explanation: 'Las cadenas –CH2– de los ácidos grasos están muy reducidas.' },
    ],
    related: [{ label: 'NAD⁺/NADH', to: '/academia/nad' }],
  },
  {
    id: 'nad', level: 2, title: 'NAD⁺/NADH',
    summary: 'Coenzima soluble que acepta un ion hidruro en las deshidrogenasas catabólicas y lo entrega al complejo I.',
    sections: [
      { heading: 'Estructura y función', body: 'Deriva de la niacina (B3). El anillo de nicotinamida acepta un hidruro (H⁻: un protón y dos electrones). NAD⁺/NADH participa sobre todo en el catabolismo; NADP⁺/NADPH, con un fosfato extra, en el anabolismo y la defensa antioxidante.' },
      { heading: 'Cociente NADH/NAD⁺', body: 'Un cociente alto (por exceso de oxidación de ácidos grasos o alcohol) inhibe la PDH, el ciclo de Krebs y la gluconeogénesis desde lactato, y favorece la conversión de piruvato en lactato y de acetoacetato en β-hidroxibutirato.' },
      { heading: 'Compartimentos', body: 'La membrana interna es impermeable al NADH: los electrones del NADH citosólico entran por lanzaderas (malato-aspartato o glicerol-3-fosfato), con distinto rendimiento de ATP.' },
    ],
    keyPoints: ['NADH: catabolismo; NADPH: anabolismo.', 'El NADH citosólico necesita lanzaderas.', 'El cociente NADH/NAD⁺ regula rutas.'],
    questions: [
      { prompt: '¿Por qué la lanzadera de glicerol-3-fosfato rinde menos ATP?', options: ['Pierde electrones', 'Entrega los e⁻ al FAD y a la ubiquinona, saltando el complejo I', 'Consume ATP', 'Produce lactato'], answer: 1, explanation: 'Al no pasar por el complejo I se bombean menos protones (≈ 1,5 ATP en lugar de 2,5).' },
      { prompt: 'La niacina es precursora de…', options: ['FAD', 'NAD⁺', 'CoA', 'TPP'], answer: 1, explanation: 'Vitamina B3 → nicotinamida → NAD⁺.' },
    ],
    related: [{ label: 'Motor de ATP (lanzaderas)', to: '/atp' }],
  },
  {
    id: 'fad', level: 2, title: 'FAD/FADH2',
    summary: 'Grupo prostético unido a deshidrogenasas que entrega electrones a la ubiquinona.',
    sections: [
      { heading: 'Características', body: 'Deriva de la riboflavina (B2). A diferencia del NAD⁺, el FAD suele estar unido covalente o fuertemente a la enzima (flavoproteínas) y acepta dos electrones y dos protones.' },
      { heading: 'Dónde aparece', body: 'Succinato deshidrogenasa (complejo II), acil-CoA deshidrogenasa (β-oxidación, vía ETF), glicerol-3-fosfato deshidrogenasa mitocondrial. Todas reducen ubiquinona sin pasar por el complejo I.' },
      { heading: 'Rendimiento', body: 'Como sus electrones entran en la ubiquinona, se bombean ≈ 6 H⁺ en vez de 10, lo que da ≈ 1,5 ATP por FADH2 frente a ≈ 2,5 por NADH.' },
    ],
    keyPoints: ['FAD es grupo prostético.', 'Entra a nivel de ubiquinona.', '≈ 1,5 ATP por FADH2.'],
    questions: [
      { prompt: '¿Qué enzima del ciclo de Krebs usa FAD?', options: ['Isocitrato DH', 'Succinato DH', 'Malato DH', 'Citrato sintasa'], answer: 1, explanation: 'Forma parte del complejo II.' },
      { prompt: 'El FADH2 produce menos ATP porque…', options: ['Tiene menos electrones', 'Sus electrones evitan el complejo I', 'Se oxida en el citosol', 'No llega al O2'], answer: 1, explanation: 'Menos protones bombeados por par de electrones.' },
    ],
    related: [{ label: 'Laboratorio mitocondrial', to: '/laboratorio' }],
  },
  {
    id: 'potencial-redox', level: 2, title: 'Potencial redox',
    summary: 'El potencial de reducción estándar (E°′) mide la tendencia a aceptar electrones; los electrones fluyen hacia E°′ más positivos.',
    sections: [
      { heading: 'Escala', body: 'NAD⁺/NADH: −0,32 V. Ubiquinona/ubiquinol: ≈ +0,045 V. Citocromo c (Fe³⁺/Fe²⁺): +0,25 V. ½O2/H2O: +0,82 V. Los electrones descienden esta escala en la cadena respiratoria.' },
      { heading: 'Relación con ΔG', body: 'ΔG°′ = −nFΔE°′. Para NADH → O2: n = 2, ΔE°′ = 1,14 V → ΔG°′ ≈ −220 kJ/mol, suficiente para formar varias moléculas de ATP.' },
    ],
    keyPoints: ['Los e⁻ van del E°′ más negativo al más positivo.', 'ΔG°′ = −nFΔE°′.', 'El O2 es el aceptor final.'],
    example: { problem: 'Calcula ΔG°′ para la transferencia de 2 e⁻ de NADH (−0,32 V) a O2 (+0,82 V). F = 96,5 kJ·V⁻¹·mol⁻¹.', steps: ['ΔE°′ = 0,82 − (−0,32) = 1,14 V.', 'ΔG°′ = −2 × 96,5 × 1,14.', '≈ −220 kJ/mol.'], answer: '≈ −220 kJ/mol' },
    questions: [
      { prompt: 'Los electrones fluyen espontáneamente hacia…', options: ['E°′ más negativo', 'E°′ más positivo', 'Igual E°′', 'El NAD⁺'], answer: 1, explanation: 'Mayor afinidad electrónica en el aceptor.' },
      { prompt: 'Si ΔE°′ es positivo, ΔG°′ es…', options: ['Positivo', 'Negativo', 'Cero', 'Indeterminado'], answer: 1, explanation: 'ΔG°′ = −nFΔE°′.' },
    ],
    related: [{ label: 'Quimiosmosis', to: '/academia/quimiosmosis' }],
  },
  {
    id: 'gradiente', level: 2, title: 'Gradiente electroquímico', visual: 'gradient',
    summary: 'El bombeo de protones crea una diferencia de concentración y de carga a través de la membrana interna.',
    sections: [
      { heading: 'Dos componentes', body: 'Químico (ΔpH: la matriz es más alcalina, ≈ 0,5–1 unidades) y eléctrico (Δψ: matriz negativa, ≈ 150–180 mV). Juntos forman la fuerza protón-motriz (Δp ≈ 180–220 mV).' },
      { heading: 'Usos del gradiente', body: 'Síntesis de ATP, transporte de ADP/ATP (translocasa) y de Pi, importación de proteínas y, en el tejido adiposo pardo, producción de calor (UCP1).' },
      { heading: 'Desacoplamiento', body: 'Los desacoplantes (como el 2,4-dinitrofenol, tóxico) transportan protones a la matriz sin pasar por la ATP sintasa: el oxígeno se consume, pero la energía se pierde como calor.' },
    ],
    keyPoints: ['Δp = Δψ + componente de ΔpH.', 'La matriz es negativa y alcalina.', 'Desacoplar = calor sin ATP.'],
    questions: [
      { prompt: '¿Qué ocurre con un desacoplante?', options: ['Aumenta el ATP', 'El consumo de O2 continúa pero cae la síntesis de ATP', 'Se detiene la cadena', 'Aumenta el pH intermembrana'], answer: 1, explanation: 'La cadena sigue oxidando NADH sin acoplarse a la ATP sintasa.' },
      { prompt: 'La matriz mitocondrial, respecto al espacio intermembrana, es…', options: ['Más ácida y positiva', 'Más alcalina y negativa', 'Igual', 'Más ácida y negativa'], answer: 1, explanation: 'Los protones se bombean hacia fuera.' },
    ],
    related: [{ label: 'Laboratorio mitocondrial', to: '/laboratorio' }],
  },
  {
    id: 'quimiosmosis', level: 2, title: 'Quimiosmosis',
    summary: 'La ATP sintasa convierte la energía del gradiente de protones en energía química del ATP mediante catálisis rotatoria.',
    sections: [
      { heading: 'La ATP sintasa', body: 'Fo (en la membrana) forma un rotor (anillo c) que gira al paso de protones. F1 (en la matriz) tiene tres pares αβ que cambian cíclicamente de conformación (mecanismo de cambio de unión de Boyer): unen ADP + Pi, forman ATP y lo liberan.' },
      { heading: 'Estequiometría', body: 'En mamíferos el anillo c tiene 8 subunidades: ≈ 8 H⁺ por 3 ATP, más ≈ 1 H⁺ por ATP para transportar Pi y ADP/ATP → ≈ 3,7 H⁺ por ATP. Con ≈ 10 H⁺ bombeados por NADH se obtienen ≈ 2,7 ATP teóricos; los valores medidos (≈ 2,5) incluyen fugas.' },
      { heading: 'Control respiratorio', body: 'Si no hay ADP, la ATP sintasa se detiene, el gradiente aumenta y la cadena se frena: el consumo de O2 se ajusta a la demanda de ATP.' },
    ],
    keyPoints: ['Catálisis rotatoria.', '≈ 3,7 H⁺ por ATP sintetizado y exportado.', 'El ADP controla la respiración.'],
    questions: [
      { prompt: '¿Qué limita normalmente la velocidad de la fosforilación oxidativa?', options: ['El O2', 'La disponibilidad de ADP', 'El NAD⁺', 'La glucosa'], answer: 1, explanation: 'Control respiratorio o por aceptor.' },
      { prompt: '¿Dónde se sintetiza el ATP en la ATP sintasa?', options: ['En el anillo c', 'En las subunidades β de F1', 'En el citocromo c', 'En el complejo I'], answer: 1, explanation: 'Los sitios catalíticos están en las subunidades β.' },
    ],
    related: [{ label: 'Laboratorio mitocondrial', to: '/laboratorio' }, { label: 'Motor de ATP', to: '/atp' }],
  },
];
