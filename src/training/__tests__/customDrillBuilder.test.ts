import { describe, it, expect } from 'vitest';
import { buildCustomDrill } from '../customDrillBuilder';

describe('customDrillBuilder', () => {
  it('validates input and computes work/rest totals', () => {
    const d = buildCustomDrill({
      name: 'Fast Net Kills',
      focus: 'net',
      sets: 4,
      workSecondsPerSet: 45,
      restSecondsPerSet: 30,
    });
    expect(d.totalWorkSeconds).toBe(180);
    expect(d.totalRestSeconds).toBe(90);
    expect(d.workToRestRatio).toBe('1.5:1');
    expect(() =>
      buildCustomDrill({ name: '', focus: 'net', sets: 2, workSecondsPerSet: 30, restSecondsPerSet: 15 })
    ).toThrow();
  });
});
