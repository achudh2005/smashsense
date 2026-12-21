import { describe, it, expect } from 'vitest';
import { calculateRecoveryVelocity } from '../recoveryVelocity';

describe('recoveryVelocity', () => {
  it('computes recovery speed in m/s and km/h with rating', () => {
    const res = calculateRecoveryVelocity(0, 0, 3, 4, 1.2);
    expect(res.distanceMeters).toBe(5);
    expect(res.avgSpeedMps).toBeCloseTo(4.17, 2);
    expect(res.rating).toBe('explosive');
  });
});
