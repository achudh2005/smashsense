import { describe, it, expect } from 'vitest';
import { analyzeErrorRatios } from '../errorRatioAnalyzer';

describe('errorRatioAnalyzer', () => {
  it('computes unforced share, discipline score, and worst phase', () => {
    const report = analyzeErrorRatios([
      { phase: 'mid-rally', kind: 'unforced' },
      { phase: 'mid-rally', kind: 'unforced' },
      { phase: 'late-game', kind: 'forced' },
      { phase: 'serve', kind: 'unforced' },
    ]);
    expect(report.unforcedSharePercent).toBe(75);
    expect(report.disciplineScore).toBe(25);
    expect(report.worstPhase).toBe('mid-rally');
  });
});
