import { describe, it, expect } from 'vitest';
import { calculateMatchHandicap } from '../handicapCalculator';

describe('handicapCalculator', () => {
  it('gives starting points to the lower-rated player and respects cap', () => {
    const h = calculateMatchHandicap(1700, 1500, 50, 10);
    expect(h.favoredTeam).toBe('A');
    expect(h.startScoreB).toBe(4);
    expect(h.startScoreA).toBe(0);

    const capped = calculateMatchHandicap(1200, 2200, 50, 10);
    expect(capped.advantagePoints).toBe(10);
    expect(capped.startScoreA).toBe(10);
  });
});
