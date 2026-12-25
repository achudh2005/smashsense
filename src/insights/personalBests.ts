export interface PersonalBestRecords {
  topSmashKmh: number;
  longestRallyShots: number;
  fewestUnforcedErrors: number;
}

export function detectNewPersonalBests(
  prev: PersonalBestRecords,
  candidate: PersonalBestRecords
): string[] {
  const broken: string[] = [];
  if (candidate.topSmashKmh > prev.topSmashKmh) broken.push('topSmashKmh');
  if (candidate.longestRallyShots > prev.longestRallyShots) broken.push('longestRallyShots');
  if (candidate.fewestUnforcedErrors < prev.fewestUnforcedErrors) broken.push('fewestUnforcedErrors');
  return broken;
}
