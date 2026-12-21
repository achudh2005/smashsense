import { describe, it, expect } from 'vitest';
import { evaluateCourtLighting } from '../lightingEvaluator';

describe('lightingEvaluator', () => {
  it('classifies hall lux levels against BWF standards', () => {
    expect(evaluateCourtLighting(200).grade).toBe('insufficient');
    expect(evaluateCourtLighting(600).grade).toBe('club');
    expect(evaluateCourtLighting(1200).grade).toBe('international');
  });
});
