import { describe, it, expect } from 'vitest';
import { evaluateMatchConsistency } from '../consistencyScorer';

describe('consistencyScorer', () => {
  it('tracks runs, lead changes, and volatility', () => {
    const res = evaluateMatchConsistency([true, true, false, false, false, true, true, true]);
    expect(res.longestWinRun).toBe(3);
    expect(res.longestLossRun).toBe(3);
    expect(res.leadChanges).toBe(2);
    expect(res.volatilitySd).toBeGreaterThan(0);
  });
});
