import { useEffect, useRef, type FC } from "react";
import EventCard from "./workshopCard";
import { useWorkshopContext } from "@/lib/context";
import { useIsMobile } from "@/lib/hooks";
import type { ApiWorkshop } from "@/lib/types";

const toMinutes = (time: string) => {
  const clockTime = /^(\d{2}):(\d{2})$/.exec(time);
  if (clockTime) return Number(clockTime[1]) * 60 + Number(clockTime[2]);

  const date = new Date(time);
  if (Number.isNaN(date.getTime())) return 0;
  return date.getUTCHours() * 60 + date.getUTCMinutes();
};

const getCellWorkshops = (workshops: ApiWorkshop[], room: string, slotStart: number, slotEnd: number) => {
  const roomWorkshops = workshops.filter((workshop) => (workshop.location ?? "Room TBA") === room);
  const cellWorkshops = roomWorkshops.filter((workshop) => {
    const startTime = toMinutes(workshop.startTime);
    return startTime >= slotStart && startTime < slotEnd;
  });
  const includedIds = new Set(cellWorkshops.map((workshop) => workshop.id));

  let rowSpan = 1;
  while (cellWorkshops.length > 0) {
    const latestEnd = Math.max(...cellWorkshops.map((workshop) => toMinutes(workshop.endTime)));
    rowSpan = Math.max(1, Math.ceil((latestEnd - slotStart) / 60));
    const coveredUntil = slotStart + rowSpan * 60;
    const additionalWorkshops = roomWorkshops.filter((workshop) => {
      const startTime = toMinutes(workshop.startTime);
      return startTime >= slotStart && startTime < coveredUntil && !includedIds.has(workshop.id);
    });
    if (additionalWorkshops.length === 0) break;
    for (const workshop of additionalWorkshops) {
      includedIds.add(workshop.id);
      cellWorkshops.push(workshop);
    }
  }

  return { workshops: cellWorkshops, rowSpan };
};

const WorkshopGrid: FC = () => {
  const { todaysWorkshops, rooms, timeSlots } = useWorkshopContext();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const isMobile = useIsMobile();

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handScrollToPageAtBoundary = (wheelEvent: WheelEvent) => {
      if (wheelEvent.deltaY === 0) return;

      const isAtTop = scrollContainer.scrollTop <= 0;
      const isAtBottom = scrollContainer.scrollTop + scrollContainer.clientHeight >= scrollContainer.scrollHeight - 1;
      const shouldScrollPage = (wheelEvent.deltaY < 0 && isAtTop) || (wheelEvent.deltaY > 0 && isAtBottom);
      if (!shouldScrollPage) return;

      const pageScroller = document.scrollingElement;
      if (!pageScroller) return;

      const maxPageScroll = pageScroller.scrollHeight - pageScroller.clientHeight;
      const nextPageScroll = Math.min(maxPageScroll, Math.max(0, pageScroller.scrollTop + wheelEvent.deltaY));
      if (nextPageScroll === pageScroller.scrollTop) return;

      wheelEvent.preventDefault();
      pageScroller.scrollTop = nextPageScroll;
    };

    scrollContainer.addEventListener("wheel", handScrollToPageAtBoundary, { passive: false });
    return () => scrollContainer.removeEventListener("wheel", handScrollToPageAtBoundary);
  }, []);

  if (todaysWorkshops.length === 0) {
    return <p className="rounded-2xl border border-dashed border-line bg-surface px-6 py-12 text-center text-body dark:border-line dark:bg-surface dark:text-body">No workshops are scheduled for this day yet.</p>;
  }

  const roomColumnWidths = new Map(
    rooms.map((room) => {
      const maxCards = Math.max(
        1,
        ...timeSlots.map(({ start, end }) => getCellWorkshops(todaysWorkshops, room, toMinutes(start), toMinutes(end)).workshops.length),
      );
      return [room, maxCards > 1 ? `${maxCards * 11}rem` : undefined];
    }),
  );

  return (
    <div ref={scrollContainerRef} className="-mx-4 max-h-[75vh] overflow-auto overscroll-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:max-h-[90vh] lg:-mx-10">
      <table aria-label="Workshop timetable" className="table-fixed w-max min-w-140 border-separate border-spacing-0 sm:min-w-208 sm:w-full">
        <colgroup>
          <col className="w-10 min-w-10 max-w-10 sm:w-12 sm:min-w-12 sm:max-w-12" />
          {rooms.map((room) => (
            <col key={room} className="w-26 sm:w-44" style={{ width: roomColumnWidths.get(room) }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th
              scope="col"
              className="sticky left-0 top-0 z-30 w-10 min-w-10 max-w-10 border-b border-r border-ink/10 bg-surface-hover px-0 py-0.5 text-center text-[0.65rem] font-extrabold uppercase text-ink sm:w-12 sm:min-w-12 sm:max-w-12 sm:py-1 dark:border-inverse/10 dark:bg-surface-hover dark:text-ink"
            >
              Time
            </th>
            {rooms.map((room) => (
              <th
                key={room}
                scope="col"
                className="sticky top-0 z-20 border-b border-r border-ink/10 bg-surface-hover px-2 py-0.5 text-center text-sm font-extrabold leading-tight tracking-wide text-ink sm:px-3 sm:py-1 dark:border-inverse/10 dark:bg-surface-hover dark:text-ink"
              >
                {room}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map(({ start, end }) => (
            <tr key={`${start}-${end}`}>
              <th
                scope="row"
                className="sticky left-0 z-10 w-10 min-w-10 max-w-10 border-b border-r border-ink/10 bg-surface px-0 py-2 text-center text-[0.65rem] font-bold tabular-nums text-ink sm:w-12 sm:min-w-12 sm:max-w-12 sm:py-3 dark:border-inverse/10 dark:bg-surface dark:text-ink"
              >
                <time dateTime={start}>{start}</time>
                <span aria-hidden="true" className="block text-body dark:text-body">
                  -
                </span>
                <time dateTime={end}>{end}</time>
              </th>

              {rooms.map((room) => {
                const slotStart = toMinutes(start);
                const slotEnd = toMinutes(end);
                const cell = getCellWorkshops(todaysWorkshops, room, slotStart, slotEnd);
                const occupiedByEarlierWorkshop = todaysWorkshops.some((item) => (item.location ?? "Room TBA") === room && toMinutes(item.startTime) < slotStart && toMinutes(item.endTime) > slotStart);

                if (cell.workshops.length === 0 && occupiedByEarlierWorkshop) return null;

                return (
                  <td key={`${start}-${end}-${room}`} rowSpan={cell.rowSpan} className="h-20 min-w-26 border-b border-r border-ink/10 p-1 dark:border-inverse/10 sm:h-24 sm:min-w-44 sm:p-2">
                    {cell.workshops.length > 0 ? (
                      <div className="grid h-full min-h-16 gap-1 sm:min-h-20" style={{ gridTemplateColumns: `repeat(${cell.workshops.length}, minmax(0, 1fr))` }}>
                        {cell.workshops.map((workshop) => <EventCard key={workshop.id} workshop={workshop} compact={isMobile} />)}
                      </div>
                    ) : (
                      <div aria-hidden="true" className="h-full min-h-16 rounded-xl sm:min-h-20" />
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WorkshopGrid;
