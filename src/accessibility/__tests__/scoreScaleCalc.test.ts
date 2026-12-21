import { describe, it, expect } from 'vitest';
import { calculateScoreFontSizePx } from '../scoreScaleCalc';

describe('scoreScaleCalc', () => {
  it('scales font size with viewing distance within readable bounds', () => {
    expect(calculateScoreFontSizePx(2).fontSizePx).toBe(48);
    expect(calculateScoreFontSizePx(10).fontSizePx).toBe(160);
    expect(calculateScoreFontSizePx(25).fontSizePx).toBe(320);
  });
});
