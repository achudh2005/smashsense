import { describe, it, expect } from 'vitest';
import { estimateTournamentDuration } from '../scheduleEstimator';

describe('scheduleEstimator', () => {
  it('estimates match count, court waves, and wall-clock time', () => {
    const ko = estimateTournamentDuration({
      participants: 8,
      format: 'single-elimination',
      courts: 2,
      avgMatchMinutes: 30,
      changeoverMinutes: 5,
    });
    expect(ko.totalMatches).toBe(7);
    expect(ko.wavesNeeded).toBe(4);
    expect(ko.totalMinutes).toBe(135);
    expect(ko.formattedDuration).toBe('2h 15m');

    const rr = estimateTournamentDuration({
      participants: 6,
      format: 'round-robin',
      courts: 3,
      avgMatchMinutes: 25,
      changeoverMinutes: 5,
    });
    expect(rr.totalMatches).toBe(15);
    expect(rr.wavesNeeded).toBe(5);
  });
});
