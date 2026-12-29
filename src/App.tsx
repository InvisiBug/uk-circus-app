import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AboutWorkPage, CategoryPage, ProjectPage, NotFoundPage, AboutCircusPage } from "@/lib/pages";
import { LightboxHost, PageShell, ScrollToTop } from "@/lib/components";
import { ContextProvider } from "@/lib/context";
import HomePage from "@/lib/pages/HomePage";
import AppConfig from "./lib/components/appConfig";

function App() {
  return (
    <ContextProvider>
      <AppConfig>
        <BrowserRouter>
          <LightboxHost>
            <ScrollToTop />

            <h1>hello World</h1>

            {/* <PageShell>
              <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </PageShell> */}
          </LightboxHost>
        </BrowserRouter>
      </AppConfig>
    </ContextProvider>
  );
}

export default App;
