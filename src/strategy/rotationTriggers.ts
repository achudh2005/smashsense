export type TeamShotPlayed = 'smash' | 'drop' | 'lift' | 'high-clear' | 'net-shot' | 'drive';

export interface RotationCue {
  targetFormation: 'front-back' | 'side-by-side' | 'hold';
  reason: string;
}

export function getDoublesRotationCue(shot: TeamShotPlayed): RotationCue {
  switch (shot) {
    case 'smash':
    case 'drop':
    case 'net-shot':
      return {
        targetFormation: 'front-back',
        reason: 'Attacking/downward shot—one player pressures net, partner covers rear attack.',
      };
    case 'lift':
    case 'high-clear':
      return {
        targetFormation: 'side-by-side',
        reason: 'Defensive high shot—split side-by-side immediately to cover both smash lanes.',
      };
    case 'drive':
      return {
        targetFormation: 'hold',
        reason: 'Flat exchange—keep compact mid-court ready position and look to intercept.',
      };
  }
}
