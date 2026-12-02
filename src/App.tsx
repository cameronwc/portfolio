import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { ScrollManager } from "./components/ScrollManager";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

const CaseStudyAIRemediation = lazy(() =>
  import("./pages/CaseStudyAIRemediation").then((m) => ({
    default: m.CaseStudyAIRemediation,
  }))
);

const Resume = lazy(() =>
  import("./pages/Resume").then((m) => ({ default: m.Resume }))
);

function App() {
  const location = useLocation();

  return (
    <div className="relative overflow-x-clip">
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollManager />
      <Navigation />
      <main id="main" tabIndex={-1} className="min-h-screen outline-none print:min-h-0">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route
              path="/work/ai-remediation"
              element={
                <Suspense fallback={null}>
                  <CaseStudyAIRemediation />
                </Suspense>
              }
            />
            <Route
              path="/resume"
              element={
                <Suspense fallback={null}>
                  <Resume />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
