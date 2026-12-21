import { describe, it, expect } from 'vitest';
import { formatBwfScoreAnnouncement } from '../speechFormatter';

describe('speechFormatter', () => {
  it('formats Love all, ties, service over, and match point', () => {
    expect(formatBwfScoreAnnouncement(0, 0)).toBe('Love all. Play.');
    expect(formatBwfScoreAnnouncement(19, 19)).toBe('19 all.');
    expect(formatBwfScoreAnnouncement(20, 18, true, true, true)).toBe(
      'Service over. 20 18. Match point.'
    );
  });
});
