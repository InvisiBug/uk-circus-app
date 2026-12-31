import { createContext, useContext as useReactContext, type Dispatch, type SetStateAction } from "react";
import type { ApiWorkshop, Timeslot } from "@/lib/types";

export type RefreshWorkshops = () => void;

export const WorkshopContext = createContext<WorkshopContextValue | null>(null);

export const useWorkshopContext = () => {
  const contextValue = useReactContext(WorkshopContext);

  if (!contextValue) {
    throw new Error("useContext must be used within a ContextProvider");
  }

  return contextValue;
};

interface WorkshopContextValue {
  selectedEventDay: Date | null;
  setSelectedEventDay: (date: Date | null) => void;
  workshops: ApiWorkshop[];
  setWorkshops: Dispatch<SetStateAction<ApiWorkshop[]>>;
  isLoadingWorkshops: boolean;
  rooms: string[];
  eventDays: Date[] | undefined;
  todaysWorkshops: ApiWorkshop[];
  timeSlots: Timeslot[];
  selectedWorkshop: ApiWorkshop | null;
  setSelectedWorkshop: Dispatch<SetStateAction<ApiWorkshop | null>>;
  refreshWorkshops: RefreshWorkshops;
}
