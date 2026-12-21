import { describe, it, expect } from 'vitest';
import { validateCourtRoomSpace } from '../courtSpaceValidator';

describe('courtSpaceValidator', () => {
  it('computes safe side and back runoff clearances', () => {
    const ok = validateCourtRoomSpace(17.4, 9.1);
    expect(ok.backRunoffMeters).toBe(2.0);
    expect(ok.sideRunoffMeters).toBe(1.5);
    expect(ok.safeForDoubles).toBe(true);

    const tight = validateCourtRoomSpace(14.5, 7.0);
    expect(tight.safeForDoubles).toBe(false);
  });
});
