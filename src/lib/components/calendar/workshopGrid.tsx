import { useEffect, useRef, type FC } from "react";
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
    return <p className="rounded-2xl border border-dashed border-[#d8deeb] bg-white px-6 py-12 text-center text-[#4f5d75] dark:border-[#353535] dark:bg-[#1a1a1a] dark:text-[#bdbdbd]">No workshops are scheduled for this day yet.</p>;
  }

  return (
    <div ref={scrollContainerRef} className="-mx-4 max-h-[75vh] overflow-auto overscroll-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:max-h-[90vh] lg:-mx-10">
      <table aria-label="Workshop timetable" className="table-fixed w-max min-w-140 border-separate border-spacing-0 sm:min-w-208 sm:w-full">
        <colgroup>
          <col className="w-10 min-w-10 max-w-10 sm:w-12 sm:min-w-12 sm:max-w-12" />
          {rooms.map((room) => (
            <col key={room} className="w-26 sm:w-44" />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th
              scope="col"
              className="sticky left-0 top-0 z-30 w-10 min-w-10 max-w-10 border-b border-r border-[#14213d]/10 bg-[#eef2ff] px-0 py-0.5 text-center text-[0.65rem] font-extrabold uppercase text-[#14213d] sm:w-12 sm:min-w-12 sm:max-w-12 sm:py-1 dark:border-white/10 dark:bg-[#242424] dark:text-[#f5f5f5]"
            >
              Time
            </th>
            {rooms.map((room) => (
              <th
                key={room}
                scope="col"
                className="sticky top-0 z-20 border-b border-r border-[#14213d]/10 bg-[#eef2ff] px-2 py-0.5 text-center text-sm font-extrabold leading-tight tracking-wide text-[#14213d] sm:px-3 sm:py-1 dark:border-white/10 dark:bg-[#242424] dark:text-[#f5f5f5]"
              >
                {room}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map(({ start, end }, slotIndex) => (
            <tr key={`${start}-${end}`}>
              <th
                scope="row"
                className="sticky left-0 z-10 w-10 min-w-10 max-w-10 border-b border-r border-[#14213d]/10 bg-white px-0 py-2 text-center text-[0.65rem] font-bold tabular-nums text-[#14213d] sm:w-12 sm:min-w-12 sm:max-w-12 sm:py-3 dark:border-white/10 dark:bg-[#1a1a1a] dark:text-[#f5f5f5]"
              >
                <time dateTime={start}>{start}</time>
                <span aria-hidden="true" className="block text-[#4f5d75] dark:text-[#bdbdbd]">
                  -
                </span>
                <time dateTime={end}>{end}</time>
              </th>

              {rooms.map((room) => {
                const slotStart = toMinutes(start);
                const slotEnd = toMinutes(end);
                const workshop = todaysWorkshops.find((item) => (item.location ?? "Room TBA") === room && toMinutes(item.startTime) >= slotStart && toMinutes(item.startTime) < slotEnd);
                const occupiedByEarlierWorkshop = todaysWorkshops.some((item) => (item.location ?? "Room TBA") === room && toMinutes(item.startTime) < slotStart && toMinutes(item.endTime) > slotStart);

                if (!workshop && occupiedByEarlierWorkshop) return null;

                const rowSpan = workshop ? Math.max(1, Math.ceil((toMinutes(workshop.endTime) - slotStart) / 60)) : 1;

                return (
                  <td key={`${start}-${end}-${room}`} rowSpan={rowSpan} className="h-20 min-w-26 border-b border-r border-[#14213d]/10 p-1 dark:border-white/10 sm:h-24 sm:min-w-44 sm:p-2">
                    {workshop ? <EventCard workshop={workshop} compact={isMobile} /> : <div aria-hidden="true" className="h-full min-h-16 rounded-xl sm:min-h-20" />}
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
