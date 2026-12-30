import { Link } from "react-router-dom";
import { useAppContext, useWorkshopContext } from "@/lib/context";
import EventPicker from "@/lib/components/eventPicker";
import { formatDate } from "@/lib/helpers";

const LandingPage = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="home-title">
      <section className="mt-12" aria-labelledby="choose-event-title">
        <div className="mb-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">Event schedules</p>
          <h2 id="choose-event-title" className="mt-1 text-2xl font-black text-[#14213d] dark:text-[#f5f5f5]">
            Choose an event
          </h2>
          <p className="mt-1 text-sm text-[#4f5d75] dark:text-[#bdbdbd]">Select an event to open its workshop timetable.</p>
        </div>

        <EventPicker />
      </section>
    </section>
  );
};

export default LandingPage;
