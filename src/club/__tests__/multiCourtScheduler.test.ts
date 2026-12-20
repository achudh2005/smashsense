import { describe, it, expect } from 'vitest';
import { generateMultiCourtSchedule } from '../multiCourtScheduler';

describe('multiCourtScheduler', () => {
  it('generates complete round-robin pairings without self-matches or BYEs', () => {
    const matches = generateMultiCourtSchedule(['A', 'B', 'C', 'D', 'E'], 2);
    // 5 players -> 5*4/2 = 10 matches
    expect(matches).toHaveLength(10);
    expect(matches.every((m) => m.home !== m.away && m.home !== 'BYE' && m.away !== 'BYE')).toBe(true);
    expect(matches.every((m) => m.court >= 1 && m.court <= 2)).toBe(true);
  });
});
