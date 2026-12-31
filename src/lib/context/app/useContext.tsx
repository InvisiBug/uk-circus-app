import { createContext, useContext as useReactContext, type Dispatch, type SetStateAction } from "react";
import type { Event, Theme } from "@/lib/types";

export const USERNAME_COOKIE_NAME = "uk-circus-username";

export const AppContext = createContext<AppContextValue | null>(null);

export const useAppContext = () => {
  const contextValue = useReactContext(AppContext);

  if (!contextValue) {
    throw new Error("useContext must be used within a ContextProvider");
  }

  return contextValue;
};

interface AppContextValue {
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
  username: string | null;
  setUsername: Dispatch<SetStateAction<string | null>>;
  isLoggedIn: boolean;
  setIsLoggedIn: Dispatch<SetStateAction<boolean>>;
  isAdmin: boolean;
  setIsAdmin: Dispatch<SetStateAction<boolean>>;
  event: Event;
  setEvent: (eventId: string) => void;
  events: Event[];
  eventDays: Date[] | undefined;
  setEvents: Dispatch<SetStateAction<Event[]>>;
  isLoadingEvents: boolean;
}
