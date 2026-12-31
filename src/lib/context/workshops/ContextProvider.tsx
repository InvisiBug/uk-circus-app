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
  const { event } = useAppContext();
  const eventId = event._id;
  const eventStart = event.dates.start;
  const eventFinish = event.dates.finish;

  const [eventDays, setEventDays] = useState<Date[]>();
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
  }, [eventId, eventStart, eventFinish]);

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

    return () => {
      isCurrent = false;
    };
  }, [eventId, eventStart, eventFinish, workshopsRefreshKey]);

  useEffect(() => {
    // Save event days
    setEventDays(generateEventDays(eventStart, eventFinish)); // They are actually dates at this point ( i think that comes form the mongo doc having actual dates in place)

    if (!eventDays) return;

    const cookieName = `${SELECTED_EVENT_DAY_COOKIE}-${eventId}`;
    const savedDay = getCookie(cookieName);

    if (savedDay) {
      setSelectedEventDay(new Date(JSON.parse(savedDay)));
    } else {
      setSelectedEventDay(eventDays[0]);
    }

    // Now process the workshop data
    // Extract only todays workshops
    setTodaysWorkshops(workshops.filter((workshop) => selectedEventDay && parseDate(workshop.date) && dateKey(parseDate(workshop.date)!) === dateKey(selectedEventDay)).sort((a, b) => a.startTime.localeCompare(b.startTime)));

    // Extract rooms
    setRooms(
      [...new Set(todaysWorkshops.map((workshop) => workshop.location ?? "Room TBA"))].sort((a, b) => {
        const aIsNumberedRoom = /^room\s+\d+/i.test(a);
        const bIsNumberedRoom = /^room\s+\d+/i.test(b);

        if (aIsNumberedRoom !== bIsNumberedRoom) return aIsNumberedRoom ? -1 : 1;
        return roomOrder.compare(a, b);
      }),
    );

    const firstMinute = todaysWorkshops.length ? Math.floor(Math.min(...todaysWorkshops.map((workshop) => toMinutes(workshop.startTime))) / 60) * 60 : 0;
    const lastMinute = todaysWorkshops.length ? Math.ceil(Math.max(...todaysWorkshops.map((workshop) => toMinutes(workshop.endTime))) / 60) * 60 : 0;
    console.log("🚀 ~ WorkshopContextProvider ~ lastMinute:", lastMinute);

    setTimeSlots(
      Array.from({ length: Math.max(0, (lastMinute - firstMinute) / 60) }, (_, index) => ({
        start: fromMinutes(firstMinute + index * 60),
        end: fromMinutes(firstMinute + (index + 1) * 60),
      })),
    );

    // setSelectedEventDay(defaultDate);

    // if (defaultDate) setCookie(cookieName, dateKey(defaultDate), { maxAge: 31536000, sameSite: "Lax" });
    // else if (savedDay) deleteCookie(cookieName);
  }, [workshops]);

  console.log("🚀 ~ WorkshopContextProvider ~ timeSlots:", timeSlots);

  return (
    <WorkshopContext.Provider value={{ selectedEventDay, setSelectedEventDay: saveSelectedEventDay, workshops, setWorkshops, isLoadingWorkshops, rooms, eventDays, timeSlots, todaysWorkshops, selectedWorkshop, setSelectedWorkshop, refreshWorkshops }}>
      {children}
      <WorkshopDetailsModal />
    </WorkshopContext.Provider>
  );
};

const roomOrder = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
