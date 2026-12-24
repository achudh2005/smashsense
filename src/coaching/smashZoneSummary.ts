export type SmashZoneId = 'mid-left' | 'mid-center' | 'mid-right' | 'back-left' | 'back-center' | 'back-right';

export interface SmashLanding {
  xMeters: number; // 0..6.1
  yMeters: number; // 0..6.7 (0=net, 6.7=baseline)
  won: boolean;
}

export interface SmashZoneStat {
  zone: SmashZoneId;
  count: number;
  winRatePercent: number;
}

export function summarizeSmashZones(landings: SmashLanding[]): SmashZoneStat[] {
  const map = new Map<SmashZoneId, { count: number; wins: number }>();

  for (const l of landings) {
    const col = l.xMeters < 2.03 ? 'left' : l.xMeters > 4.07 ? 'right' : 'center';
    const row = l.yMeters < 3.8 ? 'mid' : 'back';
    const zone: SmashZoneId = `${row}-${col}`;
    const entry = map.get(zone) ?? { count: 0, wins: 0 };
    entry.count += 1;
    if (l.won) entry.wins += 1;
    map.set(zone, entry);
  }

  return Array.from(map.entries())
    .map(([zone, v]) => ({
      zone,
      count: v.count,
      winRatePercent: Math.round((v.wins / v.count) * 1000) / 10,
    }))
    .sort((a, b) => b.count - a.count);
}
