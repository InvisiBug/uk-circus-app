import { type FC } from "react";
import { dateKey, formatDayNumber, formatWeekday, formatDate } from "@/lib/helpers";
import { useWorkshopContext, useAppContext } from "@/lib/context";

const DatePicker: FC = () => {
  const { eventDays } = useAppContext();
  const { setSelectedEventDay, workshops, selectedEventDay } = useWorkshopContext();

  return (
    <>
      <nav aria-label="Choose a festival day" className="mx-auto mb-8 flex w-full max-w-4xl flex-nowrap gap-1 rounded-2xl border border-line bg-surface p-1.5 shadow-subtle dark:border-line dark:bg-surface sm:gap-3 sm:p-2">
        {eventDays &&
          eventDays.map((date) => {
            const count = workshops.filter((event) => dateKey(new Date(event.date)) === dateKey(date)).length;
            const isActive = selectedEventDay !== null && dateKey(date) === dateKey(selectedEventDay);

            return (
              <button
                key={dateKey(date)}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedEventDay(date)}
                className={`@container min-w-0 flex-1 basis-0 rounded-xl px-1.5 py-2 text-center transition sm:px-4 sm:py-3 ${isActive ? "bg-brand text-inverse shadow-medium dark:bg-brand dark:text-brand-foreground" : "text-ink hover:bg-surface-hover dark:text-ink dark:hover:bg-surface-hover"}`}
              >
                {/* <span className="mt-1 block text-lg font-extrabold sm:text-xl">{formatDayNumber(date)}</span> */}
                {/* <span className={`block text-[0.65rem] font-bold uppercase tracking-[0.06em] sm:text-xs sm:tracking-[0.14em] ${isActive ? "" : "text-brand dark:text-brand"}`}>{formatWeekday(date)}</span> */}

                <span className={`block text-[clamp(0.65rem,12cqi,1rem)] font-bold uppercase leading-tight tracking-[0.06em] sm:tracking-[0.14em] ${isActive ? "" : "text-brand dark:text-brand"}`}>{formatDayNumber(date)}</span>
                <span className="mt-1 block text-[clamp(0.75rem,15cqi,1.25rem)] font-extrabold leading-tight">{formatWeekday(date)}</span>

                <span className={`mt-1 block text-[clamp(0.55rem,9cqi,0.75rem)] leading-tight ${isActive ? "opacity-80" : "text-body dark:text-body"}`}>
                  {count} {count === 1 ? "workshop" : "workshops"}
                </span>
              </button>
            );
          })}
      </nav>

      {/* <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink dark:text-ink">{formatDate(selectedDate)}</h2>
        </div>
      </div> */}
    </>
  );
};

export default DatePicker;
