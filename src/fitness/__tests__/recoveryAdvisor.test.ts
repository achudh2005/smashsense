import { describe, it, expect } from 'vitest';
import { adviseRecoveryTime } from '../recoveryAdvisor';

describe('recoveryAdvisor', () => {
  it('recommends longer rest after intense 3-game match with poor sleep', () => {
    const light = adviseRecoveryTime({ matchDurationMinutes: 30, rpe: 4, sleepHoursLastNight: 8, gamesPlayed: 1 });
    const heavy = adviseRecoveryTime({
      matchDurationMinutes: 75,
      rpe: 9,
      fatigueDropPercent: 20,
      sleepHoursLastNight: 5.5,
      gamesPlayed: 3,
    });
    expect(heavy.recommendedRestHours).toBeGreaterThan(light.recommendedRestHours);
    expect(heavy.nextSessionType).toBe('rest');
  });
});
