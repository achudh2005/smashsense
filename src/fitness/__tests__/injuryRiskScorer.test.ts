import { describe, it, expect } from 'vitest';
import { assessInjuryRisk } from '../injuryRiskScorer';

describe('injuryRiskScorer', () => {
  it('flags elevated/high risk for frequent play without warm-up and worn shoes', () => {
    const low = assessInjuryRisk({ sessionsPerWeek: 2, jumpSmashesPerSession: 10, warmUpCompliancePercent: 100 });
    const high = assessInjuryRisk({
      sessionsPerWeek: 6,
      jumpSmashesPerSession: 50,
      warmUpCompliancePercent: 20,
      previousInjuryAreas: ['shoulder', 'knee'],
      shoeWearPercent: 90,
    });
    expect(low.riskLevel).toBe('low');
    expect(['elevated', 'high']).toContain(high.riskLevel);
    expect(high.recommendations.length).toBeGreaterThanOrEqual(3);
  });
});
