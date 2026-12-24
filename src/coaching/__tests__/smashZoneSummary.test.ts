import { describe, it, expect } from 'vitest';
import { summarizeSmashZones } from '../smashZoneSummary';

describe('smashZoneSummary', () => {
  it('groups smash landings into 6 court zones with win rates', () => {
    const stats = summarizeSmashZones([
      { xMeters: 1.0, yMeters: 3.0, won: true },
      { xMeters: 1.2, yMeters: 3.2, won: false },
      { xMeters: 5.0, yMeters: 5.5, won: true },
    ]);
    expect(stats[0]).toEqual({ zone: 'mid-left', count: 2, winRatePercent: 50 });
    expect(stats[1]).toEqual({ zone: 'back-right', count: 1, winRatePercent: 100 });
  });
});
