export interface HallEnvironment {
  temperatureC: number;
  altitudeMeters?: number;
  humidityPercent?: number;
}

export interface ShuttleSpeedRecommendation {
  speedCode: 75 | 76 | 77 | 78 | 79;
  label: 'Extra Slow' | 'Slow' | 'Medium' | 'Fast' | 'Extra Fast';
  flightNotes: string;
  tippingNeeded: boolean;
}

/**
 * Recommends BWF feather shuttlecock speed code (75-79) based on hall temperature,
 * altitude, and relative humidity.
 */
export function recommendShuttleSpeed(env: HallEnvironment): ShuttleSpeedRecommendation {
  const altitude = Math.max(0, env.altitudeMeters ?? 0);
  const humidity = Math.min(100, Math.max(0, env.humidityPercent ?? 50));

  // Altitude makes air thinner (shuttle flies faster), requiring a slower code.
  // High temperature also makes shuttle fly faster.
  const altitudeOffsetC = (altitude / 500) * 3.5;
  // High humidity slightly slows flight in practice for feather shuttles
  const humidityOffsetC = humidity > 70 ? -1.5 : humidity < 30 ? 1.0 : 0;

  const effectiveTempC = env.temperatureC + altitudeOffsetC + humidityOffsetC;

  if (effectiveTempC >= 30) {
    return {
      speedCode: 75,
      label: 'Extra Slow',
      flightNotes: 'Hot or high-altitude conditions make shuttles fly very fast.',
      tippingNeeded: effectiveTempC > 34,
    };
  }
  if (effectiveTempC >= 23) {
    return {
      speedCode: 76,
      label: 'Slow',
      flightNotes: 'Standard tropical / warm indoor hall speed.',
      tippingNeeded: false,
    };
  }
  if (effectiveTempC >= 15) {
    return {
      speedCode: 77,
      label: 'Medium',
      flightNotes: 'All-purpose standard speed for temperate indoor courts.',
      tippingNeeded: false,
    };
  }
  if (effectiveTempC >= 8) {
    return {
      speedCode: 78,
      label: 'Fast',
      flightNotes: 'Cooler air increases drag; faster shuttle helps full-length clears.',
      tippingNeeded: false,
    };
  }
  return {
    speedCode: 79,
    label: 'Extra Fast',
    flightNotes: 'Very cold hall conditions. Steam shuttles briefly before play for durability.',
    tippingNeeded: false,
  };
}
