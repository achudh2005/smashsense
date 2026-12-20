export type CourtCorner =
  | 'front-left'
  | 'front-right'
  | 'mid-left'
  | 'mid-right'
  | 'back-left'
  | 'back-right';

export interface FootworkCue {
  step: number;
  corner: CourtCorner;
  delayMs: number;
}

const FOUR_CORNERS: CourtCorner[] = ['front-left', 'front-right', 'back-left', 'back-right'];
const SIX_CORNERS: CourtCorner[] = [
  'front-left',
  'front-right',
  'mid-left',
  'mid-right',
  'back-left',
  'back-right',
];

export function generateShadowFootworkSequence(
  count: number,
  mode: '4-corner' | '6-corner' = '6-corner',
  tempoMs = 2400,
  rng: () => number = Math.random
): FootworkCue[] {
  const pool = mode === '4-corner' ? FOUR_CORNERS : SIX_CORNERS;
  const cues: FootworkCue[] = [];
  let prev: CourtCorner | null = null;

  for (let i = 0; i < Math.max(1, count); i++) {
    const candidates: CourtCorner[] = prev ? pool.filter((c) => c !== prev) : pool;
    const corner: CourtCorner = candidates[Math.floor(rng() * candidates.length) % candidates.length];
    cues.push({
      step: i + 1,
      corner,
      delayMs: Math.max(800, tempoMs),
    });
    prev = corner;
  }

  return cues;
}
