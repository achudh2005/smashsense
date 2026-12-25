import { describe, it, expect } from 'vitest';
import { calculateCenteredCrop } from '../aspectCropCalc';

describe('aspectCropCalc', () => {
  it('computes centered 9:16 portrait crop from 16:9 landscape frame', () => {
    const crop = calculateCenteredCrop(1920, 1080, 9 / 16);
    expect(crop.height).toBe(1080);
    expect(crop.width).toBe(608);
    expect(crop.x).toBe(656);
    expect(crop.y).toBe(0);
  });
});
