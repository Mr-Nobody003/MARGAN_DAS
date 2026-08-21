import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "Pantry Match",
    desc: "A multi-modal AI system integrating vision (ResNet18 + YOLOv8) and retrieval (TF-IDF) for real-time recipe recommendation.",
    tech: ["Python", "PyTorch", "React.js", "Flask", "SQLite"],
    gradient: "from-blue-500 to-teal-400",
    link: "https://github.com/Mr-Nobody003/PantryMatch2.0",
    demo: "https://pantry-match-delta.vercel.app",
  },
  {
    title: "NexusAgent",
    desc: "Autonomous LLM-powered agent capable of multi-step reasoning, planning, and tool execution across external APIs.",
    tech: ["OpenAI API", "LangGraph", "FastAPI", "React.js", "TypeScript"],
    gradient: "from-purple-500 to-indigo-500",
    link: "https://github.com/Mr-Nobody003/Nexux-Agent",
  },
  {
    title: "North Eastern-Crafts",
    desc: "A full-stack web application crafted to promote and sell artisanal products from Northeast India.",
    tech: ["React.js", "Tailwind", "Express.js", "MongoDB"],
    gradient: "from-orange-500 to-amber-500",
    link: "https://github.com/Mr-Nobody003/P-R-A-V-A-H-Hackathon",
    demo: "https://northeast-crafts.vercel.app/",
  },
  {
    title: "DOC-BOT",
    desc: "An intelligent document chatbot and analysis system built with Python.",
    tech: ["Python", "Machine Learning", "NLP"],
    gradient: "from-emerald-500 to-teal-600",
    link: "https://github.com/Mr-Nobody003/DOC-BOT",
    demo: "https://doc-bot-chat-ai.vercel.app",
  },
  {
    title: "Game UI (Valorant)",
    desc: "GUI replica of the game Valorant with Tailwind-made custom icons, single-page rendering for speed, published as a PWA.",
    tech: ["React.js", "Tailwind CSS"],
    gradient: "from-red-500 to-rose-600",
    link: "https://github.com/Mr-Nobody003/VALORANT",
    demo: "https://mr-nobody003.github.io/VALORANT/",
  },
  {
    title: "Bézier-Curve Physics",
    desc: "Interactive cubic Bézier curve that behaves like a physical rope. Control points respond with spring dynamics, damping, and inertia.",
    tech: ["JavaScript", "Physics", "Canvas"],
    gradient: "from-pink-500 to-rose-400",
    link: "https://github.com/Mr-Nobody003/B-zier-Curve",
    demo: "https://mr-nobody003.github.io/B-zier-Curve/",
  }
];

const ProjectCard = ({ proj, idx }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["0 1", "1.3 1"],
  });

  // Crazy scroll animations: scaling up, slight rotation, and fading in
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [15, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity, rotateX }}
      className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500 flex flex-col h-full hover:shadow-[0_0_40px_rgba(20,184,166,0.25)] hover:border-teal-500/60 block perspective-1000"
    >
      {/* Thumbnail Area */}
      <div className="h-48 w-full overflow-hidden relative bg-black">
        {proj.image ? (
          <img src={proj.image} alt={proj.title} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700 ease-in-out" />
        ) : (
          <>
            {/* Fallback gradient for thumbnail */}
            <div className={`absolute inset-0 bg-gradient-to-br ${proj.gradient} opacity-80 group-hover:scale-110 transition-transform duration-700 ease-in-out`} />
            <div className="absolute inset-0 flex items-center justify-center mix-blend-overlay opacity-30">
              <span className="font-mono text-4xl font-bold tracking-widest uppercase text-white/50">{proj.title.substring(0,2)}</span>
            </div>
          </>
        )}
        
        {/* Hover Links Overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-sm">
          <a href={proj.link} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-3 rounded-full border border-white/20 hover:bg-teal-500/20 hover:border-teal-500 hover:text-teal-400 transition-all clickable" title="View Source">
            <FiGithub className="text-3xl text-white drop-shadow-md hover:text-teal-400" />
          </a>
          {proj.demo && (
            <a href={proj.demo} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-3 rounded-full border border-white/20 hover:bg-teal-500/20 hover:border-teal-500 hover:text-teal-400 transition-all clickable" title="Live Demo">
              <FiExternalLink className="text-3xl text-white drop-shadow-md hover:text-teal-400" />
            </a>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-grow relative z-10">
        <h3 className="text-2xl font-bold mb-3 text-gray-100 font-display group-hover:bg-gradient-to-r group-hover:from-teal-300 group-hover:to-emerald-400 group-hover:bg-clip-text group-hover:text-transparent transition-all flex items-center justify-between">
          {proj.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
          {proj.desc}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {proj.tech.map((t, i) => (
            <span key={i} className="text-[11px] font-mono px-2 py-1 bg-black/40 text-teal-300 border border-teal-500/20 rounded-md">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="snap-start scroll-mt-28 min-h-screen pt-4 pb-12 px-6 sm:px-12 bg-[#030712] relative overflow-hidden font-sans"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-8 text-center font-display tracking-tight text-white"
        >
          Featured <span className="text-teal-400">Projects</span>
        </motion.h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: "1000px" }}>
          {projects.map((proj, idx) => (
            <ProjectCard key={idx} proj={proj} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
