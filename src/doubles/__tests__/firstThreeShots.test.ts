import { describe, it, expect } from 'vitest';
import { analyzeFirstThreeShots } from '../firstThreeShots';

describe('firstThreeShots', () => {
  it('computes short-rally share and first-three-shot win rate', () => {
    const res = analyzeFirstThreeShots([
      { shots: 2, won: true },
      { shots: 3, won: true },
      { shots: 3, won: false },
      { shots: 9, won: true },
    ]);
    expect(res.shortCount).toBe(3);
    expect(res.shortSharePercent).toBe(75);
    expect(res.shortWinRatePercent).toBeCloseTo(66.7, 1);
  });
});
