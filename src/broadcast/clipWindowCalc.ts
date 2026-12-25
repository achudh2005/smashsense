export function calculateClipWindow(
  eventTimeSec: number,
  videoDurationSec: number,
  preRollSec = 4,
  postRollSec = 3
): { startSec: number; endSec: number; durationSec: number } {
  const maxDur = Math.max(0, videoDurationSec);
  const startSec = Math.max(0, Math.round((eventTimeSec - preRollSec) * 10) / 10);
  const endSec = Math.min(maxDur, Math.round((eventTimeSec + postRollSec) * 10) / 10);
  return {
    startSec,
    endSec,
    durationSec: Math.max(0, Math.round((endSec - startSec) * 10) / 10),
  };
}
