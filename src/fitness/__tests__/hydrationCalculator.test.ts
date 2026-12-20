import { describe, it, expect } from 'vitest';
import { estimateHydrationPlan } from '../hydrationCalculator';

describe('hydrationCalculator', () => {
  it('increases sweat loss and electrolyte needs in hot conditions', () => {
    const cool = estimateHydrationPlan({ weightKg: 70, durationMinutes: 60, ambientTempC: 18, sweatRateLevel: 'moderate' });
    const hot = estimateHydrationPlan({ weightKg: 75, durationMinutes: 90, ambientTempC: 32, sweatRateLevel: 'heavy' });
    expect(hot.estimatedSweatLossMl).toBeGreaterThan(cool.estimatedSweatLossMl);
    expect(hot.electrolytePacketsNeeded).toBe(2);
  });
});
