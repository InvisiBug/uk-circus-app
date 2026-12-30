import { useState, type FC, type PropsWithChildren } from "react";
import { getInitialTheme } from "@/lib/helpers";
import type { Theme } from "@/lib/types";
import { AppContext } from "./useContext";

export const AppContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [event, setEvent] = useState("Slackfest");

  return <AppContext.Provider value={{ theme, setTheme, event, setEvent }}>{children}</AppContext.Provider>;
};
