export interface SplitStepResult {
  offsetMs: number; // positive = landed after opponent contact, negative = early
  grade: 'optimal' | 'slightly-early' | 'slightly-late' | 'late';
  tip: string;
}

/**
 * Evaluates split-step landing timing relative to opponent shuttle contact.
 * Optimal window is roughly -80ms to +120ms around opponent impact.
 */
export function evaluateSplitStepTiming(
  splitLandingMs: number,
  opponentContactMs: number
): SplitStepResult {
  const offsetMs = Math.round(splitLandingMs - opponentContactMs);

  if (offsetMs >= -80 && offsetMs <= 120) {
    return {
      offsetMs,
      grade: 'optimal',
      tip: 'Ideal pre-load timing—maximum explosive first step.',
    };
  }
  if (offsetMs < -80) {
    return {
      offsetMs,
      grade: 'slightly-early',
      tip: 'You landed too early and lost elastic tension; bounce slightly later.',
    };
  }
  if (offsetMs <= 220) {
    return {
      offsetMs,
      grade: 'slightly-late',
      tip: 'Initiate the hop just as the opponent starts their forward swing.',
    };
  }
  return {
    offsetMs,
    grade: 'late',
    tip: 'Delayed split-step limits reach on fast drives and drops.',
  };
}
