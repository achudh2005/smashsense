import { describe, it, expect } from 'vitest';
import { countDefenseToAttackFlips } from '../transitionCounter';

describe('transitionCounter', () => {
  it('counts successful flips from defense to attack and their win rate', () => {
    const res = countDefenseToAttackFlips([
      { startedDefensive: true, flippedToAttack: true, won: true },
      { startedDefensive: true, flippedToAttack: true, won: false },
      { startedDefensive: true, flippedToAttack: false, won: false },
      { startedDefensive: false, flippedToAttack: false, won: true },
    ]);
    expect(res.defensiveRallies).toBe(3);
    expect(res.flips).toBe(2);
    expect(res.flipWinRatePercent).toBe(50);
  });
});
