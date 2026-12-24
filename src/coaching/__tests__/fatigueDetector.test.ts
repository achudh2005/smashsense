import { describe, it, expect } from 'vitest';
import { detectOpponentFatigue } from '../fatigueDetector';

describe('fatigueDetector', () => {
  it('flags tiring opponent on >=12% speed drop or >=18% slower recovery', () => {
    const tired = detectOpponentFatigue(4.0, 3.3, 1.0, 1.25);
    expect(tired.tiring).toBe(true);
    expect(tired.speedDropPercent).toBe(17.5);

    const fresh = detectOpponentFatigue(4.0, 3.9, 1.0, 1.05);
    expect(fresh.tiring).toBe(false);
  });
});
