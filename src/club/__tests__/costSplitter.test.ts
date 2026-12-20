import { describe, it, expect } from 'vitest';
import { splitSessionCosts } from '../costSplitter';

describe('costSplitter', () => {
  it('splits fees equally and proportionally by playtime', () => {
    const equal = splitSessionCosts({
      courtRentalFee: 40,
      shuttleCost: 20,
      players: [
        { name: 'A', minutesPlayed: 60 },
        { name: 'B', minutesPlayed: 30 },
      ],
      mode: 'equal',
    });
    expect(equal.shares[0].amount).toBe(30);

    const weighted = splitSessionCosts({
      courtRentalFee: 60,
      shuttleCost: 30,
      players: [
        { name: 'A', minutesPlayed: 60 },
        { name: 'B', minutesPlayed: 30 },
      ],
      mode: 'by-playtime',
    });
    expect(weighted.shares[0].amount).toBe(60);
    expect(weighted.shares[1].amount).toBe(30);
  });
});
