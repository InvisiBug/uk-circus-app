import { Link } from "react-router-dom";
import { useAppContext, useWorkshopContext } from "@/lib/context";
import EventPicker from "@/lib/components/eventPicker";
import { formatDate } from "@/lib/helpers";

const HomePage = () => {
  const { event } = useAppContext();
  const { allWorkshops, dates } = useWorkshopContext();
  const locations = [...new Set(allWorkshops.map((workshop) => workshop.location).filter(Boolean))];
  const eventDates = dates.length === 0 ? "Dates to be announced" : dates.length === 1 ? formatDate(dates[0]) : `${formatDate(dates[0])} – ${formatDate(dates[dates.length - 1])}`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="home-title">
      <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/75 p-6 shadow-[0_20px_60px_rgba(20,33,61,0.10)] backdrop-blur sm:p-12 dark:border-white/10 dark:bg-[#1a1a1a]/80">
        <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#d96800] dark:text-[#ff9d2f]">Welcome to</p>
        <h1 id="home-title" className="mt-3 max-w-3xl text-4xl font-black tracking-[-0.055em] text-[#14213d] sm:text-6xl dark:text-[#f5f5f5]">{event}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#4f5d75] sm:text-lg dark:text-[#bdbdbd]">
          A gathering for circus, juggling, movement and making things together. Explore the event guide for the schedule, useful information and store details.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/workshops" className="rounded-xl bg-[#d96800] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#b45309] dark:bg-[#ff9d2f] dark:text-[#17120d] dark:hover:bg-[#ffb45e]">Browse workshops</Link>
          <Link to="/info" className="rounded-xl border border-[#d8deeb] px-5 py-3 text-sm font-extrabold text-[#14213d] transition hover:bg-[#eef2ff] dark:border-[#353535] dark:text-[#f5f5f5] dark:hover:bg-[#242424]">Event information</Link>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <article className="rounded-2xl border border-[#d8deeb] bg-white/70 p-5 dark:border-[#353535] dark:bg-[#1a1a1a]/70">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#4f5d75] dark:text-[#bdbdbd]">When</h2>
          <p className="mt-2 text-xl font-extrabold text-[#14213d] dark:text-[#f5f5f5]">{eventDates}</p>
          <p className="mt-1 text-sm text-[#4f5d75] dark:text-[#bdbdbd]">{dates.length} event days</p>
        </article>
        <article className="rounded-2xl border border-[#d8deeb] bg-white/70 p-5 dark:border-[#353535] dark:bg-[#1a1a1a]/70">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#4f5d75] dark:text-[#bdbdbd]">Explore</h2>
          <p className="mt-2 text-xl font-extrabold text-[#14213d] dark:text-[#f5f5f5]">{allWorkshops.length} scheduled sessions</p>
          <p className="mt-1 text-sm text-[#4f5d75] dark:text-[#bdbdbd]">Across {locations.length} listed spaces</p>
        </article>
      </div>

      <section className="mt-12" aria-labelledby="choose-event-title">
        <div className="mb-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">Event schedules</p>
          <h2 id="choose-event-title" className="mt-1 text-2xl font-black text-[#14213d] dark:text-[#f5f5f5]">Choose an event</h2>
          <p className="mt-1 text-sm text-[#4f5d75] dark:text-[#bdbdbd]">Select an event to open its workshop timetable.</p>
        </div>
        <EventPicker />
      </section>
    </section>
  );
};

export default HomePage;
