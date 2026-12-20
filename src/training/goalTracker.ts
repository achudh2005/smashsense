export interface SeasonGoal {
  id: string;
  label: string;
  startValue: number;
  currentValue: number;
  targetValue: number;
  unit: string;
}

export interface GoalProgressResult {
  id: string;
  label: string;
  progressPercent: number;
  remaining: number;
  completed: boolean;
  unit: string;
}

export function evaluateGoalProgress(goal: SeasonGoal): GoalProgressResult {
  const isDescending = goal.targetValue < goal.startValue;
  const totalSpan = Math.abs(goal.targetValue - goal.startValue);
  const doneSpan = isDescending
    ? goal.startValue - goal.currentValue
    : goal.currentValue - goal.startValue;

  const rawPct = totalSpan === 0 ? 100 : (doneSpan / totalSpan) * 100;
  const progressPercent = Math.max(0, Math.min(100, Math.round(rawPct)));
  const remaining = Math.max(
    0,
    Math.round(Math.abs(goal.targetValue - goal.currentValue) * 100) / 100
  );
  const completed = isDescending
    ? goal.currentValue <= goal.targetValue
    : goal.currentValue >= goal.targetValue;

  return {
    id: goal.id,
    label: goal.label,
    progressPercent,
    remaining: completed ? 0 : remaining,
    completed,
    unit: goal.unit,
  };
}
