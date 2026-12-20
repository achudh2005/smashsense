import { describe, it, expect } from 'vitest';
import { performCoinToss, recordTossChoice } from '../coinTossLogger';

describe('coinTossLogger', () => {
  it('assigns valid remaining choices to the toss loser', () => {
    expect(performCoinToss(0.2)).toBe('A');
    expect(performCoinToss(0.8)).toBe('B');

    const outcome = recordTossChoice('A', 'serve');
    expect(outcome.loser).toBe('B');
    expect(outcome.loserOptions).toEqual(['side-near', 'side-far']);
  });
});
