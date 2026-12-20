export interface WeeklyPlanDay {
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  sessionType: 'rest' | 'footwork' | 'technical-drills' | 'match-play' | 'strength' | 'recovery';
  durationMinutes: number;
  focus: string;
}

export function generateWeeklyTrainingPlan(activeDaysPerWeek: number): WeeklyPlanDay[] {
  const days: WeeklyPlanDay['day'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const clamped = Math.max(2, Math.min(6, Math.round(activeDaysPerWeek)));

  const template: Array<Omit<WeeklyPlanDay, 'day'>> = [
    { sessionType: 'technical-drills', durationMinutes: 60, focus: 'Serves, drops & tight net shots' },
    { sessionType: 'footwork', durationMinutes: 45, focus: '6-corner shadow speed & split-step timing' },
    { sessionType: 'match-play', durationMinutes: 90, focus: 'Competitive singles/doubles games' },
    { sessionType: 'strength', durationMinutes: 50, focus: 'Lower-body power, core & rotator cuff prehab' },
    { sessionType: 'match-play', durationMinutes: 90, focus: 'Pressure sets & tactical review' },
    { sessionType: 'recovery', durationMinutes: 30, focus: 'Light knock-up & full mobility cool-down' },
  ];

  return days.map((day, idx) => {
    if (idx >= clamped) {
      return { day, sessionType: 'rest', durationMinutes: 0, focus: 'Active recovery / sleep' };
    }
    return { day, ...template[idx] };
  });
}
