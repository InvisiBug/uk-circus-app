import { useState, type FC, type PropsWithChildren } from "react";
// import { eventWorkshops } from "@/data/workshops";
import { eventWorkshops } from "@/data/slacklineCircusSchedule";
import type { Workshop } from "@/lib/types";
import { WorkshopContext } from "./useContext";

export const WorkshopContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [activeDate, setActiveDate] = useState("");

  const workshops: Workshop[] = eventWorkshops.map((event) => ({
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

  const initialDate = "2025-01-25";

  return <WorkshopContext.Provider value={{ activeDate, setActiveDate, workshops, initialDate }}>{children}</WorkshopContext.Provider>;
};
