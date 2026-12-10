/**
 * Cálculos nutricionales educativos (funciones puras).
 * Energía por factores generales de Atwater: 4 kcal/g (carbohidratos disponibles y proteínas),
 * 9 kcal/g (grasas) y 2 kcal/g (fibra fermentable, valor medio convencional).
 */
import { FOOD_BY_ID, type Food } from '@/data/foods';

export const ATWATER = { carbs: 4, protein: 4, fat: 9, fiber: 2 } as const;

export interface MealItem {
  foodId: string;
  grams: number;
}

export interface MealTotals {
  grams: number;
  carbs: number;
  sugars: number;
  fiber: number;
  protein: number;
  fat: number;
  kcal: number;
  kj: number;
  energyShare: { carbs: number; protein: number; fat: number; fiber: number };
}

export function itemNutrients(food: Food, grams: number) {
  const f = Math.max(0, grams) / 100;
  return { carbs: food.carbs * f, sugars: food.sugars * f, fiber: food.fiber * f, protein: food.protein * f, fat: food.fat * f };
}

export function mealTotals(items: MealItem[]): MealTotals {
  const acc = { grams: 0, carbs: 0, sugars: 0, fiber: 0, protein: 0, fat: 0 };
  for (const it of items) {
    const food = FOOD_BY_ID[it.foodId];
    if (!food) throw new Error(`Alimento desconocido: ${it.foodId}`);
    const n = itemNutrients(food, it.grams);
    acc.grams += Math.max(0, it.grams);
    acc.carbs += n.carbs;
    acc.sugars += n.sugars;
    acc.fiber += n.fiber;
    acc.protein += n.protein;
    acc.fat += n.fat;
  }
  const kc = acc.carbs * ATWATER.carbs;
  const kp = acc.protein * ATWATER.protein;
  const kf = acc.fat * ATWATER.fat;
  const kfi = acc.fiber * ATWATER.fiber;
  const kcal = kc + kp + kf + kfi;
  const share = (x: number) => (kcal > 0 ? x / kcal : 0);
  return { ...acc, kcal, kj: kcal * 4.184, energyShare: { carbs: share(kc), protein: share(kp), fat: share(kf), fiber: share(kfi) } };
}

/** Descripción cualitativa de la velocidad de vaciamiento/absorción de los carbohidratos. */
export function absorptionProfile(t: MealTotals): { label: 'rápida' | 'intermedia' | 'lenta' | 'sin carbohidratos'; reasons: string[] } {
  if (t.carbs < 1) return { label: 'sin carbohidratos', reasons: ['La comida apenas contiene carbohidratos disponibles.'] };
  const reasons: string[] = [];
  let score = 0;
  const sugarRatio = t.sugars / t.carbs;
  if (sugarRatio > 0.6) { score -= 1; reasons.push('Predominio de azúcares simples, que no requieren digestión de almidón.'); }
  if (t.fiber >= 8) { score += 1; reasons.push('Fibra abundante: aumenta la viscosidad y enlentece la absorción.'); }
  if (t.fat >= 20) { score += 1; reasons.push('Grasa abundante: retrasa el vaciamiento gástrico (CCK).'); }
  if (t.protein >= 25) { score += 0.5; reasons.push('Proteína considerable: retrasa el vaciamiento y estimula insulina y glucagón.'); }
  if (!reasons.length) reasons.push('Composición mixta sin factores dominantes.');
  return { label: score <= -1 ? 'rápida' : score >= 1.5 ? 'lenta' : 'intermedia', reasons };
}

export interface DigestionStep {
  site: string;
  enzymes: string[];
  description: string;
}

