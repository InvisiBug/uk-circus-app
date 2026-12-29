import { useMemo, useState, type FC } from "react";
import EventCard from "./workshopCard";
import { useWorkshopContext } from "@/lib/context";

const WorkshopGrid: FC = () => {
  const { activeDate, workshops, initialDate } = useWorkshopContext();

  const dates = useMemo(() => [...new Set(workshops.map((event) => event.date))].sort(), [workshops]);
  const selectedDate = dates.includes(activeDate) ? activeDate : dates.includes(initialDate ?? "") ? initialDate! : (dates[0] ?? "");
  const dayEvents = workshops.filter((event) => event.date === selectedDate).sort((a, b) => a.start.localeCompare(b.start));

  return (
    <>
      {dayEvents.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {dayEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-[#454545] bg-[#1a1a1a] px-6 py-12 text-center text-[#bdbdbd]">No workshops are scheduled for this day yet.</p>
      )}
    </>
  );
};

export default WorkshopGrid;
