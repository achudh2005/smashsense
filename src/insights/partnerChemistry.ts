export interface PartnerMatch {
  partner: string;
  won: boolean;
  pointMargin: number;
}

export interface PartnerChemistryStat {
  partner: string;
  matches: number;
  winRatePercent: number;
  avgPointMargin: number;
}

export function rankPartnerChemistry(matches: PartnerMatch[]): PartnerChemistryStat[] {
  const map = new Map<string, { matches: number; wins: number; marginSum: number }>();

  for (const m of matches) {
    const e = map.get(m.partner) ?? { matches: 0, wins: 0, marginSum: 0 };
    e.matches += 1;
    if (m.won) e.wins += 1;
    e.marginSum += m.pointMargin;
    map.set(m.partner, e);
  }

  return Array.from(map.entries())
    .map(([partner, v]) => ({
      partner,
      matches: v.matches,
      winRatePercent: Math.round((v.wins / v.matches) * 1000) / 10,
      avgPointMargin: Math.round((v.marginSum / v.matches) * 10) / 10,
    }))
    .sort((a, b) => b.winRatePercent - a.winRatePercent || b.avgPointMargin - a.avgPointMargin);
}
