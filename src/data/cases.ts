import type { ClinicalCase } from '@/types/domain';

/**
 * Casos clínicos FICTICIOS con fines exclusivamente educativos. Los valores de referencia
 * son orientativos y varían entre laboratorios. No constituyen guías de diagnóstico ni tratamiento.
 */
export const CASES: ClinicalCase[] = [
  {
    id: 'caso-maraton', title: 'El muro del kilómetro 32', level: 'básico', topic: 'Ejercicio y glucógeno',
    patient: 'Andrés, 29 años, corredor aficionado.',
    history: 'Corre su primera maratón tras desayunar poco. Hacia el kilómetro 32 nota una fatiga súbita, piernas «pesadas» y necesidad de reducir mucho el ritmo. No ingirió carbohidratos durante la carrera.',
    manifestations: ['Fatiga intensa y brusca', 'Disminución marcada del ritmo', 'Sudoración', 'Sin pérdida de conciencia'],
    vitals: [{ label: 'FC', value: '168 lpm' }, { label: 'Temperatura', value: '37,9 °C' }, { label: 'PA', value: '118/72 mmHg' }],
    labs: [{ test: 'Glucosa capilar', value: '68 mg/dL', reference: '70–140 mg/dL (en ejercicio)', flag: 'bajo' }],
    steps: [
      { question: '¿Qué reserva se ha agotado con más probabilidad?', options: [
        { text: 'Glucógeno muscular (y reducción del hepático)', correct: true, feedback: 'Correcto: en esfuerzos de ≈ 2–3 h a intensidad moderada-alta el glucógeno muscular disminuye mucho y limita el ritmo.' },
        { text: 'Triacilgliceroles del tejido adiposo', correct: false, feedback: 'Las reservas de grasa son enormes y no se agotan en una maratón.' },
        { text: 'Fosfocreatina', correct: false, feedback: 'Se agota en segundos y se repone rápidamente; no explica una fatiga tras horas.' },
      ] },
      { question: '¿Por qué debe reducir el ritmo?', options: [
        { text: 'Porque la oxidación de grasas aporta ATP a menor velocidad máxima que la de carbohidratos', correct: true, feedback: 'La tasa máxima de producción de ATP a partir de lípidos es inferior; sin glucógeno se reduce la intensidad sostenible.' },
        { text: 'Porque el lactato bloquea la contracción', correct: false, feedback: 'El lactato es un combustible; la fatiga es multifactorial y aquí predomina la depleción de glucógeno.' },
        { text: 'Porque no hay oxígeno en el músculo', correct: false, feedback: 'La oxigenación es adecuada; el problema es el sustrato.' },
      ] },
      { question: '¿Qué estrategia educativa general podría prevenirlo?', options: [
        { text: 'Optimizar las reservas de glucógeno antes y aportar carbohidratos durante la prueba', correct: true, feedback: 'Es la base de las recomendaciones generales de nutrición deportiva para pruebas largas.' },
        { text: 'Ayunar 24 h antes', correct: false, feedback: 'Reduciría aún más el glucógeno hepático.' },
        { text: 'Beber solo agua en grandes cantidades', correct: false, feedback: 'No aporta sustrato y puede causar hiponatremia.' },
      ] },
    ],
    pathwayLinks: ['glucogenolisis', 'betaoxidacion', 'glucolisis'],
    discussion: 'El «muro» refleja la dependencia de los carbohidratos para sostener intensidades elevadas. Conecta con el concepto de cruce y con la regulación por catecolaminas.',
  },
  {
    id: 'caso-dm1-debut', title: 'Sed, peso que baja y respiración profunda', level: 'intermedio', topic: 'Diabetes tipo 1 y cetoacidosis',
    patient: 'Lucía, 14 años.',
    history: 'Desde hace tres semanas bebe mucha agua, orina con frecuencia y ha perdido 4 kg. Hoy presenta vómitos, dolor abdominal y respiración rápida y profunda. Aliento con olor afrutado.',
    manifestations: ['Poliuria y polidipsia', 'Pérdida de peso', 'Vómitos', 'Respiración de Kussmaul', 'Aliento cetónico'],
    vitals: [{ label: 'FC', value: '124 lpm' }, { label: 'FR', value: '30 rpm' }, { label: 'PA', value: '98/60 mmHg' }],
    labs: [
      { test: 'Glucosa plasmática', value: '486 mg/dL', reference: '70–99 mg/dL (ayunas)', flag: 'alto' },
      { test: 'pH venoso', value: '7,12', reference: '7,32–7,42', flag: 'bajo' },
      { test: 'Bicarbonato', value: '9 mmol/L', reference: '22–28 mmol/L', flag: 'bajo' },
      { test: 'β-hidroxibutirato', value: '5,8 mmol/L', reference: '< 0,6 mmol/L', flag: 'alto' },
      { test: 'Glucosuria / cetonuria', value: 'Positivas', reference: 'Negativas', flag: 'alto' },
    ],
    steps: [
      { question: '¿Qué alteración hormonal explica el cuadro?', options: [
        { text: 'Déficit absoluto de insulina con exceso relativo de glucagón', correct: true, feedback: 'La destrucción autoinmune de células β elimina el freno a la producción hepática de glucosa, la lipólisis y la cetogénesis.' },
        { text: 'Exceso de insulina', correct: false, feedback: 'Produciría hipoglucemia.' },
        { text: 'Exceso de leptina', correct: false, feedback: 'No explica la hiperglucemia ni la cetosis.' },
      ] },
      { question: '¿Por qué baja el bicarbonato?', options: [
        { text: 'Amortigua los protones de los cetoácidos (acetoacetato y β-hidroxibutirato)', correct: true, feedback: 'Acidosis metabólica con anión gap elevado.' },
        { text: 'Por exceso de CO2 retenido', correct: false, feedback: 'Eso sería acidosis respiratoria; aquí hay hiperventilación compensadora.' },
        { text: 'Porque se convierte en glucosa', correct: false, feedback: 'El bicarbonato no es sustrato gluconeogénico.' },
      ] },
      { question: '¿Qué explica la poliuria?', options: [
        { text: 'La glucosa supera la capacidad de reabsorción renal y arrastra agua (diuresis osmótica)', correct: true, feedback: 'Provoca deshidratación y pérdida de electrolitos.' },
        { text: 'Exceso de hormona antidiurética', correct: false, feedback: 'Causaría retención de agua.' },
        { text: 'Aumento de cuerpos cetónicos en el cerebro', correct: false, feedback: 'No explica la poliuria.' },
      ] },
    ],
    pathwayLinks: ['cetogenesis', 'gluconeogenesis', 'betaoxidacion'],
    discussion: 'La cetoacidosis diabética es una urgencia médica. En el simulador, el escenario «Déficit de insulina (didáctico)» muestra cualitativamente la hiperglucemia, la glucosuria y el aumento del índice de cetogénesis.',
  },
  {
    id: 'caso-hipo-insulina', title: 'Confusión después de entrenar', level: 'intermedio', topic: 'Hipoglucemia',
    patient: 'Marta, 34 años, con diabetes tipo 1 tratada con insulina.',
    history: 'Tras administrarse su dosis habitual de insulina, salió a correr 50 minutos sin ajustar la ingesta. Al volver presenta temblor, sudoración, palpitaciones y luego confusión.',
    manifestations: ['Temblor', 'Sudoración fría', 'Palpitaciones', 'Confusión'],
    vitals: [{ label: 'FC', value: '112 lpm' }, { label: 'PA', value: '130/80 mmHg' }],
    labs: [{ test: 'Glucosa capilar', value: '48 mg/dL', reference: '70–140 mg/dL', flag: 'bajo' }],
    steps: [
      { question: '¿Por qué el ejercicio favoreció la hipoglucemia?', options: [
        { text: 'La contracción aumenta la captación de glucosa y la insulina exógena no disminuye como lo haría la endógena', correct: true, feedback: 'En la fisiología normal la insulina cae durante el ejercicio; aquí la insulina inyectada sigue actuando.' },
        { text: 'El ejercicio reduce la captación muscular de glucosa', correct: false, feedback: 'La aumenta (GLUT4 por contracción).' },
        { text: 'El ejercicio bloquea el glucagón', correct: false, feedback: 'Normalmente el glucagón aumenta.' },
      ] },
      { question: 'El temblor, la sudoración y las palpitaciones se deben a…', options: [
        { text: 'La respuesta adrenérgica contrarreguladora', correct: true, feedback: 'Síntomas autonómicos; la confusión refleja neuroglucopenia.' },
        { text: 'El exceso de cuerpos cetónicos', correct: false, feedback: 'No es el mecanismo.' },
        { text: 'El lactato elevado', correct: false, feedback: 'No explica los síntomas autonómicos.' },
      ] },
      { question: '¿Qué órgano es más vulnerable a la hipoglucemia?', options: [
        { text: 'El cerebro', correct: true, feedback: 'Depende de la glucosa y apenas tiene reservas.' },
        { text: 'El tejido adiposo', correct: false, feedback: 'Puede usar otros sustratos y no es el más sensible.' },
        { text: 'El músculo', correct: false, feedback: 'Tiene glucógeno propio y usa ácidos grasos.' },
      ] },
    ],
    pathwayLinks: ['glucogenolisis', 'gluconeogenesis', 'glucolisis'],
    discussion: 'Ilustra la contrarregulación (glucagón, adrenalina, cortisol, GH) y la importancia de la caída fisiológica de insulina durante el ejercicio.',
  },
  {
    id: 'caso-resistencia', title: 'Acantosis y cintura que crece', level: 'básico', topic: 'Resistencia a la insulina',
    patient: 'Carlos, 45 años, trabajo sedentario.',
    history: 'Acude a una revisión. Refiere poca actividad física, sueño irregular y aumento de 9 kg en 5 años. Presenta oscurecimiento aterciopelado de la piel del cuello.',
    manifestations: ['Obesidad abdominal', 'Acantosis nigricans', 'Cansancio'],
    vitals: [{ label: 'PA', value: '138/88 mmHg' }, { label: 'Perímetro de cintura', value: '108 cm' }],
    labs: [
      { test: 'Glucosa en ayunas', value: '112 mg/dL', reference: '70–99 mg/dL', flag: 'alto' },
      { test: 'HbA1c', value: '5,9 %', reference: '< 5,7 %', flag: 'alto' },
      { test: 'Triglicéridos', value: '210 mg/dL', reference: '< 150 mg/dL', flag: 'alto' },
      { test: 'HDL', value: '36 mg/dL', reference: '> 40 mg/dL', flag: 'bajo' },
      { test: 'Insulina en ayunas', value: 'Elevada', reference: 'Según laboratorio', flag: 'alto' },
    ],
    steps: [
      { question: '¿Por qué la insulina en ayunas está elevada?', options: [
        { text: 'Las células β compensan una menor respuesta de los tejidos a la insulina', correct: true, feedback: 'Hiperinsulinemia compensadora característica de la resistencia a la insulina.' },
        { text: 'Por un tumor productor de insulina', correct: false, feedback: 'Causaría hipoglucemia, no hiperglucemia.' },
        { text: 'Por ayuno prolongado', correct: false, feedback: 'El ayuno reduce la insulina.' },
      ] },
      { question: '¿Por qué aumentan los triglicéridos?', options: [
        { text: 'Mayor flujo de ácidos grasos al hígado y mayor producción de VLDL', correct: true, feedback: 'La lipólisis no se suprime bien y la lipogénesis hepática persiste.' },
        { text: 'Menor absorción intestinal de grasa', correct: false, feedback: 'Disminuiría los triglicéridos.' },
        { text: 'Exceso de HDL', correct: false, feedback: 'El HDL está bajo.' },
      ] },
      { question: '¿Qué intervención general mejora la sensibilidad a la insulina según la evidencia?', options: [
        { text: 'Actividad física regular y reducción de la adiposidad visceral', correct: true, feedback: 'El ejercicio aumenta GLUT4 y la capacidad oxidativa; la pérdida de grasa visceral mejora la señal de insulina.' },
        { text: 'Reposo absoluto', correct: false, feedback: 'Empeora la sensibilidad.' },
        { text: 'Aumentar los azúcares simples', correct: false, feedback: 'No mejora la sensibilidad.' },
      ] },
    ],
    pathwayLinks: ['lipogenesis', 'gluconeogenesis', 'glucogenogenesis'],
    discussion: 'Prueba el escenario «Resistencia a la insulina» del simulador y compáralo con el desayuno de referencia.',
  },
  {
    id: 'caso-alcohol', title: 'Hipoglucemia tras una noche de alcohol', level: 'avanzado', topic: 'Redox y gluconeogénesis',
    patient: 'Javier, 52 años, consumo elevado de alcohol.',
    history: 'Bebió gran cantidad de alcohol durante dos días sin apenas comer. Lo encuentran somnoliento y desorientado.',
    manifestations: ['Somnolencia', 'Desorientación', 'Sudoración'],
    vitals: [{ label: 'FC', value: '104 lpm' }, { label: 'FR', value: '22 rpm' }],
    labs: [
      { test: 'Glucosa', value: '42 mg/dL', reference: '70–99 mg/dL', flag: 'bajo' },
      { test: 'Lactato', value: '4,1 mmol/L', reference: '0,5–2,0 mmol/L', flag: 'alto' },
      { test: 'β-hidroxibutirato', value: '3,2 mmol/L', reference: '< 0,6 mmol/L', flag: 'alto' },
    ],
    steps: [
      { question: 'La oxidación del etanol en el hígado eleva el cociente…', options: [
        { text: 'NADH/NAD⁺', correct: true, feedback: 'Alcohol deshidrogenasa y aldehído deshidrogenasa generan NADH.' },
        { text: 'NAD⁺/NADH', correct: false, feedback: 'Es al revés.' },
        { text: 'ATP/ADP de forma aislada', correct: false, feedback: 'El cambio clave es redox.' },
      ] },
      { question: '¿Por qué se inhibe la gluconeogénesis?', options: [
        { text: 'El exceso de NADH desplaza piruvato → lactato y oxalacetato → malato, retirando sustratos', correct: true, feedback: 'Con el glucógeno agotado por el ayuno, aparece la hipoglucemia.' },
        { text: 'El alcohol activa la insulina', correct: false, feedback: 'No es el mecanismo principal.' },
        { text: 'El alcohol destruye la PEPCK', correct: false, feedback: 'No la destruye.' },
      ] },
      { question: '¿Por qué predomina el β-hidroxibutirato sobre el acetoacetato?', options: [
        { text: 'El NADH elevado desplaza la β-hidroxibutirato deshidrogenasa hacia β-HB', correct: true, feedback: 'Algunas tiras reactivas detectan acetoacetato y pueden infraestimar la cetosis.' },
        { text: 'Porque el alcohol se convierte directamente en β-HB', correct: false, feedback: 'El etanol forma acetato y acetil-CoA, no directamente β-HB.' },
        { text: 'Por falta de SCOT en el hígado', correct: false, feedback: 'La SCOT explica el no consumo hepático, no el cociente.' },
      ] },
    ],
    pathwayLinks: ['gluconeogenesis', 'fermentacion', 'cetogenesis'],
    discussion: 'Integra el estado redox con la gluconeogénesis: el mismo principio explica la acidosis láctica asociada al alcohol.',
  },
  {
    id: 'caso-mcad', title: 'Lactante letárgico tras una gastroenteritis', level: 'avanzado', topic: 'Errores innatos: β-oxidación',
    patient: 'Bebé de 10 meses.',
    history: 'Tras 18 horas de vómitos y escasa ingesta está letárgico. No hay antecedentes relevantes conocidos.',
    manifestations: ['Letargo', 'Hipotonía', 'Hepatomegalia leve'],
    vitals: [{ label: 'FC', value: '150 lpm' }, { label: 'Temperatura', value: '37,6 °C' }],
    labs: [
      { test: 'Glucosa', value: '38 mg/dL', reference: '60–100 mg/dL', flag: 'bajo' },
      { test: 'Cuerpos cetónicos', value: 'Bajos para el grado de hipoglucemia', reference: 'Deberían estar elevados en ayuno', flag: 'bajo' },
      { test: 'Acilcarnitinas (C8)', value: 'Elevadas', reference: 'Normales', flag: 'alto' },
      { test: 'Amonio', value: 'Ligeramente elevado', reference: 'Según edad', flag: 'alto' },
    ],
    steps: [
      { question: 'Hipoglucemia con cetonas bajas sugiere un fallo en…', options: [
        { text: 'La oxidación de ácidos grasos', correct: true, feedback: '«Hipoglucemia hipocetósica»: sin β-oxidación no hay acetil-CoA para cetogénesis ni energía para la gluconeogénesis.' },
        { text: 'La glucólisis', correct: false, feedback: 'No explicaría la ausencia de cetonas.' },
        { text: 'El ciclo de la urea exclusivamente', correct: false, feedback: 'El amonio solo está ligeramente elevado.' },
      ] },
      { question: 'El aumento de octanoilcarnitina (C8) señala déficit de…', options: [
        { text: 'Acil-CoA deshidrogenasa de cadena media (MCAD)', correct: true, feedback: 'Es el trastorno de β-oxidación más frecuente y se incluye en el cribado neonatal de muchos países.' },
        { text: 'CPT-1', correct: false, feedback: 'Daría acilcarnitinas bajas.' },
        { text: 'HMG-CoA reductasa', correct: false, feedback: 'Es de la síntesis de colesterol.' },
      ] },
      { question: 'El principio general de prevención es…', options: [
        { text: 'Evitar ayunos prolongados y asegurar aporte de glucosa durante enfermedades', correct: true, feedback: 'Así se reduce la dependencia de la β-oxidación.' },
        { text: 'Dieta cetogénica', correct: false, feedback: 'Sería peligrosa.' },
        { text: 'Ayuno intermitente', correct: false, feedback: 'Desencadena crisis.' },
      ] },
    ],
    pathwayLinks: ['betaoxidacion', 'cetogenesis', 'gluconeogenesis'],
    discussion: 'Muestra cómo la gluconeogénesis depende energéticamente de la β-oxidación hepática.',
  },
  {
    id: 'caso-g6pd', title: 'Orina oscura tras un antimalárico', level: 'intermedio', topic: 'Vía de las pentosas',
    patient: 'Samuel, 22 años.',
    history: 'Inició un fármaco oxidante y a los dos días presenta cansancio, ictericia y orina oscura.',
    manifestations: ['Ictericia', 'Orina oscura', 'Palidez'],
    vitals: [{ label: 'FC', value: '108 lpm' }],
    labs: [
      { test: 'Hemoglobina', value: '9,1 g/dL', reference: '13,5–17,5 g/dL', flag: 'bajo' },
      { test: 'Bilirrubina indirecta', value: 'Elevada', reference: 'Normal', flag: 'alto' },
      { test: 'Frotis', value: 'Cuerpos de Heinz', reference: 'Ausentes', flag: 'alto' },
    ],
    steps: [
      { question: '¿Qué enzima es probablemente deficiente?', options: [
        { text: 'Glucosa-6-fosfato deshidrogenasa', correct: true, feedback: 'Sin NADPH suficiente, el eritrocito no regenera glutatión reducido.' },
        { text: 'Piruvato cinasa', correct: false, feedback: 'Causa hemólisis crónica por falta de ATP, no desencadenada por oxidantes.' },
        { text: 'Hexocinasa', correct: false, feedback: 'Muy rara y no ligada a oxidantes.' },
      ] },
      { question: '¿Qué son los cuerpos de Heinz?', options: [
        { text: 'Hemoglobina desnaturalizada por oxidación', correct: true, feedback: 'Se precipita y daña la membrana.' },
        { text: 'Restos nucleares', correct: false, feedback: 'Esos son cuerpos de Howell-Jolly.' },
        { text: 'Parásitos', correct: false, feedback: 'No.' },
      ] },
    ],
    pathwayLinks: ['pentosas'],
    discussion: 'El eritrocito depende exclusivamente de la vía de las pentosas para producir NADPH.',
  },
  {
    id: 'caso-otc', title: 'Vómitos y somnolencia tras comer mucha proteína', level: 'avanzado', topic: 'Ciclo de la urea',
    patient: 'Pablo, 6 años.',
    history: 'Episodios recurrentes de vómitos y somnolencia tras comidas ricas en proteínas. Rechaza espontáneamente la carne.',
    manifestations: ['Vómitos', 'Somnolencia', 'Ataxia transitoria'],
    vitals: [{ label: 'FC', value: '96 lpm' }],
    labs: [
      { test: 'Amonio', value: '180 µmol/L', reference: '< 50 µmol/L', flag: 'alto' },
      { test: 'Ácido orótico en orina', value: 'Elevado', reference: 'Normal', flag: 'alto' },
      { test: 'Citrulina plasmática', value: 'Baja', reference: 'Normal', flag: 'bajo' },
    ],
    steps: [
      { question: '¿Qué enzima es más probable que falle?', options: [
        { text: 'Ornitina transcarbamilasa', correct: true, feedback: 'El carbamoil fosfato acumulado se desvía a la síntesis de pirimidinas: ácido orótico elevado.' },
        { text: 'CPS-1', correct: false, feedback: 'No elevaría el ácido orótico.' },
        { text: 'Arginasa', correct: false, feedback: 'Daría arginina elevada.' },
      ] },
      { question: '¿Por qué el amonio afecta al cerebro?', options: [
        { text: 'Altera el metabolismo de neurotransmisores y consume α-cetoglutarato; la glutamina se acumula en astrocitos', correct: true, feedback: 'Provoca edema y disfunción neurológica.' },
        { text: 'Es una fuente de energía', correct: false, feedback: 'No.' },
        { text: 'Aumenta la glucosa cerebral', correct: false, feedback: 'No.' },
      ] },
    ],
    pathwayLinks: ['urea', 'transaminacion'],
    discussion: 'El déficit de OTC está ligado al cromosoma X; las mujeres portadoras pueden tener síntomas variables.',
  },
  {
    id: 'caso-esteatosis', title: 'Transaminasas elevadas en una revisión', level: 'intermedio', topic: 'Esteatosis hepática',
    patient: 'Elena, 48 años.',
    history: 'Ecografía con hígado brillante. No consume alcohol. Sobrepeso, alta ingesta de bebidas azucaradas.',
    manifestations: ['Asintomática', 'Sobrepeso'],
    vitals: [{ label: 'IMC', value: '31 kg/m²' }],
    labs: [
      { test: 'ALT', value: '68 U/L', reference: '< 35 U/L', flag: 'alto' },
      { test: 'AST', value: '45 U/L', reference: '< 35 U/L', flag: 'alto' },
      { test: 'Triglicéridos', value: '190 mg/dL', reference: '< 150 mg/dL', flag: 'alto' },
    ],
    steps: [
      { question: '¿Qué mecanismo contribuye a la acumulación de grasa hepática?', options: [
        { text: 'Mayor llegada de ácidos grasos y mayor lipogénesis de novo que superan la oxidación y la exportación como VLDL', correct: true, feedback: 'La fructosa en exceso estimula la lipogénesis hepática.' },
        { text: 'Exceso de β-oxidación', correct: false, feedback: 'Reduciría la grasa hepática.' },
        { text: 'Falta de glucosa en el hígado', correct: false, feedback: 'No es el mecanismo.' },
      ] },
      { question: '¿Por qué la ALT es un marcador útil?', options: [
        { text: 'Es abundante en el citosol del hepatocito y se libera con el daño celular', correct: true, feedback: 'Más específica de hígado que la AST.' },
        { text: 'Mide la función de síntesis', correct: false, feedback: 'La síntesis se evalúa con albúmina o tiempo de protrombina.' },
        { text: 'Mide la glucosa hepática', correct: false, feedback: 'No.' },
      ] },
    ],
    pathwayLinks: ['lipogenesis', 'betaoxidacion'],
    discussion: 'La enfermedad hepática esteatósica asociada a disfunción metabólica se relaciona con la resistencia a la insulina.',
  },
  {
    id: 'caso-ayuno', title: 'Huelga de hambre', level: 'básico', topic: 'Ayuno prolongado',
    patient: 'Persona ficticia de 40 años, 5 días de ayuno con agua.',
    history: 'Ingiere solo agua. Refiere aliento afrutado y menos hambre que el segundo día.',
    manifestations: ['Aliento cetónico', 'Pérdida de peso', 'Cansancio leve'],
    vitals: [{ label: 'FC', value: '62 lpm' }],
    labs: [
      { test: 'Glucosa', value: '66 mg/dL', reference: '70–99 mg/dL', flag: 'bajo' },
      { test: 'β-hidroxibutirato', value: '3,5 mmol/L', reference: '< 0,6 mmol/L', flag: 'alto' },
      { test: 'pH', value: '7,36', reference: '7,35–7,45', flag: 'normal' },
    ],
    steps: [
      { question: '¿Por qué el pH se mantiene casi normal pese a la cetosis?', options: [
        { text: 'La insulina residual limita la cetogénesis y los tampones y el riñón compensan', correct: true, feedback: 'Cetosis fisiológica, a diferencia de la cetoacidosis diabética.' },
        { text: 'No hay cuerpos cetónicos', correct: false, feedback: 'El β-HB está claramente elevado.' },
        { text: 'Porque el cerebro produce bicarbonato', correct: false, feedback: 'No.' },
      ] },
      { question: '¿Qué adaptación reduce la proteólisis en esta fase?', options: [
        { text: 'El cerebro usa más cuerpos cetónicos y necesita menos glucosa', correct: true, feedback: 'Menos gluconeogénesis desde aminoácidos.' },
        { text: 'Aumenta la insulina', correct: false, feedback: 'La insulina está baja.' },
        { text: 'El músculo sintetiza glucosa', correct: false, feedback: 'El músculo no libera glucosa.' },
      ] },
    ],
    pathwayLinks: ['cetogenesis', 'cetolisis', 'gluconeogenesis'],
    discussion: 'Compara con el caso de cetoacidosis: la diferencia clave es la insulina.',
  },
  {
    id: 'caso-mitocondrial', title: 'Debilidad y acidosis láctica', level: 'avanzado', topic: 'Trastornos mitocondriales',
    patient: 'Irene, 19 años.',
    history: 'Intolerancia al ejercicio desde la infancia, episodios de cefalea con déficit neurológico transitorio. Su madre tiene sordera y diabetes.',
    manifestations: ['Intolerancia al ejercicio', 'Episodios tipo ictus', 'Talla baja'],
    vitals: [{ label: 'FC', value: '88 lpm' }],
    labs: [
      { test: 'Lactato en reposo', value: '4,5 mmol/L', reference: '0,5–2,0 mmol/L', flag: 'alto' },
      { test: 'Cociente lactato/piruvato', value: 'Elevado', reference: '≈ 10–20', flag: 'alto' },
      { test: 'Biopsia muscular', value: 'Fibras rojo-rasgadas', reference: 'Ausentes', flag: 'alto' },
    ],
    steps: [
      { question: '¿Por qué aumenta el lactato en reposo?', options: [
        { text: 'La fosforilación oxidativa defectuosa eleva el NADH y desvía el piruvato a lactato', correct: true, feedback: 'El cociente lactato/piruvato alto refleja un estado redox reducido.' },
        { text: 'Por exceso de oxígeno', correct: false, feedback: 'No.' },
        { text: 'Por gluconeogénesis excesiva', correct: false, feedback: 'La gluconeogénesis consume lactato.' },
      ] },
      { question: 'La herencia materna sugiere una mutación en…', options: [
        { text: 'El ADN mitocondrial', correct: true, feedback: 'Las mitocondrias se heredan del óvulo. La heteroplasmia explica la variabilidad.' },
        { text: 'El cromosoma Y', correct: false, feedback: 'No sería materna.' },
        { text: 'Un gen autosómico dominante paterno', correct: false, feedback: 'No encaja con el patrón.' },
      ] },
    ],
    pathwayLinks: ['cadena', 'fermentacion', 'krebs'],
    discussion: 'Explora en el Laboratorio mitocondrial cómo un bloqueo de la cadena impide la reoxidación del NADH.',
  },
  {
    id: 'caso-hipercolesterolemia', title: 'Xantomas tendinosos a los 30 años', level: 'intermedio', topic: 'Dislipidemias',
    patient: 'Tomás, 30 años.',
    history: 'Su padre tuvo un infarto a los 42 años. Presenta engrosamientos en los tendones de Aquiles.',
    manifestations: ['Xantomas tendinosos', 'Arco corneal'],
    vitals: [{ label: 'PA', value: '122/78 mmHg' }],
    labs: [
      { test: 'Colesterol total', value: '340 mg/dL', reference: '< 200 mg/dL', flag: 'alto' },
      { test: 'LDL', value: '255 mg/dL', reference: '< 130 mg/dL', flag: 'alto' },
      { test: 'Triglicéridos', value: '110 mg/dL', reference: '< 150 mg/dL', flag: 'normal' },
    ],
    steps: [
      { question: '¿Qué defecto es más probable?', options: [
        { text: 'Mutación en el receptor de LDL (hipercolesterolemia familiar)', correct: true, feedback: 'Menor captación hepática de LDL; también APOB o PCSK9.' },
        { text: 'Déficit de lipoproteína lipasa', correct: false, feedback: 'Elevaría mucho los triglicéridos.' },
        { text: 'Exceso de HDL', correct: false, feedback: 'No produce xantomas.' },
      ] },
      { question: 'Las estatinas reducen el LDL porque…', options: [
        { text: 'Inhiben la HMG-CoA reductasa y aumentan los receptores de LDL', correct: true, feedback: 'En la forma heterocigota queda un alelo funcional que puede inducirse.' },
        { text: 'Destruyen las placas', correct: false, feedback: 'No.' },
        { text: 'Bloquean la lipasa pancreática', correct: false, feedback: 'Ese es otro fármaco.' },
      ] },
    ],
    pathwayLinks: ['colesterol'],
    discussion: 'Relaciona la regulación por SREBP-2 con el tratamiento farmacológico.',
  },
];
