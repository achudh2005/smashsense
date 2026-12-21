import { describe, it, expect } from 'vitest';
import { generateMarkdownMatchReport } from '../markdownReport';

describe('markdownReport', () => {
  it('formats a clean Markdown table with scores and MVP', () => {
    const md = generateMarkdownMatchReport({
      teamA: 'Ravi',
      teamB: 'Arjun',
      scores: [
        [21, 18],
        [21, 15],
      ],
      winnersA: 14,
      winnersB: 9,
      errorsA: 6,
      errorsB: 10,
      topSmashKmh: 288,
      mvp: 'Ravi',
    });
    expect(md).toContain('## Ravi vs Arjun');
    expect(md).toContain('21–18, 21–15');
    expect(md).toContain('**MVP:** Ravi');
  });
});
