export function formatBwfScoreAnnouncement(
  serverScore: number,
  receiverScore: number,
  isGamePoint = false,
  isMatchPoint = false,
  serviceOver = false
): string {
  const numWord = (n: number) => (n === 0 ? 'Love' : String(n));
  const prefix = serviceOver ? 'Service over. ' : '';
  const suffix = isMatchPoint ? ' Match point.' : isGamePoint ? ' Game point.' : '';

  if (serverScore === 0 && receiverScore === 0) {
    return `${prefix}Love all. Play.`;
  }
  if (serverScore === receiverScore) {
    return `${prefix}${serverScore} all.${suffix}`;
  }
  return `${prefix}${numWord(serverScore)} ${numWord(receiverScore)}.${suffix}`;
}
