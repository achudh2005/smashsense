import { describe, it, expect } from 'vitest';
import { lbsToKg, predictStringTension } from '../stringTensionPredictor';

describe('stringTensionPredictor', () => {
  it('converts lbs to kg accurately', () => {
    expect(lbsToKg(26)).toBe(11.8);
  });

  it('predicts higher tension loss for repulsion strings after heavy play', () => {
    const fresh = predictStringTension({
      initialTensionLbs: 28,
      daysSinceStrung: 2,
      hoursPlayed: 1,
      category: 'durability',
    });
    const worn = predictStringTension({
      initialTensionLbs: 28,
      daysSinceStrung: 45,
      hoursPlayed: 30,
      smashesHit: 400,
      category: 'repulsion',
    });
    expect(fresh.status).toBe('fresh');
    expect(worn.estimatedTensionLbs).toBeLessThan(fresh.estimatedTensionLbs);
    expect(['restring-soon', 'dead']).toContain(worn.status);
  });
});
