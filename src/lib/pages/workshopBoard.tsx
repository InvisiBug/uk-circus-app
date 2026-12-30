import { type FC } from "react";
import { DatePicker, WorkshopGrid } from "@/lib/components";
import { useAppContext } from "@/lib/context";

const WorkshopBoard: FC = () => {
  const { event } = useAppContext();
  return (
    <section aria-labelledby="event-calendar-title" className="px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-[#d96800] dark:text-[#ff9d2f]">{event.name}</p>
        <h1 id="event-calendar-title" className="text-4xl font-black tracking-[-0.055em] text-[#14213d] dark:text-[#f5f5f5] sm:text-5xl">
          {"Workshops"}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#4f5d75] dark:text-[#bdbdbd] sm:text-lg">Browse sessions by day, time and space.</p>
      </header>

      <DatePicker />
      <WorkshopGrid />
    </section>
  );
};

export default WorkshopBoard;
