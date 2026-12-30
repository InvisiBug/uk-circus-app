import { type FC } from "react";
import EventCard from "./workshopCard";
import { useWorkshopContext } from "@/lib/context";
import { useIsMobile } from "@/lib/hooks";

const roomOrder = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

const WorkshopGrid: FC = () => {
  const { activeDate, workshops, initialDate } = useWorkshopContext();
  const isMobile = useIsMobile();

  const dates = [...new Set(workshops.map((workshop) => workshop.date))].sort();
  const selectedDate = dates.includes(activeDate) ? activeDate : dates.includes(initialDate ?? "") ? initialDate! : (dates[0] ?? "");

  const dailyWorkshops = workshops.filter((workshop) => workshop.date === selectedDate).sort((a, b) => a.start.localeCompare(b.start));

  const rooms = [...new Set(dailyWorkshops.map((workshop) => workshop.location ?? "Room TBA"))].sort((a, b) => {
    const aIsNumberedRoom = /^room\s+\d+/i.test(a);
    const bIsNumberedRoom = /^room\s+\d+/i.test(b);

    if (aIsNumberedRoom !== bIsNumberedRoom) return aIsNumberedRoom ? -1 : 1;
    return roomOrder.compare(a, b);
  });

  const timeSlots = [...new Map(dailyWorkshops.map((workshop) => [`${workshop.start}-${workshop.end}`, { start: workshop.start, end: workshop.end }])).values()].sort((a, b) => a.start.localeCompare(b.start));

  if (dailyWorkshops.length === 0) {
    return <p className="theme-surface rounded-2xl border border-dashed border-(--line) px-6 py-12 text-center text-(--text-muted)">No workshops are scheduled for this day yet.</p>;
  }

  return (
    <div className="overflow-x-auto ">
      <div
        role="table"
        aria-label="Workshop timetable"
        className="theme-table theme-workshop-grid grid w-max min-w-140 gap-0 rounded-2xl sm:min-w-208 sm:w-full"
        style={{ gridTemplateColumns: `var(--time-column-width) repeat(${rooms.length}, minmax(var(--room-column-min), var(--room-column-max)))` }}
      >
        <div role="row" className="contents">
          <div role="columnheader" className="theme-table-heading theme-sticky-time theme-sticky-time-header flex items-center px-1 py-2 text-xs font-extrabold uppercase tracking-[0.08em] sm:px-2 sm:py-3 sm:text-sm sm:tracking-[0.12em]">
            Time
          </div>
          {rooms.map((room) => (
            <div key={room} role="columnheader" className="theme-room-heading flex items-center justify-center px-2 py-2 text-center text-sm font-extrabold leading-tight tracking-wide sm:px-3 sm:py-3">
              {room}
            </div>
          ))}
        </div>

        {timeSlots.map(({ start, end }) => (
          <div key={`${start}-${end}`} role="row" className="contents">
            <div role="rowheader" className="theme-table-row-heading theme-sticky-time flex min-w-0 flex-col items-center justify-center px-1 py-2 text-center text-xs font-bold tabular-nums sm:py-3 sm:text-sm my-1">
              <time dateTime={start}>{start}</time>
              <span aria-hidden="true" className="theme-muted sm:mx-1.5">
                –
              </span>
              <time dateTime={end}>{end}</time>
            </div>
            {rooms.map((room) => {
              const workshop = dailyWorkshops.find((item) => item.start === start && item.end === end && (item.location ?? "Room TBA") === room);

              return (
                <div key={`${start}-${end}-${room}`} role="cell" className="theme-table-cell min-h-20 p-1 sm:min-h-24 sm:p-2">
                  {workshop ? <EventCard workshop={workshop} compact={isMobile} /> : <div aria-hidden="true" className="theme-empty-cell h-full min-h-16 rounded-xl sm:min-h-20" />}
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
