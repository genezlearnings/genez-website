/**
 * Batch intake dates: 1st and 15th of each month (Asia/Kolkata).
 * Used for program cards so dates stay current without manual edits.
 */

const BATCH_DAYS = [1, 15] as const;
export const BATCH_SCHEDULE_TIMEZONE = "Asia/Kolkata";

/** English ordinal suffix: 1st, 2nd, 3rd, 4th, … */
export function ordinalSuffix(day: number): string {
  const tens = day % 100;
  if (tens >= 11 && tens <= 13) return `${day}th`;
  switch (day % 10) {
    case 1:
      return `${day}st`;
    case 2:
      return `${day}nd`;
    case 3:
      return `${day}rd`;
    default:
      return `${day}th`;
  }
}

function kolkataCalendarMidnight(year: number, monthIndex: number, day: number): Date {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return new Date(`${year}-${m}-${d}T00:00:00+05:30`);
}

function getKolkataYMD(now: Date): { y: number; m: number; d: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BATCH_SCHEDULE_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const y = Number(parts.find((p) => p.type === "year")?.value);
  const mo = Number(parts.find((p) => p.type === "month")?.value);
  const d = Number(parts.find((p) => p.type === "day")?.value);
  return { y, m: mo - 1, d };
}

function startOfKolkataDay(now: Date): Date {
  const { y, m, d } = getKolkataYMD(now);
  return kolkataCalendarMidnight(y, m, d);
}

function shortMonthForDateInKolkata(d: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: BATCH_SCHEDULE_TIMEZONE,
    month: "short",
  }).format(d);
}

/**
 * Earliest 1st/15th on or after today (Kolkata), e.g. `15th Apr`.
 */
export function getNextBatchLine(now: Date = new Date()): string {
  const todayStart = startOfKolkataDay(now);
  let y = getKolkataYMD(now).y;
  let m = getKolkataYMD(now).m;

  for (let step = 0; step < 24; step++) {
    for (const day of BATCH_DAYS) {
      const candidate = kolkataCalendarMidnight(y, m, day);
      if (candidate.getTime() >= todayStart.getTime()) {
        const monthShort = shortMonthForDateInKolkata(candidate);
        return `${ordinalSuffix(day)} ${monthShort}`;
      }
    }
    m += 1;
    if (m > 11) {
      m = 0;
      y += 1;
    }
  }

  const fallback = kolkataCalendarMidnight(y, m, 1);
  const monthShort = shortMonthForDateInKolkata(fallback);
  return `${ordinalSuffix(1)} ${monthShort}`;
}
