import { describe, it, expect } from 'vitest';
import { summarizeMatchClock } from '../matchClock';

describe('matchClock', () => {
  it('computes active play ratio and average rest between rallies', () => {
    const res = summarizeMatchClock(100, [10, 10, 10, 10]);
    expect(res.activePlaySec).toBe(40);
    expect(res.deadTimeSec).toBe(60);
    expect(res.activeRatioPercent).toBe(40);
    expect(res.avgRestBetweenRalliesSec).toBe(20);
  });
});
