import { describe, it, expect } from 'vitest';
import { getServingPairSideLabel } from '../courtSwapReminder';

describe('courtSwapReminder', () => {
  it('swaps box labels only when team scores on its own serve', () => {
    expect(getServingPairSideLabel('Ravi', 'Kiran', true)).toEqual({
      rightCourt: 'Kiran',
      leftCourt: 'Ravi',
      swapped: true,
    });
    expect(getServingPairSideLabel('Ravi', 'Kiran', false).swapped).toBe(false);
  });
});
