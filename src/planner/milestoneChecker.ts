export interface SkillMilestoneInput {
  topSmashKmh: number;
  avgUnforcedErrors: number;
  serveHoldPercent: number;
  longestRallyShots: number;
}

export function checkSkillMilestones(input: SkillMilestoneInput): string[] {
  const met: string[] = [];
  if (input.topSmashKmh >= 220) met.push('power-smash-220');
  if (input.avgUnforcedErrors <= 6) met.push('clean-control-under-6-ue');
  if (input.serveHoldPercent >= 60) met.push('serve-hold-60');
  if (input.longestRallyShots >= 20) met.push('marathon-20-shot');
  return met;
}
