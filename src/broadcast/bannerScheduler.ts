export type BannerKind = 'match-point' | 'game-point' | 'top-smash' | 'rally-of-match' | 'interval';

export interface BroadcastBanner {
  kind: BannerKind;
  text: string;
  durationMs: number;
}

const PRIORITY: Record<BannerKind, number> = {
  'match-point': 5,
  'game-point': 4,
  'top-smash': 3,
  'rally-of-match': 2,
  interval: 1,
};

export function pickNextBanner(queue: BroadcastBanner[]): BroadcastBanner | null {
  if (queue.length === 0) return null;
  return [...queue].sort((a, b) => PRIORITY[b.kind] - PRIORITY[a.kind])[0];
}
