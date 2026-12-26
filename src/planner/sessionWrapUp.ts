export interface SessionWrapUpChecks {
  statsSaved: boolean;
  gearLogged: boolean;
  cooldownDone: boolean;
  hydrated: boolean;
}

export function scoreSessionWrapUp(checks: SessionWrapUpChecks): {
  completed: number;
  total: number;
  percent: number;
  allDone: boolean;
} {
  const vals = Object.values(checks);
  const completed = vals.filter(Boolean).length;
  return {
    completed,
    total: vals.length,
    percent: Math.round((completed / vals.length) * 100),
    allDone: completed === vals.length,
  };
}
