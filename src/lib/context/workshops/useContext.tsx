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
  activeDate: Date | null;
  setActiveDate: Dispatch<SetStateAction<Date | null>>;
  allWorkshops: Workshop[];
  initialDate: Date;
  rooms: string[];
  dates: Date[];
  timeSlots: timeslot[];
  selectedDate: Date | null;
  dailyWorkshops: Workshop[];
  selectedWorkshop: Workshop | null;
  setSelectedWorkshop: Dispatch<SetStateAction<Workshop | null>>;
}

type timeslot = {
  start: string;
  end: string;
};
