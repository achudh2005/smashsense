import { describe, it, expect } from 'vitest';
import { generateCommentaryLine } from '../commentaryGenerator';

describe('commentaryGenerator', () => {
  it('creates dynamic broadcast lines including smash speed when available', () => {
    expect(generateCommentaryLine('smash-winner', 'Ravi', 312)).toContain('312 km/h');
    expect(generateCommentaryLine('net-kill', 'Arjun')).toContain('net kill');
  });
});
