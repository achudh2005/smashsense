import { describe, it, expect } from 'vitest';
import { analyzeCourtSideSplit } from '../sideSplitStats';

describe('sideSplitStats', () => {
  it('compares near-side vs far-side win rates', () => {
    const res = analyzeCourtSideSplit([
      { side: 'near', won: true },
      { side: 'near', won: true },
      { side: 'far', won: false },
      { side: 'far', won: true },
    ]);
    expect(res.nearWinRatePercent).toBe(100);
    expect(res.farWinRatePercent).toBe(50);
    expect(res.preferredSide).toBe('near');
  });
});
