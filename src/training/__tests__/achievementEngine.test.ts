import { describe, it, expect } from 'vitest';
import { evaluateAchievements } from '../achievementEngine';

describe('achievementEngine', () => {
  it('unlocks earned badges and calculates XP level', () => {
    const res = evaluateAchievements({
      matchesPlayed: 12,
      wins: 6,
      longestWinStreak: 5,
      longestRallyShots: 30,
      topSmashKmh: 270,
      drillsCompleted: 4,
    });
    const unlockedIds = res.badges.filter((b) => b.unlocked).map((b) => b.id);
    expect(unlockedIds).toEqual(['first-win', 'iron-wall', 'streak-5']);
    expect(res.totalXp).toBe(600);
    expect(res.level).toBe(3);
  });
});
