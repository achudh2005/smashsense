import { describe, it, expect } from 'vitest';
import { generateKitChecklist, getChecklistProgress } from '../kitChecklist';

describe('kitChecklist', () => {
  it('generates more items for tournament with doubles kit', () => {
    const casual = generateKitChecklist('casual');
    const tourney = generateKitChecklist('tournament', true);
    expect(tourney.length).toBeGreaterThan(casual.length);

    const progressInitial = getChecklistProgress(casual);
    expect(progressInitial.readyToPlay).toBe(false);

    const allChecked = casual.map((i) => ({ ...i, checked: true }));
    expect(getChecklistProgress(allChecked).readyToPlay).toBe(true);
    expect(getChecklistProgress(allChecked).percent).toBe(100);
  });
});
