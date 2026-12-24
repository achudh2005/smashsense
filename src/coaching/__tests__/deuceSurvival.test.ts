import { describe, it, expect } from 'vitest';
import { calculateDeuceWinProbability } from '../deuceSurvival';

describe('deuceSurvival', () => {
  it('returns 0.5 at even skill and >0.5 when favored', () => {
    expect(calculateDeuceWinProbability(0.5)).toBeCloseTo(0.5, 4);
    expect(calculateDeuceWinProbability(0.6)).toBeGreaterThan(0.6);
    expect(calculateDeuceWinProbability(1)).toBe(1);
  });
});
