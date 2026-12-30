import { useState, type FC, type PropsWithChildren } from "react";
import { getInitialTheme } from "@/lib/helpers";
import type { Event, Theme } from "@/lib/types";
import { AppContext } from "./useContext";
import { eventOptions } from "@/data/events";

export const AppContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [event, setSelectedEvent] = useState<Event>(() => eventOptions.find((option) => option.name === "BJC 2026") ?? eventOptions[0]);

  const events = eventOptions;

  const setEvent = (eventName: string) => {
    const selectedEvent = events.find((option) => option.name === eventName);
    if (selectedEvent) setSelectedEvent(selectedEvent);
  };

  return <AppContext.Provider value={{ theme, setTheme, event, setEvent, events }}>{children}</AppContext.Provider>;
};
