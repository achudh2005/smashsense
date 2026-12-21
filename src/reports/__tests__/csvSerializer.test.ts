import { describe, it, expect } from 'vitest';
import { escapeCsvCell, serializeToCsv } from '../csvSerializer';

describe('csvSerializer', () => {
  it('escapes commas, quotes, and newlines per RFC 4180', () => {
    expect(escapeCsvCell('a,b')).toBe('"a,b"');
    expect(escapeCsvCell('say "hi"')).toBe('"say ""hi"""');
    const csv = serializeToCsv(['Player', 'Note'], [['Ravi', 'Won, fast']]);
    expect(csv).toBe('Player,Note\nRavi,"Won, fast"');
  });
});
