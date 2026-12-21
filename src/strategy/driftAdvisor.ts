export type DriftDirection = 'with-me' | 'against-me' | 'cross-left' | 'cross-right' | 'none';

export interface DriftStrategy {
  direction: DriftDirection;
  clearAdjustment: string;
  serveAdjustment: string;
  netAdjustment: string;
}

const DRIFT_MAP: Record<DriftDirection, Omit<DriftStrategy, 'direction'>> = {
  'with-me': {
    clearAdjustment: 'Take 10–15% power off clears and lifts to avoid drifting long.',
    serveAdjustment: 'Aim low and tight; flick serves will carry deeper toward the baseline.',
    netAdjustment: 'Force opponent to lift against the drift so their clears land short.',
  },
  'against-me': {
    clearAdjustment: 'Hit fuller, flatter clears to reach the back boundary line.',
    serveAdjustment: 'Use slightly firmer flick serves so they do not sit up mid-court.',
    netAdjustment: 'Tight tumbles drop earlier—stay aggressive at the net tape.',
  },
  'cross-left': {
    clearAdjustment: 'Aim clears 0.3–0.5 m right of the left sideline to compensate.',
    serveAdjustment: 'Favor center-T serves when serving from the left box.',
    netAdjustment: 'Guard cross-court drips drifting toward your left.',
  },
  'cross-right': {
    clearAdjustment: 'Aim clears 0.3–0.5 m left of the right sideline to compensate.',
    serveAdjustment: 'Favor center-T serves when serving from the right box.',
    netAdjustment: 'Guard cross-court drips drifting toward your right.',
  },
  none: {
    clearAdjustment: 'Neutral air—play standard target depths.',
    serveAdjustment: 'Use full serve variety.',
    netAdjustment: 'Standard net clearance and margin.',
  },
};

export function getDriftStrategy(direction: DriftDirection): DriftStrategy {
  return { direction, ...DRIFT_MAP[direction] };
}
