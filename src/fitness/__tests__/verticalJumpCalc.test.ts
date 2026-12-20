import { describe, it, expect } from 'vitest';
import { estimateJumpFromFlightTime, estimateJumpFromReach } from '../verticalJumpCalc';

describe('verticalJumpCalc', () => {
  it('computes vertical jump height and power from flight time and reach', () => {
    const flight = estimateJumpFromFlightTime(0.65, 70);
    expect(flight.jumpHeightCm).toBeCloseTo(51.8, 0);
    expect(flight.peakPowerWatts).toBeGreaterThan(3500);

    const reach = estimateJumpFromReach(225, 295, 72);
    expect(reach.jumpHeightCm).toBe(70);
    expect(reach.tier).toBe('elite');
  });
});
