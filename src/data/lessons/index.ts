import type { Lesson } from '@/types/domain';
import { LEVEL1 } from './level1';
import { LEVEL2 } from './level2';
import { LEVEL3 } from './level3';
import { LEVEL4 } from './level4';

export const LEVELS = [
  { level: 1 as const, title: 'Fundamentos', description: 'Moléculas, enzimas y energía: la base de todo.' },
  { level: 2 as const, title: 'Bioenergética', description: 'Termodinámica, redox y quimiosmosis.' },
  { level: 3 as const, title: 'Metabolismo intermedio', description: 'Las grandes rutas, paso a paso.' },
  { level: 4 as const, title: 'Integración fisiológica', description: 'Cómo se coordinan los órganos en cada situación.' },
];

export const LESSONS: Lesson[] = [...LEVEL1, ...LEVEL2, ...LEVEL3, ...LEVEL4];
export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
