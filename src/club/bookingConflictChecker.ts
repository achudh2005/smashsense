export interface CourtBooking {
  id: string;
  court: number;
  startMinute: number; // minutes from midnight (e.g., 18:00 = 1080)
  endMinute: number;
}

export interface ConflictCheckResult {
  hasConflict: boolean;
  conflictingBookingIds: string[];
}

export function checkBookingConflicts(
  existing: CourtBooking[],
  candidate: CourtBooking,
  bufferMinutes = 0
): ConflictCheckResult {
  const conflictingBookingIds: string[] = [];

  for (const b of existing) {
    if (b.court !== candidate.court || b.id === candidate.id) continue;
    const overlaps =
      candidate.startMinute < b.endMinute + bufferMinutes &&
      candidate.endMinute + bufferMinutes > b.startMinute;
    if (overlaps) {
      conflictingBookingIds.push(b.id);
    }
  }

  return {
    hasConflict: conflictingBookingIds.length > 0,
    conflictingBookingIds,
  };
}
