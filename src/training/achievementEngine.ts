export interface PlayerMilestoneStats {
  matchesPlayed: number;
  wins: number;
  longestWinStreak: number;
  longestRallyShots: number;
  topSmashKmh: number;
  drillsCompleted: number;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  unlocked: boolean;
}

export function evaluateAchievements(stats: PlayerMilestoneStats): {
  badges: AchievementBadge[];
  totalXp: number;
  level: number;
} {
  const badges: AchievementBadge[] = [
    { id: 'first-win', title: 'First Victory', description: 'Win your first match.', xpReward: 100, unlocked: stats.wins >= 1 },
    { id: 'iron-wall', title: 'Iron Wall', description: 'Survive a rally of 25+ shots.', xpReward: 200, unlocked: stats.longestRallyShots >= 25 },
    { id: 'smash-king', title: 'Smash Rocket', description: 'Clock a smash above 300 km/h.', xpReward: 250, unlocked: stats.topSmashKmh >= 300 },
    { id: 'streak-5', title: 'On Fire', description: 'Reach a 5-match win streak.', xpReward: 300, unlocked: stats.longestWinStreak >= 5 },
    { id: 'drill-grinder', title: 'Court Scholar', description: 'Complete 10 training drills.', xpReward: 150, unlocked: stats.drillsCompleted >= 10 },
    { id: 'veteran-25', title: 'Club Veteran', description: 'Play 25 recorded matches.', xpReward: 350, unlocked: stats.matchesPlayed >= 25 },
  ];

  const totalXp = badges.filter((b) => b.unlocked).reduce((s, b) => s + b.xpReward, 0);
  const level = Math.floor(totalXp / 250) + 1;

  return { badges, totalXp, level };
}
