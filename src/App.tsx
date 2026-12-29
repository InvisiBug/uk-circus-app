import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ScrollToTop } from "@/lib/components";
import { ContextProvider } from "@/lib/context";

import AppConfig from "./lib/components/appConfig";

function App() {
  return (
    <ContextProvider>
      <AppConfig>
        <BrowserRouter>
          <ScrollToTop />

          <h1>hello World</h1>

          {/* <PageShell>
              <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </PageShell> */}
        </BrowserRouter>
      </AppConfig>
    </ContextProvider>
  );
}

export default App;
