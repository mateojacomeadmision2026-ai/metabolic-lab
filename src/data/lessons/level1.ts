import type { Lesson } from '@/types/domain';

export const LEVEL1: Lesson[] = [
  {
    id: 'atomos', level: 1, title: 'Átomos y moléculas biológicas',
    summary: 'Seis elementos (C, H, O, N, P, S) forman la mayor parte de la materia viva y se combinan en cuatro grandes familias de biomoléculas.',
    sections: [
      { heading: 'Los elementos de la vida', body: 'El carbono forma cuatro enlaces covalentes estables y cadenas largas, lo que permite una enorme diversidad de esqueletos moleculares. El hidrógeno y el oxígeno aparecen en el agua y en los grupos funcionales; el nitrógeno en aminoácidos y bases nitrogenadas; el fósforo en el ATP, los ácidos nucleicos y los fosfolípidos; el azufre en la cisteína, la metionina y la coenzima A.' },
      { heading: 'Grupos funcionales', body: 'Las propiedades químicas de una biomolécula dependen de sus grupos funcionales: hidroxilo (–OH), carbonilo (C=O), carboxilo (–COOH), amino (–NH2), fosfato (–OPO3²⁻) y sulfhidrilo (–SH). Por ejemplo, el grupo fosfato confiere carga negativa y «atrapa» la glucosa dentro de la célula tras la acción de la hexocinasa.' },
      { heading: 'Macromoléculas', body: 'Los polisacáridos, las proteínas y los ácidos nucleicos son polímeros formados por condensación (con liberación de agua) y se degradan por hidrólisis. Los lípidos no forman polímeros, pero se agregan en estructuras como membranas y gotas lipídicas.' },
    ],
    keyPoints: ['C, H, O, N, P y S constituyen ≈ 99 % de la masa de las biomoléculas.', 'Los grupos funcionales determinan la reactividad.', 'Condensación construye polímeros; hidrólisis los degrada.'],
    questions: [
      { prompt: '¿Qué elemento está presente en el ATP pero no en la glucosa?', options: ['Carbono', 'Fósforo', 'Oxígeno', 'Hidrógeno'], answer: 1, explanation: 'El ATP contiene tres grupos fosfato; la glucosa (C6H12O6) no contiene fósforo.' },
      { prompt: 'La formación de un enlace peptídico es una reacción de…', options: ['Hidrólisis', 'Condensación', 'Oxidación', 'Isomerización'], answer: 1, explanation: 'Se libera una molécula de agua al unir el carboxilo de un aminoácido con el amino del siguiente.' },
    ],
    related: [{ label: 'Biblioteca: metabolitos', to: '/biblioteca?c=metabolito' }],
  },
  {
    id: 'enlaces', level: 1, title: 'Enlaces químicos',
    summary: 'Los enlaces covalentes forman las moléculas; las interacciones débiles determinan su forma y su reconocimiento.',
    sections: [
      { heading: 'Enlaces covalentes', body: 'Comparten electrones y son fuertes (≈ 350–400 kJ/mol para C–C o C–H). Su ruptura y formación son las reacciones químicas del metabolismo, catalizadas por enzimas.' },
      { heading: 'Interacciones no covalentes', body: 'Puentes de hidrógeno (≈ 20 kJ/mol), interacciones iónicas, fuerzas de van der Waals y el efecto hidrofóbico. Individualmente son débiles, pero en conjunto estabilizan el plegamiento de proteínas, la doble hélice del ADN y la unión enzima-sustrato.' },
      { heading: 'Enlaces de «alta energía»', body: 'Los enlaces fosfoanhídrido del ATP o los tioésteres del acetil-CoA no contienen energía «especial»: su hidrólisis es muy exergónica porque los productos están más estabilizados (resonancia, ionización, menor repulsión de cargas).' },
    ],
    keyPoints: ['Covalente: fuerte, define la estructura química.', 'No covalentes: débiles, reversibles y esenciales para la función.', 'La «alta energía» se refiere al ΔG de hidrólisis, no a la fuerza del enlace.'],
    questions: [
      { prompt: '¿Qué interacción explica principalmente que los lípidos formen bicapas en agua?', options: ['Enlace covalente', 'Efecto hidrofóbico', 'Enlace iónico', 'Puente disulfuro'], answer: 1, explanation: 'Las colas apolares se agrupan para minimizar el contacto con el agua, lo que aumenta la entropía del disolvente.' },
      { prompt: 'La hidrólisis del ATP es muy exergónica porque…', options: ['El enlace P–O es muy débil', 'Los productos están más estabilizados que el ATP', 'Libera electrones', 'Rompe un enlace C–C'], answer: 1, explanation: 'ADP y Pi tienen mayor estabilización por resonancia e ionización y menor repulsión electrostática.' },
    ],
    related: [{ label: 'ATP', to: '/academia/atp' }],
  },
  {
    id: 'agua', level: 1, title: 'Agua y soluciones',
    summary: 'El agua es el medio de todas las reacciones metabólicas; su polaridad explica la solubilidad y el transporte de nutrientes.',
    sections: [
      { heading: 'Un disolvente polar', body: 'La molécula de agua es polar y forma puentes de hidrógeno. Disuelve iones y moléculas polares (glucosa, aminoácidos), pero no moléculas apolares como los triacilgliceroles, que viajan en lipoproteínas.' },
      { heading: 'Concentración y osmolaridad', body: 'La concentración molar (mol/L) permite comparar moléculas. La osmolaridad depende del número de partículas: la glucosa sanguínea contribuye a la osmolaridad plasmática y, en la hiperglucemia grave, arrastra agua fuera de las células.' },
      { heading: 'Agua metabólica', body: 'La oxidación de combustibles produce agua en el complejo IV (½ O2 + 2 H⁺ + 2 e⁻ → H2O). Oxidar 1 g de grasa produce más agua metabólica que 1 g de glucosa.' },
    ],
    keyPoints: ['El agua disuelve moléculas polares y cargadas.', 'Las grasas requieren transportadores en sangre.', 'La glucosa influye en la osmolaridad plasmática.'],
    example: { problem: 'Convierte una glucemia de 90 mg/dL a mmol/L (masa molar de la glucosa = 180 g/mol).', steps: ['90 mg/dL = 900 mg/L = 0,9 g/L.', '0,9 g/L ÷ 180 g/mol = 0,005 mol/L.', '0,005 mol/L = 5,0 mmol/L.'], answer: '5,0 mmol/L' },
    questions: [
      { prompt: 'Los triacilgliceroles circulan en sangre…', options: ['Disueltos libremente', 'Dentro de lipoproteínas', 'Unidos a la hemoglobina', 'Como glucosa'], answer: 1, explanation: 'Al ser apolares, se transportan en quilomicrones, VLDL y otras lipoproteínas.' },
      { prompt: '¿Cuántos mmol/L son 180 mg/dL de glucosa?', options: ['1,0', '5,0', '10,0', '18,0'], answer: 2, explanation: '1,8 g/L ÷ 180 g/mol = 0,010 mol/L = 10 mmol/L.' },
    ],
    related: [{ label: 'Conversor de unidades (Nutrición)', to: '/nutricion' }],
  },
  {
    id: 'ph', level: 1, title: 'pH y tampones', visual: 'ph-scale',
    summary: 'El pH sanguíneo se mantiene entre 7,35 y 7,45 gracias a tampones, la respiración y el riñón.',
    sections: [
      { heading: 'Qué es el pH', body: 'pH = −log[H⁺]. Una unidad de pH equivale a un cambio de 10 veces en la concentración de protones. Muchas enzimas tienen un pH óptimo estrecho: la pepsina actúa en el estómago (pH ≈ 2) y la tripsina en el intestino (pH ≈ 8).' },
      { heading: 'Tampones', body: 'Un tampón es un par ácido débil/base conjugada que amortigua cambios de pH. El principal en sangre es bicarbonato/CO2 (pKa 6,1); su eficacia se debe a que el CO2 se elimina por los pulmones y el bicarbonato se regula en el riñón. Las proteínas (hemoglobina) y los fosfatos son tampones intracelulares.' },
      { heading: 'Metabolismo y acidosis', body: 'La producción excesiva de ácidos metabólicos —ácido láctico en el shock o cuerpos cetónicos en la cetoacidosis diabética— consume bicarbonato y reduce el pH. La respiración profunda (Kussmaul) intenta compensar eliminando CO2.' },
    ],
    keyPoints: ['pH = −log[H⁺].', 'Bicarbonato/CO2: principal tampón extracelular.', 'Lactato y cetoácidos pueden causar acidosis metabólica.'],
    example: { problem: 'Con pKa = 6,1, [HCO3⁻] = 24 mmol/L y [CO2] disuelto = 1,2 mmol/L, calcula el pH.', steps: ['pH = pKa + log([HCO3⁻]/[CO2]).', 'Cociente = 24/1,2 = 20.', 'log 20 ≈ 1,30.', 'pH = 6,1 + 1,30 = 7,40.'], answer: 'pH ≈ 7,40' },
    questions: [
      { prompt: 'Si [H⁺] se multiplica por 10, el pH…', options: ['Aumenta 1 unidad', 'Disminuye 1 unidad', 'Se divide entre 10', 'No cambia'], answer: 1, explanation: 'pH = −log[H⁺]: multiplicar por 10 resta una unidad.' },
      { prompt: 'En la cetoacidosis, el bicarbonato plasmático tiende a…', options: ['Aumentar', 'Disminuir', 'No cambiar', 'Convertirse en glucosa'], answer: 1, explanation: 'El bicarbonato tampona los protones de los cetoácidos y se consume.' },
    ],
    related: [{ label: 'Patología: cetoacidosis', to: '/patologias/cad' }],
  },
  {
    id: 'carbohidratos', level: 1, title: 'Carbohidratos',
    summary: 'Monosacáridos, disacáridos y polisacáridos: combustible rápido y reserva en forma de glucógeno.',
    sections: [
      { heading: 'Monosacáridos', body: 'Glucosa, fructosa y galactosa son hexosas (6 C). La ribosa y la desoxirribosa son pentosas que forman parte de los nucleótidos. En solución, las hexosas existen principalmente en forma de anillo.' },
      { heading: 'Disacáridos y polisacáridos', body: 'Sacarosa (glucosa + fructosa), lactosa (galactosa + glucosa) y maltosa (glucosa + glucosa). El almidón vegetal (amilosa y amilopectina) y el glucógeno animal son polímeros de glucosa con enlaces α1→4 y ramificaciones α1→6. La celulosa tiene enlaces β1→4 que los humanos no pueden digerir: es fibra.' },
      { heading: 'Función energética', body: 'Su oxidación completa aporta ≈ 4 kcal/g. La glucosa es imprescindible para eritrocitos (sin mitocondrias) y es el combustible principal del cerebro en condiciones normales.' },
    ],
    keyPoints: ['La glucosa es la hexosa central.', 'Glucógeno: α1→4 + ramas α1→6.', 'La fibra (enlaces β) no se digiere en el intestino delgado.'],
    questions: [
      { prompt: '¿Qué enlace no puede hidrolizar la amilasa humana?', options: ['α1→4', 'β1→4', 'α1→6 (por la desramificante)', 'Ninguno'], answer: 1, explanation: 'Los enlaces β1→4 de la celulosa no son reconocidos por las enzimas digestivas humanas.' },
      { prompt: 'La sacarosa está formada por…', options: ['Glucosa + glucosa', 'Glucosa + galactosa', 'Glucosa + fructosa', 'Fructosa + galactosa'], answer: 2, explanation: 'La sacarasa intestinal la hidroliza en glucosa y fructosa.' },
    ],
    related: [{ label: 'Nutrición y digestión', to: '/nutricion' }, { label: 'Glucólisis', to: '/academia/glucolisis' }],
  },
  {
    id: 'lipidos', level: 1, title: 'Lípidos',
    summary: 'Moléculas apolares que almacenan energía de forma compacta, forman membranas y actúan como señales.',
    sections: [
      { heading: 'Ácidos grasos y triacilgliceroles', body: 'Los ácidos grasos son cadenas hidrocarbonadas con un carboxilo terminal; pueden ser saturados o insaturados. Tres ácidos grasos esterificados con glicerol forman un triacilglicerol, la principal reserva energética (≈ 9 kcal/g y almacenados casi sin agua).' },
      { heading: 'Lípidos de membrana', body: 'Fosfolípidos y esfingolípidos son anfipáticos: una cabeza polar y colas apolares. El colesterol modula la fluidez de la membrana y es precursor de hormonas esteroideas, ácidos biliares y vitamina D.' },
      { heading: 'Por qué la grasa es la gran reserva', body: 'Por gramo almacenado, el triacilglicerol aporta más de seis veces la energía del glucógeno hidratado (que retiene ≈ 2–3 g de agua por gramo). Por eso las reservas de grasa permiten sobrevivir semanas sin alimento.' },
    ],
    keyPoints: ['Triacilglicerol: 1 glicerol + 3 ácidos grasos.', '≈ 9 kcal/g frente a ≈ 4 kcal/g de carbohidratos.', 'El colesterol es estructural y precursor hormonal.'],
    questions: [
      { prompt: '¿Por qué la grasa es una reserva más eficiente que el glucógeno?', options: ['Contiene nitrógeno', 'Está más reducida y se almacena casi sin agua', 'Se oxida sin oxígeno', 'Se almacena en el hígado'], answer: 1, explanation: 'Mayor grado de reducción del carbono y almacenamiento anhidro.' },
      { prompt: 'El glicerol liberado en la lipólisis puede convertirse en glucosa en…', options: ['Músculo', 'Hígado', 'Cerebro', 'Eritrocitos'], answer: 1, explanation: 'El hígado posee glicerol cinasa y la maquinaria gluconeogénica.' },
    ],
    related: [{ label: 'β-oxidación', to: '/academia/betaoxidacion' }],
  },
  {
    id: 'aminoacidos', level: 1, title: 'Aminoácidos',
    summary: 'Veinte aminoácidos estándar construyen las proteínas; también son fuente de energía, nitrógeno y precursores.',
    sections: [
      { heading: 'Estructura', body: 'Cada aminoácido tiene un carbono α unido a un grupo amino, un carboxilo, un hidrógeno y una cadena lateral (R) que define sus propiedades: apolar, polar, ácida o básica.' },
      { heading: 'Esenciales y no esenciales', body: 'Nueve son esenciales en el adulto (histidina, isoleucina, leucina, lisina, metionina, fenilalanina, treonina, triptófano y valina) y deben obtenerse de la dieta.' },
      { heading: 'Destino metabólico', body: 'Tras perder el grupo amino (transaminación), el esqueleto carbonado es glucogénico (forma piruvato o intermediarios del Krebs) o cetogénico (forma acetil-CoA o acetoacetato). La leucina y la lisina son exclusivamente cetogénicas.' },
    ],
    keyPoints: ['Nueve aminoácidos esenciales.', 'Glucogénicos vs. cetogénicos.', 'El nitrógeno se excreta como urea.'],
    questions: [
      { prompt: '¿Cuál es un aminoácido exclusivamente cetogénico?', options: ['Alanina', 'Leucina', 'Glutamato', 'Aspartato'], answer: 1, explanation: 'La leucina se degrada a acetil-CoA y acetoacetato, que no generan glucosa neta.' },
      { prompt: 'La alanina se convierte en piruvato mediante…', options: ['Descarboxilación', 'Transaminación', 'Fosforilación', 'Hidrólisis'], answer: 1, explanation: 'La ALT transfiere su grupo amino al α-cetoglutarato.' },
    ],
    related: [{ label: 'Catabolismo de aminoácidos', to: '/academia/aminoacidos-catabolismo' }],
  },
  {
    id: 'proteinas', level: 1, title: 'Proteínas',
    summary: 'Polímeros de aminoácidos cuya forma tridimensional determina su función: enzimas, transportadores, receptores, estructura.',
    sections: [
      { heading: 'Niveles de estructura', body: 'Primaria (secuencia), secundaria (hélices α y láminas β estabilizadas por puentes de hidrógeno), terciaria (plegamiento global) y cuaternaria (asociación de subunidades, como la hemoglobina o la ATP sintasa).' },
      { heading: 'Función y regulación', body: 'Las proteínas se regulan por cambios de conformación (alosterismo), modificaciones covalentes (fosforilación), proteólisis y cambios en su síntesis o degradación.' },
      { heading: 'Recambio proteico', body: 'Las proteínas corporales se renuevan continuamente. En ayuno prolongado o estrés, la proteólisis muscular aporta aminoácidos para la gluconeogénesis; la insulina y los aminoácidos (leucina) favorecen la síntesis.' },
    ],
    keyPoints: ['Secuencia → forma → función.', 'Fosforilación y alosterismo regulan enzimas.', 'Las proteínas no son una reserva energética dedicada.'],
    questions: [
      { prompt: 'La fosforilación de la glucógeno sintasa por PKA…', options: ['La activa', 'La inactiva', 'La degrada', 'No la afecta'], answer: 1, explanation: 'Glucagón y adrenalina (vía PKA) inactivan la síntesis de glucógeno.' },
      { prompt: 'La estructura secundaria se estabiliza principalmente por…', options: ['Puentes disulfuro', 'Puentes de hidrógeno del esqueleto', 'Enlaces peptídicos', 'Interacciones iónicas'], answer: 1, explanation: 'Los puentes de hidrógeno entre grupos C=O y N–H del esqueleto forman hélices y láminas.' },
    ],
    related: [{ label: 'Enzimas', to: '/academia/enzimas' }],
  },
  {
    id: 'enzimas', level: 1, title: 'Enzimas',
    summary: 'Catalizadores biológicos que aceleran reacciones sin cambiar su equilibrio ni su ΔG.',
    sections: [
      { heading: 'Cómo catalizan', body: 'Las enzimas estabilizan el estado de transición y reducen la energía de activación. No alteran ΔG ni la constante de equilibrio: aceleran por igual la reacción directa e inversa.' },
      { heading: 'Cinética de Michaelis-Menten', body: 'v = Vmax[S]/(Km + [S]). La Km es la concentración de sustrato que produce la mitad de Vmax. La hexocinasa (Km baja para glucosa) trabaja casi saturada; la glucocinasa hepática (Km alta) responde a cambios de glucemia: actúa como sensor.' },
      { heading: 'Regulación', body: 'Alostérica (PFK-1 inhibida por ATP), covalente (fosforilación por PKA), por cantidad de enzima (inducción por cortisol o insulina) y por compartimentación (β-oxidación en la matriz, lipogénesis en el citosol).' },
    ],
    keyPoints: ['Bajan la energía de activación.', 'No cambian el ΔG.', 'Km baja = alta afinidad aparente.'],
    example: { problem: 'Una enzima tiene Km = 2 mM. ¿Qué fracción de Vmax alcanza con [S] = 6 mM?', steps: ['v/Vmax = [S]/(Km + [S]).', '6/(2 + 6) = 0,75.'], answer: '75 % de Vmax' },
    questions: [
      { prompt: '¿Qué cambia una enzima en una reacción?', options: ['ΔG', 'La constante de equilibrio', 'La velocidad', 'Los productos formados'], answer: 2, explanation: 'Solo acelera la llegada al equilibrio.' },
      { prompt: 'La glucocinasa hepática actúa como sensor de glucosa porque…', options: ['Tiene Km alta', 'Tiene Km baja', 'Es inhibida por G6P', 'Está en la mitocondria'], answer: 0, explanation: 'Su actividad aumenta proporcionalmente con la glucosa portal tras las comidas.' },
    ],
    related: [{ label: 'Atlas metabólico', to: '/atlas' }],
  },
  {
    id: 'cofactores', level: 1, title: 'Cofactores y vitaminas',
    summary: 'Muchas enzimas necesitan iones metálicos o coenzimas derivadas de vitaminas para funcionar.',
    sections: [
      { heading: 'Coenzimas derivadas de vitaminas B', body: 'Tiamina (B1) → TPP (PDH, α-KGDH, transcetolasa). Riboflavina (B2) → FAD/FMN. Niacina (B3) → NAD⁺/NADP⁺. Pantotenato (B5) → coenzima A. Piridoxina (B6) → PLP (transaminasas, fosforilasa). Biotina (B7) → carboxilasas (piruvato carboxilasa, ACC). B12 y folato → metabolismo de un carbono.' },
      { heading: 'Iones metálicos', body: 'El Mg²⁺ forma complejos con el ATP (el sustrato real de las cinasas es Mg-ATP). Hierro y cobre participan en la cadena respiratoria; el zinc en muchas deshidrogenasas.' },
      { heading: 'Relevancia clínica', body: 'El déficit de tiamina (alcoholismo, desnutrición) bloquea la PDH y causa acidosis láctica y encefalopatía de Wernicke. Administrar glucosa sin tiamina a un paciente con déficit puede empeorar el cuadro.' },
    ],
    keyPoints: ['La PDH requiere B1, B2, B3, B5 y lipoato.', 'Las carboxilasas usan biotina.', 'Las transaminasas usan PLP (B6).'],
    questions: [
      { prompt: '¿Qué cofactor usa la piruvato carboxilasa?', options: ['TPP', 'Biotina', 'PLP', 'FAD'], answer: 1, explanation: 'Las carboxilasas dependientes de ATP usan biotina para transportar CO2 activado.' },
      { prompt: 'El déficit de tiamina afecta especialmente a…', options: ['Hexocinasa', 'Piruvato deshidrogenasa', 'Lactato deshidrogenasa', 'Enolasa'], answer: 1, explanation: 'La PDH requiere tiamina pirofosfato.' },
    ],
    related: [{ label: 'PDH', to: '/academia/pdh' }],
  },
  {
    id: 'atp', level: 1, title: 'ATP: la moneda energética', visual: 'atp-cycle',
    summary: 'El ATP acopla las reacciones que liberan energía con las que la requieren; se regenera continuamente.',
    sections: [
      { heading: 'Estructura', body: 'Adenina + ribosa + tres fosfatos. La hidrólisis ATP → ADP + Pi tiene ΔG°′ ≈ −30,5 kJ/mol; en la célula, por las concentraciones reales, ronda −50 kJ/mol.' },
      { heading: 'Ciclo ATP-ADP', body: 'El cuerpo contiene solo unos pocos gramos a decenas de gramos de ATP, pero renueva cada día una cantidad cercana a su propio peso corporal. El ATP no es un almacén: es un intermediario que se recicla. Las reservas reales son el glucógeno, los triacilgliceroles y, a muy corto plazo, la fosfocreatina.' },
      { heading: 'Formas de producir ATP', body: 'Fosforilación a nivel de sustrato (glucólisis, ciclo de Krebs), fosforilación oxidativa (ATP sintasa) y transferencia desde fosfocreatina (creatina cinasa).' },
    ],
    keyPoints: ['El ATP se recicla, no se almacena.', 'Dos mecanismos principales de síntesis.', 'La fosfocreatina amortigua el ATP en segundos.'],
    questions: [
      { prompt: '¿Cuál es la mayor reserva energética del organismo?', options: ['ATP', 'Fosfocreatina', 'Glucógeno', 'Triacilgliceroles'], answer: 3, explanation: 'El tejido adiposo almacena decenas de miles de kcal.' },
      { prompt: 'La fosforilación a nivel de sustrato…', options: ['Requiere gradiente de protones', 'Transfiere un fosfato desde un intermediario de alta energía', 'Ocurre solo en la mitocondria', 'Consume oxígeno'], answer: 1, explanation: 'Ejemplos: fosfoglicerato cinasa y piruvato cinasa.' },
    ],
    related: [{ label: 'Motor de ATP', to: '/atp' }, { label: 'Laboratorio mitocondrial', to: '/laboratorio' }],
  },
  {
    id: 'anabolismo', level: 1, title: 'Anabolismo',
    summary: 'Rutas de síntesis que construyen moléculas complejas consumiendo ATP y poder reductor (NADPH).',
    sections: [
      { heading: 'Características', body: 'El anabolismo es divergente (pocos precursores generan muchas moléculas), endergónico en conjunto y suele usar NADPH como reductor. Ejemplos: glucogenogénesis, gluconeogénesis, lipogénesis, síntesis de colesterol y de proteínas.' },
      { heading: 'Señal hormonal', body: 'La insulina es la principal hormona anabólica: favorece el almacenamiento de glucosa, grasa y proteínas tras las comidas.' },
      { heading: 'Rutas distintas, no inversas', body: 'Síntesis y degradación usan al menos una enzima diferente en los pasos irreversibles, lo que permite regularlas de forma independiente y evita ciclos fútiles.' },
    ],
    keyPoints: ['Consume ATP y NADPH.', 'Predomina en el estado alimentado.', 'No es la simple inversión del catabolismo.'],
    questions: [
      { prompt: '¿Qué coenzima reducida se usa sobre todo en el anabolismo?', options: ['NADH', 'NADPH', 'FADH2', 'CoQH2'], answer: 1, explanation: 'El NADPH procede sobre todo de la vía de las pentosas y la enzima málica.' },
      { prompt: '¿Por qué síntesis y degradación usan enzimas distintas en ciertos pasos?', options: ['Para producir más ATP', 'Para regularlas de forma independiente', 'Porque ocurren a distinta temperatura', 'No es cierto'], answer: 1, explanation: 'Así se evitan ciclos fútiles y se permite control recíproco.' },
    ],
    related: [{ label: 'Catabolismo', to: '/academia/catabolismo' }],
  },
  {
    id: 'catabolismo', level: 1, title: 'Catabolismo',
    summary: 'Rutas de degradación que oxidan combustibles y capturan energía en ATP y coenzimas reducidas.',
    sections: [
      { heading: 'Tres etapas', body: '1) Hidrólisis de macromoléculas a monómeros (digestión, lipólisis, proteólisis). 2) Conversión de los monómeros en acetil-CoA (glucólisis + PDH, β-oxidación, catabolismo de aminoácidos). 3) Oxidación del acetil-CoA en el ciclo de Krebs y fosforilación oxidativa.' },
      { heading: 'Convergencia', body: 'El catabolismo converge: muchas moléculas distintas terminan en pocos intermediarios (acetil-CoA, piruvato, intermediarios del Krebs). Por eso el acetil-CoA es un nodo central.' },
      { heading: 'Señal hormonal', body: 'Glucagón, catecolaminas y cortisol favorecen la movilización de reservas durante el ayuno, el ejercicio y el estrés.' },
    ],
    keyPoints: ['Convergente y exergónico.', 'Produce ATP, NADH y FADH2.', 'Acetil-CoA es el punto de confluencia.'],
    questions: [
      { prompt: '¿Cuál es el punto de convergencia del catabolismo de carbohidratos y lípidos?', options: ['Glucosa', 'Acetil-CoA', 'Urea', 'Lactato'], answer: 1, explanation: 'Tanto la PDH como la β-oxidación producen acetil-CoA.' },
      { prompt: 'La etapa que produce más ATP es…', options: ['La digestión', 'La glucólisis', 'La fosforilación oxidativa', 'La lipólisis'], answer: 2, explanation: 'La mayor parte del ATP aeróbico procede de la ATP sintasa.' },
    ],
    related: [{ label: 'Simulador energético', to: '/simulador' }],
  },
];
