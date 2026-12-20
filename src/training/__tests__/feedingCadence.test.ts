import { describe, it, expect } from 'vitest';
import { planFeedingCadence } from '../feedingCadence';

describe('feedingCadence', () => {
  it('computes total shuttles, work duration, and feeds per minute', () => {
    const plan = planFeedingCadence({ shuttlesPerSet: 20, intervalSeconds: 2.0, sets: 3, restBetweenSetsSeconds: 60 });
    expect(plan.totalShuttlesNeeded).toBe(60);
    expect(plan.workSecondsPerSet).toBe(40);
    expect(plan.totalSessionSeconds).toBe(240);
    expect(plan.feedsPerMinute).toBe(30);
  });
});
