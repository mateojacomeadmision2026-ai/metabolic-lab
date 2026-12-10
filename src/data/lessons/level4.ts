import type { Lesson } from '@/types/domain';

export const LEVEL4: Lesson[] = [
  {
    id: 'estado-alimentado', level: 4, title: 'Estado alimentado',
    summary: 'Tras una comida, la insulina coordina el almacenamiento de glucosa, grasa y proteínas.',
    sections: [
      { heading: 'Primeras horas', body: 'Los nutrientes absorbidos llegan al hígado por la vena porta (glucosa, aminoácidos) o a la linfa (quilomicrones). La glucosa estimula la insulina, potenciada por incretinas.' },
      { heading: 'Destinos', body: 'Hígado: glucógeno, glucólisis y, con reservas llenas, lipogénesis y VLDL. Músculo: captación por GLUT4, glucógeno y síntesis proteica. Adiposo: lipoproteína lipasa activa y esterificación de ácidos grasos. Cerebro: consumo constante de glucosa.' },
      { heading: 'Inhibiciones', body: 'La insulina suprime la producción hepática de glucosa, la lipólisis y la cetogénesis. El cociente respiratorio aumenta hacia 1 al predominar la oxidación de carbohidratos.' },
    ],
    keyPoints: ['Insulina ↑, glucagón ↓.', 'Almacenamiento en glucógeno y triacilgliceroles.', 'RQ cercano a 1.'],
    questions: [
      { prompt: 'En el estado alimentado, la producción hepática de glucosa…', options: ['Aumenta', 'Se suprime', 'No cambia', 'Se duplica'], answer: 1, explanation: 'La insulina inhibe glucogenólisis y gluconeogénesis.' },
      { prompt: 'Los lípidos de la dieta llegan a la sangre principalmente como…', options: ['VLDL', 'Quilomicrones', 'LDL', 'HDL'], answer: 1, explanation: 'Se forman en el enterocito y pasan a la linfa.' },
    ],
    related: [{ label: 'Simulador: desayuno', to: '/simulador?preset=desayuno' }, { label: 'Estados fisiológicos', to: '/estados' }],
  },
  {
    id: 'ayuno', level: 4, title: 'Ayuno',
    summary: 'La transición del uso de glucosa al de grasas protege la glucemia y las proteínas.',
    sections: [
      { heading: 'Postabsortivo (4–24 h)', body: 'La glucogenólisis hepática aporta la mayor parte de la glucosa al principio; la gluconeogénesis gana importancia a medida que el glucógeno disminuye (en ≈ 24 h queda poco glucógeno hepático). Los tejidos periféricos oxidan cada vez más ácidos grasos.' },
      { heading: 'Ayuno prolongado (días)', body: 'Aumentan los cuerpos cetónicos y el cerebro los utiliza, la gluconeogénesis renal crece y la proteólisis disminuye relativamente. Bajan T3 y leptina, lo que reduce el gasto energético.' },
      { heading: 'Límites', body: 'La supervivencia depende de las reservas de grasa y de proteínas funcionales. Los mecanismos son tendencias generales: niños, embarazadas y personas con enfermedad tienen respuestas diferentes.' },
    ],
    keyPoints: ['Glucogenólisis → gluconeogénesis → cetosis.', 'El cerebro se adapta a los cuerpos cetónicos.', 'Ahorro proteico.'],
    questions: [
      { prompt: 'Tras ≈ 24 h de ayuno, la principal fuente de glucosa sanguínea es…', options: ['Glucógeno muscular', 'Gluconeogénesis', 'Dieta', 'Lactato muscular sin conversión'], answer: 1, explanation: 'El glucógeno hepático está muy reducido.' },
      { prompt: 'La caída de leptina en el ayuno…', options: ['Reduce el hambre', 'Aumenta el hambre y reduce el gasto', 'Aumenta la insulina', 'No tiene efecto'], answer: 1, explanation: 'Señal de reservas insuficientes al hipotálamo.' },
    ],
    related: [{ label: 'Simulador: ayuno', to: '/simulador?preset=ayuno' }],
  },
  {
    id: 'ejercicio', level: 4, title: 'Ejercicio',
    summary: 'La intensidad y la duración determinan qué sistemas energéticos y combustibles predominan.',
    sections: [
      { heading: 'Sistemas energéticos', body: 'Fosfocreatina (segundos), glucólisis (segundos a minutos) y fosforilación oxidativa (minutos a horas). Siempre actúan juntos; lo que cambia es su contribución relativa.' },
      { heading: 'Combustibles', body: 'A baja intensidad predominan los ácidos grasos; al aumentar la intensidad, el glucógeno muscular y la glucosa sanguínea (concepto de cruce). En esfuerzos prolongados, la depleción de glucógeno limita el rendimiento.' },
      { heading: 'Regulación', body: 'Insulina ↓, glucagón y catecolaminas ↑. La contracción activa la captación de glucosa por GLUT4 sin insulina (Ca²⁺, AMPK).' },
    ],
    keyPoints: ['Los tres sistemas operan en paralelo.', 'Cruce de combustibles con la intensidad.', 'Captación de glucosa independiente de insulina.'],
    questions: [
      { prompt: 'En un sprint de 6 s, el sistema dominante es…', options: ['β-oxidación', 'Fosfocreatina', 'Cetólisis', 'Gluconeogénesis'], answer: 1, explanation: 'La creatina cinasa regenera ATP de inmediato.' },
      { prompt: 'Durante el ejercicio, la captación muscular de glucosa…', options: ['Requiere siempre insulina', 'Puede ocurrir sin insulina', 'Se detiene', 'Solo ocurre en el hígado'], answer: 1, explanation: 'La contracción transloca GLUT4.' },
    ],
    related: [{ label: 'Metabolismo deportivo', to: '/deporte' }],
  },
  {
    id: 'estres', level: 4, title: 'Estrés',
    summary: 'Catecolaminas, cortisol y glucagón movilizan combustibles y elevan la glucemia.',
    sections: [
      { heading: 'Respuesta aguda', body: 'La activación simpática libera adrenalina y noradrenalina: glucogenólisis, lipólisis y supresión de la insulina. El cortisol aumenta en minutos a horas.' },
      { heading: 'Estrés prolongado', body: 'El cortisol mantenido aumenta la gluconeogénesis y la proteólisis y produce resistencia a la insulina. En enfermedad grave puede aparecer hiperglucemia de estrés incluso sin diabetes previa.' },
    ],
    keyPoints: ['Hormonas contrarreguladoras.', 'Hiperglucemia de estrés.', 'Catabolismo proteico con cortisol mantenido.'],
    questions: [
      { prompt: '¿Qué hormona aumenta la gluconeogénesis induciendo PEPCK durante el estrés?', options: ['Insulina', 'Cortisol', 'Leptina', 'Grelina'], answer: 1, explanation: 'Mecanismo genómico vía receptor nuclear.' },
      { prompt: 'Las catecolaminas actúan sobre la célula β mediante receptores α2 para…', options: ['Aumentar la insulina', 'Disminuir la insulina', 'Aumentar la leptina', 'Producir glucagón en la célula β'], answer: 1, explanation: 'Preserva la glucosa disponible.' },
    ],
    related: [{ label: 'Sistema endocrino', to: '/endocrino' }],
  },
  {
    id: 'adaptacion', level: 4, title: 'Adaptación metabólica',
    summary: 'El organismo modifica enzimas, mitocondrias y gasto energético según la exposición sostenida a un estímulo.',
    sections: [
      { heading: 'Entrenamiento', body: 'El entrenamiento de resistencia aumenta la densidad mitocondrial (PGC-1α), la capilarización y la capacidad de oxidar grasas, lo que ahorra glucógeno a una intensidad dada.' },
      { heading: 'Restricción energética', body: 'Con déficit sostenido disminuyen la masa corporal, la T3, la leptina y la actividad espontánea; el gasto puede reducirse más de lo esperado por la pérdida de masa (termogénesis adaptativa).' },
      { heading: 'Dieta', body: 'Las dietas ricas en carbohidratos inducen enzimas lipogénicas; las dietas muy bajas en carbohidratos aumentan la capacidad de oxidar lípidos y producir cuerpos cetónicos.' },
    ],
    keyPoints: ['PGC-1α: biogénesis mitocondrial.', 'Termogénesis adaptativa.', 'Inducción enzimática por la dieta.'],
    questions: [
      { prompt: 'Una adaptación típica al entrenamiento aeróbico es…', options: ['Menos mitocondrias', 'Más mitocondrias y mayor oxidación de grasas', 'Menos capilares', 'Más dependencia de fosfocreatina'], answer: 1, explanation: 'Mediado en parte por PGC-1α.' },
      { prompt: 'En la restricción energética prolongada, la T3…', options: ['Aumenta', 'Disminuye', 'No cambia', 'Se convierte en cortisol'], answer: 1, explanation: 'Menor conversión periférica de T4 a T3.' },
    ],
    related: [{ label: 'Metabolismo deportivo', to: '/deporte' }],
  },
  {
    id: 'regulacion-endocrina', level: 4, title: 'Regulación endocrina',
    summary: 'El cociente insulina/glucagón es la palanca principal; catecolaminas, cortisol, GH y tiroides la modulan.',
    sections: [
      { heading: 'Insulina frente a glucagón', body: 'La insulina (vía PI3K/Akt) desfosforila enzimas y favorece el almacenamiento; el glucagón (vía AMPc/PKA) las fosforila y favorece la movilización. El mismo interruptor (por ejemplo, la PFK-2/FBPasa-2) responde en sentidos opuestos.' },
      { heading: 'Escalas temporales', body: 'Segundos-minutos: alosterismo y fosforilación (catecolaminas, glucagón). Horas-días: cambios en la expresión génica (cortisol, tiroides, insulina sobre enzimas lipogénicas).' },
      { heading: 'Retroalimentación', body: 'La glucemia regula la secreción de insulina y glucagón; los ejes hipotálamo-hipófisis regulan cortisol y tiroides mediante retroalimentación negativa.' },
    ],
    keyPoints: ['Cociente insulina/glucagón.', 'Fosforilación: interruptor rápido.', 'Transcripción: ajuste lento.'],
    questions: [
      { prompt: 'La PKA, activada por glucagón, en el hígado…', options: ['Activa la piruvato cinasa', 'Inactiva la piruvato cinasa', 'Activa la glucógeno sintasa', 'Aumenta la F-2,6-BP'], answer: 1, explanation: 'Así se evita el ciclo fútil PEP ⇌ piruvato durante la gluconeogénesis.' },
      { prompt: 'Una hormona con acción genómica lenta es…', options: ['Adrenalina', 'Glucagón', 'Cortisol', 'Noradrenalina'], answer: 2, explanation: 'Actúa sobre un receptor nuclear.' },
    ],
    related: [{ label: 'Sistema endocrino', to: '/endocrino' }],
  },
  {
    id: 'homeostasis', level: 4, title: 'Homeostasis energética',
    summary: 'Ingesta, gasto y reservas se equilibran a corto y largo plazo mediante señales nerviosas y hormonales.',
    sections: [
      { heading: 'Balance energético', body: 'Cambio de reservas = energía ingerida − energía gastada. El gasto incluye metabolismo basal (≈ 60–70 %), efecto térmico de los alimentos (≈ 10 %) y actividad física (variable).' },
      { heading: 'Control del apetito', body: 'Señales de corto plazo (grelina, distensión gástrica, GLP-1, PYY, CCK) y de largo plazo (leptina, insulina) convergen en el núcleo arqueado del hipotálamo (neuronas POMC y NPY/AgRP).' },
      { heading: 'Glucemia', body: 'Se mantiene en un intervalo estrecho gracias al hígado (almacén y productor), a la captación periférica regulada por insulina y a las hormonas contrarreguladoras.' },
    ],
    keyPoints: ['Balance = ingesta − gasto.', 'Hipotálamo integra señales.', 'Hígado: amortiguador de glucosa.'],
    questions: [
      { prompt: 'El componente mayoritario del gasto energético en personas sedentarias es…', options: ['Actividad física', 'Metabolismo basal', 'Efecto térmico de los alimentos', 'Termogénesis por frío'], answer: 1, explanation: '≈ 60–70 % del gasto diario.' },
      { prompt: '¿Qué neuronas hipotalámicas promueven la saciedad?', options: ['NPY/AgRP', 'POMC', 'Orexinérgicas', 'Dopaminérgicas'], answer: 1, explanation: 'Estimuladas por leptina.' },
    ],
    related: [{ label: 'Simulador energético', to: '/simulador' }, { label: 'Nutrición', to: '/nutricion' }],
  },
  {
    id: 'sueno', level: 4, title: 'Metabolismo durante el sueño',
    summary: 'El sueño es un ayuno nocturno con ritmos hormonales propios.',
    sections: [
      { heading: 'Ayuno nocturno', body: 'Durante la noche, el hígado mantiene la glucemia mediante glucogenólisis y gluconeogénesis. La oxidación de grasas aumenta progresivamente.' },
      { heading: 'Ritmos hormonales', body: 'La GH presenta pulsos en el sueño de ondas lentas. El cortisol aumenta al final de la noche (pico matutino), lo que contribuye al «fenómeno del alba» (aumento de la glucemia matinal), relevante en la diabetes.' },
      { heading: 'Privación de sueño', body: 'La restricción de sueño se asocia con menor sensibilidad a la insulina y cambios en las señales de apetito (grelina/leptina) en estudios experimentales.' },
    ],
    keyPoints: ['La noche es un ayuno corto.', 'GH nocturna, cortisol matutino.', 'Dormir poco empeora la sensibilidad a la insulina.'],
    questions: [
      { prompt: 'El fenómeno del alba se relaciona sobre todo con…', options: ['Aumento matutino de hormonas contrarreguladoras', 'Comida nocturna', 'Exceso de insulina', 'Ejercicio'], answer: 0, explanation: 'Cortisol y GH elevan la producción hepática de glucosa.' },
      { prompt: 'Durante la noche, la glucemia se mantiene principalmente por…', options: ['Glucógeno muscular', 'Glucogenólisis y gluconeogénesis hepáticas', 'Absorción intestinal', 'Cuerpos cetónicos'], answer: 1, explanation: 'Estado postabsortivo.' },
    ],
    related: [{ label: 'Estados fisiológicos', to: '/estados' }],
  },
  {
    id: 'enfermedad', level: 4, title: 'Metabolismo en la enfermedad',
    summary: 'Muchas enfermedades son alteraciones de la regulación metabólica normal.',
    sections: [
      { heading: 'Del mecanismo a la clínica', body: 'La diabetes es un fallo de la señal de insulina (déficit o resistencia); la cetoacidosis, una cetogénesis sin freno; la esteatosis, un desequilibrio entre aporte, síntesis y exportación de triacilgliceroles hepáticos; los errores innatos, déficits de enzimas concretas.' },
      { heading: 'Pruebas de laboratorio', body: 'Glucemia, HbA1c, cuerpos cetónicos, gasometría, perfil lipídico, transaminasas, amonio, lactato y estudios genéticos traducen la bioquímica en información clínica. Su interpretación depende del contexto y de los intervalos de referencia de cada laboratorio.' },
      { heading: 'Advertencia', body: 'METABOLIC LAB es una herramienta educativa: no diagnostica ni sustituye la evaluación de profesionales sanitarios.' },
    ],
    keyPoints: ['La patología se entiende desde la fisiología.', 'Las pruebas reflejan rutas metabólicas.', 'Uso exclusivamente educativo.'],
    questions: [
      { prompt: 'La HbA1c refleja…', options: ['La glucemia del momento', 'La glucemia media de ≈ 2–3 meses', 'La insulina', 'Los cuerpos cetónicos'], answer: 1, explanation: 'Glicación de la hemoglobina durante la vida del eritrocito.' },
      { prompt: 'La esteatosis hepática implica acumulación de…', options: ['Glucógeno', 'Triacilgliceroles', 'Urea', 'Colesterol LDL plasmático'], answer: 1, explanation: 'Desequilibrio entre aporte, síntesis, oxidación y exportación de lípidos.' },
    ],
    related: [{ label: 'Patologías', to: '/patologias' }, { label: 'Casos clínicos', to: '/casos' }],
  },
];
