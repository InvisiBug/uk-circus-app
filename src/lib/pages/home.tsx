import { Link } from "react-router-dom";
import { useAppContext, useWorkshopContext } from "@/lib/context";
import { SummaryCard } from "@/lib/components";
import { formatDate } from "@/lib/helpers";

const HomePage = () => {
  const { event, eventDays, isLoggedIn } = useAppContext();
  const { workshops } = useWorkshopContext();

  const locations = [...new Set(workshops.map((workshop) => workshop.location).filter(Boolean))];

  const dates = eventDays ?? [];
  const eventDates = dates.length === 0 ? "Dates to be announced" : dates.length === 1 ? formatDate(dates[0]) : `${formatDate(dates[0])} – ${formatDate(dates[dates.length - 1])}`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="home-title">
      <div className="overflow-hidden rounded-2 border border-inverse/60 bg-surface/75 p-6 shadow-hero backdrop-blur sm:p-12 dark:border-inverse/10 dark:bg-surface/80">
        <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-brand dark:text-brand">Welcome to</p>

        <h1 id="home-title" className="mt-3 max-w-3xl text-4xl font-black tracking-[-0.055em] text-ink sm:text-6xl dark:text-ink">
          {event.name}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-body sm:text-lg dark:text-body">{event.description}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/workshops" className="rounded-xl bg-brand px-5 py-3 text-sm font-extrabold text-inverse transition hover:bg-brand-hover dark:bg-brand dark:text-brand-foreground dark:hover:bg-brand-hover">
            Browse workshops
          </Link>

          <Link to="/info" className="rounded-xl border border-line px-5 py-3 text-sm font-extrabold text-ink transition hover:bg-surface-hover dark:border-line dark:text-ink dark:hover:bg-surface-hover">
            Event information
          </Link>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <SummaryCard title="When" value={eventDates} description={`${dates.length} event days`} />
        <SummaryCard title="Where" value={event.location} href={event.locationLink} />
        <SummaryCard title="Explore" value={`${workshops.length} scheduled sessions`} description={`Across ${locations.length} listed spaces`} href="/workshops" />
        {!isLoggedIn && (
          <article className="rounded-2xl border border-line bg-surface/70 p-5 dark:border-line dark:bg-surface/70">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-body dark:text-body">Save your schedule</h2>
            <p className="mt-2 text-xl font-extrabold text-ink dark:text-ink">Don’t forget to log in</p>
            <p className="mt-1 text-sm text-body dark:text-body">Log in to save your favourite workshops to your schedule.</p>
            <Link to="/login" className="mt-4 inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-extrabold text-inverse transition hover:bg-brand-hover dark:bg-brand dark:text-brand-foreground dark:hover:bg-brand-hover">
              Login
            </Link>
          </article>
        )}
      </div>
    </section>
  );
};

export default HomePage;
