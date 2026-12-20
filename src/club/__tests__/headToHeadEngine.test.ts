import { describe, it, expect } from 'vitest';
import { summarizeHeadToHead } from '../headToHeadEngine';

describe('headToHeadEngine', () => {
  it('computes W-L, differentials, and active streak', () => {
    const summary = summarizeHeadToHead(
      [
        { dateIso: '2026-12-01', playerA: 'Ravi', playerB: 'Arjun', pointsA: 42, pointsB: 36, gamesA: 2, gamesB: 0 },
        { dateIso: '2026-12-08', playerA: 'Arjun', playerB: 'Ravi', pointsA: 40, pointsB: 42, gamesA: 1, gamesB: 2 },
      ],
      'Ravi',
      'Arjun'
    );
    expect(summary.winsA).toBe(2);
    expect(summary.winsB).toBe(0);
    expect(summary.pointDiffA).toBe(8);
    expect(summary.currentStreak).toBe('Ravi W2');
  });
});
