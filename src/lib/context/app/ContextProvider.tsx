import { useEffect, useState, type FC, type PropsWithChildren } from "react";
import { deleteCookie, getCookie, getInitialTheme, setCookie, generateEventDays } from "@/lib/helpers";
import type { Event, Theme, User } from "@/lib/types";
import { eventsApi, usersApi } from "@/lib/api";
import { AppContext, USERNAME_COOKIE_NAME } from "./useContext";

const SELECTED_EVENT_COOKIE = "uk-circus-selected-event";

export const AppContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const [user, setUser] = useState<User | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [event, setSelectedEvent] = useState<Event>(() => ({ name: "", description: "", dates: { start: null, finish: null }, vendors: [] }));
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);
  const [eventDays, setEventDays] = useState<Date[]>();

  useEffect(() => {
    let isMounted = true;

    eventsApi
      .getEvents()
      .then((results) => {
        if (!isMounted) return;

        const loadedEvents = results.map(parseEvent);
        setEvents(loadedEvents);

        const savedEventId = getCookie(SELECTED_EVENT_COOKIE);
        const savedEvent = loadedEvents.find((option) => option._id === savedEventId);
        if (savedEventId && !savedEvent) deleteCookie(SELECTED_EVENT_COOKIE);
        setSelectedEvent((current) => savedEvent ?? loadedEvents.find((option) => option._id && option._id === current._id) ?? loadedEvents.find((option) => option.name === current.name) ?? current);
      })
      .catch(() => {
        // Keep the empty selection when the API is unavailable.
      })
      .finally(() => {
        if (isMounted) setIsLoadingEvents(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const savedUsername = getCookie(USERNAME_COOKIE_NAME);
    if (!savedUsername) return;

    usersApi
      .getUserByUsername(savedUsername)
      .then((user) => {
        if (!isMounted) return;
        setUser(user);
        setUsername(user.username);
        setIsAdmin(user.isAdmin);
        setIsLoggedIn(true);
      })
      .catch(() => {
        if (isMounted) deleteCookie(USERNAME_COOKIE_NAME);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setEventDays(generateEventDays(event.dates.start, event.dates.finish));
  }, [event.dates.finish, event.dates.start]);

  useEffect(() => {
    if (!event._id) return;
    const latestEvent = events.find((option) => option._id === event._id);
    if (latestEvent) {
      if (latestEvent !== event) setSelectedEvent(latestEvent);
      return;
    }

    setSelectedEvent({ name: "", description: "", dates: { start: null, finish: null }, vendors: [] });
    deleteCookie(SELECTED_EVENT_COOKIE);
  }, [event, events]);

  const setEvent = (eventId: string) => {
    const selectedEvent = events.find((option) => (option._id ?? option.id) === eventId);

    if (selectedEvent) {
      setSelectedEvent(selectedEvent);
      if (selectedEvent._id) {
        setCookie(SELECTED_EVENT_COOKIE, selectedEvent._id, { maxAge: 31536000, sameSite: "Lax" });
      }
    }
  };

  const setWorkshopFavourite = async (eventId: string, workshopId: string, isFavourite: boolean) => {
    if (!user) throw new Error("Log in to save favourite workshops.");

    const updatedUser = await usersApi.setWorkshopFavourite(user.username, eventId, workshopId, isFavourite);
    setUser((current) => (current?._id === updatedUser._id ? updatedUser : current));
  };

  return <AppContext.Provider value={{ theme, setTheme, user, setUser, setWorkshopFavourite, username, setUsername, isLoggedIn, setIsLoggedIn, isAdmin, setIsAdmin, event, setEvent, events, setEvents, isLoadingEvents, eventDays }}>{children}</AppContext.Provider>;
};

function parseEvent(event: Event): Event {
  const parseDate = (value: Date | string | null | undefined) => {
    if (!value) return null;

    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  return {
    ...event,
    _id: event._id ?? event.id,
    dates: {
      start: parseDate(event.dates?.start),
      finish: parseDate(event.dates?.finish),
    },
  };
}
