import { describe, it, expect } from 'vitest';
import { getBreathingConfig } from '../breathingTimer';

describe('breathingTimer', () => {
  it('calculates cycle durations and 60s interval repeats', () => {
    const box = getBreathingConfig('box-4444');
    expect(box.cycleSeconds).toBe(16);
    expect(box.cyclesIn60s).toBe(3);

    const sigh = getBreathingConfig('quick-sigh');
    expect(sigh.cycleSeconds).toBe(9);
  });
});
