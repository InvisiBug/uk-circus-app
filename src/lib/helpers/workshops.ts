import type { Event, EventGroup } from "@/lib/types";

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

export const toMinutes = (time: string) => {
  const date = new Date(time);
  return date.getUTCHours() * 60 + date.getUTCMinutes();
};

export const fromMinutes = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export function parseDate(value: string): Date | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function generateEventDays(startDate: Date | null, finishDate: Date | null): Date[] {
  if (!startDate || !finishDate) return [];

  const start = Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth(), startDate.getUTCDate());
  const finish = Date.UTC(finishDate.getUTCFullYear(), finishDate.getUTCMonth(), finishDate.getUTCDate());
  if (finish < start) return [];

  return Array.from({ length: Math.floor((finish - start) / 86_400_000) + 1 }, (_, index) => new Date(start + index * 86_400_000));
}

export function calendarDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

export function getEventGroup(option: Event, today: number): EventGroup {
  const start = option.dates.start ? calendarDay(option.dates.start) : undefined;
  const finish = option.dates.finish ? calendarDay(option.dates.finish) : start;

  if (finish !== undefined && finish < today) return "Past";
  if (start !== undefined && start > today) return "Upcoming";
  if (start !== undefined && start <= today) return "Current";
  return "Upcoming";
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
