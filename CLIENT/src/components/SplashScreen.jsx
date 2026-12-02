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
    const count = isSmall ? 24 : 52;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      top: `${((i * 37) % 96) + 2}%`,
      left: `${((i * 53) % 94) + 3}%`,
      size: `${0.7 + (i % 4) * 0.25}rem`,
      opacity: 0.03 + (i % 5) * 0.015,
      rotate: (i * 41) % 360,
      duration: 2.4 + (i % 4) * 0.6,
    }));
  }, []);

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden px-4">
      {/* Floating ambient M glyph matrix on pure black */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {glyphs.map((g) => (
          <motion.span
            key={g.id}
            className="absolute text-teal-300 font-mono"
            style={{
              top: g.top,
              left: g.left,
              fontSize: g.size,
              opacity: g.opacity,
              rotate: g.rotate,
            }}
            animate={{
              y: [0, -6, 0, 6, 0],
              opacity: [g.opacity, g.opacity * 1.6, g.opacity],
            }}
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

      {/* Subtle dark HUD Orbital Rings + Glowing ASCII M */}
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-teal-500/15 border-t-teal-400/50"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-dashed border-teal-400/15"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          <pre className="text-center text-teal-300 text-sm sm:text-xl font-bold font-mono leading-none tracking-wider select-none drop-shadow-[0_0_12px_rgba(20,184,166,0.65)]">
            {asciiM.join("\n")}
          </pre>
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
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
