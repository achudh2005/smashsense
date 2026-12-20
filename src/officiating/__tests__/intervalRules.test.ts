import { describe, it, expect } from 'vitest';
import { checkBwfInterval } from '../intervalRules';

describe('intervalRules', () => {
  it('triggers 60s break at 11 pts and end switch in game 3', () => {
    const g1 = checkBwfInterval(1, 11, 7, false);
    expect(g1.shouldTrigger).toBe(true);
    expect(g1.durationSec).toBe(60);
    expect(g1.changeEnds).toBe(false);

    const g3 = checkBwfInterval(3, 9, 11, false);
    expect(g3.changeEnds).toBe(true);
    expect(g3.type).toBe('deciding-game-switch');

    const end = checkBwfInterval(1, 21, 18, true);
    expect(end.durationSec).toBe(120);
    expect(end.changeEnds).toBe(true);
  });
});
