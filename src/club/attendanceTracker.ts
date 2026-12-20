export type AttendanceStatus = 'present' | 'late' | 'absent' | 'excused';

export interface AttendanceRecord {
  dateIso: string;
  status: AttendanceStatus;
}

export interface AttendanceSummary {
  totalSessions: number;
  attendanceRatePercent: number;
  punctualityRatePercent: number;
  currentPresentStreak: number;
  noShowCount: number;
}

export function summarizeAttendance(records: AttendanceRecord[]): AttendanceSummary {
  const ordered = [...records].sort((a, b) => Date.parse(a.dateIso) - Date.parse(b.dateIso));
  const countable = ordered.filter((r) => r.status !== 'excused');
  const attended = countable.filter((r) => r.status === 'present' || r.status === 'late');
  const onTime = countable.filter((r) => r.status === 'present');
  const noShowCount = countable.filter((r) => r.status === 'absent').length;

  let currentStreak = 0;
  for (let i = ordered.length - 1; i >= 0; i--) {
    if (ordered[i].status === 'present' || ordered[i].status === 'late') {
      currentStreak += 1;
    } else if (ordered[i].status === 'absent') {
      break;
    }
  }

  const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 1000) / 10);

  return {
    totalSessions: ordered.length,
    attendanceRatePercent: pct(attended.length, countable.length),
    punctualityRatePercent: pct(onTime.length, attended.length),
    currentPresentStreak: currentStreak,
    noShowCount,
  };
}
