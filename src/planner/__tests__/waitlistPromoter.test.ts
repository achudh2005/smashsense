import { describe, it, expect } from 'vitest';
import { promoteFromWaitlist } from '../waitlistPromoter';

describe('waitlistPromoter', () => {
  it('promotes FIFO up to open capacity', () => {
    const res = promoteFromWaitlist(['A', 'B'], ['C', 'D', 'E'], 4);
    expect(res.promoted).toEqual(['C', 'D']);
    expect(res.confirmed).toEqual(['A', 'B', 'C', 'D']);
    expect(res.waitlist).toEqual(['E']);
  });
});
