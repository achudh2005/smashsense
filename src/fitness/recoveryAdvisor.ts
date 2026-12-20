export interface RecoveryInput {
  matchDurationMinutes: number;
  rpe: number; // 1-10
  fatigueDropPercent?: number;
  sleepHoursLastNight?: number;
  gamesPlayed?: number;
}

export interface RecoveryAdvice {
  recommendedRestHours: number;
  readinessScore: number; // 0-100
  nextSessionType: 'rest' | 'light-mobility' | 'technical-drills' | 'full-match-play';
  tips: string[];
}

export function adviseRecoveryTime(input: RecoveryInput): RecoveryAdvice {
  const duration = Math.max(0, input.matchDurationMinutes);
  const rpe = Math.min(10, Math.max(1, input.rpe));
  const fatigue = Math.max(0, input.fatigueDropPercent ?? 0);
  const sleep = Math.min(12, Math.max(0, input.sleepHoursLastNight ?? 7.5));
  const games = Math.max(1, input.gamesPlayed ?? 2);

  let hours = (duration / 45) * (rpe * 2.2) + fatigue * 0.4 + (games >= 3 ? 6 : 0);
  if (sleep < 6.5) hours += 8;
  else if (sleep >= 8) hours -= 3;

  const recommendedRestHours = Math.max(6, Math.min(72, Math.round(hours)));
  const readinessScore = Math.max(10, Math.min(100, Math.round(100 - recommendedRestHours * 1.1)));

  let nextSessionType: RecoveryAdvice['nextSessionType'];
  if (recommendedRestHours >= 36) nextSessionType = 'rest';
  else if (recommendedRestHours >= 24) nextSessionType = 'light-mobility';
  else if (recommendedRestHours >= 14) nextSessionType = 'technical-drills';
  else nextSessionType = 'full-match-play';

  const tips = [
    'Consume protein + carbs within 60 minutes after finishing.',
    'Perform 10 minutes of calf and shoulder mobility before sleep.',
  ];
  if (sleep < 7) tips.push('Prioritize an extra hour of sleep tonight to restore neuromuscular speed.');
  if (fatigue >= 15) tips.push('High speed drop noticed—avoid heavy jump-smash drills tomorrow.');

  return { recommendedRestHours, readinessScore, nextSessionType, tips };
}
