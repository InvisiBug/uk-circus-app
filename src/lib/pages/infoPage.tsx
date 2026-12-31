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
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">Plan your visit</p>
        <h1 id="info-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">
          Event information
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-body dark:text-body">Dates and spaces below are taken from the published event schedule. Check the schedule for session-specific times and locations.</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-surface/80 p-5 dark:border-line dark:bg-surface/80">
          <h2 className="text-lg font-extrabold text-ink dark:text-ink">Event dates</h2>
          <ul className="mt-3 grid gap-2 text-sm text-body dark:text-body">
            {days.map((date) => (
              <li key={date.getTime()}>{formatDate(date)}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-line bg-surface/80 p-5 dark:border-line dark:bg-surface/80">
          <h2 className="text-lg font-extrabold text-ink dark:text-ink">Listed spaces</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-body dark:text-body">
            {locations.map((location) => (
              <li key={location}>{location}</li>
            ))}
          </ul>
        </article>
      </div>

      <p className="mt-5 rounded-2xl border border-line bg-surface-hover/70 p-5 text-sm leading-6 text-body dark:border-line dark:bg-surface-hover dark:text-body">
        For travel, accessibility, ticketing and any last-minute announcements, use the event organiser’s official updates. Workshop listings may change; cancelled sessions are marked in the timetable.
      </p>
    </section>
  );
};

export default InfoPage;
