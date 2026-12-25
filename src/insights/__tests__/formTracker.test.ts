import { describe, it, expect } from 'vitest';
import { summarizeRecentForm } from '../formTracker';

describe('formTracker', () => {
  it('computes last-5 string, current streak, and best win streak', () => {
    const res = summarizeRecentForm([true, true, true, false, true, true]);
    expect(res.last5).toBe('W-W-L-W-W');
    expect(res.currentStreak).toBe('W2');
    expect(res.bestWinStreak).toBe(3);
  });
});
