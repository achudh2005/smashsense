import { describe, it, expect } from 'vitest';
import { buildSeasonDigest } from '../seasonDigest';

describe('seasonDigest', () => {
  it('rolls up season match totals and averages', () => {
    const digest = buildSeasonDigest([
      { won: true, durationMinutes: 35, topSmashKmh: 260, unforcedErrors: 6 },
      { won: false, durationMinutes: 45, topSmashKmh: 280, unforcedErrors: 10 },
      { won: true, durationMinutes: 40, topSmashKmh: 270, unforcedErrors: 8 },
    ]);
    expect(digest.wins).toBe(2);
    expect(digest.totalMinutes).toBe(120);
    expect(digest.bestSmashKmh).toBe(280);
    expect(digest.avgUnforcedErrors).toBe(8);
  });
});
