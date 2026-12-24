import { describe, it, expect } from 'vitest';
import { calculateNetDominance } from '../netDominance';

describe('netDominance', () => {
  it('scores net dominance cleanly across winners, forced lifts, and errors', () => {
    expect(calculateNetDominance({ netWinners: 5, forcedOpponentLifts: 6, netErrors: 1 }).rating).toBe('dominant');
    expect(calculateNetDominance({ netWinners: 1, forcedOpponentLifts: 1, netErrors: 5 }).rating).toBe('struggling');
  });
});
