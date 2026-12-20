import { describe, it, expect } from 'vitest';
import { generateBalancedDoublesMatch } from '../doublesMatchmaker';

describe('doublesMatchmaker', () => {
  it('picks least-played players and minimizes team rating gap', () => {
    const match = generateBalancedDoublesMatch([
      { id: '1', name: 'A', rating: 1800, gamesPlayed: 1 },
      { id: '2', name: 'B', rating: 1600, gamesPlayed: 1 },
      { id: '3', name: 'C', rating: 1400, gamesPlayed: 1 },
      { id: '4', name: 'D', rating: 1200, gamesPlayed: 1 },
      { id: '5', name: 'E', rating: 1500, gamesPlayed: 5 },
    ]);
    expect(match).not.toBeNull();
    expect(match!.ratingDiff).toBe(0);
  });
});
