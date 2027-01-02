import { type PropsWithChildren } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppMenu, NavigationBar, ScrollToTop, ThemePersister } from "@/lib/components";
import { AppContextProvider, WorkshopContextProvider, useAppContext } from "@/lib/context";
import { EventPage, AdminPage, AdminMessagesPage, AdminUsersPage, AdminWorkshopsPage, AddWorkshopPage, HomePage, InfoPage, LoginPage, NotFoundPage, StoresPage, WorkshopBoard, LandingPage, SelectEventPage, FavouritesPage } from "@/lib/pages";

const EventSelectionRouteGuard = ({ children }: PropsWithChildren) => {
  // const { event, events, isLoadingEvents } = useAppContext();
  // console.log("🚀 ~ EventSelectionRouteGuard ~ event:", event);
  // const location = useLocation();

  // const isRootPage = location.pathname === "/";
  // const isLoginPage = location.pathname === "/login";
  // const isAddEventPage = location.pathname === "/admin/events";
  // const isAddWorkshopPage = location.pathname.startsWith("/add-workshop/");
  // const isEventIndependentPage = isRootPage || isLoginPage || isAddEventPage || isAddWorkshopPage;

  // if (!isLoginPage && !isAddWorkshopPage && isLoadingEvents) return null;
  // if (!isLoginPage && !isAddWorkshopPage && !isAddEventPage && events.length === 0) return <Navigate to="/admin/events" replace />;
  // if (!isEventIndependentPage && !(event._id ?? event.id)) return <Navigate to="/" replace />;

  return children;
};

function App() {
  return (
    <AppContextProvider>
      <ThemePersister>
        <BrowserRouter>
          <ScrollToTop />

          <main className="min-h-dvh bg-linear-to-br from-page-start via-page-middle to-page-end font-['Plus_Jakarta_Sans','Avenir_Next',ui-sans-serif,system-ui,sans-serif] text-ink dark:from-page-start dark:via-page-middle dark:to-page-end dark:text-ink">
            <NavigationBar />
            <div className="mx-auto w-full">
              <div className="flex justify-start px-4 pt-4 sm:px-8 lg:px-12">
                <AppMenu />
              </div>
              <div className="pb-24 md:pb-0">
                <EventSelectionRouteGuard>
                  <WorkshopContextProvider>
                    <Routes>
                      <Route path="/" element={<LandingPage />} />
                      <Route path="/home" element={<HomePage />} />
                      <Route path="/info" element={<InfoPage />} />
                      <Route path="/workshops" element={<WorkshopBoard />} />
                      <Route path="/favourites" element={<FavouritesPage />} />
                      <Route path="/stores" element={<StoresPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/select-event" element={<SelectEventPage />} />
                      <Route path="/add-workshop/:eventId" element={<AddWorkshopPage />} />

                      <Route path="/admin" element={<AdminPage />} />
                      <Route path="/admin/events" element={<EventPage />} />
                      <Route path="/admin/workshops" element={<AdminWorkshopsPage />} />
                      <Route path="/admin/users" element={<AdminUsersPage />} />
                      <Route path="/admin/messages" element={<AdminMessagesPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </WorkshopContextProvider>
                </EventSelectionRouteGuard>
              </div>
            </div>
          </main>
        </BrowserRouter>
      </ThemePersister>
    </AppContextProvider>
  );
}

export default App;
