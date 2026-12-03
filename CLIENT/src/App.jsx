import { useState, useMemo } from "react";
import Loader from "./components/Loader";
import MainContent from "./components/MainContent";
import CustomCursor from "./components/CustomCursor";
import SeasonalOverlay from "./components/SeasonalOverlay";
import { AnimatePresence, motion } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { resolveAutoTheme } from "./themes/seasonalConfig";

const App = () => {
  const [showMain, setShowMain] = useState(false);

  // Dynamically picks seasonal theme based on the visitor's current local date
  const activeTheme = useMemo(() => resolveAutoTheme(new Date()), []);

  return (
    <div className="min-h-screen bg-[#030712] relative">
      <CustomCursor />

      {/* Active across both Loader and MainContent */}
      <SeasonalOverlay theme={activeTheme} />

      <AnimatePresence mode="wait">
        {!showMain ? (
          <Loader key="loader" onComplete={() => setShowMain(true)} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeInOut" }}
          >
            <MainContent activeTheme={activeTheme} />
          </motion.div>
        )}
      </AnimatePresence>
      <Analytics />
    </div>
  );
};

export default App;
