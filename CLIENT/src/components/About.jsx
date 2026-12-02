import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import imgPath from "../assets/img.png";
import { FiCpu, FiCode, FiAward, FiLayers } from "react-icons/fi";
import ConvergingHeading from "./ConvergingHeading";

const highlights = [
  {
    icon: <FiAward className="w-4 h-4 text-teal-400" />,
    value: "90.3% Accuracy",
    label: "Chakma Script OCR Model (NIC)",
  },
  {
    icon: <FiLayers className="w-4 h-4 text-emerald-400" />,
    value: "2 Internships",
    label: "NIC & ONGC Engineering",
  },
  {
    icon: <FiCode className="w-4 h-4 text-cyan-400" />,
    value: "Full-Stack",
    label: "React, Express, WebSockets & DBs",
  },
  {
    icon: <FiCpu className="w-4 h-4 text-indigo-400" />,
    value: "AI & Vision",
    label: "PyTorch, YOLOv8, LangGraph",
  },
];

const About = () => {
  const sectionRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 24 });

  // Converge together as section reaches viewport center; diverge smoothly on exit (up or down)
  const leftX = useTransform(smooth, [0, 0.45, 0.55, 1], [-55, 0, 0, -45]);
  const rightX = useTransform(smooth, [0, 0.45, 0.55, 1], [55, 0, 0, 45]);
  const colY = useTransform(smooth, [0, 0.45, 0.55, 1], [28, 0, 0, -20]);
  const colOpacity = useTransform(smooth, [0, 0.3, 0.72, 1], [0.25, 1, 1, 0.3]);
  const colScale = useTransform(smooth, [0, 0.4, 0.6, 1], [0.95, 1, 1, 0.96]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative scroll-mt-24 py-16 sm:py-24 px-4 sm:px-12 overflow-x-clip"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.06)_0%,transparent_65%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <ConvergingHeading
          eyebrow="01 // About"
          leftWord="Behind the"
          rightWord="Code"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Portrait Card — converges from left on desktop, vertically on mobile */}
          <motion.div
            style={{
              x: isDesktop ? leftX : 0,
              y: isDesktop ? 0 : colY,
              opacity: colOpacity,
              scale: colScale,
            }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-[320px] sm:max-w-[360px]">
              <div className="absolute -inset-1 bg-gradient-to-br from-teal-400/30 via-emerald-400/15 to-indigo-500/20 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative rounded-3xl bg-[#070d19]/90 border border-white/10 p-3 backdrop-blur-xl shadow-2xl overflow-hidden">
                <img
                  src={imgPath}
                  alt="Margan Das"
                  className="w-full h-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="mt-3 px-2 pb-1 flex items-center justify-between text-xs font-mono text-gray-400">
                  <span className="flex items-center gap-2 text-teal-300">
                    <span className="w-2 h-2 rounded-full bg-teal-400" />
                    NIT Agartala
                  </span>
                  <span>CSE · Undergraduate</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio + Bento Highlights — converges from right on desktop, vertically on mobile */}
          <motion.div
            style={{
              x: isDesktop ? rightX : 0,
              y: isDesktop ? 0 : colY,
              opacity: colOpacity,
              scale: colScale,
            }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="relative rounded-3xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-5 sm:p-9 shadow-xl overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-teal-400 via-emerald-400 to-transparent" />

              <div className="space-y-4 text-base sm:text-lg text-gray-300 font-light leading-relaxed">
                <p>
                  I&apos;m a passionate developer who loves turning complex ideas into{" "}
                  <span className="text-white font-medium">
                    interactive, impactful software
                  </span>
                  . With hands-on experience across React.js, C++, and Python, I enjoy
                  bridging creative product design with solid systems engineering.
                </p>
                <p>
                  Currently pursuing my{" "}
                  <span className="text-teal-300 font-medium">
                    B.Tech in Computer Science at NIT Agartala
                  </span>
                  , I&apos;ve built real-time organizational chat platforms, multi-modal
                  vision &amp; retrieval engines, and neural OCR models for
                  under-resourced scripts.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-sm font-mono">
                <span className="text-teal-400">
                  Let&apos;s build something meaningful together{" "}
                  <span className="animate-pulse">_</span>
                </span>
              </div>
            </div>

            {/* 2x2 Bento Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-teal-400/40 hover:bg-white/[0.05] transition-all duration-300 flex items-start gap-3.5"
                >
                  <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-display font-bold text-white text-base">
                      {item.value}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {item.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
