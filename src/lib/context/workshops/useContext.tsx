import { createContext, useContext as useReactContext, type Dispatch, type SetStateAction } from "react";
import { type Workshop } from "@/lib/types";

export const WorkshopContext = createContext<WorkshopContextValue | null>(null);

export const useWorkshopContext = () => {
  const contextValue = useReactContext(WorkshopContext);

  if (!contextValue) {
    throw new Error("useContext must be used within a ContextProvider");
  }

  return contextValue;
};

interface WorkshopContextValue {
  activeDate: string;
  setActiveDate: Dispatch<SetStateAction<string>>;
  workshops: Workshop[];
  initialDate: string;
}
