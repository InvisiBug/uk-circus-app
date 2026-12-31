import { createContext, useContext as useReactContext, type Dispatch, type SetStateAction } from "react";
import type { ApiWorkshop } from "@/lib/types";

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
  workshops: ApiWorkshop[];
  setWorkshops: Dispatch<SetStateAction<ApiWorkshop[]>>;
  isLoadingWorkshops: boolean;
  rooms: string[];
  dates: Date[];
  timeSlots: timeslot[];
  selectedDate: Date | null;
  dailyWorkshops: ApiWorkshop[];
  selectedWorkshop: ApiWorkshop | null;
  setSelectedWorkshop: Dispatch<SetStateAction<ApiWorkshop | null>>;
  refreshWorkshops: () => void;
}

type timeslot = {
  start: string;
  end: string;
};
