import { describe, it, expect } from 'vitest';
import { detectStatisticalUpset } from '../upsetDetector';

describe('upsetDetector', () => {
  it('flags upsets only when winner is significantly lower rated', () => {
    expect(detectStatisticalUpset(1400, 1550, 100)).toEqual({ isUpset: true, eloGap: 150 });
    expect(detectStatisticalUpset(1600, 1500, 100)).toEqual({ isUpset: false, eloGap: 0 });
  });
});
