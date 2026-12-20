import { describe, it, expect } from 'vitest';
import { buildWarmUpRoutine } from '../warmUpBuilder';

describe('warmUpBuilder', () => {
  it('scales step count and total duration accurately', () => {
    const w5 = buildWarmUpRoutine(5);
    const w10 = buildWarmUpRoutine(10);
    const w15 = buildWarmUpRoutine(15);
    expect(w5.totalSeconds).toBe(300);
    expect(w10.totalSeconds).toBe(600);
    expect(w15.totalSeconds).toBe(900);
    expect(w15.steps.length).toBeGreaterThan(w10.steps.length);
  });
});
