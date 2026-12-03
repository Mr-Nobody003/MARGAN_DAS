import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import ConvergingHeading from "./ConvergingHeading";
import { useMediaQuery } from "../hooks/useBreakpoint";

const projects = [
  {
    id: "pantry-match",
    title: "Pantry Match",
    category: "AI & ML",
    desc: "Multi-modal AI system integrating computer vision (ResNet18 + YOLOv8) and TF-IDF retrieval for real-time ingredient detection & recipe recommendations.",
    tech: ["Python", "PyTorch", "React.js", "Flask", "SQLite"],
    accent: "from-cyan-500/25 via-teal-500/15 to-emerald-500/20",
    borderAccent: "group-hover:border-teal-400/50",
    link: "https://github.com/Mr-Nobody003/PantryMatch2.0",
    demo: "https://pantry-match-delta.vercel.app",
    visual: "vision",
  },
  {
    id: "nexus-agent",
    title: "NexusAgent",
    category: "AI & ML",
    desc: "Autonomous LLM-powered agent capable of multi-step reasoning, dynamic planning, and tool execution across external APIs.",
    tech: ["OpenAI API", "LangGraph", "FastAPI", "React.js", "TypeScript"],
    accent: "from-violet-500/25 via-indigo-500/15 to-blue-500/20",
    borderAccent: "group-hover:border-indigo-400/50",
    link: "https://github.com/Mr-Nobody003/Nexux-Agent",
    visual: "nodes",
  },
  {
    id: "ne-crafts",
    title: "North Eastern-Crafts",
    category: "Full-Stack",
    desc: "Full-stack marketplace crafted to showcase, promote, and sell authentic artisanal products from Northeast India.",
    tech: ["React.js", "Tailwind CSS", "Express.js", "MongoDB"],
    accent: "from-amber-500/25 via-orange-500/15 to-rose-500/20",
    borderAccent: "group-hover:border-amber-400/50",
    link: "https://github.com/Mr-Nobody003/P-R-A-V-A-H-Hackathon",
    demo: "https://northeast-crafts.vercel.app/",
    visual: "weave",
  },
  {
    id: "doc-bot",
    title: "DOC-BOT",
    category: "AI & ML",
    desc: "Intelligent document chatbot and semantic analysis system enabling natural-language Q&A over uploaded documents.",
    tech: ["Python", "Machine Learning", "NLP"],
    accent: "from-emerald-500/25 via-teal-500/15 to-cyan-500/20",
    borderAccent: "group-hover:border-emerald-400/50",
    link: "https://github.com/Mr-Nobody003/DOC-BOT",
    demo: "https://doc-bot-chat-ai.vercel.app",
    visual: "doc",
  },
  {
    id: "valorant-ui",
    title: "Game UI (Valorant)",
    category: "Interactive",
    desc: "High-speed tactical GUI replica of Valorant featuring custom Tailwind SVG icons, SPA transitions, and installable PWA support.",
    tech: ["React.js", "Tailwind CSS", "PWA"],
    accent: "from-rose-500/25 via-red-500/15 to-orange-500/20",
    borderAccent: "group-hover:border-rose-400/50",
    link: "https://github.com/Mr-Nobody003/VALORANT",
    demo: "https://mr-nobody003.github.io/VALORANT/",
    visual: "hud",
  },
  {
    id: "bezier-physics",
    title: "Bézier-Curve Physics",
    category: "Interactive",
    desc: "Interactive cubic Bézier curve simulated as a physical rope—control points respond dynamically with spring physics, damping, and inertia.",
    tech: ["JavaScript", "Physics", "HTML5 Canvas"],
    accent: "from-pink-500/25 via-fuchsia-500/15 to-teal-500/20",
    borderAccent: "group-hover:border-pink-400/50",
    link: "https://github.com/Mr-Nobody003/B-zier-Curve",
    demo: "https://mr-nobody003.github.io/B-zier-Curve/",
    visual: "curve",
  },
];

