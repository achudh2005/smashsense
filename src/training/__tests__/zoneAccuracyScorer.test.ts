import { describe, it, expect } from 'vitest';
import { scoreTargetZoneAccuracy } from '../zoneAccuracyScorer';

describe('zoneAccuracyScorer', () => {
  it('scores bullseyes, inner hits, and misses accurately', () => {
    const report = scoreTargetZoneAccuracy(
      { xMeters: 1.0, yMeters: 1.0 },
      [
        { xMeters: 1.1, yMeters: 1.1 }, // bullseye
        { xMeters: 1.5, yMeters: 1.0 }, // inner
        { xMeters: 3.0, yMeters: 3.0 }, // miss
      ]
    );
    expect(report.bullseyes).toBe(1);
    expect(report.innerHits).toBe(1);
    expect(report.misses).toBe(1);
    expect(report.accuracyScore).toBe(57);
  });
});
