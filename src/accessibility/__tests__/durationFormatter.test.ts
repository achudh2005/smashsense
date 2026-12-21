import { describe, it, expect } from 'vitest';
import { formatClockDuration, formatSpokenDuration } from '../durationFormatter';

describe('durationFormatter', () => {
  it('formats mm:ss, hh:mm:ss, and human-readable durations', () => {
    expect(formatClockDuration(95)).toBe('01:35');
    expect(formatClockDuration(3661)).toBe('1:01:01');
    expect(formatSpokenDuration(120)).toBe('2 minutes');
    expect(formatSpokenDuration(75)).toBe('1m 15s');
  });
});
