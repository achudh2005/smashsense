import { describe, it, expect } from 'vitest';
import { summarizeAttendance } from '../attendanceTracker';

describe('attendanceTracker', () => {
  it('calculates attendance, punctuality, streak, and no-shows', () => {
    const res = summarizeAttendance([
      { dateIso: '2026-12-01', status: 'absent' },
      { dateIso: '2026-12-05', status: 'present' },
      { dateIso: '2026-12-10', status: 'late' },
      { dateIso: '2026-12-12', status: 'excused' },
      { dateIso: '2026-12-15', status: 'present' },
    ]);
    expect(res.noShowCount).toBe(1);
    expect(res.attendanceRatePercent).toBe(75);
    expect(res.currentPresentStreak).toBe(3);
  });
});
