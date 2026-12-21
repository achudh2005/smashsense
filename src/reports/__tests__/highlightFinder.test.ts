import { describe, it, expect } from 'vitest';
import { findMatchHighlights } from '../highlightFinder';

describe('highlightFinder', () => {
  it('tags longest rally, fastest smash, and clutch moments', () => {
    const res = findMatchHighlights([
      { rallyIndex: 1, timestampSec: 12, shots: 8, peakSmashKmh: 295, scoreA: 3, scoreB: 2 },
      { rallyIndex: 9, timestampSec: 210, shots: 26, peakSmashKmh: 210, scoreA: 20, scoreB: 19 },
    ]);
    expect(res.map((h) => h.tag)).toEqual(['LONGEST_RALLY', 'FASTEST_SMASH', 'CLUTCH_POINT']);
  });
});
