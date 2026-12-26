import { describe, it, expect } from 'vitest';
import { checkShuttleReorder } from '../shuttleInventory';

describe('shuttleInventory', () => {
  it('triggers reorder when supply falls within lead time buffer', () => {
    const low = checkShuttleReorder(2, 3, 5);
    expect(low.reorderNow).toBe(true);
    expect(low.suggestedOrderTubes).toBe(12);

    const stocked = checkShuttleReorder(15, 2, 5);
    expect(stocked.reorderNow).toBe(false);
  });
});
