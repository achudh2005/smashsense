import { describe, it, expect } from 'vitest';
import { calculateCameraPlacement } from '../cameraPlacement';

describe('cameraPlacement', () => {
  it('requires less back space for ultra-wide lenses than narrow lenses', () => {
    const narrow = calculateCameraPlacement(60, 3.0);
    const wide = calculateCameraPlacement(100, 3.0);
    expect(wide.minDistanceBehindBaselineMeters).toBeLessThan(narrow.minDistanceBehindBaselineMeters);
    expect(wide.coversDoublesWidth).toBe(true);
    expect(narrow.coversDoublesWidth).toBe(false);
  });
});
