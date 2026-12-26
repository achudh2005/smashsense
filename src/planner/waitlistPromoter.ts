export function promoteFromWaitlist(
  confirmed: string[],
  waitlist: string[],
  maxCapacity: number
): { confirmed: string[]; waitlist: string[]; promoted: string[] } {
  const slotsOpen = Math.max(0, maxCapacity - confirmed.length);
  const promoted = waitlist.slice(0, slotsOpen);
  return {
    confirmed: [...confirmed, ...promoted],
    waitlist: waitlist.slice(slotsOpen),
    promoted,
  };
}
