const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** The largest UTC calendar unit that changed between two candle times (UTC seconds), with its label. */
export function timeBoundary(previous: number, current: number): { weight: number; text: string } {
  const before = new Date(previous * 1000);
  const now = new Date(current * 1000);
  if (now.getUTCFullYear() !== before.getUTCFullYear()) {
    return { weight: 5, text: String(now.getUTCFullYear()) };
  }
  if (now.getUTCMonth() !== before.getUTCMonth()) {
    return { weight: 4, text: MONTHS[now.getUTCMonth()] };
  }
  if (now.getUTCDate() !== before.getUTCDate()) {
    return { weight: 3, text: String(now.getUTCDate()) };
  }
  const hour = now.getUTCHours();
  return { weight: hour % 6 === 0 ? 2 : 1, text: `${String(hour).padStart(2, "0")}:00` };
}
