import { describe, it, expect } from 'vitest';
import { detectJumpApex } from '../jumpApexDetector';

describe('jumpApexDetector', () => {
  it('finds jump apex and ignores flat standing sequences', () => {
    const jump = detectJumpApex([
      { timestampMs: 0, heightCm: 100 },
      { timestampMs: 100, heightCm: 102 },
      { timestampMs: 250, heightCm: 148 },
      { timestampMs: 400, heightCm: 101 },
    ]);
    expect(jump).not.toBeNull();
    expect(jump!.clearanceCm).toBe(48);
    expect(jump!.apexIndex).toBe(2);

    expect(
      detectJumpApex([
        { timestampMs: 0, heightCm: 100 },
        { timestampMs: 100, heightCm: 103 },
        { timestampMs: 200, heightCm: 101 },
      ])
    ).toBeNull();
  });
});
