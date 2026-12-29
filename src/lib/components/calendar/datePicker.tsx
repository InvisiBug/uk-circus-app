import { useMemo, useState, type FC } from "react";
import { formatDayNumber, formatWeekday, formatDate } from "@/lib/helpers";
import type { CalendarEvent } from "@/lib/types";
import { useWorkshopContext } from "@/lib/context";

const DatePicker: FC<EventCalendarProps> = ({ events, initialDate, title = "Workshop schedule", subtitle = "Pick a day and find your next thing to try." }) => {
  const { activeDate, setActiveDate } = useWorkshopContext();
  const dates = useMemo(() => [...new Set(events.map((event) => event.date))].sort(), [events]);

  const selectedDate = dates.includes(activeDate) ? activeDate : dates.includes(initialDate ?? "") ? initialDate! : (dates[0] ?? "");
  const dayEvents = events.filter((event) => event.date === selectedDate).sort((a, b) => a.start.localeCompare(b.start));

  return (
    <>
      <nav aria-label="Choose a festival day" className="mx-auto mb-8 grid max-w-4xl grid-cols-2 gap-2 rounded-2xl border border-[#353535] bg-[#1a1a1a] p-2 shadow-sm sm:grid-cols-4 sm:gap-3">
        {dates.map((date) => {
          const count = events.filter((event) => event.date === date).length;
          const isActive = date === selectedDate;
          return (
            <button
              key={date}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveDate(date)}
              className={`rounded-xl px-3 py-3 text-left transition sm:px-4 ${isActive ? "bg-[#ff9d2f] text-[#17120d] shadow-md" : "text-[#e7e7e7] hover:bg-[#242424]"}`}
            >
              <span className={`block text-xs font-bold uppercase tracking-[0.14em] ${isActive ? "text-[#4a2a0c]" : "text-[#ffbd78]"}`}>{formatWeekday(date)}</span>
              <span className="mt-1 block text-xl font-extrabold">{formatDayNumber(date)}</span>
              <span className={`mt-1 block text-xs ${isActive ? "text-[#4a2a0c]/80" : "text-[#9e9e9e]"}`}>
                {count} {count === 1 ? "workshop" : "workshops"}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#f5f5f5]">{formatDate(selectedDate)}</h2>
          <p className="mt-1 text-sm text-[#bdbdbd]">{dayEvents.length} events scheduled</p>
        </div>
        <span className="rounded-full border border-[#4a392b] bg-[#211b16] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#ffbd78]">All levels welcome</span>
      </div>
    </>
  );
};

export default DatePicker;
type EventCalendarProps = {
  events: CalendarEvent[];
  initialDate?: string;
  title?: string;
  subtitle?: string;
};
