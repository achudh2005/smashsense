import { describe, it, expect } from 'vitest';
import { evaluateShoeLifespan } from '../shoeTracker';

describe('shoeTracker', () => {
  it('wears faster on cement than synthetic mat', () => {
    const mat = evaluateShoeLifespan({ brand: 'Yonex', model: '65Z3', hoursPlayed: 80, surface: 'synthetic-mat' });
    const cement = evaluateShoeLifespan({ brand: 'Yonex', model: '65Z3', hoursPlayed: 80, surface: 'cement' });
    expect(cement.wearPercent).toBeGreaterThan(mat.wearPercent);
    expect(cement.status).toBe('replace-soon');
  });
});
