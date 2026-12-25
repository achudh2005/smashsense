import { describe, it, expect } from 'vitest';
import { compareMonthlyProgress } from '../monthlyProgress';

describe('monthlyProgress', () => {
  it('computes deltas and detects improvement', () => {
    const res = compareMonthlyProgress(
      { matches: 8, winRatePercent: 50, avgUnforcedErrors: 9 },
      { matches: 12, winRatePercent: 62.5, avgUnforcedErrors: 6.5 }
    );
    expect(res.winRateDelta).toBe(12.5);
    expect(res.errorDelta).toBe(-2.5);
    expect(res.matchCountDelta).toBe(4);
    expect(res.improving).toBe(true);
  });
});
