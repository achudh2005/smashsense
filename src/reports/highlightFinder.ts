export interface HighlightCandidate {
  rallyIndex: number;
  timestampSec: number;
  shots: number;
  peakSmashKmh: number;
  scoreA: number;
  scoreB: number;
}

export interface MatchHighlight {
  rallyIndex: number;
  timestampSec: number;
  tag: 'LONGEST_RALLY' | 'FASTEST_SMASH' | 'CLUTCH_POINT';
  description: string;
}

export function findMatchHighlights(rallies: HighlightCandidate[]): MatchHighlight[] {
  if (rallies.length === 0) return [];
  const highlights: MatchHighlight[] = [];

  const longest = [...rallies].sort((a, b) => b.shots - a.shots)[0];
  if (longest && longest.shots >= 10) {
    highlights.push({
      rallyIndex: longest.rallyIndex,
      timestampSec: longest.timestampSec,
      tag: 'LONGEST_RALLY',
      description: `Marathon ${longest.shots}-shot rally`,
    });
  }

  const fastest = [...rallies].sort((a, b) => b.peakSmashKmh - a.peakSmashKmh)[0];
  if (fastest && fastest.peakSmashKmh >= 200) {
    highlights.push({
      rallyIndex: fastest.rallyIndex,
      timestampSec: fastest.timestampSec,
      tag: 'FASTEST_SMASH',
      description: `Peak smash clocked at ${Math.round(fastest.peakSmashKmh)} km/h`,
    });
  }

  const clutch = rallies.find((r) => r.scoreA >= 19 && r.scoreB >= 19);
  if (clutch) {
    highlights.push({
      rallyIndex: clutch.rallyIndex,
      timestampSec: clutch.timestampSec,
      tag: 'CLUTCH_POINT',
      description: `Clutch point at ${clutch.scoreA}–${clutch.scoreB}`,
    });
  }

  return highlights;
}
