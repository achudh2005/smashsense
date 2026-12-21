export interface RoutineStep {
  order: number;
  cue: string;
  durationSec: number;
}

export function buildPreServeRoutine(style: 'calm' | 'aggressive' | 'quick'): {
  steps: RoutineStep[];
  totalSeconds: number;
} {
  const steps: RoutineStep[] =
    style === 'calm'
      ? [
          { order: 1, cue: 'Pause and exhale slowly through the mouth.', durationSec: 3 },
          { order: 2, cue: 'Fix eyes on exact target corner/T-line.', durationSec: 2 },
          { order: 3, cue: 'Calm grip, loose wrist, smooth serve motion.', durationSec: 2 },
        ]
      : style === 'aggressive'
        ? [
            { order: 1, cue: 'Step to T-line with assertive posture.', durationSec: 1.5 },
            { order: 2, cue: 'Read receiver feet for flick vulnerability.', durationSec: 2 },
            { order: 3, cue: 'Commit immediately to third-shot follow-up.', durationSec: 1.5 },
          ]
        : [
            { order: 1, cue: 'Check opponent ready stance.', durationSec: 1 },
            { order: 2, cue: 'Smooth serve with crisp snap.', durationSec: 1.5 },
          ];

  return {
    steps,
    totalSeconds: steps.reduce((s, st) => s + st.durationSec, 0),
  };
}
