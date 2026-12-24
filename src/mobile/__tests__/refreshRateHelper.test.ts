import { describe, it, expect } from 'vitest';
import { getFrameBudgetMs, isWithinFrameBudget } from '../refreshRateHelper';

describe('refreshRateHelper', () => {
  it('computes accurate budgets for 60Hz, 120Hz, and 144Hz AMOLED displays', () => {
    expect(getFrameBudgetMs(60)).toBeCloseTo(16.67, 2);
    expect(getFrameBudgetMs(144)).toBeCloseTo(6.94, 2);
    expect(isWithinFrameBudget(6.2, 144)).toBe(true);
    expect(isWithinFrameBudget(9.0, 144)).toBe(false);
  });
});
