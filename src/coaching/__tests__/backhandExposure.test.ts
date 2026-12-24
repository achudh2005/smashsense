import { describe, it, expect } from 'vitest';
import { analyzeBackhandExposure } from '../backhandExposure';

describe('backhandExposure', () => {
  it('flags backhand vulnerability when error rate exceeds forehand by >=15%', () => {
    const res = analyzeBackhandExposure([
      { side: 'backhand', error: true },
      { side: 'backhand', error: true },
      { side: 'backhand', error: false },
      { side: 'forehand', error: false },
      { side: 'forehand', error: false },
    ]);
    expect(res.backhandTargetPercent).toBe(60);
    expect(res.vulnerable).toBe(true);
  });
});
