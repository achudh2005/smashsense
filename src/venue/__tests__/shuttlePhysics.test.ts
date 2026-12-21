import { describe, it, expect } from 'vitest';
import { simulateShuttleFlight } from '../shuttlePhysics';

describe('shuttlePhysics', () => {
  it('simulates downward/upward shuttle flight ending at ground', () => {
    const clear = simulateShuttleFlight(160, 28, 2.2);
    expect(clear.rangeMeters).toBeGreaterThan(3);
    expect(clear.flightTimeSec).toBeGreaterThan(0.5);
    expect(clear.points[clear.points.length - 1].y).toBe(0);
  });
});