const categories = ["All", "AI & ML", "Full-Stack", "Interactive"];

const ProjectArtwork = ({ type }) => {
  switch (type) {
    case "vision":
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full opacity-80">
          <rect x="26" y="22" width="96" height="90" rx="8" fill="none" stroke="#2dd4bf" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="32" y="36" fill="#5eead4" fontSize="9" fontFamily="monospace">YOLOv8 0.96</text>
          <rect x="148" y="34" width="102" height="72" rx="8" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="155" y="48" fill="#7dd3fc" fontSize="9" fontFamily="monospace">ResNet18</text>
          <circle cx="74" cy="72" r="20" fill="rgba(45,212,191,0.14)" stroke="#2dd4bf" strokeWidth="1" />
          <path d="M122 68 L148 68" stroke="#99f6e4" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case "nodes":
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full opacity-80">
          <path d="M60 70 L140 36 L220 70 L140 104 Z" fill="none" stroke="#818cf8" strokeWidth="1.5" />
          <path d="M140 36 L140 104" stroke="#6366f1" strokeWidth="1" strokeDasharray="3 3" />
          {[
            [60, 70, "#a5b4fc"],
            [140, 36, "#c084fc"],
            [220, 70, "#60a5fa"],
            [140, 104, "#818cf8"],
          ].map(([cx, cy, color], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="14" fill="rgba(99,102,241,0.18)" stroke={color} strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="4" fill={color} />
            </g>
          ))}
        </svg>
      );
    case "weave":
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full opacity-75">
          {[40, 90, 140, 190, 240].map((x, i) => (
            <polygon
              key={i}
              points={`${x},35 ${x + 25},70 ${x},105 ${x - 25},70`}
              fill="rgba(251,146,60,0.08)"
              stroke="#fb923c"
              strokeWidth="1.2"
            />
          ))}
          <line x1="20" y1="70" x2="260" y2="70" stroke="#fdba74" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      );
    case "doc":
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full opacity-80">
          <rect x="65" y="22" width="84" height="96" rx="8" fill="rgba(16,185,129,0.1)" stroke="#34d399" strokeWidth="1.5" />
          <line x1="80" y1="44" x2="132" y2="44" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" />
          <line x1="80" y1="60" x2="124" y2="60" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <line x1="80" y1="76" x2="116" y2="76" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          <rect x="135" y="54" width="82" height="44" rx="10" fill="rgba(20,184,166,0.22)" stroke="#2dd4bf" strokeWidth="1.5" />
          <circle cx="158" cy="76" r="3" fill="#5eead4" />
          <circle cx="176" cy="76" r="3" fill="#5eead4" />
          <circle cx="194" cy="76" r="3" fill="#5eead4" />
        </svg>
      );
    case "hud":
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full opacity-80">
          <polygon points="140,24 220,70 140,116 60,70" fill="rgba(244,63,94,0.08)" stroke="#fb7185" strokeWidth="1.5" />
          <circle cx="140" cy="70" r="24" fill="none" stroke="#fda4af" strokeWidth="1.2" strokeDasharray="5 4" />
          <line x1="106" y1="70" x2="174" y2="70" stroke="#fb7185" strokeWidth="1" />
          <line x1="140" y1="36" x2="140" y2="104" stroke="#fb7185" strokeWidth="1" />
        </svg>
      );
    case "curve":
    default:
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full opacity-85">
          <line x1="36" y1="104" x2="96" y2="28" stroke="#f472b6" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <line x1="244" y1="104" x2="184" y2="28" stroke="#f472b6" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <path d="M 36 104 C 96 28, 184 28, 244 104" fill="none" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="36" cy="104" r="5" fill="#2dd4bf" />
          <circle cx="244" cy="104" r="5" fill="#2dd4bf" />
          <circle cx="96" cy="28" r="5" fill="#f472b6" />
          <circle cx="184" cy="28" r="5" fill="#f472b6" />
        </svg>
      );
  }
};

