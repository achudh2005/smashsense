import { describe, it, expect } from 'vitest';
import { estimateMatchDifficulty } from '../matchDifficulty';

describe('matchDifficulty', () => {
  it('classifies match difficulty from Elo differential', () => {
    expect(estimateMatchDifficulty(1700, 1500).tier).toBe('easy');
    expect(estimateMatchDifficulty(1500, 1520).tier).toBe('balanced');
    expect(estimateMatchDifficulty(1400, 1550).tier).toBe('tough');
    expect(estimateMatchDifficulty(1300, 1600).tier).toBe('underdog');
  });
});
