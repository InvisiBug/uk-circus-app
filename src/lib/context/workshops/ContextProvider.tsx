import { useState, type FC, type PropsWithChildren } from "react";
import { getInitialTheme } from "@/lib/helpers";
import type { Theme } from "@/lib/types";
import { WorkshopContext } from "./useContext";

export const WorkshopContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [activeDate, setActiveDate] = useState("");

  return <WorkshopContext.Provider value={{ activeDate, setActiveDate }}>{children}</WorkshopContext.Provider>;
};
