import { useState, type FC, type PropsWithChildren } from "react";
import type { EventWorkshop, Workshop } from "@/lib/types";
import { useAppContext } from "../app/useContext";
import { WorkshopContext } from "./useContext";
import WorkshopDetailsModal from "@/lib/components/calendar/workshopDetailsModal";
import { eventWorkshops as bjcWorkshops } from "@/data/bjc";
import { eventWorkshops as slackfestWorkshops } from "@/data/slackfest";
import { eventWorkshops as sampleWorkshops } from "@/data/workshops";

export const WorkshopContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [activeDate, setActiveDate] = useState("");
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const { event } = useAppContext();

  const workshopsByEventName: Record<string, EventWorkshop[]> = {
    "BJC 2026": bjcWorkshops,
    Slackfest: slackfestWorkshops,
    "Workshop Demo": sampleWorkshops,
  };
  const workshops = workshopsByEventName[event.name] ?? [];

  const allWorkshops: Workshop[] = workshops.map((workshop) => ({
    id: `${workshop.date}-${workshop.startTime}-${workshop.location}-${workshop.name}`,
    date: workshop.date,
    start: workshop.startTime,
    end: workshop.endTime,
    title: workshop.name,
    host: workshop.instructor,
    category: workshop.prop,
    description: workshop.description.trim() || undefined,
    location: workshop.location,
    cancelled: workshop.cancelled,
    cancelledNotes: workshop.cancelledNotes,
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

  const firstMinute = dailyWorkshops.length ? Math.floor(Math.min(...dailyWorkshops.map((workshop) => toMinutes(workshop.start))) / 60) * 60 : 0;
  const lastMinute = dailyWorkshops.length ? Math.ceil(Math.max(...dailyWorkshops.map((workshop) => toMinutes(workshop.end))) / 60) * 60 : 0;
  const timeSlots = Array.from({ length: Math.max(0, (lastMinute - firstMinute) / 60) }, (_, index) => ({
    start: fromMinutes(firstMinute + index * 60),
    end: fromMinutes(firstMinute + (index + 1) * 60),
  }));

  const initialDate = "2025-01-25";

  return (
    <WorkshopContext.Provider value={{ activeDate, setActiveDate, allWorkshops, initialDate, rooms, dates, timeSlots, selectedDate, dailyWorkshops, selectedWorkshop, setSelectedWorkshop }}>
      {children}
      <WorkshopDetailsModal />
    </WorkshopContext.Provider>
  );
};

const roomOrder = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const fromMinutes = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
