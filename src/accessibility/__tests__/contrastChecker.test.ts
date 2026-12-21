import { describe, it, expect } from 'vitest';
import { checkWcagContrast } from '../contrastChecker';

describe('contrastChecker', () => {
  it('computes WCAG contrast ratios accurately', () => {
    const bw = checkWcagContrast('#000000', '#FFFFFF');
    expect(bw.ratio).toBe(21);
    expect(bw.aaaNormal).toBe(true);

    const low = checkWcagContrast('#999999', '#AAAAAA');
    expect(low.aaNormal).toBe(false);
  });
});
