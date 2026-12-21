import { describe, it, expect } from 'vitest';
import { estimateSwingSpeed } from '../swingSpeedEstimator';

describe('swingSpeedEstimator', () => {
  it('converts angular velocity to racket-head and exit speed', () => {
    const res = estimateSwingSpeed({ angularVelocityDegPerSec: 2500, leverArmMeters: 0.9 });
    expect(res.racketHeadSpeedKmh).toBeGreaterThan(130);
    expect(res.estimatedShuttleExitKmh).toBeGreaterThan(res.racketHeadSpeedKmh);
  });
});
