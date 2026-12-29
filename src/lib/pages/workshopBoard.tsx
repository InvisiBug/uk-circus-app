import { type FC } from "react";
import { DatePicker, WorkshopGrid } from "@/lib/components";
import type { CalendarEvent } from "@/lib/types";

const WorkshopBoard: FC<Props> = ({ events, initialDate }) => {
  return (
    <section aria-labelledby="event-calendar-title" className="px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-[#ff9d2f]">Make room for wonder</p>
        <h1 id="event-calendar-title" className="text-4xl font-black tracking-[-0.055em] text-[#f5f5f5] sm:text-5xl">
          {"Workshops"}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#bdbdbd] sm:text-lg">{"subtitle"}</p>
      </header>

      <DatePicker events={events}></DatePicker>
      <WorkshopGrid events={events} />
    </section>
  );
};

export default WorkshopBoard;

type Props = {
  events: CalendarEvent[];
  initialDate?: string;
};
