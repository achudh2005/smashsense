import { describe, it, expect } from 'vitest';
import { recommendShuttleSpeed } from '../shuttleSpeedSelector';

describe('shuttleSpeedSelector', () => {
  it('recommends speed 77 for temperate sea-level hall', () => {
    const res = recommendShuttleSpeed({ temperatureC: 20, altitudeMeters: 50, humidityPercent: 50 });
    expect(res.speedCode).toBe(77);
    expect(res.label).toBe('Medium');
  });

  it('recommends slower speed at high altitude or hot conditions', () => {
    const hot = recommendShuttleSpeed({ temperatureC: 32 });
    const highAlt = recommendShuttleSpeed({ temperatureC: 20, altitudeMeters: 1600 });
    expect(hot.speedCode).toBe(75);
    expect(highAlt.speedCode).toBe(75);
  });

  it('recommends faster speed in cold halls', () => {
    const cold = recommendShuttleSpeed({ temperatureC: 10 });
    expect(cold.speedCode).toBe(78);
  });
});
