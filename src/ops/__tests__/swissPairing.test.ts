import { describe, it, expect } from 'vitest';
import { generateSwissPairings } from '../swissPairing';

describe('swissPairing', () => {
  it('avoids rematches and assigns bye for odd player count', () => {
    const res = generateSwissPairings([
      { id: '1', name: 'A', wins: 1, opponentsPlayed: ['2'] },
      { id: '2', name: 'B', wins: 1, opponentsPlayed: ['1'] },
      { id: '3', name: 'C', wins: 0, opponentsPlayed: [] },
      { id: '4', name: 'D', wins: 0, opponentsPlayed: [] },
      { id: '5', name: 'E', wins: 0, opponentsPlayed: [] },
    ]);
    expect(res.pairs).toHaveLength(2);
    expect(res.pairs[0].playerA.id).toBe('1');
    expect(res.pairs[0].playerB.id).not.toBe('2');
    expect(res.byePlayer).not.toBeNull();
  });
});
