import { type FC } from "react";
import { dateKey, formatDayNumber, formatWeekday, formatDate } from "@/lib/helpers";
import { useWorkshopContext, useAppContext } from "@/lib/context";

const DatePicker: FC = () => {
  const { eventDays } = useAppContext();
  const { setSelectedEventDay, workshops, selectedEventDay } = useWorkshopContext();

  return (
    <>
      <nav aria-label="Choose a festival day" className="mx-auto mb-8 flex w-full max-w-4xl flex-nowrap gap-1 rounded-2xl border border-[#d8deeb] bg-white p-1.5 shadow-sm dark:border-[#353535] dark:bg-[#1a1a1a] sm:gap-3 sm:p-2">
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
                className={`@container min-w-0 flex-1 basis-0 rounded-xl px-1.5 py-2 text-center transition sm:px-4 sm:py-3 ${isActive ? "bg-[#d96800] text-white shadow-md dark:bg-[#ff9d2f] dark:text-[#17120d]" : "text-[#14213d] hover:bg-[#eef2ff] dark:text-[#f5f5f5] dark:hover:bg-[#242424]"}`}
              >
                {/* <span className="mt-1 block text-lg font-extrabold sm:text-xl">{formatDayNumber(date)}</span> */}
                {/* <span className={`block text-[0.65rem] font-bold uppercase tracking-[0.06em] sm:text-xs sm:tracking-[0.14em] ${isActive ? "" : "text-[#d96800] dark:text-[#ff9d2f]"}`}>{formatWeekday(date)}</span> */}

                <span className={`block text-[clamp(0.65rem,12cqi,1rem)] font-bold uppercase leading-tight tracking-[0.06em] sm:tracking-[0.14em] ${isActive ? "" : "text-[#d96800] dark:text-[#ff9d2f]"}`}>{formatDayNumber(date)}</span>
                <span className="mt-1 block text-[clamp(0.75rem,15cqi,1.25rem)] font-extrabold leading-tight">{formatWeekday(date)}</span>

                <span className={`mt-1 block text-[clamp(0.55rem,9cqi,0.75rem)] leading-tight ${isActive ? "opacity-80" : "text-[#4f5d75] dark:text-[#bdbdbd]"}`}>
                  {count} {count === 1 ? "workshop" : "workshops"}
                </span>
              </button>
            );
          })}
      </nav>

      {/* <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#14213d] dark:text-[#f5f5f5]">{formatDate(selectedDate)}</h2>
        </div>
      </div> */}
    </>
  );
};

export default DatePicker;
