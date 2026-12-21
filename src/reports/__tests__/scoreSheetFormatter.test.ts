import { describe, it, expect } from 'vitest';
import { buildRunningScoreSheet } from '../scoreSheetFormatter';

describe('scoreSheetFormatter', () => {
  it('tracks running scores and server rotation accurately', () => {
    const rows = buildRunningScoreSheet(['A', 'B', 'B', 'A'], 'A');
    expect(rows[0]).toEqual({ rallyNumber: 1, winner: 'A', scoreA: 1, scoreB: 0, server: 'A' });
    expect(rows[2]).toEqual({ rallyNumber: 3, winner: 'B', scoreA: 1, scoreB: 2, server: 'B' });
    expect(rows[3].scoreA).toBe(2);
    expect(rows[3].scoreB).toBe(2);
  });
});
