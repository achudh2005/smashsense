export interface ScheduledCourtMatch {
  round: number;
  court: number;
  home: string;
  away: string;
}

/**
 * Generates a circle-method round-robin schedule distributed across N courts.
 */
export function generateMultiCourtSchedule(
  participants: string[],
  courtsCount = 2
): ScheduledCourtMatch[] {
  const list = [...participants.map((p) => p.trim()).filter(Boolean)];
  if (list.length < 2) return [];

  if (list.length % 2 === 1) list.push('BYE');
  const n = list.length;
  const totalRounds = n - 1;
  const half = n / 2;
  const maxCourts = Math.max(1, courtsCount);

  const rotation = [...list];
  const schedule: ScheduledCourtMatch[] = [];

  for (let round = 1; round <= totalRounds; round++) {
    let courtIdx = 0;
    for (let i = 0; i < half; i++) {
      const home = rotation[i];
      const away = rotation[n - 1 - i];
      if (home !== 'BYE' && away !== 'BYE') {
        schedule.push({
          round,
          court: (courtIdx % maxCourts) + 1,
          home,
          away,
        });
        courtIdx += 1;
      }
    }

    // Rotate all except index 0
    const last = rotation.pop()!;
    rotation.splice(1, 0, last);
  }

  return schedule;
}
