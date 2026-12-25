import { describe, it, expect } from 'vitest';
import { createTelemetrySnapshot } from '../telemetrySnapshot';

describe('telemetrySnapshot', () => {
  it('clamps momentum and formats broadcast telemetry payload', () => {
    const snap = createTelemetrySnapshot({
      scoreA: 18,
      scoreB: 16,
      server: 'A',
      rallyShots: 14,
      peakSmashKmh: 284.6,
      momentumIndex: 150,
    });
    expect(snap.peakSmashKmh).toBe(285);
    expect(snap.momentumIndex).toBe(100);
    expect(Number.isNaN(Date.parse(snap.timestampIso))).toBe(false);
  });
});
