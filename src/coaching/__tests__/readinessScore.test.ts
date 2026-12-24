import { describe, it, expect } from 'vitest';
import { calculateMatchReadiness } from '../readinessScore';

describe('readinessScore', () => {
  it('classifies peak readiness vs rest recommendation', () => {
    expect(
      calculateMatchReadiness({ sleepHours: 8, sorenessScore: 2, hydrationLevel: 9, mentalFocus: 9 }).tier
    ).toBe('peak');
    expect(
      calculateMatchReadiness({ sleepHours: 4, sorenessScore: 9, hydrationLevel: 3, mentalFocus: 3 }).tier
    ).toBe('rest');
  });
});
