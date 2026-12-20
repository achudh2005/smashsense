import { describe, it, expect } from 'vitest';
import { calculateEloUpdate, expectedEloScore, getAdaptiveKFactor } from '../eloRating';

describe('eloRating', () => {
  it('rewards upsets more than expected wins', () => {
    const upset = calculateEloUpdate(1400, 1600, 1, 32);
    const expected = calculateEloUpdate(1600, 1400, 1, 32);
    expect(upset.deltaA).toBeGreaterThan(expected.deltaA);
    expect(expectedEloScore(1500, 1500)).toBeCloseTo(0.5, 4);
    expect(getAdaptiveKFactor(5, 1200)).toBe(40);
    expect(getAdaptiveKFactor(50, 2100)).toBe(16);
  });
});
