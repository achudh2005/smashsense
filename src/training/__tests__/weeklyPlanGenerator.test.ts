import { describe, it, expect } from 'vitest';
import { generateWeeklyTrainingPlan } from '../weeklyPlanGenerator';

describe('weeklyPlanGenerator', () => {
  it('generates a 7-day plan matching requested active days', () => {
    const plan = generateWeeklyTrainingPlan(4);
    expect(plan).toHaveLength(7);
    expect(plan.filter((d) => d.sessionType !== 'rest')).toHaveLength(4);
    expect(plan.filter((d) => d.sessionType === 'rest')).toHaveLength(3);
  });
});
