import { describe, it, expect } from 'vitest';
import { updateGlickoRating } from '../glickoRating';

describe('glickoRating', () => {
  it('increases rating and reduces uncertainty after beating strong opponents', () => {
    const p = { rating: 1500, rd: 200, volatility: 0.06 };
    const updated = updateGlickoRating(p, [
      { opponentRating: 1600, opponentRd: 60, score: 1 },
      { opponentRating: 1550, opponentRd: 80, score: 1 },
    ]);
    expect(updated.rating).toBeGreaterThan(p.rating);
    expect(updated.rd).toBeLessThan(p.rd);
  });

  it('increases RD when no matches are played', () => {
    const p = { rating: 1500, rd: 100, volatility: 0.06 };
    expect(updateGlickoRating(p, []).rd).toBeGreaterThan(100);
  });
});
