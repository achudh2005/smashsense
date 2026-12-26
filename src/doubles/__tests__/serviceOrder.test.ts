import { describe, it, expect } from 'vitest';
import { resolveDoublesSwap } from '../serviceOrder';

describe('serviceOrder', () => {
  it('swaps only when the serving team scores a point', () => {
    expect(resolveDoublesSwap('A', 'A', 4)).toEqual({
      servingTeamSwaps: true,
      receivingTeamSwaps: false,
      nextServingSide: 'right',
    });
    expect(resolveDoublesSwap('B', 'A', 3)).toEqual({
      servingTeamSwaps: false,
      receivingTeamSwaps: false,
      nextServingSide: 'left',
    });
  });
});
