import { describe, it, expect } from 'vitest';
import { resolveStandingsOrder } from '../tieBreaker';

describe('tieBreaker', () => {
  it('breaks ties by wins, then game differential, then point differential', () => {
    const ordered = resolveStandingsOrder([
      { player: 'A', wins: 2, gamesWon: 4, gamesLost: 2, pointsWon: 100, pointsLost: 95 },
      { player: 'B', wins: 2, gamesWon: 4, gamesLost: 2, pointsWon: 110, pointsLost: 90 },
      { player: 'C', wins: 2, gamesWon: 4, gamesLost: 1, pointsWon: 95, pointsLost: 88 },
    ]);
    expect(ordered.map((r) => r.player)).toEqual(['C', 'B', 'A']);
  });
});
