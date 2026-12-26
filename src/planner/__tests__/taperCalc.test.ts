import { describe, it, expect } from 'vitest';
import { calculateTaperVolume } from '../taperCalc';

describe('taperCalc', () => {
  it('reduces volume progressively approaching tournament day', () => {
    expect(calculateTaperVolume(400, 3)).toEqual({
      targetMinutes: 160,
      reductionPercent: 60,
      keepIntensityHigh: true,
    });
    expect(calculateTaperVolume(400, 10).reductionPercent).toBe(25);
  });
});
