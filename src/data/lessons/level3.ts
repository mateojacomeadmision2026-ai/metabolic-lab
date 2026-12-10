import type { Lesson } from '@/types/domain';

export const LEVEL3: Lesson[] = [
  {
    id: 'glucolisis', level: 3, title: 'Glucólisis', visual: 'pathway', pathway: 'glucolisis',
    summary: 'Diez reacciones citosólicas convierten la glucosa en dos piruvatos con ganancia neta de 2 ATP y 2 NADH.',
    sections: [
      { heading: 'Fase de inversión (pasos 1–5)', body: 'Se consumen 2 ATP (hexocinasa y PFK-1) para fosforilar la hexosa, que la aldolasa escinde en dos triosas fosfato. La triosa fosfato isomerasa convierte la DHAP en gliceraldehído-3-fosfato, de modo que desde aquí todo ocurre por duplicado.' },
      { heading: 'Fase de beneficio (pasos 6–10)', body: 'La GAPDH oxida cada triosa (2 NADH) y forma 1,3-bisfosfoglicerato. La fosfoglicerato cinasa y la piruvato cinasa generan 4 ATP por fosforilación a nivel de sustrato. Balance: 4 − 2 = 2 ATP netos.' },
      { heading: 'Regulación', body: 'La PFK-1 es el punto de control principal: AMP y fructosa-2,6-bisfosfato la activan; ATP y citrato la inhiben. En el hígado, la insulina eleva la F-2,6-BP y el glucagón la reduce (enzima bifuncional PFK-2/FBPasa-2).' },
    ],
    keyPoints: ['2 ATP invertidos, 4 producidos.', '2 NADH por glucosa.', 'Pasos irreversibles: HK, PFK-1, PK.'],
    example: { problem: '¿Cuántos ATP netos rinde la glucólisis si el sustrato es glucosa-1-fosfato procedente del glucógeno?', steps: ['La fosforilasa usa Pi, no ATP: se ahorra la hexocinasa.', 'Inversión: solo PFK-1 (1 ATP).', 'Producción: 4 ATP.', 'Neto: 4 − 1 = 3 ATP.'], answer: '3 ATP netos' },
    questions: [
      { prompt: '¿Qué enzima cataliza la única oxidación de la glucólisis?', options: ['Aldolasa', 'GAPDH', 'Enolasa', 'Piruvato cinasa'], answer: 1, explanation: 'Gliceraldehído-3-fosfato deshidrogenasa: genera NADH.' },
      { prompt: 'El principal activador alostérico de la PFK-1 en el hígado es…', options: ['Citrato', 'Fructosa-2,6-bisfosfato', 'ATP', 'Alanina'], answer: 1, explanation: 'La F-2,6-BP integra la señal insulina/glucagón.' },
    ],
    related: [{ label: 'Atlas: glucólisis', to: '/atlas?p=glucolisis' }, { label: 'Motor de ATP', to: '/atp' }],
  },
  {
    id: 'fermentacion', level: 3, title: 'Fermentación láctica', visual: 'pathway', pathway: 'fermentacion',
    summary: 'La lactato deshidrogenasa regenera NAD⁺ y permite mantener la glucólisis con alto flujo.',
    sections: [
      { heading: 'Por qué se forma lactato', body: 'La GAPDH necesita NAD⁺. Cuando el flujo glucolítico supera la capacidad de la PDH y de las lanzaderas (esfuerzo intenso, eritrocitos sin mitocondrias), la LDH reduce el piruvato a lactato y regenera NAD⁺. Rendimiento: 2 ATP por glucosa.' },
      { heading: 'El lactato no es un desecho', body: 'El lactato se intercambia entre tejidos (lanzadera de lactato): las fibras oxidativas y el corazón lo oxidan, y el hígado lo convierte en glucosa (ciclo de Cori). La acidez del ejercicio intenso se relaciona con la hidrólisis de ATP y la glucólisis, no con el lactato como «causa» única de la fatiga.' },
    ],
    keyPoints: ['Regenera NAD⁺.', '2 ATP netos por glucosa.', 'El lactato es combustible y sustrato gluconeogénico.'],
    questions: [
      { prompt: 'La función principal de la LDH en el músculo en esfuerzo es…', options: ['Producir ATP', 'Regenerar NAD⁺', 'Producir CO2', 'Sintetizar glucosa'], answer: 1, explanation: 'Así la GAPDH puede seguir funcionando.' },
      { prompt: 'El ciclo de Cori conecta…', options: ['Músculo e hígado', 'Cerebro e hígado', 'Riñón y adiposo', 'Intestino y páncreas'], answer: 0, explanation: 'Lactato muscular → glucosa hepática → músculo.' },
    ],
    related: [{ label: 'Metabolismo deportivo', to: '/deporte' }],
  },
  {
    id: 'pdh', level: 3, title: 'Piruvato deshidrogenasa', visual: 'pathway', pathway: 'pdh',
    summary: 'Complejo multienzimático que convierte irreversiblemente piruvato en acetil-CoA.',
    sections: [
      { heading: 'Mecanismo', body: 'Tres enzimas (E1 descarboxilasa con TPP, E2 transacetilasa con lipoato y CoA, E3 dihidrolipoil deshidrogenasa con FAD y NAD⁺) realizan una descarboxilación oxidativa: piruvato + CoA + NAD⁺ → acetil-CoA + CO2 + NADH.' },
      { heading: 'Regulación', body: 'Inhibición por productos (acetil-CoA, NADH) y por fosforilación (PDH cinasa, activada en ayuno y por la oxidación de ácidos grasos). La insulina (tejido adiposo) y el Ca²⁺ (músculo en contracción) activan la PDH fosfatasa.' },
      { heading: 'Consecuencia fisiológica', body: 'Como la reacción es irreversible, el acetil-CoA no puede volver a piruvato: en los humanos, los ácidos grasos de cadena par no sirven como sustrato neto para la gluconeogénesis.' },
    ],
    keyPoints: ['Irreversible.', 'Cinco cofactores.', 'Inactivada por fosforilación en ayuno.'],
    questions: [
      { prompt: '¿Por qué los ácidos grasos no producen glucosa neta en humanos?', options: ['No producen acetil-CoA', 'La PDH es irreversible', 'No entran en la mitocondria', 'Producen lactato'], answer: 1, explanation: 'El acetil-CoA no se reconvierte en piruvato y los dos C se pierden como CO2 en el Krebs.' },
      { prompt: 'La PDH cinasa…', options: ['Activa la PDH', 'Inactiva la PDH', 'Produce piruvato', 'Es mitocondrial y activada por ADP'], answer: 1, explanation: 'La fosforilación de E1 inactiva el complejo.' },
    ],
    related: [{ label: 'Cofactores', to: '/academia/cofactores' }],
  },
  {
    id: 'krebs', level: 3, title: 'Ciclo de Krebs', visual: 'pathway', pathway: 'krebs',
    summary: 'Ocho reacciones mitocondriales oxidan el acetilo a CO2 y cargan 3 NADH, 1 FADH2 y 1 GTP por vuelta.',
    sections: [
      { heading: 'Recorrido', body: 'Acetil-CoA + oxalacetato → citrato → isocitrato → α-cetoglutarato (CO2, NADH) → succinil-CoA (CO2, NADH) → succinato (GTP) → fumarato (FADH2) → malato → oxalacetato (NADH).' },
      { heading: 'Regulación', body: 'Los puntos de control son la citrato sintasa, la isocitrato deshidrogenasa y la α-cetoglutarato deshidrogenasa. Se inhiben con alta carga energética (NADH, ATP) y se activan con ADP y Ca²⁺.' },
      { heading: 'Ruta anfibólica', body: 'Además de oxidar combustibles, aporta precursores: citrato para lípidos, α-cetoglutarato y oxalacetato para aminoácidos, succinil-CoA para hemo y oxalacetato para glucosa. Las reacciones anapleróticas reponen intermediarios.' },
    ],
    keyPoints: ['Por vuelta: 3 NADH, 1 FADH2, 1 GTP, 2 CO2.', 'Requiere oxígeno indirectamente (regenerar NAD⁺/FAD).', 'Es anfibólico.'],
    questions: [
      { prompt: '¿Cuántos NADH se producen por vuelta del ciclo?', options: ['1', '2', '3', '4'], answer: 2, explanation: 'Isocitrato DH, α-KG DH y malato DH.' },
      { prompt: 'El ciclo de Krebs se detiene sin O2 porque…', options: ['Necesita O2 como sustrato', 'No se regeneran NAD⁺ ni FAD', 'Se agota el acetil-CoA', 'Se inhibe la PFK-1'], answer: 1, explanation: 'La cadena respiratoria reoxida las coenzimas usando O2.' },
    ],
    related: [{ label: 'Atlas: Krebs', to: '/atlas?p=krebs' }],
  },
  {
    id: 'cadena', level: 3, title: 'Cadena respiratoria',
    summary: 'Cuatro complejos de la membrana interna transfieren electrones al O2 y bombean protones.',
    sections: [
      { heading: 'Complejos', body: 'I (NADH:ubiquinona oxidorreductasa, bombea 4 H⁺), II (succinato deshidrogenasa, no bombea), III (citocromo bc1, ciclo Q, 4 H⁺ liberados al espacio intermembrana por par de e⁻), IV (citocromo c oxidasa, 2 H⁺ bombeados y reduce O2 a H2O). La ubiquinona y el citocromo c son transportadores móviles.' },
      { heading: 'Inhibidores', body: 'Rotenona (complejo I), antimicina A (III), cianuro y monóxido de carbono (IV), oligomicina (ATP sintasa). El cianuro bloquea el uso de O2 aunque haya oxígeno abundante en sangre.' },
      { heading: 'Especies reactivas de oxígeno', body: 'Una fracción pequeña de electrones escapa (complejos I y III) y forma superóxido. Los sistemas antioxidantes (superóxido dismutasa, glutatión con NADPH) limitan el daño.' },
    ],
    keyPoints: ['NADH entra por el complejo I; FADH2 por la ubiquinona.', '≈ 10 H⁺ bombeados por NADH; ≈ 6 por FADH2.', 'O2 es el aceptor final.'],
    questions: [
      { prompt: '¿Qué complejo no bombea protones?', options: ['I', 'II', 'III', 'IV'], answer: 1, explanation: 'El complejo II solo transfiere electrones a la ubiquinona.' },
      { prompt: 'El cianuro inhibe…', options: ['Complejo I', 'Complejo III', 'Complejo IV', 'ATP sintasa'], answer: 2, explanation: 'Se une al hemo a3 de la citocromo c oxidasa.' },
    ],
    related: [{ label: 'Laboratorio mitocondrial 3D', to: '/laboratorio' }],
  },
  {
    id: 'oxphos', level: 3, title: 'Fosforilación oxidativa',
    summary: 'Acoplamiento entre el transporte de electrones y la síntesis de ATP: la fuente principal de ATP aeróbico.',
    sections: [
      { heading: 'Rendimiento', body: 'Con P/O de 2,5 (NADH) y 1,5 (FADH2), la oxidación completa de una glucosa rinde ≈ 30–32 ATP según la lanzadera usada. Los valores antiguos (36–38) asumían P/O enteros de 3 y 2.' },
      { heading: 'Translocasa y transporte de fosfato', body: 'El ATP formado en la matriz se intercambia por ADP citosólico (ANT) y el Pi entra con un protón: parte del gradiente se emplea en el transporte, lo que reduce el ATP neto por par de electrones.' },
    ],
    keyPoints: ['30–32 ATP por glucosa (supuestos actuales).', 'Distinguir ATP directo de ATP estimado.', 'El transporte consume parte del gradiente.'],
    example: { problem: 'Glucosa con lanzadera malato-aspartato: 2 ATP (glucólisis) + 2 GTP (Krebs) + 10 NADH + 2 FADH2.', steps: ['10 NADH × 2,5 = 25 ATP.', '2 FADH2 × 1,5 = 3 ATP.', '2 + 2 + 25 + 3 = 32 ATP.'], answer: '≈ 32 ATP' },
    questions: [
      { prompt: '¿Por qué hay un intervalo (30–32) en el rendimiento de la glucosa?', options: ['Por errores de medición', 'Por la lanzadera de NADH citosólico', 'Por la temperatura', 'Por la cantidad de glucógeno'], answer: 1, explanation: 'Glicerol-fosfato: 2 NADH citosólicos rinden 3 ATP en lugar de 5.' },
      { prompt: 'Los valores 36–38 ATP corresponden a…', options: ['P/O 2,5 y 1,5', 'P/O 3 y 2', 'Fermentación', 'β-oxidación'], answer: 1, explanation: 'Estimaciones clásicas con cocientes enteros.' },
    ],
    related: [{ label: 'Motor de ATP', to: '/atp' }],
  },
  {
    id: 'gluconeogenesis', level: 3, title: 'Gluconeogénesis', visual: 'pathway', pathway: 'gluconeogenesis',
    summary: 'Síntesis de glucosa desde precursores no glucídicos, esencial cuando se agota el glucógeno hepático.',
    sections: [
      { heading: 'Desvíos de los pasos irreversibles', body: 'Piruvato → oxalacetato (piruvato carboxilasa, mitocondria) → PEP (PEPCK). Fructosa-1,6-bisfosfato → F6P (FBPasa-1). G6P → glucosa (glucosa-6-fosfatasa, retículo endoplásmico). El resto son las reacciones reversibles de la glucólisis.' },
      { heading: 'Sustratos y coste', body: 'Lactato (ciclo de Cori), alanina y otros aminoácidos glucogénicos, glicerol. Coste: 4 ATP + 2 GTP + 2 NADH por glucosa. La energía procede en gran parte de la β-oxidación hepática.' },
      { heading: 'Regulación', body: 'Glucagón y cortisol la activan (inducción de PEPCK y G6Pasa; descenso de F-2,6-BP); la insulina la reprime. El acetil-CoA activa la piruvato carboxilasa.' },
    ],
    keyPoints: ['Cuatro enzimas propias.', 'Hígado y corteza renal.', 'Consume 6 enlaces fosfoanhídrido por glucosa.'],
    questions: [
      { prompt: '¿Por qué el músculo no puede liberar glucosa a la sangre?', options: ['No tiene glucógeno', 'Carece de glucosa-6-fosfatasa', 'No tiene hexocinasa', 'No tiene GLUT4'], answer: 1, explanation: 'La G6P no puede desfosforilarse y queda atrapada.' },
      { prompt: 'El activador alostérico de la piruvato carboxilasa es…', options: ['Insulina', 'Acetil-CoA', 'AMP', 'Citrato'], answer: 1, explanation: 'Señala que la β-oxidación aporta energía y que conviene derivar piruvato a glucosa.' },
    ],
    related: [{ label: 'Simulador: ayuno', to: '/simulador?preset=ayuno' }],
  },
  {
    id: 'glucogeno', level: 3, title: 'Metabolismo del glucógeno',
    summary: 'Síntesis y degradación del glucógeno se regulan recíprocamente por fosforilación.',
    sections: [
      { heading: 'Síntesis', body: 'G6P → G1P → UDP-glucosa (UDP-glucosa pirofosforilasa) → glucógeno (glucógeno sintasa, α1→4; enzima ramificante, α1→6). La glucogenina inicia el cebador.' },
      { heading: 'Degradación', body: 'La glucógeno fosforilasa libera G1P (fosforólisis, PLP); la enzima desramificante transfiere ramas y libera glucosa libre en los puntos α1→6. En el hígado, la G6Pasa permite exportar glucosa.' },
      { heading: 'Regulación recíproca', body: 'Glucagón (hígado) y adrenalina (hígado y músculo) → AMPc → PKA: fosforila y activa la fosforilasa cinasa (y la fosforilasa) e inactiva la glucógeno sintasa. La insulina activa PP1 e inhibe GSK-3: efecto inverso. En el músculo, el Ca²⁺ y el AMP activan la degradación durante la contracción.' },
    ],
    keyPoints: ['Fosforilación: degradación ON, síntesis OFF.', 'Glucógeno hepático → glucemia; muscular → uso local.', 'Las glucogenosis afectan estas enzimas.'],
    questions: [
      { prompt: 'La fosforilación por PKA activa…', options: ['Glucógeno sintasa', 'Glucógeno fosforilasa (vía fosforilasa cinasa)', 'Glucocinasa', 'PP1'], answer: 1, explanation: 'La cascada de AMPc activa la degradación.' },
      { prompt: 'La enfermedad de McArdle (tipo V) afecta a…', options: ['G6Pasa', 'Fosforilasa muscular', 'Enzima ramificante', 'Glucocinasa'], answer: 1, explanation: 'Causa intolerancia al ejercicio y calambres.' },
    ],
    related: [{ label: 'Simulador energético', to: '/simulador' }],
  },
  {
    id: 'pentosas', level: 3, title: 'Vía de las pentosas fosfato', visual: 'pathway', pathway: 'pentosas',
    summary: 'Genera NADPH y ribosa-5-fosfato; su fase no oxidativa se conecta con la glucólisis.',
    sections: [
      { heading: 'Fase oxidativa', body: 'G6P → 6-fosfogluconolactona (G6PD, NADPH) → 6-fosfogluconato → ribulosa-5-P + CO2 (NADPH). Es irreversible y regulada por el cociente NADP⁺/NADPH.' },
      { heading: 'Fase no oxidativa', body: 'Transcetolasa (TPP) y transaldolasa reorganizan azúcares: 3 pentosas ⇌ 2 F6P + 1 GAP. Según la necesidad celular, la vía produce más NADPH, más ribosa o ambos.' },
      { heading: 'Importancia', body: 'El NADPH mantiene reducido el glutatión en los eritrocitos. El déficit de G6PD, frecuente en el mundo, provoca hemólisis ante oxidantes (habas, algunos fármacos, infecciones).' },
    ],
    keyPoints: ['2 NADPH por G6P oxidada.', 'Ribosa para nucleótidos.', 'G6PD: paso limitante.'],
    questions: [
      { prompt: '¿Qué enzima limita la vía de las pentosas?', options: ['Transcetolasa', 'Glucosa-6-fosfato deshidrogenasa', 'Transaldolasa', 'Hexocinasa'], answer: 1, explanation: 'Primer paso oxidativo, regulado por NADP⁺.' },
      { prompt: 'El eritrocito necesita NADPH para…', options: ['Sintetizar ácidos grasos', 'Mantener el glutatión reducido', 'Producir ATP', 'Sintetizar colesterol'], answer: 1, explanation: 'Protege la hemoglobina y la membrana del daño oxidativo.' },
    ],
    related: [{ label: 'Atlas: pentosas', to: '/atlas?p=pentosas' }],
  },
  {
    id: 'betaoxidacion', level: 3, title: 'β-oxidación', visual: 'pathway', pathway: 'betaoxidacion',
    summary: 'Degradación de ácidos grasos en unidades de acetil-CoA dentro de la matriz mitocondrial.',
    sections: [
      { heading: 'Activación y transporte', body: 'Acil-CoA sintetasa (2 ATP equivalentes) y lanzadera de carnitina: CPT-1 (membrana externa, inhibida por malonil-CoA), translocasa y CPT-2.' },
      { heading: 'El ciclo de cuatro pasos', body: 'Oxidación (acil-CoA DH, FADH2) → hidratación → oxidación (3-hidroxiacil-CoA DH, NADH) → tiólisis (libera acetil-CoA). Un C16 completa 7 ciclos y genera 8 acetil-CoA.' },
      { heading: 'Rendimiento del palmitato', body: '7 FADH2 + 7 NADH + 8 acetil-CoA (24 NADH, 8 FADH2, 8 GTP) − 2 ATP de activación ≈ 106 ATP con P/O 2,5/1,5.' },
    ],
    keyPoints: ['Malonil-CoA bloquea la CPT-1 en estado alimentado.', 'C16 → 7 ciclos, 8 acetil-CoA.', '≈ 106 ATP por palmitato.'],
    example: { problem: 'Calcula el ATP neto del ácido esteárico (C18:0).', steps: ['Ciclos: 18/2 − 1 = 8 → 8 FADH2 + 8 NADH.', 'Acetil-CoA: 9 → 27 NADH + 9 FADH2 + 9 GTP.', 'NADH total 35 × 2,5 = 87,5; FADH2 17 × 1,5 = 25,5.', '87,5 + 25,5 + 9 − 2 = 120.'], answer: '120 ATP' },
    questions: [
      { prompt: '¿Qué molécula inhibe la entrada de ácidos grasos en la mitocondria?', options: ['Citrato', 'Malonil-CoA', 'Acetil-CoA', 'Carnitina'], answer: 1, explanation: 'Evita oxidar ácidos grasos mientras se sintetizan.' },
      { prompt: '¿Cuántos acetil-CoA produce el palmitato (C16)?', options: ['7', '8', '16', '14'], answer: 1, explanation: '16 carbonos / 2.' },
    ],
    related: [{ label: 'Motor de ATP: ácidos grasos', to: '/atp?modo=grasa' }],
  },
  {
    id: 'lipogenesis', level: 3, title: 'Síntesis de ácidos grasos', visual: 'pathway', pathway: 'lipogenesis',
    summary: 'El exceso de carbohidratos se transforma en ácidos grasos en el citosol hepático y adiposo.',
    sections: [
      { heading: 'Transporte de acetilos', body: 'El acetil-CoA mitocondrial sale como citrato y la ATP-citrato liasa lo regenera en el citosol. El oxalacetato vuelve como malato o piruvato; la enzima málica aporta parte del NADPH.' },
      { heading: 'ACC y ácido graso sintasa', body: 'La acetil-CoA carboxilasa (biotina) forma malonil-CoA: es el paso limitante. La ácido graso sintasa añade 2 carbonos por ciclo usando 2 NADPH hasta formar palmitato (C16).' },
      { heading: 'Regulación', body: 'Insulina y citrato activan la ACC; glucagón, adrenalina y AMPK la inhiben por fosforilación. A largo plazo, la dieta rica en carbohidratos induce estas enzimas (ChREBP, SREBP-1c).' },
    ],
    keyPoints: ['Citosólica, requiere NADPH.', 'ACC es el punto de control.', 'Malonil-CoA coordina síntesis y oxidación.'],
    questions: [
      { prompt: '¿Cómo sale el acetil-CoA de la mitocondria?', options: ['Directamente', 'Como citrato', 'Como acetilcarnitina principalmente', 'Como malonil-CoA'], answer: 1, explanation: 'La ATP-citrato liasa lo regenera en el citosol.' },
      { prompt: 'La AMPK…', options: ['Activa la ACC', 'Inhibe la ACC', 'No afecta la lipogénesis', 'Activa la FAS'], answer: 1, explanation: 'Con baja energía se frena la síntesis.' },
    ],
    related: [{ label: 'Atlas: lipogénesis', to: '/atlas?p=lipogenesis' }],
  },
  {
    id: 'colesterol', level: 3, title: 'Metabolismo del colesterol', visual: 'pathway', pathway: 'colesterol',
    summary: 'El hígado sintetiza, recibe y excreta colesterol, equilibrando la síntesis con la captación de LDL.',
    sections: [
      { heading: 'Síntesis', body: 'Acetil-CoA → HMG-CoA → mevalonato (HMG-CoA reductasa, paso limitante) → isopentenil pirofosfato → escualeno → lanosterol → colesterol.' },
      { heading: 'Regulación por SREBP-2', body: 'Cuando el colesterol del retículo disminuye, SREBP-2 se activa e induce la HMG-CoA reductasa y el receptor de LDL. Las estatinas inhiben la reductasa, reducen el colesterol intracelular y aumentan los receptores de LDL, lo que baja el LDL plasmático.' },
      { heading: 'Transporte y excreción', body: 'Lipoproteínas: quilomicrones (dieta), VLDL → IDL → LDL (al tejido), HDL (transporte reverso al hígado). La excreción se produce como ácidos biliares y colesterol biliar.' },
    ],
    keyPoints: ['HMG-CoA reductasa: diana de estatinas.', 'SREBP-2 detecta el colesterol celular.', 'LDL entrega; HDL retorna.'],
    questions: [
      { prompt: 'Las estatinas bajan el LDL plasmático principalmente porque…', options: ['Destruyen LDL', 'Aumentan los receptores de LDL hepáticos', 'Bloquean la absorción', 'Activan la lipasa'], answer: 1, explanation: 'Al bajar el colesterol hepático se activa SREBP-2.' },
      { prompt: 'El paso limitante de la síntesis de colesterol es…', options: ['Tiolasa', 'HMG-CoA reductasa', 'Escualeno sintasa', 'HMG-CoA liasa'], answer: 1, explanation: 'Forma mevalonato.' },
    ],
    related: [{ label: 'Patología: dislipidemias', to: '/patologias/dislipidemias' }],
  },
  {
    id: 'cetogenesis', level: 3, title: 'Cetogénesis', visual: 'pathway', pathway: 'cetogenesis',
    summary: 'Durante el ayuno, el hígado transforma acetil-CoA en cuerpos cetónicos para los tejidos extrahepáticos.',
    sections: [
      { heading: 'Cuándo ocurre', body: 'Con insulina baja y glucagón alto, la lipólisis aumenta, la CPT-1 está activa (malonil-CoA bajo) y el oxalacetato hepático se dirige a la gluconeogénesis. El acetil-CoA sobrante se convierte en cuerpos cetónicos.' },
      { heading: 'Reacciones', body: '2 acetil-CoA → acetoacetil-CoA (tiolasa) → HMG-CoA (HMG-CoA sintasa 2) → acetoacetato (HMG-CoA liasa) → β-hidroxibutirato (BDH, NADH). La acetona se forma por descarboxilación espontánea y se elimina por el aliento.' },
      { heading: 'Cetosis fisiológica frente a cetoacidosis', body: 'En el ayuno, la insulina residual limita la lipólisis y las concentraciones se mantienen moderadas. Sin insulina (diabetes tipo 1 no tratada), la producción es descontrolada y consume bicarbonato: cetoacidosis.' },
    ],
    keyPoints: ['Exclusivamente hepática.', 'HMG-CoA sintasa 2 es limitante.', 'La insulina es el freno principal.'],
    questions: [
      { prompt: '¿Por qué el hígado no usa los cuerpos cetónicos que produce?', options: ['No tiene mitocondrias', 'Carece de SCOT', 'Los excreta por la bilis', 'Los convierte en glucosa'], answer: 1, explanation: 'Sin SCOT no puede activar el acetoacetato.' },
      { prompt: 'La diferencia clave entre cetosis de ayuno y cetoacidosis es…', options: ['La glucemia', 'La presencia de insulina residual', 'El tipo de cuerpo cetónico', 'La edad'], answer: 1, explanation: 'La insulina limita la lipólisis y la cetogénesis.' },
    ],
    related: [{ label: 'Simulador: déficit de insulina', to: '/simulador?preset=deficit' }, { label: 'Cetoacidosis', to: '/patologias/cad' }],
  },
  {
    id: 'cetolisis', level: 3, title: 'Cetólisis', visual: 'pathway', pathway: 'cetolisis',
    summary: 'Los tejidos extrahepáticos reconvierten los cuerpos cetónicos en acetil-CoA.',
    sections: [
      { heading: 'Reacciones', body: 'β-hidroxibutirato → acetoacetato (NADH) → acetoacetil-CoA (SCOT, usa succinil-CoA) → 2 acetil-CoA (tiolasa).' },
      { heading: 'Rendimiento', body: 'Por β-hidroxibutirato: 1 NADH (2,5) + 2 acetil-CoA (20) − 1 GTP perdido por la SCOT ≈ 21,5 ATP.' },
      { heading: 'Adaptación al ayuno', body: 'Tras varios días de ayuno, el cerebro aumenta la captación de cuerpos cetónicos, lo que reduce la necesidad de glucosa y preserva proteínas musculares.' },
    ],
    keyPoints: ['SCOT: enzima clave ausente en hígado.', '≈ 21,5 ATP por β-hidroxibutirato.', 'Ahorro de proteínas en el ayuno.'],
    questions: [
      { prompt: '¿Qué tejido no puede oxidar cuerpos cetónicos?', options: ['Corazón', 'Cerebro', 'Hígado', 'Músculo'], answer: 2, explanation: 'Falta de SCOT.' },
      { prompt: 'La cetólisis cerebral en ayuno prolongado…', options: ['Aumenta la proteólisis', 'Reduce la necesidad de gluconeogénesis desde proteínas', 'Produce glucosa', 'Requiere insulina alta'], answer: 1, explanation: 'Menos glucosa requerida → menos aminoácidos movilizados.' },
    ],
    related: [{ label: 'Motor de ATP', to: '/atp' }],
  },
  {
    id: 'aminoacidos-catabolismo', level: 3, title: 'Catabolismo de aminoácidos',
    summary: 'Los aminoácidos pierden su nitrógeno y su esqueleto carbonado se oxida o se convierte en glucosa o cuerpos cetónicos.',
    sections: [
      { heading: 'Dos partes', body: 'El grupo amino se transfiere (transaminación) y se libera como NH4⁺ (glutamato DH) para formar urea. El esqueleto se convierte en piruvato, acetil-CoA, acetoacetil-CoA o intermediarios del Krebs (α-cetoglutarato, succinil-CoA, fumarato, oxalacetato).' },
      { heading: 'Aminoácidos de cadena ramificada', body: 'Leucina, isoleucina y valina se transaminan sobre todo en el músculo, que exporta el nitrógeno como alanina y glutamina.' },
      { heading: 'Errores congénitos', body: 'Fenilcetonuria (fenilalanina hidroxilasa), enfermedad de la orina de jarabe de arce (deshidrogenasa de cetoácidos ramificados), homocistinuria: requieren cribado neonatal y dietas especiales.' },
    ],
    keyPoints: ['Nitrógeno → urea.', 'Esqueleto → glucogénico o cetogénico.', 'Músculo: cadena ramificada.'],
    questions: [
      { prompt: 'La fenilcetonuria se debe al déficit de…', options: ['Tirosina hidroxilasa', 'Fenilalanina hidroxilasa', 'Arginasa', 'ALT'], answer: 1, explanation: 'La fenilalanina se acumula y se desvía a fenilcetonas.' },
      { prompt: 'El músculo exporta nitrógeno principalmente como…', options: ['Urea', 'Alanina y glutamina', 'Amonio libre', 'Creatinina'], answer: 1, explanation: 'Formas no tóxicas de transporte.' },
    ],
    related: [{ label: 'Errores innatos', to: '/patologias/errores-innatos' }],
  },
  {
    id: 'transaminacion', level: 3, title: 'Transaminación', visual: 'pathway', pathway: 'transaminacion',
    summary: 'Reacciones reversibles que intercambian grupos amino entre aminoácidos y α-cetoácidos usando PLP.',
    sections: [
      { heading: 'Mecanismo', body: 'Las aminotransferasas usan piridoxal fosfato (B6) en un mecanismo de ping-pong. La mayoría transfieren el amino al α-cetoglutarato para formar glutamato.' },
      { heading: 'ALT y AST', body: 'ALT: alanina + α-KG ⇌ piruvato + glutamato. AST: aspartato + α-KG ⇌ oxalacetato + glutamato. Su elevación en sangre indica daño celular (ALT más específica de hígado).' },
    ],
    keyPoints: ['Reversibles.', 'Dependientes de PLP.', 'Marcadores clínicos ALT/AST.'],
    questions: [
      { prompt: 'Las transaminasas requieren…', options: ['Biotina', 'PLP', 'TPP', 'FAD'], answer: 1, explanation: 'Derivado de la vitamina B6.' },
      { prompt: 'La ALT convierte alanina en…', options: ['Oxalacetato', 'Piruvato', 'Lactato', 'Glutamina'], answer: 1, explanation: 'Base del ciclo glucosa-alanina.' },
    ],
    related: [{ label: 'Atlas: aminoácidos', to: '/atlas?p=transaminacion' }],
  },
  {
    id: 'urea', level: 3, title: 'Ciclo de la urea', visual: 'pathway', pathway: 'urea',
    summary: 'El hígado convierte el amonio tóxico en urea, a caballo entre la matriz mitocondrial y el citosol.',
    sections: [
      { heading: 'Reacciones', body: 'CPS-1 (matriz: NH4⁺ + HCO3⁻ + 2 ATP → carbamoil fosfato) → OTC (citrulina) → argininosuccinato sintetasa (citosol, + aspartato, ATP → AMP) → argininosuccinato liasa (arginina + fumarato) → arginasa (urea + ornitina).' },
      { heading: 'Coste y conexión', body: 'Se consumen 4 enlaces fosfoanhídrido por urea. El fumarato vuelve al ciclo de Krebs como malato/oxalacetato y puede regenerar aspartato («bicicleta de Krebs»).' },
      { heading: 'Hiperamonemia', body: 'Los defectos genéticos (déficit de OTC, el más frecuente) o la insuficiencia hepática elevan el amonio, que altera el metabolismo cerebral (agotamiento de α-cetoglutarato, glutamina en astrocitos).' },
    ],
    keyPoints: ['Dos compartimentos.', '4 enlaces fosfoanhídrido por urea.', 'N-acetilglutamato activa la CPS-1.'],
    questions: [
      { prompt: '¿Qué enzima del ciclo de la urea está en la matriz mitocondrial?', options: ['Arginasa', 'Ornitina transcarbamilasa', 'Argininosuccinato liasa', 'Argininosuccinato sintetasa'], answer: 1, explanation: 'CPS-1 y OTC son mitocondriales.' },
      { prompt: 'El activador obligatorio de la CPS-1 es…', options: ['Arginina', 'N-acetilglutamato', 'ATP', 'Ornitina'], answer: 1, explanation: 'Sin NAG la CPS-1 es inactiva.' },
    ],
    related: [{ label: 'Atlas: urea', to: '/atlas?p=urea' }],
  },
];
