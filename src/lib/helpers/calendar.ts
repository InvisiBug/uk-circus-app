export function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function dateFromInput(value: string): Date | null {
  return value ? new Date(`${value}T00:00:00.000Z`) : null;
}

export function dateToInputValue(date: Date | null) {
  return date ? dateKey(date) : "";
}

export function formatDate(date: Date | null | undefined) {
  if (!date || Number.isNaN(date.getTime())) return "Date to be announced";
  return dateFormatter.format(date);
}

export function formatWeekday(date: Date) {
  return weekdayFormatter.format(date);
}

export function formatDayNumber(date: Date) {
  return date.getUTCDate();
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const weekdayFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  timeZone: "UTC",
});
