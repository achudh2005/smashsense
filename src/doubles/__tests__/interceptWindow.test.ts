import { describe, it, expect } from 'vitest';
import { estimateInterceptWindowMs } from '../interceptWindow';

describe('interceptWindow', () => {
  it('calculates available net intercept time in ms', () => {
    const slow = estimateInterceptWindowMs(4.0, 54);
    expect(slow.windowMs).toBe(267);
    expect(slow.interceptable).toBe(true);

    const bullet = estimateInterceptWindowMs(4.0, 324);
    expect(bullet.interceptable).toBe(false);
  });
});
