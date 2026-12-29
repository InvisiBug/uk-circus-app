import { type FC } from "react";
import EventCard from "./workshopCard";
import { useWorkshopContext } from "@/lib/context";

const roomOrder = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

const roomHeaderColors = [
  "bg-[#392630] text-[#ffc1d1]",
  "bg-[#3a2d22] text-[#ffd0a3]",
  "bg-[#34263b] text-[#e5c5ff]",
  "bg-[#263737] text-[#b8eeee]",
];

const WorkshopGrid: FC = () => {
  const { activeDate, workshops, initialDate } = useWorkshopContext();

  const dates = [...new Set(workshops.map((event) => event.date))].sort();
  const selectedDate = dates.includes(activeDate)
    ? activeDate
    : dates.includes(initialDate ?? "")
      ? initialDate!
      : (dates[0] ?? "");

  const dayEvents = workshops
    .filter((event) => event.date === selectedDate)
    .sort((a, b) => a.start.localeCompare(b.start));

  const rooms = [...new Set(dayEvents.map((event) => event.location ?? "Room TBA"))].sort((a, b) => {
    const aIsNumberedRoom = /^room\s+\d+/i.test(a);
    const bIsNumberedRoom = /^room\s+\d+/i.test(b);

    if (aIsNumberedRoom !== bIsNumberedRoom) return aIsNumberedRoom ? -1 : 1;
    return roomOrder.compare(a, b);
  });

  const timeSlots = [...new Map(
    dayEvents.map((event) => [`${event.start}-${event.end}`, { start: event.start, end: event.end }]),
  ).values()].sort((a, b) => a.start.localeCompare(b.start));

  if (dayEvents.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-[#454545] bg-[#1a1a1a] px-6 py-12 text-center text-[#bdbdbd]">
        No workshops are scheduled for this day yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl">
      <div
        role="table"
        aria-label="Workshop timetable"
        className="grid min-w-208 gap-px overflow-hidden rounded-2xl border border-[#353535] bg-[#353535]"
        style={{ gridTemplateColumns: `minmax(9rem, 0.8fr) repeat(${rooms.length}, minmax(14rem, 1fr))` }}
      >
        <div role="row" className="contents">
          <div role="columnheader" className="flex items-center bg-[#242424] px-4 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-[#f5f5f5]">
            Time
          </div>
          {rooms.map((room, index) => (
            <div
              key={room}
              role="columnheader"
              className={`flex items-center justify-center px-4 py-4 text-sm font-extrabold tracking-wide ${roomHeaderColors[index % roomHeaderColors.length]}`}
            >
              {room}
            </div>
          ))}
        </div>

        {timeSlots.map(({ start, end }) => (
          <div key={`${start}-${end}`} role="row" className="contents">
            <div role="rowheader" className="flex items-center bg-[#1a1a1a] px-4 py-4 text-sm font-bold tabular-nums text-[#f5f5f5]">
              <time dateTime={start}>{start}</time>
              <span className="mx-1.5 text-[#858585]">–</span>
              <time dateTime={end}>{end}</time>
            </div>
            {rooms.map((room) => {
              const event = dayEvents.find(
                (item) => item.start === start && item.end === end && (item.location ?? "Room TBA") === room,
              );

              return (
                <div key={`${start}-${end}-${room}`} role="cell" className="min-h-24 bg-[#101010] p-2">
                  {event ? (
                    <EventCard event={event} compact />
                  ) : (
                    <div aria-hidden="true" className="h-full min-h-20 rounded-xl bg-[#151515]" />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkshopGrid;
