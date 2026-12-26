import { describe, it, expect } from 'vitest';
import { splitPrizePool } from '../prizeSplit';

describe('prizeSplit', () => {
  it('splits prize pool cleanly 50/25/12.5/12.5', () => {
    expect(splitPrizePool(1000)).toEqual({
      champion: 500,
      runnerUp: 250,
      semiFinalistEach: 125,
    });
  });
});
