export interface FormationSnapshot {
  player1X: number; // 0..6.1m across width
  player1Y: number; // 0..6.7m own half depth (0=net, 6.7=baseline)
  player2X: number;
  player2Y: number;
}

export interface DoublesFormationReport {
  attackingPercent: number; // front-back
  defensivePercent: number; // side-by-side
  avgPartnerDistanceMeters: number;
  overlapWarningCount: number; // too close (< 1.4m)
}

export function analyzeDoublesFormations(snapshots: FormationSnapshot[]): DoublesFormationReport {
  if (snapshots.length === 0) {
    return {
      attackingPercent: 0,
      defensivePercent: 0,
      avgPartnerDistanceMeters: 0,
      overlapWarningCount: 0,
    };
  }

  let attacking = 0;
  let distSum = 0;
  let overlaps = 0;

  for (const s of snapshots) {
    const dx = Math.abs(s.player1X - s.player2X);
    const dy = Math.abs(s.player1Y - s.player2Y);
    const dist = Math.hypot(dx, dy);
    distSum += dist;

    if (dy > dx) attacking += 1;
    if (dist < 1.4) overlaps += 1;
  }

  const attackingPercent = Math.round((attacking / snapshots.length) * 1000) / 10;
  return {
    attackingPercent,
    defensivePercent: Math.round((100 - attackingPercent) * 10) / 10,
    avgPartnerDistanceMeters: Math.round((distSum / snapshots.length) * 100) / 100,
    overlapWarningCount: overlaps,
  };
}
