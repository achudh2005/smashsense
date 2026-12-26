import { describe, it, expect } from 'vitest';
import { generateHandicapSeries } from '../handicapSeries';

describe('handicapSeries', () => {
  it('adjusts handicap +1 when favored wins and -1 when underdog wins', () => {
    expect(generateHandicapSeries(4, ['favored-won', 'favored-won', 'underdog-won'])).toEqual([
      4, 5, 6, 5,
    ]);
  });
});
