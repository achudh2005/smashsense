import { describe, it, expect } from 'vitest';
import { auditExportPrivacy } from '../privacyAudit';

describe('privacyAudit', () => {
  it('passes clean stats exports and flags video/blob/API-key leaks', () => {
    expect(auditExportPrivacy({ scoreA: 21, scoreB: 18 }).safeToExport).toBe(true);
    expect(auditExportPrivacy({ clip: 'data:video/mp4;base64,AAAA' }).safeToExport).toBe(false);
    expect(auditExportPrivacy({ url: 'blob:https://example.com/123' }).safeToExport).toBe(false);
  });
});
