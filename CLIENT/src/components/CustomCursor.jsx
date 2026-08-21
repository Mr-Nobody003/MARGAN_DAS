import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth out the movement slightly to make it feel premium, but keep it tight
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window) {
      return;
    }
    setIsMobile(false);

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    // Detect when mouse leaves or enters the browser window
    const handleMouseLeave = (e) => {
      if (e.clientY <= 0 || e.clientX <= 0 || (e.clientX >= window.innerWidth || e.clientY >= window.innerHeight)) {
        setIsVisible(false);
      }
    };
    
    const handleDocumentMouseLeave = (e) => {
      if (e.relatedTarget === null) {
        setIsVisible(false);
      }
    };

    const handleMouseEnter = () => setIsVisible(true);

    // Event delegation for hover detection (O(1) instead of O(N) querySelectorAll!)
    const handleMouseOver = (e) => {
      const isClickable = e.target.closest('a, button, [role="button"], .clickable');
      setIsHovering(!!isClickable);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleDocumentMouseLeave);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleDocumentMouseLeave);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isVisible, cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{
        x: smoothX,
        y: smoothY,
        opacity: isVisible ? 1 : 0,
      }}
      animate={{
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Glow Effect */}
      <motion.div
        className="absolute w-24 h-24 rounded-full"
        initial={false}
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 1 : 0.6,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(45, 212, 191, 0.4) 0%, rgba(45, 212, 191, 0.2) 40%, transparent 70%)",
          filter: "blur(8px)",
          left: "12px",
          top: "12px",
        }}
      />

      {/* Arrow SVG */}
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="42"
        viewBox="6 0 24 24"
        className="absolute z-10 origin-top-left"
        initial={false}
        animate={{
          scale: isHovering ? 1.1 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <defs>
          <linearGradient id="animatedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf">
              <animate attributeName="stop-color" values="#2dd4bf;#2dd4bf;#f87171;#f87171;#2dd4bf" dur="7s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="#2dd4bf">
              <animate attributeName="stop-color" values="#2dd4bf;#2dd4bf;#f87171;#f87171;#2dd4bf" dur="7s" repeatCount="indefinite" />
            </stop>
          </linearGradient>
        </defs>
        <path fill="url(#animatedGradient)" d="M4.5.79v22.42l6.56-6.57h9.29L4.5.79z" />
      </motion.svg>
    </motion.div>
  );
};

export default CustomCursor;
