export interface GlickoPlayer {
  rating: number;
  rd: number; // rating deviation (uncertainty)
  volatility: number;
}

export interface GlickoMatchResult {
  opponentRating: number;
  opponentRd: number;
  score: 0 | 0.5 | 1;
}

const Q = Math.LN10 / 400;

function g(rd: number): number {
  return 1 / Math.sqrt(1 + (3 * Q * Q * rd * rd) / (Math.PI * Math.PI));
}

function e(rating: number, oppRating: number, oppRd: number): number {
  return 1 / (1 + Math.pow(10, (-g(oppRd) * (rating - oppRating)) / 400));
}

/**
 * Simplified Glicko rating update for club matchmaking uncertainty tracking.
 */
export function updateGlickoRating(player: GlickoPlayer, matches: GlickoMatchResult[]): GlickoPlayer {
  if (matches.length === 0) {
    // Increase uncertainty slightly during inactivity
    const rd = Math.min(350, Math.round(Math.sqrt(player.rd * player.rd + 30) * 10) / 10);
    return { ...player, rd };
  }

  let d2Inv = 0;
  let scoreSum = 0;

  for (const m of matches) {
    const gOpp = g(m.opponentRd);
    const eVal = e(player.rating, m.opponentRating, m.opponentRd);
    d2Inv += gOpp * gOpp * eVal * (1 - eVal);
    scoreSum += gOpp * (m.score - eVal);
  }

  d2Inv *= Q * Q;
  const rd2Inv = 1 / (player.rd * player.rd);
  const newRd = Math.sqrt(1 / (rd2Inv + d2Inv));
  const ratingDelta = (Q / (rd2Inv + d2Inv)) * scoreSum;

  return {
    rating: Math.max(100, Math.round(player.rating + ratingDelta)),
    rd: Math.max(30, Math.min(350, Math.round(newRd * 10) / 10)),
    volatility: player.volatility,
  };
}
