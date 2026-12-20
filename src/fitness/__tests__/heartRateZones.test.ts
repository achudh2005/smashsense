import { describe, it, expect } from 'vitest';
import { calculateHeartRateZones } from '../heartRateZones';

describe('heartRateZones', () => {
  it('computes 5 ascending Karvonen heart rate zones', () => {
    const res = calculateHeartRateZones(25, 58);
    expect(res.maxHr).toBe(191);
    expect(res.zones).toHaveLength(5);
    expect(res.zones[0].minBpm).toBeLessThan(res.zones[4].maxBpm);
    expect(res.zones[4].maxBpm).toBe(191);
  });
});
