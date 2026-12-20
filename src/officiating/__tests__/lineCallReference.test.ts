import { describe, it, expect } from 'vitest';
import { getSignalReference, LINE_JUDGE_SIGNALS } from '../lineCallReference';

describe('lineCallReference', () => {
  it('provides all 4 standard BWF line/service judge signals', () => {
    expect(LINE_JUDGE_SIGNALS).toHaveLength(4);
    expect(getSignalReference('IN').note).toContain('IN');
    expect(getSignalReference('UNSIGHTED').gesture.toLowerCase()).toContain('eyes');
  });
});
