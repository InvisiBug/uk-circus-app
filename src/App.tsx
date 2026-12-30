import { BrowserRouter } from "react-router-dom";
import { AppMenu, ScrollToTop, ThemePersister } from "@/lib/components";
import { AppContextProvider, WorkshopContextProvider } from "@/lib/context";
import { WorkshopBoard } from "@/lib/pages";

function App() {
  return (
    <AppContextProvider>
      <ThemePersister>
        <BrowserRouter>
          <ScrollToTop />

          <main className="min-h-screen bg-linear-to-br from-orange-50 via-slate-50 to-teal-50 font-['Plus_Jakarta_Sans','Avenir_Next',ui-sans-serif,system-ui,sans-serif] text-[#14213d] dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-900 dark:text-[#f5f5f5]">
            <div className="mx-auto w-full">
              <div className="flex justify-end px-4 pt-4 sm:px-8 lg:px-12">
                <AppMenu />
              </div>
              <WorkshopContextProvider>
                <WorkshopBoard />
              </WorkshopContextProvider>
            </div>
          </main>
        </BrowserRouter>
      </ThemePersister>
    </AppContextProvider>
  );
}

export default App;
