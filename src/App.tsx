import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppMenu, NavigationBar, ScrollToTop, ThemePersister } from "@/lib/components";
import { AppContextProvider, WorkshopContextProvider } from "@/lib/context";
import { EventPage, AdminPage, AdminMessagesPage, AdminUsersPage, AdminWorkshopsPage, HomePage, InfoPage, LoginPage, NotFoundPage, StoresPage, WorkshopBoard, LandingPage } from "@/lib/pages";

function App() {
  return (
    <AppContextProvider>
      <ThemePersister>
        <BrowserRouter>
          <ScrollToTop />

          <main className="min-h-dvh bg-linear-to-br from-orange-50 via-slate-50 to-teal-50 font-['Plus_Jakarta_Sans','Avenir_Next',ui-sans-serif,system-ui,sans-serif] text-[#14213d] dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-900 dark:text-[#f5f5f5]">
            <NavigationBar />
            <div className="mx-auto w-full">
              <div className="flex justify-start px-4 pt-4 sm:px-8 lg:px-12">
                <AppMenu />
              </div>
              <div className="pb-24 md:pb-0">
                <WorkshopContextProvider>
                  <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/info" element={<InfoPage />} />
                    <Route path="/workshops" element={<WorkshopBoard />} />
                    <Route path="/stores" element={<StoresPage />} />
                    <Route path="/login" element={<LoginPage />} />

                    <Route path="/admin" element={<AdminPage />} />
                    <Route path="/admin/events" element={<EventPage />} />
                    <Route path="/admin/workshops" element={<AdminWorkshopsPage />} />
                    <Route path="/admin/users" element={<AdminUsersPage />} />
                    <Route path="/admin/messages" element={<AdminMessagesPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </WorkshopContextProvider>
              </div>
            </div>
          </main>
        </BrowserRouter>
      </ThemePersister>
    </AppContextProvider>
  );
}

export default App;
