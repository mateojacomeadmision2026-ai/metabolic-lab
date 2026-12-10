import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Theme = 'system' | 'light' | 'dark';
export type Mode = 'principiante' | 'universitario';

interface SettingsState {
  theme: Theme;
  mode: Mode;
  lowPower3D: boolean;
  reduceMotion: boolean;
  setTheme: (t: Theme) => void;
  setMode: (m: Mode) => void;
  setLowPower3D: (v: boolean) => void;
  setReduceMotion: (v: boolean) => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'system',
      mode: 'principiante',
      lowPower3D: false,
      reduceMotion: false,
      setTheme: (theme) => set({ theme }),
      setMode: (mode) => set({ mode }),
      setLowPower3D: (lowPower3D) => set({ lowPower3D }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
    }),
    { name: 'metabolic-lab:settings:v1', storage: createJSONStorage(() => localStorage) },
  ),
);

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function useReducedMotion(): boolean {
  const manual = useSettings((s) => s.reduceMotion);
  return manual || prefersReducedMotion();
}
