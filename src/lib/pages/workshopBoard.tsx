import { type FC } from "react";
import { DatePicker, WorkshopGrid } from "@/lib/components";

const WorkshopBoard: FC = () => {
  return (
    <section aria-labelledby="event-calendar-title" className="px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <p className="theme-accent-text mb-3 text-xs font-extrabold uppercase tracking-[0.24em]">Make room for wonder</p>
        <h1 id="event-calendar-title" className="theme-text text-4xl font-black tracking-[-0.055em] sm:text-5xl">
          {"Workshops"}
        </h1>
        <p className="theme-muted mx-auto mt-4 max-w-xl text-base leading-7 sm:text-lg">{"subtitle"}</p>
      </header>

      <DatePicker />
      <WorkshopGrid />
    </section>
  );
};

export default WorkshopBoard;
