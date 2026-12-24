export interface KnockUpPhase {
  order: number;
  drill: string;
  durationSec: number;
}

export function getKnockUpSequence(): KnockUpPhase[] {
  return [
    { order: 1, drill: 'Baseline Clears (easy rhythm)', durationSec: 45 },
    { order: 2, drill: 'Drop Shots & Lifts', durationSec: 45 },
    { order: 3, drill: 'Controlled Smashes & Blocks', durationSec: 45 },
    { order: 4, drill: 'Flat Mid-Court Drives', durationSec: 35 },
    { order: 5, drill: 'Tight Net Exchanges', durationSec: 35 },
    { order: 6, drill: 'Short & Flick Serves', durationSec: 35 },
  ];
}
