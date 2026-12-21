export type VoiceAction =
  | 'POINT_A'
  | 'POINT_B'
  | 'UNDO'
  | 'START_MATCH'
  | 'PAUSE_MATCH'
  | 'NEXT_GAME'
  | 'CHALLENGE'
  | 'LET'
  | 'UNKNOWN';

export function parseVoiceCommand(transcript: string): VoiceAction {
  const clean = transcript.trim().toLowerCase();
  if (!clean) return 'UNKNOWN';

  if (/\b(point\s+a|team\s+a|score\s+a)\b/.test(clean)) return 'POINT_A';
  if (/\b(point\s+b|team\s+b|score\s+b)\b/.test(clean)) return 'POINT_B';
  if (/\b(undo|revert|oops|cancel last)\b/.test(clean)) return 'UNDO';
  if (/\b(next\s+game|new\s+game)\b/.test(clean)) return 'NEXT_GAME';
  if (/\b(start|resume|play)\b/.test(clean)) return 'START_MATCH';
  if (/\b(pause|stop|hold)\b/.test(clean)) return 'PAUSE_MATCH';
  if (/\b(challenge|replay|hawk\s*eye)\b/.test(clean)) return 'CHALLENGE';
  if (/\blet\b/.test(clean)) return 'LET';

  return 'UNKNOWN';
}
