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

          <main className="page-shell theme-text min-h-screen">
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
