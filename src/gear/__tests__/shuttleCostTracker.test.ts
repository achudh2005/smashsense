import { describe, it, expect } from 'vitest';
import { calculateShuttleCost } from '../shuttleCostTracker';

describe('shuttleCostTracker', () => {
  it('calculates per-shuttle, session, and split costs correctly', () => {
    const report = calculateShuttleCost({
      shuttlesUsed: 6,
      tubePrice: 24,
      shuttlesPerTube: 12,
      playersCount: 4,
      currency: 'USD',
    });
    expect(report.costPerShuttle).toBe(2);
    expect(report.totalSessionCost).toBe(12);
    expect(report.costPerPlayer).toBe(3);
    expect(report.tubesConsumed).toBe(0.5);
  });
});
