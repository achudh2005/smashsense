import { describe, it, expect } from 'vitest';
import { calculateCourtUtilization } from '../courtUtilization';

describe('courtUtilization', () => {
  it('computes occupancy %, idle hours, and tier', () => {
    expect(calculateCourtUtilization(17, 20)).toEqual({
      occupancyPercent: 85,
      idleHours: 3,
      status: 'peak',
    });
  });
});
