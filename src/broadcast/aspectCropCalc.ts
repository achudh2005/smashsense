export function calculateCenteredCrop(
  sourceWidth: number,
  sourceHeight: number,
  targetAspectRatio: number
): { x: number; y: number; width: number; height: number } {
  const srcRatio = sourceWidth / Math.max(1, sourceHeight);
  if (srcRatio > targetAspectRatio) {
    const width = Math.round(sourceHeight * targetAspectRatio);
    return { x: Math.round((sourceWidth - width) / 2), y: 0, width, height: sourceHeight };
  }
  const height = Math.round(sourceWidth / targetAspectRatio);
  return { x: 0, y: Math.round((sourceHeight - height) / 2), width: sourceWidth, height };
}
