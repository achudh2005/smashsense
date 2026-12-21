export type BreathingPatternId = 'box-4444' | 'calm-478' | 'quick-sigh';

export interface BreathingPhase {
  label: 'Inhale' | 'Hold' | 'Exhale';
  seconds: number;
}

export interface BreathingConfig {
  id: BreathingPatternId;
  phases: BreathingPhase[];
  cycleSeconds: number;
  cyclesIn60s: number;
}

const PATTERNS: Record<BreathingPatternId, BreathingPhase[]> = {
  'box-4444': [
    { label: 'Inhale', seconds: 4 },
    { label: 'Hold', seconds: 4 },
    { label: 'Exhale', seconds: 4 },
    { label: 'Hold', seconds: 4 },
  ],
  'calm-478': [
    { label: 'Inhale', seconds: 4 },
    { label: 'Hold', seconds: 7 },
    { label: 'Exhale', seconds: 8 },
  ],
  'quick-sigh': [
    { label: 'Inhale', seconds: 3 },
    { label: 'Exhale', seconds: 6 },
  ],
};

export function getBreathingConfig(id: BreathingPatternId): BreathingConfig {
  const phases = PATTERNS[id];
  const cycleSeconds = phases.reduce((s, p) => s + p.seconds, 0);
  return {
    id,
    phases,
    cycleSeconds,
    cyclesIn60s: Math.max(1, Math.floor(60 / cycleSeconds)),
  };
}
