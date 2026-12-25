import { describe, it, expect } from 'vitest';
import { convertShuttleSpeed } from '../speedUnits';

describe('speedUnits', () => {
  it('converts km/h to mph and m/s with accurate speed tiers', () => {
    const pro = convertShuttleSpeed(360);
    expect(pro.mps).toBe(100);
    expect(pro.mph).toBeCloseTo(223.7, 1);
    expect(pro.tier).toBe('pro');
    expect(convertShuttleSpeed(420).tier).toBe('world-class');
  });
});
