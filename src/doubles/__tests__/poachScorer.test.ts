import { describe, it, expect } from 'vitest';
import { scorePoachOpportunity } from '../poachScorer';

describe('poachScorer', () => {
  it('recommends net kill poach on high loose replies near the tape', () => {
    expect(scorePoachOpportunity(2.1, 0.8).goForKill).toBe(true);
    expect(scorePoachOpportunity(1.4, 2.5).goForKill).toBe(false);
  });
});
