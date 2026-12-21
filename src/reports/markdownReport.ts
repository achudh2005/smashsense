export interface MarkdownMatchData {
  teamA: string;
  teamB: string;
  scores: Array<[number, number]>;
  winnersA: number;
  winnersB: number;
  errorsA: number;
  errorsB: number;
  topSmashKmh?: number;
  mvp?: string;
}

export function generateMarkdownMatchReport(data: MarkdownMatchData): string {
  const scoreStr = data.scores.map(([a, b]) => `${a}–${b}`).join(', ');
  const lines = [
    `## ${data.teamA} vs ${data.teamB}`,
    '',
    `**Score:** ${scoreStr}`,
    '',
    `| Metric | ${data.teamA} | ${data.teamB} |`,
    '|---|---:|---:|',
    `| Winners | ${data.winnersA} | ${data.winnersB} |`,
    `| Unforced Errors | ${data.errorsA} | ${data.errorsB} |`,
  ];

  if (data.topSmashKmh !== undefined) {
    lines.push('', `- **Top Smash:** ${Math.round(data.topSmashKmh)} km/h`);
  }
  if (data.mvp) {
    lines.push(`- **MVP:** ${data.mvp}`);
  }

  return lines.join('\n');
}
