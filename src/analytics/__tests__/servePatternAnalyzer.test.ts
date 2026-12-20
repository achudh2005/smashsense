import { describe, it, expect } from 'vitest';
import { analyzeServePatterns } from '../servePatternAnalyzer';

describe('servePatternAnalyzer', () => {
  it('breaks down serve effectiveness by type and box', () => {
    const report = analyzeServePatterns([
      { type: 'short', box: 'even-right', pointWon: true },
      { type: 'short', box: 'odd-left', pointWon: true },
      { type: 'flick', box: 'odd-left', pointWon: false, isFault: true },
      { type: 'flick', box: 'even-right', pointWon: true },
    ]);
    expect(report.totalServes).toBe(4);
    expect(report.totalFaults).toBe(1);
    expect(report.mostEffectiveServe).toBe('short');
    expect(report.evenBoxWinRatePercent).toBe(100);
  });
});
