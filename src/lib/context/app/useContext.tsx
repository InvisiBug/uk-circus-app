import { createContext, useContext as useReactContext, type Dispatch, type SetStateAction } from "react";
import type { Theme } from "@/lib/types";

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
  event: string;
  setEvent: Dispatch<SetStateAction<string>>;
}
