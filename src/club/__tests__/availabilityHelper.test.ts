import { describe, it, expect } from 'vitest';
import { rankAvailabilitySlots } from '../availabilityHelper';

describe('availabilityHelper', () => {
  it('ranks time slots with weighted yes/maybe responses', () => {
    const ranked = rankAvailabilitySlots([
      { slotId: 's1', label: 'Tue 6 PM', responses: ['yes', 'maybe', 'no'] },
      { slotId: 's2', label: 'Thu 7 PM', responses: ['yes', 'yes', 'yes'] },
    ]);
    expect(ranked[0].slotId).toBe('s2');
    expect(ranked[0].score).toBe(6);
  });
});
