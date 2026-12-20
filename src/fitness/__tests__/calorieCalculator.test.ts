import { describe, it, expect } from 'vitest';
import { calculateBadmintonCalories } from '../calorieCalculator';

describe('calorieCalculator', () => {
  it('computes higher calorie burn for competitive singles vs casual play', () => {
    const casual = calculateBadmintonCalories({ weightKg: 70, durationMinutes: 60, intensity: 'casual' });
    const intense = calculateBadmintonCalories({
      weightKg: 70,
      durationMinutes: 60,
      intensity: 'singles-intense',
      activeRallyRatio: 0.6,
    });
    expect(intense.totalKcal).toBeGreaterThan(casual.totalKcal);
    expect(intense.activeMinutes).toBe(36);
  });
});
