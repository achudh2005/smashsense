import { describe, it, expect } from 'vitest';
import { detectNewPersonalBests } from '../personalBests';

describe('personalBests', () => {
  it('flags newly broken smash, rally, and error PRs', () => {
    const prs = detectNewPersonalBests(
      { topSmashKmh: 260, longestRallyShots: 24, fewestUnforcedErrors: 6 },
      { topSmashKmh: 282, longestRallyShots: 20, fewestUnforcedErrors: 4 }
    );
    expect(prs).toEqual(['topSmashKmh', 'fewestUnforcedErrors']);
  });
});
