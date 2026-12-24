import { describe, it, expect } from 'vitest';
import { shouldStepDownResolution } from '../thermalAdvisor';

describe('thermalAdvisor', () => {
  it('triggers step-down when too many frames exceed budget', () => {
    expect(shouldStepDownResolution([45, 50, 48, 30, 42], 40, 0.6)).toBe(true);
    expect(shouldStepDownResolution([25, 30, 35, 28, 32], 40, 0.6)).toBe(false);
  });
});
