import { describe, it, expect } from 'vitest';
import { rateDoublesSynergy } from '../synergyIndex';

describe('synergyIndex', () => {
  it('rates complementary rear-power + net-creator highest', () => {
    expect(rateDoublesSynergy('rear-power', 'net-creator').label).toBe('elite-fit');
    expect(rateDoublesSynergy('rear-power', 'rear-power').label).toBe('overlap');
  });
});
