export function dateFromKey(date: string) {
  return new Date(`${date}T12:00:00Z`);
}

export function formatDate(date: string) {
  return dateFormatter.format(dateFromKey(date));
}

export function formatWeekday(date: string) {
  return weekdayFormatter.format(dateFromKey(date));
}

export function formatDayNumber(date: string) {
  return dateFromKey(date).getUTCDate();
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const weekdayFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  timeZone: "UTC",
});
