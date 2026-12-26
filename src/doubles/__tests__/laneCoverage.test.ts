import { describe, it, expect } from 'vitest';
import { scoreLaneCoverage } from '../laneCoverage';

describe('laneCoverage', () => {
  it('identifies the widest exposed defensive lane', () => {
    const res = scoreLaneCoverage(1.0, 5.1, 6.1);
    expect(res.weakestLane).toBe('middle');
    expect(res.middleGapMeters).toBe(4.1);
  });
});
