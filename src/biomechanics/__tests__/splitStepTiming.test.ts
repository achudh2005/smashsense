import { describe, it, expect } from 'vitest';
import { evaluateSplitStepTiming } from '../splitStepTiming';

describe('splitStepTiming', () => {
  it('grades optimal, early, and late split-steps', () => {
    expect(evaluateSplitStepTiming(1050, 1000).grade).toBe('optimal');
    expect(evaluateSplitStepTiming(850, 1000).grade).toBe('slightly-early');
    expect(evaluateSplitStepTiming(1300, 1000).grade).toBe('late');
  });
});
