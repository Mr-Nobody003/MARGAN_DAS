import { useMemo } from "react";
import { motion } from "framer-motion";

const asciiM = [
  "███╗   ███╗",
  "████╗ ████║",
  "██╔████╔██║",
  "██║╚██╔╝██║",
  "██║ ╚═╝ ██║",
  "╚═╝     ╚═╝",
];

const SplashScreen = () => {
  const glyphs = useMemo(() => {
    const isSmall = typeof window !== "undefined" && window.innerWidth < 640;
    const count = isSmall ? 10 : 36;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      top: `${((i * 37) % 94) + 3}%`,
      left: `${((i * 53) % 92) + 4}%`,
      size: `${0.75 + (i % 4) * 0.22}rem`,
      opacity: 0.04 + (i % 4) * 0.015,
      rotate: (i * 41) % 360,
      duration: 2.6 + (i % 4) * 0.6,
    }));
  }, []);

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 pointer-events-none select-none">
        {glyphs.map((g) => (
          <motion.span
            key={g.id}
            className="absolute text-teal-300 font-mono will-change-transform"
            style={{
              top: g.top,
              left: g.left,
              fontSize: g.size,
              opacity: g.opacity,
              rotate: g.rotate,
            }}
            animate={{ y: [0, -5, 0, 5, 0] }}
            transition={{
              repeat: Infinity,
              duration: g.duration,
              ease: "easeInOut",
            }}
          >
            M
          </motion.span>
        ))}
      </div>

      <div className="relative flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-teal-500/15 border-t-teal-400/50 will-change-transform"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-dashed border-teal-400/15 will-change-transform"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          <pre className="text-center text-teal-300 text-sm sm:text-xl font-bold font-mono leading-none tracking-wider select-none drop-shadow-[0_0_12px_rgba(20,184,166,0.65)]">
            {asciiM.join("\n")}
          </pre>
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="mt-4 text-[10px] sm:text-xs font-mono tracking-[0.35em] uppercase text-teal-400/75"
          >
            MARGAN_DAS // ONLINE
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
};

export default SplashScreen;
