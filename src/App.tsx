import { BrowserRouter } from "react-router-dom";
import { ScrollToTop } from "@/lib/components";
import { ThemeContextProvider, WorkshopContextProvider } from "@/lib/context";
import { WorkshopBoard } from "@/lib/pages";

import AppConfig from "./lib/components/appConfig";

function App() {
  return (
    <ThemeContextProvider>
      <AppConfig>
        <BrowserRouter>
          <ScrollToTop />

          <main className="min-h-screen bg-[#101010] text-[#f5f5f5]">
            <div className="mx-auto max-w-7xl">
              <WorkshopContextProvider>
                <WorkshopBoard />
              </WorkshopContextProvider>
            </div>
          </main>
        </BrowserRouter>
      </AppConfig>
    </ThemeContextProvider>
  );
}

export default App;
