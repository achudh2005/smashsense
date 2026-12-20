import { describe, it, expect } from 'vitest';
import { evaluateGoalProgress } from '../goalTracker';

describe('goalTracker', () => {
  it('supports both ascending (smash km/h) and descending (errors/game) goals', () => {
    const smash = evaluateGoalProgress({
      id: 'g1',
      label: 'Peak Smash',
      startValue: 200,
      currentValue: 250,
      targetValue: 300,
      unit: 'km/h',
    });
    expect(smash.progressPercent).toBe(50);
    expect(smash.remaining).toBe(50);

    const errors = evaluateGoalProgress({
      id: 'g2',
      label: 'Unforced Errors',
      startValue: 12,
      currentValue: 6,
      targetValue: 6,
      unit: '/game',
    });
    expect(errors.completed).toBe(true);
    expect(errors.progressPercent).toBe(100);
    expect(errors.remaining).toBe(0);
  });
});
