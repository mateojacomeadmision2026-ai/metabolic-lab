import type { Metabolite } from '@/types/domain';

/**
 * Metabolitos del atlas. Las coordenadas (x, y) sitúan cada nodo en un lienzo de 1600 × 1200:
 * el citosol ocupa todo el fondo y la mitocondria el rectángulo inferior derecho (x > 680, y > 600).
 */
export const METABOLITES: Metabolite[] = [
  // Glucólisis
  { id: 'glucosa', name: 'Glucosa', formula: 'C6H12O6', carbons: 6, kind: 'carbohidrato', description: 'Hexosa central del metabolismo energético; principal combustible del cerebro y los eritrocitos.', x: 300, y: 70 },
  { id: 'g6p', name: 'Glucosa-6-fosfato', formula: 'C6H11O9P²⁻', carbons: 6, kind: 'carbohidrato', description: 'Encrucijada metabólica: glucólisis, vía de las pentosas, síntesis de glucógeno y liberación hepática de glucosa.', x: 300, y: 170 },
  { id: 'f6p', name: 'Fructosa-6-fosfato', formula: 'C6H11O9P²⁻', carbons: 6, kind: 'carbohidrato', description: 'Isómero de la G6P; sustrato de la PFK-1, el principal punto de control de la glucólisis.', x: 300, y: 260 },
  { id: 'f16bp', name: 'Fructosa-1,6-bisfosfato', formula: 'C6H10O12P2⁴⁻', carbons: 6, kind: 'carbohidrato', description: 'Producto comprometido de la glucólisis; activa alostéricamente a la piruvato cinasa (prealimentación).', x: 300, y: 350 },
  { id: 'dhap', name: 'Dihidroxiacetona fosfato', formula: 'C3H5O6P²⁻', carbons: 3, kind: 'carbohidrato', description: 'Triosa fosfato; enlace entre glucólisis y metabolismo del glicerol/triacilgliceroles.', x: 180, y: 440 },
  { id: 'gap', name: 'Gliceraldehído-3-fosfato', formula: 'C3H5O6P²⁻', carbons: 3, kind: 'carbohidrato', description: 'Triosa que continúa la fase de beneficio de la glucólisis.', x: 300, y: 440 },
  { id: 'bpg13', name: '1,3-Bisfosfoglicerato', formula: 'C3H4O10P2⁴⁻', carbons: 3, kind: 'carbohidrato', description: 'Acil-fosfato de alta energía: dona fosfato al ADP (fosforilación a nivel de sustrato).', x: 300, y: 520 },
  { id: 'pg3', name: '3-Fosfoglicerato', formula: 'C3H4O7P³⁻', carbons: 3, kind: 'carbohidrato', description: 'Intermediario glucolítico; precursor de serina.', x: 300, y: 600 },
  { id: 'pg2', name: '2-Fosfoglicerato', formula: 'C3H4O7P³⁻', carbons: 3, kind: 'carbohidrato', description: 'Sustrato de la enolasa.', x: 300, y: 680 },
  { id: 'pep', name: 'Fosfoenolpiruvato', formula: 'C3H2O6P³⁻', carbons: 3, kind: 'carbohidrato', description: 'Compuesto con el mayor potencial de transferencia de fosfato de la glucólisis (ΔG°′ de hidrólisis ≈ −61,9 kJ/mol).', x: 300, y: 760 },
  { id: 'piruvato', name: 'Piruvato', formula: 'C3H3O3⁻', carbons: 3, kind: 'acido organico', description: 'Producto final de la glucólisis; destino según O2 y estado hormonal: lactato, acetil-CoA, oxalacetato o alanina.', x: 300, y: 860 },
  { id: 'lactato', name: 'Lactato', formula: 'C3H5O3⁻', carbons: 3, kind: 'acido organico', description: 'Producto de la LDH; combustible para corazón y músculo oxidativo y sustrato gluconeogénico hepático (ciclo de Cori).', x: 110, y: 860 },
  { id: 'alanina', name: 'Alanina', formula: 'C3H7NO2', carbons: 3, kind: 'aminoacido', description: 'Transporta nitrógeno y carbono del músculo al hígado (ciclo glucosa-alanina).', x: 150, y: 960 },
  { id: 'glicerol', name: 'Glicerol', formula: 'C3H8O3', carbons: 3, kind: 'lipido', description: 'Liberado en la lipólisis del tejido adiposo; sustrato gluconeogénico hepático.', x: 60, y: 330 },
  { id: 'glicerol3p', name: 'Glicerol-3-fosfato', formula: 'C3H7O6P²⁻', carbons: 3, kind: 'lipido', description: 'Esqueleto de los triacilgliceroles; se forma desde glicerol (glicerol cinasa, hígado) o DHAP.', x: 70, y: 440 },
  // Glucógeno
  { id: 'g1p', name: 'Glucosa-1-fosfato', formula: 'C6H11O9P²⁻', carbons: 6, kind: 'carbohidrato', description: 'Producto de la glucógeno fosforilasa; se interconvierte con G6P (fosfoglucomutasa).', x: 170, y: 170 },
  { id: 'udpglc', name: 'UDP-glucosa', carbons: 6, kind: 'nucleotido', description: 'Forma activada de glucosa donante para la glucógeno sintasa.', x: 50, y: 230 },
  { id: 'glucogeno', name: 'Glucógeno', formula: '(C6H10O5)n', carbons: 6, kind: 'carbohidrato', description: 'Polímero ramificado de glucosa (enlaces α1→4 y α1→6). Reserva rápida en hígado y músculo. Carbonos indicados por unidad glucosilo.', x: 110, y: 80 },
  // Pentosas
  { id: 'pg6', name: '6-Fosfogluconato', carbons: 6, kind: 'carbohidrato', description: 'Producto de la G6PD + lactonasa; genera el primer NADPH de la vía.', x: 450, y: 170 },
  { id: 'ru5p', name: 'Ribulosa-5-fosfato', carbons: 5, kind: 'carbohidrato', description: 'Pentosa formada con liberación de CO2 y el segundo NADPH.', x: 580, y: 170 },
  { id: 'r5p', name: 'Ribosa-5-fosfato', carbons: 5, kind: 'carbohidrato', description: 'Precursora de nucleótidos (PRPP).', x: 580, y: 70 },
  // Lípidos citosólicos
  { id: 'acidograso', name: 'Ácido graso (palmitato)', formula: 'C16H31O2⁻', carbons: 16, kind: 'lipido', description: 'Producto de la ácido graso sintasa y combustible de alta densidad energética.', x: 560, y: 400 },
  { id: 'acilcoa', name: 'Acil-CoA (citosol)', carbons: 16, kind: 'lipido', description: 'Ácido graso activado por la acil-CoA sintetasa; destino: β-oxidación o esterificación.', x: 560, y: 500 },
  { id: 'acetilcoa_c', name: 'Acetil-CoA (citosol)', carbons: 2, kind: 'lipido', description: 'Procede del citrato exportado (ATP-citrato liasa); sustrato de lipogénesis y síntesis de colesterol.', x: 760, y: 430 },
  { id: 'malonilcoa', name: 'Malonil-CoA', carbons: 3, kind: 'lipido', description: 'Unidad de elongación de la lipogénesis e inhibidor de la CPT-1 (evita ciclos fútiles).', x: 660, y: 320 },
  { id: 'hmgcoa_c', name: 'HMG-CoA (citosol)', carbons: 6, kind: 'lipido', description: 'Precursor del mevalonato en la síntesis de colesterol.', x: 880, y: 330 },
  { id: 'mevalonato', name: 'Mevalonato', carbons: 6, kind: 'lipido', description: 'Producto de la HMG-CoA reductasa, paso limitante de la síntesis de colesterol (diana de las estatinas).', x: 1010, y: 250 },
  { id: 'colesterol', name: 'Colesterol', formula: 'C27H46O', carbons: 27, kind: 'lipido', description: 'Esterol de membranas y precursor de hormonas esteroideas, ácidos biliares y vitamina D.', x: 1150, y: 170 },
  // Mitocondria
  { id: 'acilcoa_m', name: 'Acil-CoA (matriz)', carbons: 16, kind: 'lipido', description: 'Ácido graso activado tras la lanzadera de carnitina (CPT-1, translocasa, CPT-2).', x: 770, y: 690 },
  { id: 'enoilcoa', name: 'trans-Δ2-Enoil-CoA', carbons: 16, kind: 'lipido', description: 'Producto de la acil-CoA deshidrogenasa (genera FADH2).', x: 730, y: 790 },
  { id: 'hidroxiacilcoa', name: 'L-3-Hidroxiacil-CoA', carbons: 16, kind: 'lipido', description: 'Producto de la enoil-CoA hidratasa.', x: 760, y: 900 },
  { id: 'cetoacilcoa', name: '3-Cetoacil-CoA', carbons: 16, kind: 'lipido', description: 'Producto de la 3-hidroxiacil-CoA deshidrogenasa (genera NADH); la tiolasa libera acetil-CoA.', x: 840, y: 970 },
  { id: 'acetilcoa', name: 'Acetil-CoA', carbons: 2, kind: 'lipido', description: 'Nodo central: confluyen carbohidratos, lípidos y aminoácidos; entra al ciclo de Krebs o forma cuerpos cetónicos.', x: 920, y: 850 },
  { id: 'citrato', name: 'Citrato', formula: 'C6H5O7³⁻', carbons: 6, kind: 'acido organico', description: 'Primer intermediario del ciclo; exportado al citosol indica abundancia de energía (activa ACC, inhibe PFK-1).', x: 1250, y: 670 },
  { id: 'isocitrato', name: 'Isocitrato', carbons: 6, kind: 'acido organico', description: 'Sustrato de la isocitrato deshidrogenasa, paso regulado del ciclo.', x: 1390, y: 740 },
  { id: 'akg', name: 'α-Cetoglutarato', carbons: 5, kind: 'acido organico', description: 'Intermediario del ciclo y aceptor de grupos amino en las transaminaciones.', x: 1410, y: 880 },
  { id: 'succinilcoa', name: 'Succinil-CoA', carbons: 4, kind: 'acido organico', description: 'Tioéster de alta energía; precursor del grupo hemo.', x: 1340, y: 990 },
  { id: 'succinato', name: 'Succinato', carbons: 4, kind: 'acido organico', description: 'Oxidado por la succinato deshidrogenasa (complejo II).', x: 1210, y: 1010 },
  { id: 'fumarato', name: 'Fumarato', carbons: 4, kind: 'acido organico', description: 'También se produce en el ciclo de la urea (argininosuccinato liasa).', x: 1100, y: 950 },
  { id: 'malato', name: 'Malato', carbons: 4, kind: 'acido organico', description: 'Lanzadera de equivalentes reductores y de carbono entre matriz y citosol.', x: 1080, y: 820 },
  { id: 'oxalacetato', name: 'Oxalacetato', formula: 'C4H2O5²⁻', carbons: 4, kind: 'acido organico', description: 'Aceptor del acetil-CoA y sustrato gluconeogénico (PEPCK).', x: 1130, y: 710 },
  { id: 'glutamato', name: 'Glutamato', carbons: 5, kind: 'aminoacido', description: 'Colector de nitrógeno; la glutamato deshidrogenasa libera NH4+.', x: 1510, y: 880 },
  { id: 'aspartato', name: 'Aspartato', carbons: 4, kind: 'aminoacido', description: 'Aporta el segundo nitrógeno de la urea.', x: 440, y: 960 },
  // Cuerpos cetónicos
  { id: 'acetoacetilcoa', name: 'Acetoacetil-CoA', carbons: 4, kind: 'lipido', description: 'Condensación de 2 acetil-CoA (tiolasa).', x: 900, y: 1040 },
  { id: 'hmgcoa', name: 'HMG-CoA (mitocondrial)', carbons: 6, kind: 'lipido', description: 'Intermediario de la cetogénesis hepática (HMG-CoA sintasa 2).', x: 990, y: 1120 },
  { id: 'acetoacetato', name: 'Acetoacetato', carbons: 4, kind: 'lipido', description: 'Cuerpo cetónico; puede descarboxilarse espontáneamente a acetona.', x: 1120, y: 1120 },
  { id: 'bhb', name: 'β-Hidroxibutirato', carbons: 4, kind: 'lipido', description: 'Cuerpo cetónico más abundante en sangre; combustible para cerebro, corazón y músculo en ayuno.', x: 1260, y: 1130 },
  // Ciclo de la urea
  { id: 'nh4', name: 'Amonio (NH4+)', carbons: 0, kind: 'otro', description: 'Tóxico para el sistema nervioso; se detoxifica en el hígado mediante el ciclo de la urea.', x: 1500, y: 1020 },
  { id: 'carbamoilp', name: 'Carbamoil fosfato', carbons: 1, kind: 'otro', description: 'Producto de la CPS-1 (activada por N-acetilglutamato).', x: 720, y: 1100 },
  { id: 'ornitina', name: 'Ornitina', carbons: 5, kind: 'aminoacido', description: 'Transportador del ciclo de la urea.', x: 600, y: 1150 },
  { id: 'citrulina', name: 'Citrulina', carbons: 6, kind: 'aminoacido', description: 'Formada en la matriz, sale al citosol.', x: 600, y: 1030 },
  { id: 'argininosuccinato', name: 'Argininosuccinato', carbons: 10, kind: 'aminoacido', description: 'Unión de citrulina y aspartato (consume ATP → AMP + PPi).', x: 450, y: 1080 },
  { id: 'arginina', name: 'Arginina', carbons: 6, kind: 'aminoacido', description: 'La arginasa la hidroliza en urea y ornitina.', x: 300, y: 1080 },
  { id: 'urea', name: 'Urea', formula: 'CH4N2O', carbons: 1, kind: 'otro', description: 'Forma de excreción del nitrógeno, hidrosoluble y poco tóxica.', x: 160, y: 1140 },
];

export const METABOLITE_BY_ID: Record<string, Metabolite> = Object.fromEntries(METABOLITES.map((m) => [m.id, m]));
