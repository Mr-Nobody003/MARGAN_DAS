import { useState, useEffect, useMemo } from "react";
import Loader from "./components/Loader";
import MainContent from "./components/MainContent";
import CustomCursor from "./components/CustomCursor";
import SeasonalOverlay from "./components/SeasonalOverlay";
import { AnimatePresence, motion } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { DEFAULT_THEME_MODE, getThemeByMode } from "./themes/seasonalConfig";

const STORAGE_KEY = "margan_portfolio_theme_mode";

const App = () => {
  const [showMain, setShowMain] = useState(false);

  const [themeMode, setThemeMode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME_MODE;
    } catch {
      return DEFAULT_THEME_MODE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors
    }
  }, [themeMode]);

  const activeTheme = useMemo(() => getThemeByMode(themeMode), [themeMode]);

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
            <MainContent
              themeMode={themeMode}
              setThemeMode={setThemeMode}
              activeTheme={activeTheme}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <Analytics />
    </div>
  );
};

export default App;
