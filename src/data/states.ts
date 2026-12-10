import type { PathwayId } from '@/types/domain';

export interface PhysioScenario {
  id: string;
  name: string;
  timeLabel: string;
  description: string;
  hormones: { name: string; trend: '↑↑' | '↑' | '=' | '↓' | '↓↓' }[];
  pathways: { id: PathwayId; level: 1 | 2 | 3 }[];
  tissues: { organ: string; role: string }[];
  typical: string;
  variability: string;
  simulatorPreset?: string;
}

/** Tendencias típicas descritas en textos de fisiología (Frayn; Guyton; Cahill 2006). */
export const SCENARIOS: PhysioScenario[] = [
  {
    id: 'posprandial', name: 'Después de una comida', timeLabel: '0–3 h',
    description: 'Fase absortiva: los nutrientes entran desde el intestino y la insulina dirige su almacenamiento.',
    hormones: [{ name: 'Insulina', trend: '↑↑' }, { name: 'Glucagón', trend: '↓' }, { name: 'GLP-1/GIP', trend: '↑' }, { name: 'Grelina', trend: '↓↓' }],
    pathways: [{ id: 'glucolisis', level: 3 }, { id: 'glucogenogenesis', level: 3 }, { id: 'lipogenesis', level: 2 }, { id: 'pentosas', level: 2 }, { id: 'gluconeogenesis', level: 1 }, { id: 'betaoxidacion', level: 1 }],
    tissues: [{ organ: 'Hígado', role: 'Capta glucosa, forma glucógeno, suprime su producción de glucosa.' }, { organ: 'Músculo', role: 'Capta glucosa por GLUT4, sintetiza glucógeno y proteínas.' }, { organ: 'Adiposo', role: 'Almacena triacilgliceroles de quilomicrones.' }, { organ: 'Cerebro', role: 'Oxida glucosa a ritmo constante.' }],
    typical: 'La glucemia sube y vuelve a valores basales en pocas horas en personas sanas.',
    variability: 'La magnitud y duración dependen de la composición de la comida, la sensibilidad a la insulina, la actividad previa, el sueño y factores genéticos.',
    simulatorPreset: 'desayuno',
  },
  {
    id: 'ayuno-nocturno', name: 'Ayuno nocturno', timeLabel: '8–14 h',
    description: 'Estado postabsortivo: el hígado libera glucosa desde el glucógeno y por gluconeogénesis.',
    hormones: [{ name: 'Insulina', trend: '↓' }, { name: 'Glucagón', trend: '↑' }, { name: 'Cortisol', trend: '↑' }, { name: 'GH', trend: '↑' }],
    pathways: [{ id: 'glucogenolisis', level: 3 }, { id: 'gluconeogenesis', level: 2 }, { id: 'betaoxidacion', level: 2 }, { id: 'cetogenesis', level: 1 }],
    tissues: [{ organ: 'Hígado', role: 'Glucogenólisis + gluconeogénesis.' }, { organ: 'Adiposo', role: 'Lipólisis moderada.' }, { organ: 'Músculo', role: 'Oxida principalmente ácidos grasos.' }],
    typical: 'Glucemia estable en el intervalo basal; aumenta la oxidación de grasas.',
    variability: 'Niños pequeños agotan antes el glucógeno hepático; el ejercicio vespertino o la cena modifican el punto de partida.',
    simulatorPreset: 'ayuno',
  },
  {
    id: 'ayuno-prolongado', name: 'Ayuno prolongado', timeLabel: '> 3 días',
    description: 'Glucógeno hepático agotado; gluconeogénesis y cetogénesis sostienen al cerebro.',
    hormones: [{ name: 'Insulina', trend: '↓↓' }, { name: 'Glucagón', trend: '↑↑' }, { name: 'T3', trend: '↓' }, { name: 'Leptina', trend: '↓↓' }],
    pathways: [{ id: 'cetogenesis', level: 3 }, { id: 'betaoxidacion', level: 3 }, { id: 'gluconeogenesis', level: 2 }, { id: 'cetolisis', level: 3 }, { id: 'transaminacion', level: 2 }],
    tissues: [{ organ: 'Hígado', role: 'Cetogénesis y gluconeogénesis.' }, { organ: 'Riñón', role: 'Gluconeogénesis creciente y amoniogénesis.' }, { organ: 'Cerebro', role: 'Usa cada vez más cuerpos cetónicos.' }, { organ: 'Músculo', role: 'Reduce progresivamente la proteólisis.' }],
    typical: 'Glucemia en el límite bajo, cuerpos cetónicos elevados, gasto energético reducido.',
    variability: 'Depende de las reservas de grasa, la edad, la masa muscular y el estado de salud. No es una recomendación.',
  },
  {
    id: 'ejercicio-intenso', name: 'Ejercicio intenso', timeLabel: 'minutos',
    description: 'Movilización rápida de combustibles por catecolaminas y glucagón; el glucógeno muscular aporta gran parte de la energía.',
    hormones: [{ name: 'Adrenalina', trend: '↑↑' }, { name: 'Noradrenalina', trend: '↑↑' }, { name: 'Insulina', trend: '↓' }, { name: 'Glucagón', trend: '↑' }],
    pathways: [{ id: 'glucogenolisis', level: 3 }, { id: 'glucolisis', level: 3 }, { id: 'fermentacion', level: 2 }, { id: 'krebs', level: 3 }, { id: 'betaoxidacion', level: 1 }],
    tissues: [{ organ: 'Músculo', role: 'Glucogenólisis, glucólisis rápida, exporta lactato.' }, { organ: 'Hígado', role: 'Aumenta la producción de glucosa.' }, { organ: 'Corazón', role: 'Oxida lactato.' }],
    typical: 'La glucemia suele mantenerse o incluso subir transitoriamente por las catecolaminas.',
    variability: 'El entrenamiento, el estado nutricional y la duración modifican la respuesta.',
    simulatorPreset: 'vigoroso-ayunas',
  },
  {
    id: 'recuperacion', name: 'Recuperación', timeLabel: '0–24 h tras el ejercicio',
    description: 'Reposición del glucógeno muscular con mayor sensibilidad a la insulina.',
    hormones: [{ name: 'Insulina', trend: '=' }, { name: 'Cortisol', trend: '↑' }, { name: 'GH', trend: '↑' }],
    pathways: [{ id: 'glucogenogenesis', level: 3 }, { id: 'gluconeogenesis', level: 2 }, { id: 'betaoxidacion', level: 2 }],
    tissues: [{ organ: 'Músculo', role: 'Resíntesis de glucógeno (GLUT4 aumentado) y reparación proteica.' }, { organ: 'Hígado', role: 'Convierte lactato en glucosa.' }],
    typical: 'La síntesis de glucógeno es más rápida en las primeras horas si se ingieren carbohidratos.',
    variability: 'Dependiente del tipo de ejercicio, la ingesta y el nivel de entrenamiento.',
    simulatorPreset: 'carrera',
  },
  {
    id: 'estres', name: 'Estrés agudo', timeLabel: 'minutos–horas',
    description: 'Respuesta de lucha o huida y eje hipotálamo-hipófisis-suprarrenal.',
    hormones: [{ name: 'Adrenalina', trend: '↑↑' }, { name: 'Cortisol', trend: '↑↑' }, { name: 'Glucagón', trend: '↑' }, { name: 'Insulina', trend: '↓' }],
    pathways: [{ id: 'glucogenolisis', level: 3 }, { id: 'gluconeogenesis', level: 3 }, { id: 'betaoxidacion', level: 2 }, { id: 'transaminacion', level: 2 }],
    tissues: [{ organ: 'Hígado', role: 'Alta producción de glucosa.' }, { organ: 'Adiposo', role: 'Lipólisis.' }, { organ: 'Músculo', role: 'Proteólisis (cortisol) y resistencia a la insulina transitoria.' }],
    typical: 'Hiperglucemia de estrés y aumento de ácidos grasos.',
    variability: 'Mayor en enfermedad grave; más intensa en personas con diabetes.',
  },
  {
    id: 'resistencia', name: 'Sensibilidad a la insulina alterada', timeLabel: 'crónico',
    description: 'Los tejidos responden menos a la insulina: más insulina para un efecto similar.',
    hormones: [{ name: 'Insulina', trend: '↑↑' }, { name: 'Glucagón', trend: '=' }, { name: 'Adiponectina', trend: '↓' }],
    pathways: [{ id: 'lipogenesis', level: 3 }, { id: 'gluconeogenesis', level: 2 }, { id: 'glucogenogenesis', level: 1 }],
    tissues: [{ organ: 'Músculo', role: 'Menor captación de glucosa por GLUT4.' }, { organ: 'Hígado', role: 'Supresión incompleta de la producción de glucosa; lipogénesis persistente.' }, { organ: 'Adiposo', role: 'Lipólisis poco suprimida.' }, { organ: 'Páncreas', role: 'Hiperinsulinemia compensadora.' }],
    typical: 'Respuesta posprandial más prolongada; triglicéridos altos y HDL bajo.',
    variability: 'Gran heterogeneidad individual; la actividad física y el sueño la modifican.',
    simulatorPreset: 'resistencia',
  },
];
