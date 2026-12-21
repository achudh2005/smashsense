import { describe, it, expect } from 'vitest';
import { rankShotsByExpectedValue } from '../riskRewardCalc';

describe('riskRewardCalc', () => {
  it('ranks safer higher-EV shot ahead of reckless winner attempt', () => {
    const ranked = rankShotsByExpectedValue([
      { name: 'Tight line smash', winProbIfIn: 0.9, errorProb: 0.45 },
      { name: 'Body smash', winProbIfIn: 0.72, errorProb: 0.1 },
    ]);
    expect(ranked[0].name).toBe('Body smash');
    expect(ranked[0].expectedValue).toBeGreaterThan(ranked[1].expectedValue);
  });
});
