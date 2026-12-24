import { describe, it, expect } from 'vitest';
import { getKnockUpSequence } from '../knockUpGuide';

describe('knockUpGuide', () => {
  it('provides a balanced 4-minute 6-phase knock-up sequence', () => {
    const seq = getKnockUpSequence();
    expect(seq).toHaveLength(6);
    expect(seq.reduce((s, p) => s + p.durationSec, 0)).toBe(240);
  });
});
