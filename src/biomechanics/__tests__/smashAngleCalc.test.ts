import { describe, it, expect } from 'vitest';
import { calculateSmashAngle } from '../smashAngleCalc';

describe('smashAngleCalc', () => {
  it('computes steeper angle and better clearance for higher contact', () => {
    const high = calculateSmashAngle({
      contactHeightMeters: 3.1,
      distanceFromNetMeters: 2.5,
      targetLandingFromNetMeters: 3.5,
    });
    const low = calculateSmashAngle({
      contactHeightMeters: 2.2,
      distanceFromNetMeters: 4.0,
      targetLandingFromNetMeters: 2.0,
    });
    expect(high.steepnessAngleDeg).toBeGreaterThan(low.steepnessAngleDeg);
    expect(high.clearsNet).toBe(true);
    expect(low.clearsNet).toBe(false);
  });
});
