import { describe, it, expect } from 'vitest';
import { checkBookingConflicts } from '../bookingConflictChecker';

describe('bookingConflictChecker', () => {
  it('detects direct overlaps and buffer violations on the same court', () => {
    const existing = [{ id: 'b1', court: 1, startMinute: 1080, endMinute: 1140 }];
    expect(
      checkBookingConflicts(existing, { id: 'b2', court: 1, startMinute: 1110, endMinute: 1170 }).hasConflict
    ).toBe(true);
    expect(
      checkBookingConflicts(existing, { id: 'b3', court: 1, startMinute: 1140, endMinute: 1200 }, 10).hasConflict
    ).toBe(true);
    expect(
      checkBookingConflicts(existing, { id: 'b4', court: 2, startMinute: 1080, endMinute: 1140 }).hasConflict
    ).toBe(false);
  });
});
