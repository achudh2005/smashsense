import { describe, it, expect } from 'vitest';
import { checkSkillMilestones } from '../milestoneChecker';

describe('milestoneChecker', () => {
  it('returns achieved skill milestones accurately', () => {
    expect(
      checkSkillMilestones({
        topSmashKmh: 245,
        avgUnforcedErrors: 5,
        serveHoldPercent: 52,
        longestRallyShots: 22,
      })
    ).toEqual(['power-smash-220', 'clean-control-under-6-ue', 'marathon-20-shot']);
  });
});
