import { describe, it, expect } from 'vitest';
import { validateSmashSenseBackup } from '../backupValidator';

describe('backupValidator', () => {
  it('accepts valid backups and flags missing required fields', () => {
    const ok = validateSmashSenseBackup({
      schemaVersion: 5,
      matches: [],
      exportedAt: '2026-12-21T10:00:00Z',
    });
    expect(ok.valid).toBe(true);
    expect(ok.version).toBe(5);

    const bad = validateSmashSenseBackup({ matches: 'nope' });
    expect(bad.valid).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
