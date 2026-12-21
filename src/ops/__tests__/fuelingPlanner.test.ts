import { describe, it, expect } from 'vitest';
import { planPreMatchFueling } from '../fuelingPlanner';

describe('fuelingPlanner', () => {
  it('scales carbohydrate targets by hours until match', () => {
    const meal = planPreMatchFueling(70, 3.5);
    const quick = planPreMatchFueling(70, 0.5);
    expect(meal.carbsGrams).toBe(175);
    expect(quick.carbsGrams).toBe(35);
    expect(meal.carbsGrams).toBeGreaterThan(quick.carbsGrams);
  });
});
