export interface ScheduleEstimateInput {
  participants: number;
  format: 'single-elimination' | 'round-robin';
  courts: number;
  avgMatchMinutes?: number;
  changeoverMinutes?: number;
}

export interface ScheduleEstimateResult {
  totalMatches: number;
  wavesNeeded: number;
  totalMinutes: number;
  formattedDuration: string;
}

export function estimateTournamentDuration(input: ScheduleEstimateInput): ScheduleEstimateResult {
  const n = Math.max(2, Math.floor(input.participants));
  const courts = Math.max(1, Math.floor(input.courts));
  const avgMin = Math.max(10, input.avgMatchMinutes ?? 30);
  const buffer = Math.max(0, input.changeoverMinutes ?? 5);

  const totalMatches =
    input.format === 'single-elimination' ? n - 1 : (n * (n - 1)) / 2;

  const wavesNeeded = Math.ceil(totalMatches / courts);
  const totalMinutes = wavesNeeded * (avgMin + buffer) - buffer;
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;

  return {
    totalMatches,
    wavesNeeded,
    totalMinutes,
    formattedDuration: hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`,
  };
}
