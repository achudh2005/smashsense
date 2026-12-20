export interface FeedingPlanInput {
  shuttlesPerSet: number;
  intervalSeconds: number;
  sets: number;
  restBetweenSetsSeconds: number;
}

export interface FeedingPlanResult {
  totalShuttlesNeeded: number;
  workSecondsPerSet: number;
  totalSessionSeconds: number;
  feedsPerMinute: number;
}

export function planFeedingCadence(input: FeedingPlanInput): FeedingPlanResult {
  const shuttles = Math.max(1, input.shuttlesPerSet);
  const interval = Math.max(0.5, input.intervalSeconds);
  const sets = Math.max(1, input.sets);
  const rest = Math.max(0, input.restBetweenSetsSeconds);

  const workSecondsPerSet = shuttles * interval;
  const totalSessionSeconds = sets * workSecondsPerSet + (sets - 1) * rest;

  return {
    totalShuttlesNeeded: shuttles * sets,
    workSecondsPerSet: Math.round(workSecondsPerSet),
    totalSessionSeconds: Math.round(totalSessionSeconds),
    feedsPerMinute: Math.round((60 / interval) * 10) / 10,
  };
}
