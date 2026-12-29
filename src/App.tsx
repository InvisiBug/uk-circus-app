import { BrowserRouter } from "react-router-dom";

import { workshopEvents } from "./data/workshopEvents";
import { EventCalendar, ScrollToTop } from "@/lib/components";
import type { CalendarEvent } from "@/lib/types";
import { ThemeContextProvider, WorkshopContextProvider } from "@/lib/context";
import { WorkshopBoard } from "@/lib/pages";

import AppConfig from "./lib/components/appConfig";

const calendarEvents: CalendarEvent[] = workshopEvents.map((event) => ({
  id: `${event.date}-${event.startTime}-${event.location}-${event.name}`,
  date: event.date,
  start: event.startTime,
  end: event.endTime,
  title: event.name,
  host: event.instructor,
  category: event.prop,
  description: event.description.trim() || undefined,
  location: event.location,
}));

function App() {
  return (
    <ThemeContextProvider>
      <AppConfig>
        <BrowserRouter>
          <ScrollToTop />

          <main className="min-h-screen bg-[#101010] text-[#f5f5f5]">
            <div className="mx-auto max-w-7xl">
              <WorkshopContextProvider>
                <WorkshopBoard events={calendarEvents} initialDate="2025-01-25" />
              </WorkshopContextProvider>
              {/* <EventCalendar events={calendarEvents} initialDate="2025-01-25" /> */}
            </div>
          </main>
        </BrowserRouter>
      </AppConfig>
    </ThemeContextProvider>
  );
}

export default App;
