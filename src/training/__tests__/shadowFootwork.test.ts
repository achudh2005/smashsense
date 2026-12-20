import { describe, it, expect } from 'vitest';
import { generateShadowFootworkSequence } from '../shadowFootwork';

describe('shadowFootwork', () => {
  it('generates randomized non-repeating corner cues', () => {
    const seq = generateShadowFootworkSequence(12, '6-corner', 2000);
    expect(seq).toHaveLength(12);
    for (let i = 1; i < seq.length; i++) {
      expect(seq[i].corner).not.toBe(seq[i - 1].corner);
    }
  });
});
