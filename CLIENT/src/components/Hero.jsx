import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Spline from "@splinetool/react-spline";

const Hero = () => {
  const fullText = "Hi, I'm Margan ";
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const [hasSnapped, setHasSnapped] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Words to animate
  const words = ["Modern", "Scalable", "Secure"];
  const [wordIndex, setWordIndex] = useState(0);

  // Typing effect
  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, fullText]);

  // Cycle through words
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2500); // change word every 2.5s
    return () => clearInterval(interval);
  }, []);

  // Scroll snap logic
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      const direction = currentY > lastScrollY ? "down" : "up";
      lastScrollY = currentY;

      if (!hasSnapped) {
        if (direction === "down" && currentY > 10 && aboutRef.current) {
          aboutRef.current.scrollIntoView({ behavior: "smooth" });
          setHasSnapped(true);
        }
        if (
          direction === "up" &&
          currentY < window.innerHeight - 10 &&
          heroRef.current
        ) {
          heroRef.current.scrollIntoView({ behavior: "smooth" });
          setHasSnapped(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasSnapped]);

  return (
    <>
      <section
        ref={heroRef}
        id="hero"
        className="relative snap-start min-h-screen flex flex-col md:flex-row items-center justify-center md:justify-between px-6 pt-28 md:pt-0 bg-[#030712] overflow-hidden font-sans"
      >
        {/* Subtle Background Glow */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,0.15)_0%,transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_left,rgba(225,29,72,0.1)_0%,transparent_50%)] pointer-events-none" />

        {/* Text content */}
        <div className="relative z-10 text-center md:text-left max-w-2xl md:mt-6 mt-0 md:ml-[15%]">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-display tracking-tight text-white mb-6">
            {displayedText}
            <span className="animate-pulse text-teal-400">|</span>
          </h1>
          
          <div className="text-xl sm:text-2xl lg:text-3xl text-gray-400 font-light flex flex-wrap justify-center md:justify-start items-center gap-2">
            <span className="bg-gradient-to-r from-teal-200 via-emerald-300 to-teal-400 bg-clip-text text-transparent font-medium drop-shadow-sm">Full Stack Developer</span>
            <span>building</span>
            <span className="text-teal-400 font-medium inline-block w-32 text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[wordIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="inline-block"
                >
                  {words[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span>solutions.</span>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mt-10 flex gap-4 justify-center md:justify-start"
          >
            <a 
              href="https://drive.google.com/file/d/1eOfwo5KP9q5KX-3Zs9vxLahyeliUjxUT/view" 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-black font-semibold rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(20,184,166,0.4)] hover:shadow-[0_0_25px_rgba(45,212,191,0.6)] transform hover:-translate-y-1 clickable"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Resume
            </a>
            <a 
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-sm border border-teal-500/30 hover:border-teal-400 hover:bg-teal-500/10 text-teal-300 font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(45,212,191,0.2)] transform hover:-translate-y-1 clickable group"
            >
              View Projects
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Robot */}
        <div className="w-full md:w-1/2 h-[300px] md:h-[600px] relative z-10 flex justify-center items-center mt-8 md:mt-0">
          {!isLoaded && (
            <div className="text-teal-400 font-mono text-sm animate-pulse">
              Initializing 3D Module...
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isLoaded ? { opacity: 1, scale: 1.2 } : {}}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full h-full flex justify-center items-center"
          >
            <Spline
              scene="./robot.splinecode"
              onLoad={() => setIsLoaded(true)}
            />
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          onClick={() => aboutRef.current?.scrollIntoView({ behavior: "smooth" })}
        >
          <span className="text-xs font-mono text-teal-400 mb-2 tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-teal-400 to-transparent" />
        </motion.div>
      </section>

      <div ref={aboutRef} />
    </>
  );
};

export default Hero;
