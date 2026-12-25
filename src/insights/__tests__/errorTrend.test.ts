import { describe, it, expect } from 'vitest';
import { computeErrorTrendSlope } from '../errorTrend';

describe('errorTrend', () => {
  it('detects improving downward error trends and worsening upward trends', () => {
    expect(computeErrorTrendSlope([12, 10, 8, 6]).trend).toBe('improving');
    expect(computeErrorTrendSlope([4, 6, 8, 10]).trend).toBe('worsening');
    expect(computeErrorTrendSlope([7, 7, 7]).trend).toBe('stable');
  });
});
