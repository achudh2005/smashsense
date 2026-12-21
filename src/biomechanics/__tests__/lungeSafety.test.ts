import { describe, it, expect } from 'vitest';
import { assessLungeKneeSafety } from '../lungeSafety';

describe('lungeSafety', () => {
  it('classifies safe 90° lunge and risky acute flexion', () => {
    const safe = assessLungeKneeSafety({ x: 0, y: 1 }, { x: 0, y: 0 }, { x: 1, y: 0 });
    expect(safe.kneeFlexionDeg).toBe(90);
    expect(safe.risk).toBe('low');

    const risky = assessLungeKneeSafety({ x: 0.2, y: 1 }, { x: 0, y: 0 }, { x: 0.8, y: 0.8 });
    expect(risky.kneeFlexionDeg).toBeLessThan(70);
    expect(risky.risk).toBe('high');
  });
});
