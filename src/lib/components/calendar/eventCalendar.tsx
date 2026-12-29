import { useMemo, useState } from "react";
import type { CalendarEvent } from "../../types";
import EventCard from "./workshopCard";

import { dateFromKey, formatDate, formatDayNumber, formatWeekday } from "../../helpers";

export default function EventCalendar({ events, initialDate, title = "Workshop schedule", subtitle = "Pick a day and find your next thing to try." }: EventCalendarProps) {
  const dates = useMemo(() => [...new Set(events.map((event) => event.date))].sort(), [events]);
  const [activeDate, setActiveDate] = useState(() => initialDate ?? dates[0] ?? "");
  const selectedDate = dates.includes(activeDate) ? activeDate : dates.includes(initialDate ?? "") ? initialDate! : (dates[0] ?? "");
  const dayEvents = events.filter((event) => event.date === selectedDate).sort((a, b) => a.start.localeCompare(b.start));

  return (
    <section aria-labelledby="event-calendar-title" className="px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-[#ff9d2f]">Make room for wonder</p>
        <h1 id="event-calendar-title" className="text-4xl font-black tracking-[-0.055em] text-[#f5f5f5] sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#bdbdbd] sm:text-lg">{subtitle}</p>
      </header>

      {dates.length > 0 ? (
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

          {dayEvents.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {dayEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-[#454545] bg-[#1a1a1a] px-6 py-12 text-center text-[#bdbdbd]">No events are scheduled for this day yet.</p>
          )}
        </>
      ) : (
        <p className="rounded-2xl border border-dashed border-[#454545] bg-[#1a1a1a] px-6 py-12 text-center text-[#bdbdbd]">There are no events to show yet.</p>
      )}
    </section>
  );
}

type EventCalendarProps = {
  events: CalendarEvent[];
  initialDate?: string;
  title?: string;
  subtitle?: string;
};
