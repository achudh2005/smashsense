import { describe, it, expect } from 'vitest';
import { calculateClutchIndex } from '../clutchIndex';

describe('clutchIndex', () => {
  it('scores high-pressure clutch performance accurately', () => {
    const res = calculateClutchIndex([
      { scoreSelf: 19, scoreOpp: 19, won: true },
      { scoreSelf: 19, scoreOpp: 20, won: true, isGamePointAgainst: true },
      { scoreSelf: 21, scoreOpp: 20, won: true, isGamePointFor: true },
      { scoreSelf: 4, scoreOpp: 3, won: false },
    ]);
    expect(res.pressurePointsPlayed).toBe(3);
    expect(res.gamePointsSaved).toBe(1);
    expect(res.gamePointsConverted).toBe(1);
    expect(res.label).toBe('ice-cold');
  });
});
