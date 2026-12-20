export type RsvpResponse = 'yes' | 'maybe' | 'no';

export interface PollSlot {
  slotId: string;
  label: string;
  responses: RsvpResponse[];
}

export interface RankedSlot {
  slotId: string;
  label: string;
  yesCount: number;
  maybeCount: number;
  noCount: number;
  score: number;
}

export function rankAvailabilitySlots(slots: PollSlot[]): RankedSlot[] {
  return slots
    .map((s) => {
      const yesCount = s.responses.filter((r) => r === 'yes').length;
      const maybeCount = s.responses.filter((r) => r === 'maybe').length;
      const noCount = s.responses.filter((r) => r === 'no').length;
      return {
        slotId: s.slotId,
        label: s.label,
        yesCount,
        maybeCount,
        noCount,
        score: yesCount * 2 + maybeCount,
      };
    })
    .sort((a, b) => b.score - a.score || b.yesCount - a.yesCount);
}
