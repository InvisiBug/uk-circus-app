import { useEffect, useState, type FC, type PropsWithChildren } from "react";
import { workshopsApi } from "@/lib/api";
import type { ApiWorkshop } from "@/lib/types";
import { useAppContext } from "../app/useContext";
import { WorkshopContext } from "./useContext";
import WorkshopDetailsModal from "@/lib/components/calendar/workshopDetailsModal";
import { dateKey } from "@/lib/helpers";

export const WorkshopContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [activeDate, setActiveDate] = useState<Date | null>(null);
  const [selectedWorkshop, setSelectedWorkshop] = useState<ApiWorkshop | null>(null);
  const { event } = useAppContext();
  const [workshops, setWorkshops] = useState<ApiWorkshop[]>([]);
  const [isLoadingWorkshops, setIsLoadingWorkshops] = useState(false);
  const [workshopsRefreshKey, setWorkshopsRefreshKey] = useState(0);
  const refreshWorkshops = () => setWorkshopsRefreshKey((current) => current + 1);

  useEffect(() => {
    const eventId = event._id;
    let isCurrent = true;

    if (!eventId) {
      setWorkshops([]);
      setIsLoadingWorkshops(false);
      return;
    }

    setIsLoadingWorkshops(true);

    workshopsApi
      .getWorkshops(eventId)
      .then((results) => {
        if (isCurrent) setWorkshops(results);
      })
      .catch(() => {
        if (isCurrent) setWorkshops([]);
      })
      .finally(() => {
        if (isCurrent) setIsLoadingWorkshops(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [event._id, workshopsRefreshKey]);

  useEffect(() => {
    setWorkshops([]);
    setActiveDate(null);
    setSelectedWorkshop(null);
  }, [event._id]);

  const dates = [...new Map(workshops.map((workshop) => parseDate(workshop.date)).filter((date): date is Date => date !== null).map((date) => [dateKey(date), date])).values()].sort((a, b) => a.getTime() - b.getTime());
  const selectedDate = activeDate && dates.some((date) => dateKey(date) === dateKey(activeDate)) ? activeDate : (dates[0] ?? null);

  const dailyWorkshops = workshops.filter((workshop) => selectedDate && parseDate(workshop.date) && dateKey(parseDate(workshop.date)!) === dateKey(selectedDate)).sort((a, b) => a.startTime.localeCompare(b.startTime));

  const rooms = [...new Set(dailyWorkshops.map((workshop) => workshop.location ?? "Room TBA"))].sort((a, b) => {
    const aIsNumberedRoom = /^room\s+\d+/i.test(a);
    const bIsNumberedRoom = /^room\s+\d+/i.test(b);

    if (aIsNumberedRoom !== bIsNumberedRoom) return aIsNumberedRoom ? -1 : 1;
    return roomOrder.compare(a, b);
  });

  const firstMinute = dailyWorkshops.length ? Math.floor(Math.min(...dailyWorkshops.map((workshop) => toMinutes(workshop.startTime))) / 60) * 60 : 0;
  const lastMinute = dailyWorkshops.length ? Math.ceil(Math.max(...dailyWorkshops.map((workshop) => toMinutes(workshop.endTime))) / 60) * 60 : 0;
  const timeSlots = Array.from({ length: Math.max(0, (lastMinute - firstMinute) / 60) }, (_, index) => ({
    start: fromMinutes(firstMinute + index * 60),
    end: fromMinutes(firstMinute + (index + 1) * 60),
  }));

  return (
    <WorkshopContext.Provider value={{ activeDate, setActiveDate, workshops, setWorkshops, isLoadingWorkshops, rooms, dates, timeSlots, selectedDate, dailyWorkshops, selectedWorkshop, setSelectedWorkshop, refreshWorkshops }}>
      {children}
      <WorkshopDetailsModal />
    </WorkshopContext.Provider>
  );
};

const roomOrder = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

const toMinutes = (time: string) => {
  const date = new Date(time);
  return date.getUTCHours() * 60 + date.getUTCMinutes();
};

const fromMinutes = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

function parseDate(value: string): Date | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
