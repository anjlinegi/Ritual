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

const uid = () => Math.random().toString(36).slice(2, 10);

const task = (title: string, durationSec: number): RoutineTask => ({
  id: uid(),
  title,
  durationSec,
});

// Seed data so the UI has something to show. Replace with persistence later.
export const SAMPLE_ROUTINES: Routine[] = [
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
