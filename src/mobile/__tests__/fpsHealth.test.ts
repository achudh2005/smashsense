import { describe, it, expect } from 'vitest';
import { evaluateFpsHealth } from '../fpsHealth';

describe('fpsHealth', () => {
  it('classifies FPS and latency into health tiers', () => {
    expect(evaluateFpsHealth(30, 30).state).toBe('smooth');
    expect(evaluateFpsHealth(24, 60).state).toBe('acceptable');
    expect(evaluateFpsHealth(10, 150).state).toBe('throttle');
  });
});
