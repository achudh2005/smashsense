import { describe, it, expect } from 'vitest';
import { calibrateAcousticThreshold } from '../noiseCalibrator';

describe('noiseCalibrator', () => {
  it('computes adaptive FFT trigger threshold from ambient samples', () => {
    const loud = calibrateAcousticThreshold([-30, -28, -32], 14);
    expect(loud.noiseFloorDb).toBe(-30);
    expect(loud.adaptiveThresholdDb).toBe(-16);
    expect(loud.environment).toBe('loud');
  });
});
