import { describe, it, expect } from 'vitest';
import { buildPeriodizationPlan } from '../periodization';

describe('periodization', () => {
  it('allocates base, build, peak, and taper weeks summing to target countdown', () => {
    const plan = buildPeriodizationPlan(10);
    expect(plan.reduce((s, p) => s + p.weeks, 0)).toBe(10);
    expect(plan.map((p) => p.phase)).toEqual(['base', 'build', 'peak', 'taper']);
  });
});
