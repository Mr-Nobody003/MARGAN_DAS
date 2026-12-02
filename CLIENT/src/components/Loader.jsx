import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashScreen from "./SplashScreen";
import Spline from "@splinetool/react-spline";

const maxTicks = 24;

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    if (phase === "loading") {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev < maxTicks) return prev + 1;
          clearInterval(timer);
          setTimeout(() => setPhase("splash"), 160);
          return prev;
        });
      }, 50); // ~1.2s snappy futuristic boot
      return () => clearInterval(timer);
    }

    if (phase === "splash") {
      const timeout = setTimeout(() => {
        onComplete();
      }, 1350);
      return () => clearTimeout(timeout);
    }
  }, [phase, onComplete]);

  const pct = Math.round((progress / maxTicks) * 100);
  const statusLine =
    pct < 35
      ? "INIT KERNEL_UI"
      : pct < 75
        ? "MOUNTING 3D_MODULE"
        : "ESTABLISHING LINK";

  return (
    <motion.div
      className="fixed inset-0 bg-black text-teal-400 font-mono flex flex-col items-center justify-center z-50 px-5 overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {/* Subtle grid & radial glow only during boot phase so Splash remains pure dark black */}
      {phase === "loading" && (
        <>
          <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.1)_0%,transparent_55%)] pointer-events-none" />
        </>
      )}

      <AnimatePresence mode="wait">
        {phase === "loading" ? (
          <motion.div
            key="boot"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 w-full max-w-md rounded-2xl bg-black/50 backdrop-blur-xl border border-teal-500/25 p-6 sm:p-8 shadow-[0_0_50px_rgba(20,184,166,0.12)]"
          >
            {/* Corner HUD reticles */}
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-teal-400/60" />
            <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-teal-400/60" />
            <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-teal-400/60" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-teal-400/60" />

            <div className="flex items-center justify-between text-[11px] sm:text-xs text-gray-400 mb-3">
              <span className="flex items-center gap-2 text-teal-300">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                {statusLine}
              </span>
              <span className="text-teal-300 font-semibold">{pct}%</span>
            </div>

            {/* Classic terminal progress bar upgraded */}
            <div className="text-sm sm:text-lg tracking-widest text-center py-2.5 px-3 rounded-lg bg-black/60 border border-white/10 overflow-hidden whitespace-nowrap">
              <span className="text-gray-600">[</span>
              <span className="text-teal-400 drop-shadow-[0_0_8px_rgba(45,212,191,0.7)]">
                {"#".repeat(progress)}
              </span>
              <span className="text-gray-700">
                {".".repeat(maxTicks - progress)}
              </span>
              <span className="text-gray-600">]</span>
            </div>

            {/* Secondary glowing bar */}
            <div className="mt-3 w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-cyan-300 transition-all duration-75 shadow-[0_0_10px_rgba(45,212,191,0.8)]"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-[10px] sm:text-[11px] text-gray-500">
              <span>SYS // MARGAN_DAS</span>
              <button
                type="button"
                onClick={onComplete}
                className="text-gray-400 hover:text-teal-300 uppercase tracking-widest transition-colors clickable"
              >
                Skip →
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full flex items-center justify-center"
          >
            <SplashScreen />
            <button
              type="button"
              onClick={onComplete}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20 text-[11px] font-mono uppercase tracking-widest text-gray-500 hover:text-teal-300 transition-colors clickable"
            >
              Skip →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Background Preloader for Robot */}
      <div className="hidden" aria-hidden="true">
        <Spline scene="./robot.splinecode" />
      </div>
    </motion.div>
  );
};

export default Loader;
