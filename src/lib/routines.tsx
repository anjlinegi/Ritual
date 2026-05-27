import { createContext, use, useCallback, useMemo, useState, type ReactNode } from 'react';

import { Palette } from '@/constants/theme';

export type RoutineTask = {
  id: string;
  title: string;
  /** Timer length in seconds. Task/timer editing is built later. */
  durationSec: number;
};

export type Routine = {
  id: string;
  title: string;
  emoji: string;
  accent: string;
  tasks: RoutineTask[];
};

export type NewRoutineInput = {
  title: string;
  emoji?: string;
  accent?: string;
};

const uid = () => Math.random().toString(36).slice(2, 10);

const task = (title: string, durationSec: number): RoutineTask => ({
  id: uid(),
  title,
  durationSec,
});

// Seed data so the UI has something to show. Replace with persistence later.
const SAMPLE_ROUTINES: Routine[] = [
  {
    id: 'morning',
    title: 'Morning Routine',
    emoji: '🌅',
    accent: Palette.periwinkle,
    tasks: [task('Drink water', 60), task('Stretch', 300), task('Meditate', 600)],
  },
  {
    id: 'deep-work',
    title: 'Deep Work',
    emoji: '🧠',
    accent: Palette.sky,
    tasks: [task('Focus sprint', 1500), task('Short break', 300), task('Focus sprint', 1500)],
  },
  {
    id: 'wind-down',
    title: 'Wind Down',
    emoji: '🌙',
    accent: Palette.lavender,
    tasks: [task('Journal', 300), task('Read', 600)],
  },
];

export function totalDurationSec(routine: Routine): number {
  return routine.tasks.reduce((sum, t) => sum + t.durationSec, 0);
}

export function formatDuration(totalSec: number): string {
  if (totalSec < 60) return `${totalSec}s`;
  const mins = Math.round(totalSec / 60);
  if (mins < 60) return `${mins} min`;
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem === 0 ? `${hours} hr` : `${hours} hr ${rem} min`;
}

type RoutinesContextValue = {
  routines: Routine[];
  getRoutine: (id: string) => Routine | undefined;
  addRoutine: (input: NewRoutineInput) => Routine;
};

const RoutinesContext = createContext<RoutinesContextValue | null>(null);

export function RoutinesProvider({ children }: { children: ReactNode }) {
  const [routines, setRoutines] = useState<Routine[]>(SAMPLE_ROUTINES);

  const addRoutine = useCallback((input: NewRoutineInput) => {
    const routine: Routine = {
      id: uid(),
      title: input.title.trim(),
      emoji: input.emoji ?? '✨',
      accent: input.accent ?? Palette.periwinkle,
      tasks: [],
    };
    setRoutines((prev) => [routine, ...prev]);
    return routine;
  }, []);

  const getRoutine = useCallback(
    (id: string) => routines.find((r) => r.id === id),
    [routines],
  );

  const value = useMemo<RoutinesContextValue>(
    () => ({ routines, getRoutine, addRoutine }),
    [routines, getRoutine, addRoutine],
  );

  return <RoutinesContext value={value}>{children}</RoutinesContext>;
}

export function useRoutines(): RoutinesContextValue {
  const ctx = use(RoutinesContext);
  if (!ctx) throw new Error('useRoutines must be used within a RoutinesProvider');
  return ctx;
}
