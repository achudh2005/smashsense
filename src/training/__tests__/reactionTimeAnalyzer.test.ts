import { describe, it, expect } from 'vitest';
import { analyzeReactionTimes } from '../reactionTimeAnalyzer';

describe('reactionTimeAnalyzer', () => {
  it('filters false starts and computes summary statistics', () => {
    const res = analyzeReactionTimes([80, 220, 240, 260, 280]);
    expect(res.falseStarts).toBe(1);
    expect(res.validTrials).toBe(4);
    expect(res.meanMs).toBe(250);
    expect(res.medianMs).toBe(250);
    expect(res.bestMs).toBe(220);
    expect(res.rating).toBe('sharp');
  });
});
