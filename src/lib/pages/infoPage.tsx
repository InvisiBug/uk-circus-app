import { useWorkshopContext, useAppContext } from "@/lib/context";
import { formatDate } from "@/lib/helpers";

const InfoPage = () => {
  const { eventDays } = useAppContext();
  const { workshops } = useWorkshopContext();

  const locations = [...new Set(workshops.map((workshop) => workshop.location).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const days = eventDays || [];

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="info-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">Plan your visit</p>
        <h1 id="info-title" className="mt-2 text-4xl font-black tracking-tight text-[#14213d] dark:text-[#f5f5f5]">
          Event information
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-[#4f5d75] dark:text-[#bdbdbd]">Dates and spaces below are taken from the published event schedule. Check the schedule for session-specific times and locations.</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-[#d8deeb] bg-white/80 p-5 dark:border-[#353535] dark:bg-[#1a1a1a]/80">
          <h2 className="text-lg font-extrabold text-[#14213d] dark:text-[#f5f5f5]">Event dates</h2>
          <ul className="mt-3 grid gap-2 text-sm text-[#4f5d75] dark:text-[#bdbdbd]">
            {days.map((date) => (
              <li key={date.getTime()}>{formatDate(date)}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-[#d8deeb] bg-white/80 p-5 dark:border-[#353535] dark:bg-[#1a1a1a]/80">
          <h2 className="text-lg font-extrabold text-[#14213d] dark:text-[#f5f5f5]">Listed spaces</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#4f5d75] dark:text-[#bdbdbd]">
            {locations.map((location) => (
              <li key={location}>{location}</li>
            ))}
          </ul>
        </article>
      </div>

      <p className="mt-5 rounded-2xl border border-[#d8deeb] bg-[#eef2ff]/70 p-5 text-sm leading-6 text-[#4f5d75] dark:border-[#353535] dark:bg-[#242424] dark:text-[#bdbdbd]">
        For travel, accessibility, ticketing and any last-minute announcements, use the event organiser’s official updates. Workshop listings may change; cancelled sessions are marked in the timetable.
      </p>
    </section>
  );
};

export default InfoPage;
