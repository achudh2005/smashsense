import { describe, it, expect } from 'vitest';
import { recommendStringTension } from '../tensionAdvisor';

describe('tensionAdvisor', () => {
  it('reduces tension for injury history and nylon shuttles', () => {
    const healthy = recommendStringTension({ skill: 'advanced', style: 'control', shuttleType: 'feather' });
    const adjusted = recommendStringTension({
      skill: 'advanced',
      style: 'control',
      armInjuryHistory: true,
      shuttleType: 'nylon',
    });
    expect(healthy.mainLbs).toBe(28);
    expect(adjusted.mainLbs).toBeLessThan(healthy.mainLbs);
    expect(adjusted.crossLbs).toBeGreaterThanOrEqual(adjusted.mainLbs);
  });
});
