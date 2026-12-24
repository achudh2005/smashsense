import { describe, it, expect } from 'vitest';
import { calculateReturnEfficiency } from '../returnEfficiency';

describe('returnEfficiency', () => {
  it('computes return %, aggressive share, and win %', () => {
    const res = calculateReturnEfficiency([
      { returned: true, aggressive: true, wonPoint: true },
      { returned: true, aggressive: false, wonPoint: false },
      { returned: false, aggressive: false, wonPoint: false },
      { returned: true, aggressive: true, wonPoint: true },
    ]);
    expect(res.returnRatePercent).toBe(75);
    expect(res.aggressiveSharePercent).toBe(50);
    expect(res.returnWinRatePercent).toBe(50);
  });
});
