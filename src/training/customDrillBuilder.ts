export interface CustomDrillInput {
  name: string;
  focus: 'footwork' | 'serve' | 'drop' | 'smash' | 'defense' | 'net';
  sets: number;
  workSecondsPerSet: number;
  restSecondsPerSet: number;
  targetAccuracyPercent?: number;
}

export interface CustomDrillPlan extends CustomDrillInput {
  id: string;
  totalWorkSeconds: number;
  totalRestSeconds: number;
  totalDurationSeconds: number;
  workToRestRatio: string;
}

export function buildCustomDrill(input: CustomDrillInput): CustomDrillPlan {
  if (!input.name.trim()) throw new Error('Drill name is required.');
  if (input.sets < 1 || input.sets > 20) throw new Error('Sets must be between 1 and 20.');
  if (input.workSecondsPerSet < 10) throw new Error('Work duration must be at least 10 seconds.');

  const restSec = Math.max(0, input.restSecondsPerSet);
  const totalWorkSeconds = input.sets * input.workSecondsPerSet;
  const totalRestSeconds = Math.max(0, input.sets - 1) * restSec;
  const ratio = restSec === 0 ? `${input.workSecondsPerSet}:0` : `${Math.round((input.workSecondsPerSet / restSec) * 10) / 10}:1`;

  return {
    ...input,
    name: input.name.trim(),
    id: `drill_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    totalWorkSeconds,
    totalRestSeconds,
    totalDurationSeconds: totalWorkSeconds + totalRestSeconds,
    workToRestRatio: ratio,
  };
}
