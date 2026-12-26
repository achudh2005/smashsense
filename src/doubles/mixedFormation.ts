export type MixedPhase = 'serve' | 'receive' | 'attack' | 'defense';

export function recommendMixedFormation(phase: MixedPhase): string {
  switch (phase) {
    case 'serve':
      return 'Front player close to T-line; rear partner directly behind covering deep flicks.';
    case 'receive':
      return 'Receiver pressures short serve; partner stands ready behind mid-court.';
    case 'attack':
      return 'Front player guards net tape & interceptions; rear player drives smashes.';
    case 'defense':
      return 'Split side-by-side in deep mid-court; cross-block to regain front-back.';
  }
}
