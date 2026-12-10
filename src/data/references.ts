import type { Reference } from '@/types/domain';

/** Bibliografía de orientación. El contenido de la aplicación es de redacción propia. */
export const REFERENCES: Reference[] = [
  { id: 'lehninger', type: 'libro', citation: 'Nelson DL, Cox MM. Lehninger. Principios de Bioquímica. 8.ª ed. Barcelona: Omega; 2021.' },
  { id: 'berg', type: 'libro', citation: 'Berg JM, Tymoczko JL, Gatto GJ, Stryer L. Bioquímica. 9.ª ed. Barcelona: Reverté; 2023.' },
  { id: 'harper', type: 'libro', citation: 'Rodwell VW, Bender DA, Botham KM, Kennelly PJ, Weil PA. Harper. Bioquímica ilustrada. 32.ª ed. McGraw-Hill; 2023.' },
  { id: 'guyton', type: 'libro', citation: 'Hall JE, Hall ME. Guyton y Hall. Tratado de fisiología médica. 14.ª ed. Elsevier; 2021.' },
  { id: 'boron', type: 'libro', citation: 'Boron WF, Boulpaep EL. Fisiología médica. 3.ª ed. Elsevier; 2017.' },
  { id: 'frayn', type: 'libro', citation: 'Frayn KN, Evans RD. Human Metabolism: A Regulatory Perspective. 4th ed. Wiley-Blackwell; 2019.' },
  { id: 'brooks', type: 'artículo', citation: 'Brooks GA. The science and translation of lactate shuttle theory. Cell Metab. 2018;27(4):757-785.', url: 'https://doi.org/10.1016/j.cmet.2018.03.008' },
  { id: 'hinkle', type: 'artículo', citation: 'Hinkle PC. P/O ratios of mitochondrial oxidative phosphorylation. Biochim Biophys Acta. 2005;1706(1-2):1-11.', url: 'https://doi.org/10.1016/j.bbabio.2004.09.004' },
  { id: 'cahill', type: 'artículo', citation: 'Cahill GF Jr. Fuel metabolism in starvation. Annu Rev Nutr. 2006;26:1-22.', url: 'https://doi.org/10.1146/annurev.nutr.26.061505.111258' },
  { id: 'romijn', type: 'artículo', citation: 'Romijn JA, et al. Regulation of endogenous fat and carbohydrate metabolism in relation to exercise intensity and duration. Am J Physiol. 1993;265:E380-E391.', url: 'https://doi.org/10.1152/ajpendo.1993.265.3.E380' },
  { id: 'gastin', type: 'artículo', citation: 'Gastin PB. Energy system interaction and relative contribution during maximal exercise. Sports Med. 2001;31(10):725-741.', url: 'https://doi.org/10.2165/00007256-200131100-00003' },
  { id: 'ada', type: 'guía', citation: 'American Diabetes Association Professional Practice Committee. Standards of Care in Diabetes. Diabetes Care (edición anual).', url: 'https://diabetesjournals.org/care' },
  { id: 'dka', type: 'artículo', citation: 'Umpierrez GE, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257-1275.', url: 'https://doi.org/10.2337/dci24-0032' },
  { id: 'fdc', type: 'base de datos', citation: 'U.S. Department of Agriculture. FoodData Central.', url: 'https://fdc.nal.usda.gov/' },
  { id: 'kegg', type: 'base de datos', citation: 'Kanehisa M, Goto S. KEGG: Kyoto Encyclopedia of Genes and Genomes.', url: 'https://www.genome.jp/kegg/' },
  { id: 'brenda', type: 'base de datos', citation: 'BRENDA: The Comprehensive Enzyme Information System.', url: 'https://www.brenda-enzymes.org/' },
  { id: 'ainsworth', type: 'artículo', citation: 'Herrmann SD, et al. 2024 Adult Compendium of Physical Activities. J Sport Health Sci. 2024;13(1):6-12.', url: 'https://doi.org/10.1016/j.jshs.2023.10.010' },
  { id: 'ferrannini', type: 'artículo', citation: 'Ferrannini E. The theoretical bases of indirect calorimetry: a review. Metabolism. 1988;37(3):287-301.', url: 'https://doi.org/10.1016/0026-0495(88)90110-2' },
];
