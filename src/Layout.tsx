import { AnimatePresence, MotionConfig } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { ScrollManager } from "./components/ScrollManager";

export function Layout() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip, not hidden: hidden would stop the nav from sticking */}
      <div className="relative overflow-x-clip">
        <a href="#main" className="skip-link">Skip to content</a>
        <ScrollManager />
        <Navigation />
        <main id="main" tabIndex={-1} className="min-h-screen outline-none print:min-h-0">
          <AnimatePresence mode="wait" initial={false}>
            <Outlet key={location.pathname} />
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
