import { useEffect, useState, type FC, type PropsWithChildren } from "react";
import { workshopsApi } from "@/lib/api";
import { dateKey, deleteCookie, getCookie, setCookie, fromMinutes, generateEventDays, parseDate, toMinutes, dateFromInput } from "@/lib/helpers";
import type { ApiWorkshop, Timeslot } from "@/lib/types";
import { useAppContext } from "@/lib/context";
import { WorkshopContext, type RefreshWorkshops } from "./useContext";

import WorkshopDetailsModal from "@/lib/components/calendar/workshopDetailsModal";

const SELECTED_EVENT_DAY_COOKIE = "uk-circus-selected-event-day";

/*
  Uses the event ID to grab the workshops and saves is it to state
  Also manages the selected day

*/
export const WorkshopContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const { event, eventDays } = useAppContext();
  const eventId = event._id;

  const [selectedEventDay, setSelectedEventDay] = useState<Date | null>(null);

  const [workshops, setWorkshops] = useState<ApiWorkshop[]>([]);
  const [todaysWorkshops, setTodaysWorkshops] = useState<ApiWorkshop[]>([]);
  const [selectedWorkshop, setSelectedWorkshop] = useState<ApiWorkshop | null>(null);
  const [rooms, setRooms] = useState<string[]>([]);
  const [timeSlots, setTimeSlots] = useState<Timeslot[]>([] as Timeslot[]);

  const [isLoadingWorkshops, setIsLoadingWorkshops] = useState(false);
  const [workshopsRefreshKey, setWorkshopsRefreshKey] = useState(0);
  const refreshWorkshops: RefreshWorkshops = () => setWorkshopsRefreshKey((current) => current + 1);

  const saveSelectedEventDay = (date: Date | null) => {
    setSelectedEventDay(date);
    if (!event._id) return;

    const cookieName = `${SELECTED_EVENT_DAY_COOKIE}-${event._id}`;
    if (date) setCookie(cookieName, JSON.stringify(date), { maxAge: 31536000, sameSite: "Lax" });
    else deleteCookie(cookieName);
  };

  // Reset workshops effect
  useEffect(() => {
    setWorkshops([]);
    setSelectedEventDay(null);
    setSelectedWorkshop(null);
  }, [eventId]);

  // Workshops and selected day
  useEffect(() => {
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
        if (!isCurrent) return;
        setWorkshops(results);
      })
      .catch(() => {
        if (isCurrent) setWorkshops([]);
      })
      .finally(() => {
        if (isCurrent) setIsLoadingWorkshops(false);
      });

    if (!eventDays || !eventId) return;

    const cookieName = `${SELECTED_EVENT_DAY_COOKIE}-${eventId}`;
    const savedDay = getCookie(cookieName);

    if (savedDay) setSelectedEventDay(new Date(JSON.parse(savedDay)));
    else setSelectedEventDay(eventDays[0] ?? null);

    return () => {
      isCurrent = false;
    };
  }, [eventId, workshopsRefreshKey, eventDays]);

  // process workshop data for the grid
  useEffect(() => {
    setTodaysWorkshops(
      workshops
        .filter((workshop) => {
          const workshopDate = parseDate(workshop.date);
          return selectedEventDay && workshopDate && dateKey(workshopDate) === dateKey(selectedEventDay);
        })
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    );

    // Extract rooms
    setRooms(
      [...new Set(workshops.map((workshop) => workshop.location ?? "Room TBA"))].sort((a, b) => {
        const aIsNumberedRoom = /^room\s+\d+/i.test(a);
        const bIsNumberedRoom = /^room\s+\d+/i.test(b);

        if (aIsNumberedRoom !== bIsNumberedRoom) return aIsNumberedRoom ? -1 : 1;
        return roomOrder.compare(a, b);
      }),
    );

    const firstMinute = workshops.length ? Math.floor(Math.min(...workshops.map((workshop) => toMinutes(workshop.startTime))) / 60) * 60 : 0;
    const lastMinute = workshops.length ? Math.ceil(Math.max(...workshops.map((workshop) => toMinutes(workshop.endTime))) / 60) * 60 : 0;

    setTimeSlots(
      Array.from({ length: Math.max(0, (lastMinute - firstMinute) / 60) }, (_, index) => ({
        start: fromMinutes(firstMinute + index * 60),
        end: fromMinutes(firstMinute + (index + 1) * 60),
      })),
    );
  }, [selectedEventDay, workshops]);

  return (
    <WorkshopContext.Provider value={{ selectedEventDay, setSelectedEventDay: saveSelectedEventDay, workshops, setWorkshops, isLoadingWorkshops, rooms, timeSlots, todaysWorkshops, selectedWorkshop, setSelectedWorkshop, refreshWorkshops }}>
      {children}
      <WorkshopDetailsModal />
    </WorkshopContext.Provider>
  );
};

const roomOrder = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
