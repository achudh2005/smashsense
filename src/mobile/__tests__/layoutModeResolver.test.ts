import { describe, it, expect } from 'vitest';
import { resolveLayoutMode } from '../layoutModeResolver';

describe('layoutModeResolver', () => {
  it('maps viewport sizes cleanly to responsive layout modes', () => {
    expect(resolveLayoutMode(412, 915)).toBe('phone-portrait');
    expect(resolveLayoutMode(800, 412)).toBe('phone-landscape');
    expect(resolveLayoutMode(1024, 768)).toBe('tablet-landscape');
    expect(resolveLayoutMode(1440, 900)).toBe('desktop');
  });
});
