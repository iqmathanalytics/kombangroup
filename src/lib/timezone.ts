/** Schedule times in the calendar are authored in this zone. */
export const SCHEDULE_BASE_TIMEZONE = "Asia/Kolkata";

export type TimezoneOption = {
  value: string;
  label: string;
  offset: string;
  searchText: string;
};

const FALLBACK_TIMEZONES = [
  "UTC",
  "Africa/Cairo",
  "Africa/Johannesburg",
  "Africa/Lagos",
  "Africa/Nairobi",
  "America/Argentina/Buenos_Aires",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Mexico_City",
  "America/New_York",
  "America/Sao_Paulo",
  "America/Toronto",
  "America/Vancouver",
  "Asia/Bangkok",
  "Asia/Dubai",
  "Asia/Hong_Kong",
  "Asia/Jakarta",
  "Asia/Jerusalem",
  "Asia/Karachi",
  "Asia/Kolkata",
  "Asia/Kuwait",
  "Asia/Manila",
  "Asia/Qatar",
  "Asia/Riyadh",
  "Asia/Seoul",
  "Asia/Shanghai",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Melbourne",
  "Australia/Perth",
  "Australia/Sydney",
  "Europe/Amsterdam",
  "Europe/Berlin",
  "Europe/Istanbul",
  "Europe/London",
  "Europe/Madrid",
  "Europe/Moscow",
  "Europe/Paris",
  "Europe/Rome",
  "Pacific/Auckland",
  "Pacific/Fiji",
];

export function detectUserTimezone(): string {
  try {
    return (
      Intl.DateTimeFormat().resolvedOptions().timeZone ||
      SCHEDULE_BASE_TIMEZONE
    );
  } catch {
    return SCHEDULE_BASE_TIMEZONE;
  }
}

export function formatGmtOffset(timeZone: string, date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      timeZoneName: "shortOffset",
    }).formatToParts(date);
    const raw = parts.find((part) => part.type === "timeZoneName")?.value;
    if (!raw) return "GMT";
    return raw.replace("UTC", "GMT");
  } catch {
    return "GMT";
  }
}

export function formatTimezoneLabel(timeZone: string, date = new Date()) {
  return `${timeZone} • ${formatGmtOffset(timeZone, date)}`;
}

function listAllTimezoneIds(): string[] {
  try {
    const supported = (
      Intl as typeof Intl & {
        supportedValuesOf?: (key: string) => string[];
      }
    ).supportedValuesOf?.("timeZone");
    if (supported?.length) return supported;
  } catch {
    // fall through
  }
  return FALLBACK_TIMEZONES;
}

export function getAllTimezoneOptions(date = new Date()): TimezoneOption[] {
  return listAllTimezoneIds()
    .map((value) => {
      const offset = formatGmtOffset(value, date);
      const city = value.includes("/")
        ? value.slice(value.lastIndexOf("/") + 1).replaceAll("_", " ")
        : value;
      const region = value.includes("/")
        ? value.slice(0, value.indexOf("/")).replaceAll("_", " ")
        : "";
      return {
        value,
        label: value,
        offset,
        searchText: `${value} ${city} ${region} ${offset}`.toLowerCase(),
      };
    })
    .sort((a, b) => a.label.localeCompare(b.label));
}

export function filterTimezoneOptions(
  options: TimezoneOption[],
  query: string,
  limit = 40,
): TimezoneOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const starts: TimezoneOption[] = [];
  const contains: TimezoneOption[] = [];
  for (const option of options) {
    if (option.searchText.startsWith(q) || option.value.toLowerCase().startsWith(q)) {
      starts.push(option);
    } else if (option.searchText.includes(q)) {
      contains.push(option);
    }
    if (starts.length >= limit) break;
  }
  return [...starts, ...contains].slice(0, limit);
}

/** Instant for a wall-clock time authored in Asia/Kolkata (+05:30). */
export function kolkataInstant(date: string, timeHHmm: string): Date {
  return new Date(`${date}T${timeHHmm}:00+05:30`);
}

function formatTimeInZone(instant: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(instant);
}

export function formatTimeRangeInZone(
  date: string,
  startHHmm: string,
  endHHmm: string,
  timeZone: string,
) {
  const start = kolkataInstant(date, startHHmm);
  const end = kolkataInstant(date, endHHmm);
  return `${formatTimeInZone(start, timeZone)} – ${formatTimeInZone(end, timeZone)}`;
}
