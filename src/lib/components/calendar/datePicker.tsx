import { useMemo, type FC } from "react";
import { formatDayNumber, formatWeekday, formatDate } from "@/lib/helpers";
import { useWorkshopContext } from "@/lib/context";

const DatePicker: FC = () => {
  const { activeDate, setActiveDate, workshops, initialDate } = useWorkshopContext();

  const dates = useMemo(() => [...new Set(workshops.map((event) => event.date))].sort(), [workshops]);

  const selectedDate = dates.includes(activeDate) ? activeDate : dates.includes(initialDate ?? "") ? initialDate! : (dates[0] ?? "");
  const dayEvents = workshops.filter((event) => event.date === selectedDate).sort((a, b) => a.start.localeCompare(b.start));

  return (
    <>
      <nav aria-label="Choose a festival day" className="theme-surface theme-border mx-auto mb-8 flex w-full max-w-4xl flex-nowrap gap-1 rounded-2xl border p-1.5 shadow-sm sm:gap-3 sm:p-2">
        {dates.map((date) => {
          const count = workshops.filter((event) => event.date === date).length;
          const isActive = date === selectedDate;

          return (
            <button
              key={date}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveDate(date)}
              className={`min-w-0 flex-1 basis-0 rounded-xl px-1.5 py-2 text-center transition sm:px-4 sm:py-3 ${isActive ? "theme-active-day shadow-md" : "theme-text theme-hover-soft"}`}
            >
              <span className={`block text-[0.65rem] font-bold uppercase tracking-[0.06em] sm:text-xs sm:tracking-[0.14em] ${isActive ? "theme-active-day-label" : "theme-accent-text"}`}>{formatWeekday(date)}</span>
              <span className="mt-1 block text-lg font-extrabold sm:text-xl">{formatDayNumber(date)}</span>
              <span className={`mt-1 block text-[0.65rem] sm:text-xs ${isActive ? "opacity-80" : "theme-muted"}`}>
                {count} {count === 1 ? "workshop" : "workshops"}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="theme-text text-2xl font-extrabold tracking-tight">{formatDate(selectedDate)}</h2>
          <p className="theme-muted mt-1 text-sm">{dayEvents.length} workshops scheduled</p>
        </div>
      </div>
    </>
  );
};

export default DatePicker;
