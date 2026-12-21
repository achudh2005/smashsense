import { describe, it, expect } from 'vitest';
import { scoreBalanceStability } from '../stabilityScorer';

describe('stabilityScorer', () => {
  it('scores stability based on hip center staying inside ankle base', () => {
    const res = scoreBalanceStability([
      { hipCenterX: 0.5, leftAnkleX: 0.3, rightAnkleX: 0.7 },
      { hipCenterX: 0.45, leftAnkleX: 0.3, rightAnkleX: 0.7 },
      { hipCenterX: 0.9, leftAnkleX: 0.3, rightAnkleX: 0.7 },
      { hipCenterX: 0.55, leftAnkleX: 0.3, rightAnkleX: 0.7 },
    ]);
    expect(res.stabilityScore).toBe(75);
    expect(res.status).toBe('balanced');
  });
});
