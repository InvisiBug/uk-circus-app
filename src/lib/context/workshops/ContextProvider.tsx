import { useState, type FC, type PropsWithChildren } from "react";
import type { Workshop } from "@/lib/types";
import { WorkshopContext } from "./useContext";

// import { eventWorkshops } from "@/data/workshops";
import { eventWorkshops } from "@/data/bjc";
// import { eventWorkshops } from "@/data/slackfest";

const roomOrder = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

export const WorkshopContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [activeDate, setActiveDate] = useState("");

  const allWorkshops: Workshop[] = eventWorkshops.map((event) => ({
    id: `${event.date}-${event.startTime}-${event.location}-${event.name}`,
    date: event.date,
    start: event.startTime,
    end: event.endTime,
    title: event.name,
    host: event.instructor,
    category: event.prop,
    description: event.description.trim() || undefined,
    location: event.location,
  }));

  const dates = [...new Set(allWorkshops.map((workshop) => workshop.date))].sort();
  const selectedDate = dates.includes(activeDate) ? activeDate : (dates[0] ?? "");

  const dailyWorkshops = allWorkshops.filter((workshop) => workshop.date === selectedDate).sort((a, b) => a.start.localeCompare(b.start));

  const rooms = [...new Set(dailyWorkshops.map((workshop) => workshop.location ?? "Room TBA"))].sort((a, b) => {
    const aIsNumberedRoom = /^room\s+\d+/i.test(a);
    const bIsNumberedRoom = /^room\s+\d+/i.test(b);

    if (aIsNumberedRoom !== bIsNumberedRoom) return aIsNumberedRoom ? -1 : 1;
    return roomOrder.compare(a, b);
  });

  const timeSlots = [...new Map(dailyWorkshops.map((workshop) => [`${workshop.start}-${workshop.end}`, { start: workshop.start, end: workshop.end }])).values()].sort((a, b) => a.start.localeCompare(b.start));

  const initialDate = "2025-01-25";

  return <WorkshopContext.Provider value={{ activeDate, setActiveDate, allWorkshops, initialDate, rooms, dates, timeSlots, selectedDate, dailyWorkshops }}>{children}</WorkshopContext.Provider>;
};
