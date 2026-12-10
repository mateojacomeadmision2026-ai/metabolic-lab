/**
 * Estado persistente del progreso (localStorage, clave versionada).
 * Solo se guarda información de aprendizaje; ningún dato clínico ni personal identificable.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { QuestionStat } from '@/engine/quiz';

export interface QuizRecord {
  id: string;
  date: number;
  mode: string;
  score: number; // puntos obtenidos (admite fracciones)
  total: number;
  questionIds: string[];
}

export interface ProgressState {
  lessons: Record<string, { completedAt: number; quizScore: number }>;
  questionStats: Record<string, QuestionStat>;
  quizHistory: QuizRecord[];
  cases: Record<string, { completedAt: number; score: number; total: number }>;
  atpExercisesSolved: number[];
  simulatorRuns: number;
  modulesVisited: Record<string, number>;
  completeLesson: (id: string, quizScore: number) => void;
  recordAnswer: (questionId: string, fraction: number, now?: number) => void;
  addQuiz: (r: Omit<QuizRecord, 'id'>) => void;
  completeCase: (id: string, score: number, total: number) => void;
  solveAtpExercise: (id: number) => void;
  countSimulation: () => void;
  visit: (module: string) => void;
  reset: () => void;
}

const initial = {
  lessons: {},
  questionStats: {},
  quizHistory: [],
  cases: {},
  atpExercisesSolved: [],
  simulatorRuns: 0,
  modulesVisited: {},
};

export const STORAGE_KEY = 'metabolic-lab:progress:v1';

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...initial,
      completeLesson: (id, quizScore) =>
        set((s) => ({ lessons: { ...s.lessons, [id]: { completedAt: Date.now(), quizScore: Math.max(quizScore, s.lessons[id]?.quizScore ?? 0) } } })),
      recordAnswer: (questionId, fraction, now = Date.now()) =>
        set((s) => {
          const prev = s.questionStats[questionId] ?? { seen: 0, correct: 0, lastSeen: 0 };
          return { questionStats: { ...s.questionStats, [questionId]: { seen: prev.seen + 1, correct: prev.correct + (fraction >= 0.999 ? 1 : 0), lastSeen: now } } };
        }),
      addQuiz: (r) => set((s) => ({ quizHistory: [{ ...r, id: `${r.date}-${s.quizHistory.length}` }, ...s.quizHistory].slice(0, 100) })),
      completeCase: (id, score, total) =>
        set((s) => ({ cases: { ...s.cases, [id]: { completedAt: Date.now(), score: Math.max(score, s.cases[id]?.score ?? 0), total } } })),
      solveAtpExercise: (id) => set((s) => (s.atpExercisesSolved.includes(id) ? s : { atpExercisesSolved: [...s.atpExercisesSolved, id] })),
      countSimulation: () => set((s) => ({ simulatorRuns: s.simulatorRuns + 1 })),
      visit: (module) => set((s) => ({ modulesVisited: { ...s.modulesVisited, [module]: (s.modulesVisited[module] ?? 0) + 1 } })),
      reset: () => set({ ...initial }),
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        lessons: s.lessons,
        questionStats: s.questionStats,
        quizHistory: s.quizHistory,
        cases: s.cases,
        atpExercisesSolved: s.atpExercisesSolved,
        simulatorRuns: s.simulatorRuns,
        modulesVisited: s.modulesVisited,
      }),
    },
  ),
);

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progress: number; // 0–1
}

type ProgressData = Pick<ProgressState, 'lessons' | 'questionStats' | 'quizHistory' | 'cases' | 'atpExercisesSolved' | 'simulatorRuns' | 'modulesVisited'>;

export function computeAchievements(p: ProgressData, totals: { lessons: number; cases: number }): Achievement[] {
  const lessonCount = Object.keys(p.lessons).length;
  const caseCount = Object.keys(p.cases).length;
  const perfectQuiz = p.quizHistory.some((q) => q.total >= 5 && q.score === q.total);
  const answered = Object.values(p.questionStats).reduce((a, s) => a + s.seen, 0);
  const modules = Object.keys(p.modulesVisited).length;
  const mk = (id: string, title: string, description: string, value: number, goal: number): Achievement => ({ id, title, description, unlocked: value >= goal, progress: Math.min(1, value / goal) });
  return [
    mk('primer-paso', 'Primer paso', 'Completa tu primera lección.', lessonCount, 1),
    mk('estudiante', 'Estudiante constante', 'Completa 10 lecciones.', lessonCount, 10),
    mk('academico', 'Ruta completa', 'Completa todas las lecciones de la academia.', lessonCount, totals.lessons),
    mk('clinico', 'Ojo clínico', 'Resuelve 6 casos clínicos.', caseCount, 6),
    mk('residente', 'Residente', 'Resuelve todos los casos clínicos.', caseCount, totals.cases),
    mk('bioenergetico', 'Contable de protones', 'Resuelve 5 ejercicios del motor de ATP.', p.atpExercisesSolved.length, 5),
    mk('modelador', 'Modelador', 'Ejecuta 10 simulaciones distintas.', p.simulatorRuns, 10),
    mk('perfecto', 'Sin errores', 'Obtén la puntuación máxima en un examen de 5 o más preguntas.', perfectQuiz ? 1 : 0, 1),
    mk('centenario', 'Cien respuestas', 'Responde 100 preguntas.', answered, 100),
    mk('explorador', 'Explorador', 'Visita 10 módulos de la plataforma.', modules, 10),
  ];
}
