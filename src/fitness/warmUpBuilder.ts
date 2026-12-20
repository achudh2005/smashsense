export type WarmUpDuration = 5 | 10 | 15;

export interface WarmUpStep {
  phase: 'pulse-raiser' | 'mobility' | 'activation' | 'shadow-footwork';
  name: string;
  durationSec: number;
  cue: string;
}

export interface WarmUpPlan {
  durationMinutes: WarmUpDuration;
  totalSeconds: number;
  steps: WarmUpStep[];
}

export function buildWarmUpRoutine(durationMinutes: WarmUpDuration): WarmUpPlan {
  const baseSteps: WarmUpStep[] = [
    { phase: 'pulse-raiser', name: 'Light Jog & Side Shuffles', durationSec: 60, cue: 'Gradually elevate heart rate along baselines.' },
    { phase: 'mobility', name: 'Shoulder Circles & Wrist Rolls', durationSec: 45, cue: 'Full pain-free range forward and backward.' },
    { phase: 'mobility', name: 'Walking Lunges with Torso Twist', durationSec: 60, cue: 'Keep front knee stacked over ankle.' },
    { phase: 'activation', name: 'Ankle Hops & Split-Step Pops', durationSec: 45, cue: 'Stay light on the balls of both feet.' },
    { phase: 'shadow-footwork', name: '4-Corner Shadow Footwork', durationSec: 90, cue: 'Return to base between each corner.' },
  ];

  if (durationMinutes >= 10) {
    baseSteps.push(
      { phase: 'mobility', name: 'Hip Openers & Leg Swings', durationSec: 60, cue: 'Control momentum front-to-back and side-to-side.' },
      { phase: 'activation', name: 'Band Pull-Aparts / Scapular Squeezes', durationSec: 60, cue: 'Wake up rear delts and rotator cuff.' },
      { phase: 'activation', name: 'Short Explosive Accel Sprints', durationSec: 60, cue: '4 bursts across the court width with walk back.' },
      { phase: 'shadow-footwork', name: '6-Corner High-Tempo Shadow Rally', durationSec: 120, cue: 'Include jump-smash shadow at rear corners.' }
    );
  }

  if (durationMinutes >= 15) {
    baseSteps.push(
      { phase: 'mobility', name: 'Thoracic Spine Open Books', durationSec: 60, cue: 'Maximize rotation for overhead clear power.' },
      { phase: 'activation', name: 'Single-Leg Pogo Hops', durationSec: 60, cue: '10 sec each leg x 3 for Achilles stiffness.' },
      { phase: 'shadow-footwork', name: 'On-Court Drive & Clear Knock-Up', durationSec: 180, cue: 'Start controlled, ramp pace last 60 seconds.' }
    );
  }

  const totalSeconds = baseSteps.reduce((sum, s) => sum + s.durationSec, 0);
  return { durationMinutes, totalSeconds, steps: baseSteps };
}
