import { describe, it, expect } from 'vitest';
import { getBetweenMatchRefuel } from '../betweenMatchRefuel';

describe('betweenMatchRefuel', () => {
  it('tailors refueling guidance to bracket gap length', () => {
    expect(getBetweenMatchRefuel(20).windowType).toBe('quick-turnaround');
    expect(getBetweenMatchRefuel(60).windowType).toBe('moderate-break');
    expect(getBetweenMatchRefuel(120).windowType).toBe('extended-rest');
  });
});
