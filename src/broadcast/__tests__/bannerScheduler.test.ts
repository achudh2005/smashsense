import { describe, it, expect } from 'vitest';
import { pickNextBanner } from '../bannerScheduler';

describe('bannerScheduler', () => {
  it('picks highest priority broadcast banner from queue', () => {
    const next = pickNextBanner([
      { kind: 'interval', text: 'Break', durationMs: 3000 },
      { kind: 'match-point', text: 'MATCH POINT', durationMs: 4000 },
      { kind: 'top-smash', text: '310 km/h', durationMs: 4000 },
    ]);
    expect(next?.kind).toBe('match-point');
    expect(pickNextBanner([])).toBeNull();
  });
});
