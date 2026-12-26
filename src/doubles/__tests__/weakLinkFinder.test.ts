import { describe, it, expect } from 'vitest';
import { findWeakLinkTarget } from '../weakLinkFinder';

describe('weakLinkFinder', () => {
  it('identifies the higher-vulnerability opponent in a doubles pair', () => {
    const res = findWeakLinkTarget(
      { name: 'Player 1', errorRatePercent: 20, defenseReturnPercent: 75 },
      { name: 'Player 2', errorRatePercent: 38, defenseReturnPercent: 55 }
    );
    expect(res.target).toBe('Player 2');
    expect(res.vulnerabilityGap).toBe(38);
  });
});
