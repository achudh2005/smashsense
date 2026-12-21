import { describe, it, expect } from 'vitest';
import { getHapticPattern } from '../hapticPatterns';

describe('hapticPatterns', () => {
  it('returns vibration ms sequences for all match events', () => {
    expect(getHapticPattern('point')).toEqual([20]);
    expect(getHapticPattern('timer-done').length).toBe(5);
  });
});
