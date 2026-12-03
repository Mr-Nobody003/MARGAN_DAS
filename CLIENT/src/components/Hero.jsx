import { useEffect, useState, useRef, lazy, Suspense } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { FiDownload, FiArrowRight, FiGithub, FiMail } from "react-icons/fi";
import { useMediaQuery } from "../hooks/useBreakpoint";

const Spline = lazy(() => import("@splinetool/react-spline"));

const words = ["Modern.", "Scalable.", "Intelligent.", "Secure."];

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [heroVisible, setHeroVisible] = useState(true);
  const isMdUp = useMediaQuery("(min-width: 768px)");
  const isLgUp = useMediaQuery("(min-width: 1024px)");
  const sectionRef = useRef(null);

  // Suspend WebGL Spline rendering on mobile when scrolled away from Hero
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { rootMargin: "250px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  const leftX = useTransform(smoothProgress, [0, 1], [0, -70]);
  const rightX = useTransform(smoothProgress, [0, 1], [0, 70]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0.15]);
  const robotScale = useTransform(smoothProgress, [0, 1], [1, 0.9]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const shouldRenderSpline = isMdUp || heroVisible;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-12 overflow-x-clip"
    >
      {/* Fast radial glow on mobile; blur orbs on md+ */}
      <div
        className="hidden md:block absolute -top-24 right-0 w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden md:block absolute bottom-0 -left-24 w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="md:hidden absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,0.12)_0%,transparent_55%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          style={isLgUp ? { x: leftX, opacity: contentOpacity } : undefined}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-mono text-gray-300 mb-6 md:backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>Technical Assistant (Trainee) · NIT Agartala</span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold font-display tracking-tight text-white leading-[1.08] mb-5">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Margan Das
            </span>
          </h1>

          <div className="text-base sm:text-2xl lg:text-[26px] text-gray-300 font-light flex flex-wrap justify-center lg:justify-start items-baseline gap-x-2 gap-y-1 mb-6">
            <span className="font-medium text-white">Full-Stack &amp; AI Developer</span>
            <span className="text-gray-400">building systems that are</span>
            <span className="relative inline-block min-w-[100px] sm:min-w-[155px] text-center lg:text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[wordIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="inline-block font-semibold bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent"
                >
                  {words[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7 sm:mb-8">
            Building high-performance web applications, real-time architectures, and custom machine learning pipelines—from computer vision &amp; OCR models to autonomous LLM agents.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5 mb-7 sm:mb-8">
            <a
              href="https://drive.google.com/file/d/1eOfwo5KP9q5KX-3Zs9vxLahyeliUjxUT/view"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-[#030712] font-semibold text-sm sm:text-base rounded-xl transition-all duration-200 shadow-[0_0_24px_rgba(45,212,191,0.35)] hover:shadow-[0_0_32px_rgba(45,212,191,0.55)] hover:-translate-y-0.5 clickable"
            >
              <FiDownload className="w-4 h-4" />
              Download Resume
            </a>

            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("projects");
                if (window.__lenis && el) window.__lenis.scrollTo(el, { offset: -12 });
                else el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-teal-400/50 text-gray-100 font-semibold text-sm sm:text-base rounded-xl transition-all duration-200 hover:-translate-y-0.5 group clickable"
            >
              View Projects
              <FiArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4 text-sm text-gray-400">
            <a
              href="https://github.com/Mr-Nobody003"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:border-teal-400/40 hover:text-teal-300 transition-all clickable"
            >
              <FiGithub className="w-4 h-4" />
              <span className="font-mono text-xs">Mr-Nobody003</span>
            </a>
            <a
              href="mailto:margandas03@gmail.com"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:border-teal-400/40 hover:text-teal-300 transition-all clickable"
            >
              <FiMail className="w-4 h-4" />
              <span className="font-mono text-xs">margandas03@gmail.com</span>
            </a>
          </div>
        </motion.div>

        {/* Right 3D Spline Module */}
        <motion.div
          style={
            isLgUp
              ? { x: rightX, scale: robotScale, opacity: contentOpacity }
              : undefined
          }
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 relative flex justify-center items-center"
        >
          <div className="relative w-full h-[290px] sm:h-[400px] lg:h-[520px] rounded-3xl bg-[#070d19]/90 md:bg-white/[0.02] border border-white/[0.08] overflow-hidden md:backdrop-blur-sm shadow-[0_0_60px_rgba(20,184,166,0.08)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.16)_0%,transparent_65%)] pointer-events-none" />

            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-teal-400/40 rounded-tl pointer-events-none" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-teal-400/40 rounded-tr pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-teal-400/40 rounded-bl pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-teal-400/40 rounded-br pointer-events-none" />

            {!isLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-20 pointer-events-none">
                <div className="w-8 h-8 rounded-full border-2 border-teal-400/30 border-t-teal-400 animate-spin" />
                <span className="text-teal-300/80 font-mono text-xs tracking-wider uppercase">
                  Loading 3D Scene...
                </span>
              </div>
            )}

            {shouldRenderSpline && (
              <Suspense fallback={null}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isLoaded ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full scale-[1.12]"
                >
                  <Spline scene="./robot.splinecode" onLoad={() => setIsLoaded(true)} />
                </motion.div>
              </Suspense>
            )}

            <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[11px] font-mono text-gray-400 pointer-events-none whitespace-nowrap">
              Interactive 3D · Drag to explore
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        aria-label="Scroll to About"
        onClick={() => {
          const el = document.getElementById("about");
          if (window.__lenis && el) window.__lenis.scrollTo(el, { offset: -12 });
          else el?.scrollIntoView({ behavior: "smooth" });
        }}
        className="hidden md:flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-teal-300 transition-colors z-10"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] font-mono tracking-[0.25em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-teal-400/80 to-transparent" />
      </motion.button>
    </section>
  );
};

export default Hero;
