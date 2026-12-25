import { describe, it, expect } from 'vitest';
import { buildQualifiedLeaderboard } from '../leaderboard';

describe('leaderboard', () => {
  it('filters unqualified players and sorts by Elo then win rate', () => {
    const board = buildQualifiedLeaderboard(
      [
        { player: 'A', elo: 1600, matchesPlayed: 1, winRatePercent: 100 },
        { player: 'B', elo: 1500, matchesPlayed: 5, winRatePercent: 60 },
        { player: 'C', elo: 1550, matchesPlayed: 4, winRatePercent: 75 },
      ],
      3
    );
    expect(board.map((e) => e.player)).toEqual(['C', 'B']);
  });
});
