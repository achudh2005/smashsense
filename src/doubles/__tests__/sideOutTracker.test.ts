import { describe, it, expect } from 'vitest';
import { analyzeSideOutMomentum } from '../sideOutTracker';

describe('sideOutTracker', () => {
  it('tracks serve holds, side-outs, and best hold streak', () => {
    const res = analyzeSideOutMomentum([true, true, false, true, true, true]);
    expect(res.holdsCount).toBe(5);
    expect(res.sideOutsCount).toBe(1);
    expect(res.maxHoldRun).toBe(3);
  });
});
