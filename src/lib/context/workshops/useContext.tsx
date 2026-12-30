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
  allWorkshops: Workshop[];
  initialDate: string;
  rooms: string[];
  dates: string[];
  timeSlots: timeslot[];
  selectedDate: string;
  dailyWorkshops: Workshop[];
  selectedWorkshop: Workshop | null;
  setSelectedWorkshop: Dispatch<SetStateAction<Workshop | null>>;
}

type timeslot = {
  start: string;
  end: string;
};