export const DIGESTION: Record<'carbs' | 'protein' | 'fat', { title: string; steps: DigestionStep[]; absorbed: string; transport: string; storage: string }> = {
  carbs: {
    title: 'Carbohidratos',
    steps: [
      { site: 'Boca', enzymes: ['α-amilasa salival'], description: 'Inicia la hidrólisis del almidón en dextrinas y maltosa; se inactiva en el estómago ácido.' },
      { site: 'Duodeno', enzymes: ['α-amilasa pancreática'], description: 'Completa la hidrólisis del almidón hasta maltosa, maltotriosa y dextrinas límite.' },
      { site: 'Borde en cepillo', enzymes: ['Maltasa-glucoamilasa', 'Sacarasa-isomaltasa', 'Lactasa'], description: 'Liberan monosacáridos: glucosa, fructosa, galactosa.' },
    ],
    absorbed: 'Glucosa y galactosa entran por SGLT1 (cotransporte con Na⁺); fructosa por GLUT5. Todas salen a la sangre por GLUT2.',
    transport: 'Vena porta → hígado (captación por GLUT2 y glucocinasa).',
    storage: 'Glucógeno hepático y muscular; el exceso con reservas llenas puede convertirse en triacilgliceroles.',
  },
  protein: {
    title: 'Proteínas',
    steps: [
      { site: 'Estómago', enzymes: ['Pepsina (desde pepsinógeno, activada por HCl)'], description: 'Desnaturalización ácida e hidrólisis inicial en polipéptidos.' },
      { site: 'Duodeno', enzymes: ['Tripsina', 'Quimotripsina', 'Elastasa', 'Carboxipeptidasas'], description: 'La enteropeptidasa activa el tripsinógeno, que activa al resto de zimógenos.' },
      { site: 'Borde en cepillo', enzymes: ['Aminopeptidasas', 'Dipeptidasas'], description: 'Producen aminoácidos libres, di- y tripéptidos.' },
    ],
    absorbed: 'Aminoácidos por transportadores específicos dependientes de Na⁺; di- y tripéptidos por PepT1 (H⁺).',
    transport: 'Vena porta → hígado. Los aminoácidos de cadena ramificada pasan en mayor proporción al músculo.',
    storage: 'No hay reserva dedicada: síntesis proteica, o desaminación con oxidación del esqueleto, gluconeogénesis o lipogénesis.',
  },
  fat: {
    title: 'Grasas',
    steps: [
      { site: 'Boca y estómago', enzymes: ['Lipasa lingual', 'Lipasa gástrica'], description: 'Hidrólisis inicial, relevante en lactantes.' },
      { site: 'Duodeno', enzymes: ['Sales biliares (emulsificación)', 'Lipasa pancreática + colipasa', 'Fosfolipasa A2', 'Colesterol esterasa'], description: 'Las sales biliares fragmentan las gotas de grasa y aumentan la superficie para la lipasa; se forman micelas.' },
      { site: 'Enterocito', enzymes: ['Resíntesis de triacilgliceroles', 'MTP + apoB-48'], description: 'Los monoacilgliceroles y ácidos grasos se reesterifican y se empaquetan en quilomicrones.' },
    ],
    absorbed: 'Ácidos grasos y monoacilgliceroles difunden desde las micelas al enterocito; los de cadena media pasan directamente a la porta.',
    transport: 'Quilomicrones → linfa (conducto torácico) → sangre, evitando el primer paso hepático.',
    storage: 'La lipoproteína lipasa libera los ácidos grasos en el tejido adiposo (reesterificación) y en el músculo.',
  },
};

/** Conversión de glucemia entre unidades (masa molar de la glucosa 180,16 g/mol). */
export const GLUCOSE_MOLAR_MASS = 180.16;
export function mgdlToMmol(mgdl: number): number {
  return (mgdl * 10) / GLUCOSE_MOLAR_MASS;
}
export function mmolToMgdl(mmol: number): number {
  return (mmol * GLUCOSE_MOLAR_MASS) / 10;
}
export const kcalToKj = (kcal: number) => kcal * 4.184;
export const kjToKcal = (kj: number) => kj / 4.184;
