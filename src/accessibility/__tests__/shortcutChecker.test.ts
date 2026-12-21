import { describe, it, expect } from 'vitest';
import { findShortcutConflicts } from '../shortcutChecker';

describe('shortcutChecker', () => {
  it('detects case-insensitive duplicate keybindings', () => {
    const conflicts = findShortcutConflicts({
      undo: 'U',
      challenge: 'c',
      calibrate: 'C',
    });
    expect(conflicts).toHaveLength(1);
    expect(conflicts[0].key).toBe('c');
    expect(conflicts[0].actions).toEqual(['challenge', 'calibrate']);
  });
});
