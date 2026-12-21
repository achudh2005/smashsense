import { describe, it, expect } from 'vitest';
import { analyzeThirdShotAttack } from '../thirdShotPlanner';

describe('thirdShotPlanner', () => {
  it('computes third-shot kill rate and best serve setup', () => {
    const res = analyzeThirdShotAttack([
      { serveType: 'short', pointWonOnThirdShot: true, pointWonOverall: true },
      { serveType: 'short', pointWonOnThirdShot: false, pointWonOverall: true },
      { serveType: 'flick', pointWonOnThirdShot: false, pointWonOverall: false },
    ]);
    expect(res.thirdShotKillRatePercent).toBeCloseTo(33.3, 1);
    expect(res.bestServeSetup).toBe('short');
  });
});
