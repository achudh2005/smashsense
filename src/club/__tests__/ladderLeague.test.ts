import { describe, it, expect } from 'vitest';
import { applyLadderResult, canChallenge } from '../ladderLeague';

describe('ladderLeague', () => {
  const ladder = [
    { playerId: 'p1', name: 'One', rank: 1 },
    { playerId: 'p2', name: 'Two', rank: 2 },
    { playerId: 'p3', name: 'Three', rank: 3 },
    { playerId: 'p4', name: 'Four', rank: 4 },
    { playerId: 'p5', name: 'Five', rank: 5 },
  ];

  it('enforces max challenge rungs and shifts ranks on upset victory', () => {
    expect(canChallenge(ladder, 'p4', 'p1', 3)).toBe(true);
    expect(canChallenge(ladder, 'p5', 'p1', 3)).toBe(false);

    const updated = applyLadderResult(ladder, 'p4', 'p2', true);
    expect(updated.map((e) => e.playerId)).toEqual(['p1', 'p4', 'p2', 'p3', 'p5']);
    expect(updated[1].rank).toBe(2);
  });
});
