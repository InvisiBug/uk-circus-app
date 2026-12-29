import { useMemo, useState, type FC } from "react";
import EventCard from "./workshopCard";
import { useWorkshopContext } from "@/lib/context";
import type { CalendarEvent } from "@/lib/types";

const WorkshopGrid: FC<Props> = ({ events, initialDate }) => {
  console.log("🚀 ~ WorkshopGrid ~ events:", events);
  const { activeDate } = useWorkshopContext();

  const dates = useMemo(() => [...new Set(events.map((event) => event.date))].sort(), [events]);
  const selectedDate = dates.includes(activeDate) ? activeDate : dates.includes(initialDate ?? "") ? initialDate! : (dates[0] ?? "");
  const dayEvents = events.filter((event) => event.date === selectedDate).sort((a, b) => a.start.localeCompare(b.start));

  return (
    <>
      {dayEvents.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {dayEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-[#454545] bg-[#1a1a1a] px-6 py-12 text-center text-[#bdbdbd]">No events are scheduled for this day yet.</p>
      )}
    </>
  );
};

export default WorkshopGrid;

type Props = {
  events: CalendarEvent[];
  initialDate?: string;
  title?: string;
  subtitle?: string;
};
