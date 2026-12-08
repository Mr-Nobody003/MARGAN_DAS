import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Direct motion values for instant 1:1 pointer response (zero lag)
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Subtle ultra-snappy halo trail
  const glowSpring = { damping: 38, stiffness: 1100, mass: 0.12 };
  const glowX = useSpring(cursorX, glowSpring);
  const glowY = useSpring(cursorY, glowSpring);

  useEffect(() => {
    // Match exact CSS `@media (pointer: fine)` rule instead of `"ontouchstart" in window`
    // so touch-capable Windows laptops still show the custom cursor when using a mouse/trackpad.
    const mql = window.matchMedia("(pointer: fine)");
    const syncPointerCapability = () => setHasFinePointer(mql.matches);
    syncPointerCapability();
    mql.addEventListener("change", syncPointerCapability);

    const updatePosition = (x, y) => {
      cursorX.set(x);
      cursorY.set(y);
      setIsVisible(true);
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === "touch") {
        setIsVisible(false);
        return;
      }
      updatePosition(e.clientX, e.clientY);
    };

    const handleMouseMove = (e) => {
      updatePosition(e.clientX, e.clientY);
    };

    const handlePointerOver = (e) => {
      const target = e.target;
      if (target && typeof target.closest === "function") {
        const isClickable = target.closest('a, button, [role="button"], .clickable');
        setIsHovering(!!isClickable);
      }
    };

    const handleRootMouseLeave = (e) => {
      // Only hide when pointer genuinely exits the browser viewport
      if (!e.relatedTarget) {
        setIsVisible(false);
      }
    };

    const handleWindowBlur = () => setIsVisible(false);
    const handleMouseEnter = (e) => updatePosition(e.clientX, e.clientY);

    // Capture phase prevents <Spline> canvas or interactive widgets from swallowing events
    window.addEventListener("pointermove", handlePointerMove, { capture: true, passive: true });
    window.addEventListener("mousemove", handleMouseMove, { capture: true, passive: true });
    window.addEventListener("pointerover", handlePointerOver, { capture: true, passive: true });
    window.addEventListener("blur", handleWindowBlur);
    document.documentElement.addEventListener("mouseleave", handleRootMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      mql.removeEventListener("change", syncPointerCapability);
      window.removeEventListener("pointermove", handlePointerMove, { capture: true });
      window.removeEventListener("mousemove", handleMouseMove, { capture: true });
      window.removeEventListener("pointerover", handlePointerOver, { capture: true });
      window.removeEventListener("blur", handleWindowBlur);
      document.documentElement.removeEventListener("mouseleave", handleRootMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY]);

  if (!hasFinePointer) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ opacity: isVisible ? 1 : 0, transition: "opacity 0.12s ease" }}
      aria-hidden="true"
    >
      {/* Ultra-responsive Glow Halo */}
      <motion.div
        className="fixed top-0 left-0 w-24 h-24 rounded-full pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
          translateX: "-38%",
          translateY: "-38%",
          background:
            "radial-gradient(circle, rgba(45, 212, 191, 0.38) 0%, rgba(45, 212, 191, 0.16) 40%, transparent 70%)",
          filter: "blur(8px)",
        }}
        animate={{
          scale: isHovering ? 1.45 : 1,
          opacity: isHovering ? 1 : 0.65,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Zero-lag Arrow SVG */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{ x: cursorX, y: cursorY }}
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="46"
          height="39"
          viewBox="6 0 24 24"
          className="origin-top-left"
          initial={false}
          animate={{ scale: isHovering ? 1.12 : 1 }}
          transition={{ duration: 0.14 }}
        >
          <defs>
            <linearGradient id="animatedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2dd4bf">
                <animate
                  attributeName="stop-color"
                  values="#2dd4bf;#2dd4bf;#f87171;#f87171;#2dd4bf"
                  dur="7s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop offset="100%" stopColor="#2dd4bf">
                <animate
                  attributeName="stop-color"
                  values="#2dd4bf;#2dd4bf;#f87171;#f87171;#2dd4bf"
                  dur="7s"
                  repeatCount="indefinite"
                />
              </stop>
            </linearGradient>
          </defs>
          <path
            fill="url(#animatedGradient)"
            d="M4.5.79v22.42l6.56-6.57h9.29L4.5.79z"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
};

export default CustomCursor;