const CardInner = ({ proj }) => (
  <>
    <div className="relative h-44 w-full overflow-hidden bg-[#060b16] border-b border-white/[0.07]">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${proj.accent} opacity-75 group-hover:opacity-100 transition-opacity duration-500`}
      />
      <div className="hidden md:block absolute inset-0 bg-grid-subtle opacity-40" />

      <div className="relative z-10 w-full h-full flex items-center justify-center p-4 group-hover:scale-105 transition-transform duration-500">
        <ProjectArtwork type={proj.visual} />
      </div>

      <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/70 border border-white/10 text-[11px] font-mono text-gray-200">
        {proj.category}
      </span>
    </div>

    <div className="p-5 sm:p-6 flex flex-col flex-grow relative z-10">
      <h3 className="text-xl font-bold text-white font-display group-hover:text-teal-300 transition-colors mb-2.5">
        {proj.title}
      </h3>

      <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
        {proj.desc}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {proj.tech.map((t, i) => (
          <span
            key={i}
            className="text-[11px] font-mono px-2.5 py-0.5 bg-black/40 text-teal-300/90 border border-white/10 rounded-md"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="pt-4 border-t border-white/[0.08] flex items-center gap-3 mt-auto">
        <a
          href={proj.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 hover:border-teal-400/40 text-xs font-medium text-gray-200 hover:text-teal-300 transition-all clickable"
        >
          <FiGithub className="w-3.5 h-3.5" />
          Code
        </a>
        {proj.demo && (
          <a
            href={proj.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-500/15 hover:bg-teal-400 border border-teal-400/30 text-xs font-semibold text-teal-300 hover:text-[#030712] transition-all clickable"
          >
            <FiExternalLink className="w-3.5 h-3.5" />
            Live Demo
          </a>
        )}
      </div>
    </div>
  </>
);

const DesktopProjectCard = ({ proj, idx, isLgUp }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.98", "start 0.68"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 26 });

  const colOffset = isLgUp ? (idx % 3 === 0 ? -24 : idx % 3 === 2 ? 24 : 0) : 0;
  const x = useTransform(smooth, [0, 1], [colOffset, 0]);
  const y = useTransform(smooth, [0, 1], [26, 0]);
  const scale = useTransform(smooth, [0, 1], [0.95, 1]);
  const opacity = useTransform(smooth, [0, 1], [0.25, 1]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.25 }}
      className="h-full"
    >
      <motion.article
        style={{ x, y, scale, opacity }}
        onMouseMove={handleMouseMove}
        className={`spotlight-card group relative rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 ${proj.borderAccent} overflow-hidden flex flex-col h-full transition-colors duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]`}
      >
        <CardInner proj={proj} />
      </motion.article>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const isMdUp = useMediaQuery("(min-width: 768px)");
  const isLgUp = useMediaQuery("(min-width: 1024px)");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-16 sm:py-24 px-4 sm:px-12 overflow-x-clip"
    >
      <div
        className="hidden md:block absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.06)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <ConvergingHeading
          eyebrow="03 // Projects"
          leftWord="Featured"
          rightWord="Projects"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10 sm:mb-12 -mt-4">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors clickable ${
                  active
                    ? "text-[#030712]"
                    : "text-gray-400 hover:text-white bg-white/[0.03] border border-white/10"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-400 to-emerald-400 shadow-[0_0_20px_rgba(45,212,191,0.35)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-5 sm:gap-7 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) =>
              isMdUp ? (
                <DesktopProjectCard
                  key={proj.id}
                  proj={proj}
                  idx={idx}
                  isLgUp={isLgUp}
                />
              ) : (
                <motion.article
                  key={proj.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.3 }}
                  className={`group relative rounded-2xl bg-[#080f1e]/95 border border-white/10 ${proj.borderAccent} overflow-hidden flex flex-col h-full`}
                >
                  <CardInner proj={proj} />
                </motion.article>
              )
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
