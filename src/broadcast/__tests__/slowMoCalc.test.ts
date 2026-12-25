import { describe, it, expect } from 'vitest';
import { calculateSlowMoPlayback } from '../slowMoCalc';

describe('slowMoCalc', () => {
  it('computes stretched duration and effective frame rate for slow-motion', () => {
    const sm120 = calculateSlowMoPlayback(3, 120, 0.25);
    expect(sm120.outputDurationSec).toBe(12);
    expect(sm120.effectiveFps).toBe(30);
    expect(sm120.smoothness).toBe('ultra-smooth');

    const sm30 = calculateSlowMoPlayback(3, 30, 0.25);
    expect(sm30.smoothness).toBe('choppy');
  });
});
