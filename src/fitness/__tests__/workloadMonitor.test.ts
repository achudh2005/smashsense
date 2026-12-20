import { describe, it, expect } from 'vitest';
import { calculateAcwr } from '../workloadMonitor';

describe('workloadMonitor', () => {
  it('identifies sweet-spot and danger-spike workloads', () => {
    const steady = [
      { dateIso: '2026-12-19', durationMinutes: 60, rpe: 6 },
      { dateIso: '2026-12-12', durationMinutes: 60, rpe: 6 },
      { dateIso: '2026-12-05', durationMinutes: 60, rpe: 6 },
      { dateIso: '2026-11-28', durationMinutes: 60, rpe: 6 },
    ];
    expect(calculateAcwr(steady, '2026-12-20').zone).toBe('sweet-spot');

    const spike = [
      { dateIso: '2026-12-19', durationMinutes: 120, rpe: 9 },
      { dateIso: '2026-12-18', durationMinutes: 120, rpe: 9 },
      { dateIso: '2026-12-05', durationMinutes: 60, rpe: 5 },
    ];
    expect(calculateAcwr(spike, '2026-12-20').zone).toBe('danger-spike');
  });
});
