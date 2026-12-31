import { type FC } from "react";
import EventCard from "./workshopCard";
import { useAppContext, useWorkshopContext } from "@/lib/context";
import { useIsMobile } from "@/lib/hooks";

const toMinutes = (time: string) => {
  const clockTime = /^(\d{2}):(\d{2})$/.exec(time);
  if (clockTime) return Number(clockTime[1]) * 60 + Number(clockTime[2]);

  const date = new Date(time);
  if (Number.isNaN(date.getTime())) return 0;
  return date.getUTCHours() * 60 + date.getUTCMinutes();
};

const WorkshopGrid: FC = () => {
  const { todaysWorkshops, rooms, timeSlots } = useWorkshopContext();
  const { event } = useAppContext();
  const isMobile = useIsMobile();

  if (todaysWorkshops.length === 0) {
    return <p className="rounded-2xl border border-dashed border-[#d8deeb] bg-white px-6 py-12 text-center text-[#4f5d75] dark:border-[#353535] dark:bg-[#1a1a1a] dark:text-[#bdbdbd]">No workshops are scheduled for this day yet.</p>;
  }

  return (
    <div className="max-h-[70vh] overflow-auto overscroll-contain scrollbar-none [&::-webkit-scrollbar]:hidden sm:max-h-[75vh] border border-red-700">
      <div
        role="table"
        aria-label="Workshop timetable"
        className="grid w-max min-w-140 gap-0 rounded-2xl [--time-column-width:3rem] [--room-column-min:6.5rem] [--room-column-max:8rem] sm:min-w-208 sm:w-full sm:[--time-column-width:4rem] sm:[--room-column-min:11rem] sm:[--room-column-max:1fr]"
        style={{ gridTemplateColumns: `var(--time-column-width) repeat(${rooms.length}, minmax(var(--room-column-min), var(--room-column-max)))` }}
      >
        <div role="row" className="contents">
          <div
            role="columnheader"
            className="sticky top-0 left-0 z-30 flex items-center border-b border-r border-[#14213d]/10 bg-[#eef2ff] px-1 py-2 text-xs font-extrabold uppercase tracking-[0.08em] text-[#14213d] sm:px-2 sm:py-3 sm:text-sm sm:tracking-[0.12em] dark:border-white/10 dark:bg-[#242424] dark:text-[#f5f5f5]"
            style={{ gridRow: 1, gridColumn: 1 }}
          >
            Time
          </div>
          {rooms.map((room, roomIndex) => (
            <div
              key={room}
              role="columnheader"
              style={{ gridRow: 1, gridColumn: roomIndex + 2 }}
              className="sticky top-0 z-20 flex items-center justify-center border-b border-r border-[#14213d]/10 bg-[#eef2ff] px-2 py-2 text-center text-sm font-extrabold leading-tight tracking-wide text-[#14213d] sm:px-3 sm:py-3 dark:border-white/10 dark:bg-[#242424] dark:text-[#f5f5f5]"
            >
              {room}
            </div>
          ))}
        </div>

        {timeSlots.map(({ start, end }, slotIndex) => (
          <div key={`${start}-${end}`} role="row" className="contents">
            <div
              role="rowheader"
              className="sticky left-0 z-2 my-1 flex min-w-0 flex-col items-center justify-center border-b border-r border-[#14213d]/10 bg-white px-1 py-2 text-center text-xs font-bold tabular-nums text-[#14213d] sm:py-3 sm:text-sm dark:border-white/10 dark:bg-[#1a1a1a] dark:text-[#f5f5f5]"
              style={{ gridRow: slotIndex + 2, gridColumn: 1 }}
            >
              <time dateTime={start}>{start}</time>
              <span aria-hidden="true" className="text-[#4f5d75] dark:text-[#bdbdbd] sm:mx-1.5">
                -
              </span>
              <time dateTime={end}>{end}</time>
            </div>
            {rooms.map((room, roomIndex) => {
              const slotStart = toMinutes(start);
              const slotEnd = toMinutes(end);
              const workshop = todaysWorkshops.find((item) => (item.location ?? "Room TBA") === room && toMinutes(item.startTime) >= slotStart && toMinutes(item.startTime) < slotEnd);
              const occupiedByEarlierWorkshop = todaysWorkshops.some((item) => (item.location ?? "Room TBA") === room && toMinutes(item.startTime) < slotStart && toMinutes(item.endTime) > slotStart);

              if (!workshop && occupiedByEarlierWorkshop) return null;

              const rowSpan = workshop ? Math.max(1, Math.ceil((toMinutes(workshop.endTime) - slotStart) / 60)) : 1;

              return (
                <div
                  key={`${start}-${end}-${room}`}
                  role="cell"
                  style={{ gridRow: `${slotIndex + 2} / span ${rowSpan}`, gridColumn: roomIndex + 2 }}
                  className="min-h-20 border-b border-r border-[#14213d]/10 p-1 dark:border-white/10 sm:min-h-24 sm:p-2"
                >
                  {workshop ? <EventCard workshop={workshop} compact={isMobile} /> : <div aria-hidden="true" className="h-full min-h-16 rounded-xl sm:min-h-20" />}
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
