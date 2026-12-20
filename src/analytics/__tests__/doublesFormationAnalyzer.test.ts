import { describe, it, expect } from 'vitest';
import { analyzeDoublesFormations } from '../doublesFormationAnalyzer';

describe('doublesFormationAnalyzer', () => {
  it('distinguishes front-back attacking vs side-by-side defensive formations', () => {
    const report = analyzeDoublesFormations([
      { player1X: 3.0, player1Y: 1.5, player2X: 3.0, player2Y: 5.2 }, // attacking
      { player1X: 1.5, player1Y: 4.5, player2X: 4.6, player2Y: 4.5 }, // defensive
      { player1X: 3.0, player1Y: 3.0, player2X: 3.2, player2Y: 3.4 }, // overlap warning
    ]);
    expect(report.attackingPercent).toBeCloseTo(66.7, 1);
    expect(report.overlapWarningCount).toBe(1);
  });
});
