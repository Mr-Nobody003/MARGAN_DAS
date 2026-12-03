import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useMediaQuery } from "../hooks/useBreakpoint";

const DesktopConvergingHeading = ({ eyebrow, leftWord, rightWord }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.45"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
  });

  const leftX = useTransform(smooth, [0, 1], [-56, 0]);
  const rightX = useTransform(smooth, [0, 1], [56, 0]);
  const wordOpacity = useTransform(smooth, [0, 0.7], [0.25, 1]);
  const eyebrowOpacity = useTransform(smooth, [0, 0.8], [0.2, 1]);
  const eyebrowScale = useTransform(smooth, [0, 1], [0.92, 1]);

  return (
    <div ref={ref} className="text-center mb-14 overflow-x-clip">
      <motion.span
        style={{ opacity: eyebrowOpacity, scale: eyebrowScale }}
        className="inline-block font-mono text-xs tracking-[0.25em] uppercase text-teal-400 mb-3"
      >
        {eyebrow}
      </motion.span>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white flex items-center justify-center gap-3 flex-wrap">
        <motion.span
          style={{ x: leftX, opacity: wordOpacity }}
          className="inline-block"
        >
          {leftWord}
        </motion.span>
        <motion.span
          style={{ x: rightX, opacity: wordOpacity }}
          className="inline-block text-teal-400"
        >
          {rightWord}
        </motion.span>
      </h2>
    </div>
  );
};

const ConvergingHeading = ({ eyebrow, leftWord, rightWord }) => {
  const isMdUp = useMediaQuery("(min-width: 768px)");

  if (!isMdUp) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35 }}
        className="text-center mb-10"
      >
        <span className="inline-block font-mono text-xs tracking-[0.25em] uppercase text-teal-400 mb-2.5">
          {eyebrow}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white flex items-center justify-center gap-2.5 flex-wrap">
          <span>{leftWord}</span>
          <span className="text-teal-400">{rightWord}</span>
        </h2>
      </motion.div>
    );
  }

  return (
    <DesktopConvergingHeading
      eyebrow={eyebrow}
      leftWord={leftWord}
      rightWord={rightWord}
    />
  );
};

export default ConvergingHeading;
