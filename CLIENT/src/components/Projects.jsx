import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub } from "react-icons/fi";

const projects = [
  {
    title: "Pantry Match",
    desc: "A multi-modal AI system integrating vision (ResNet18 + YOLOv8) and retrieval (TF-IDF) for real-time recipe recommendation.",
    tech: ["Python", "PyTorch", "React.js", "Flask", "SQLite"],
    gradient: "from-blue-500 to-teal-400",
    link: "https://github.com/Mr-Nobody003/PantryMatch2.0",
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
  },
  {
    title: "DOC-BOT",
    desc: "An intelligent document chatbot and analysis system built with Python.",
    tech: ["Python", "Machine Learning", "NLP"],
    gradient: "from-emerald-500 to-teal-600",
    link: "https://github.com/Mr-Nobody003/DOC-BOT",
  },
  {
    title: "Game UI (Valorant)",
    desc: "GUI replica of the game Valorant with Tailwind-made custom icons, single-page rendering for speed, published as a PWA.",
    tech: ["React.js", "Tailwind CSS"],
    gradient: "from-red-500 to-rose-600",
    link: "https://github.com/Mr-Nobody003/VALORANT",
  },
  {
    title: "Bézier-Curve Physics",
    desc: "Interactive cubic Bézier curve that behaves like a physical rope. Control points respond with spring dynamics, damping, and inertia.",
    tech: ["JavaScript", "Physics", "Canvas"],
    gradient: "from-pink-500 to-rose-400",
    link: "https://github.com/Mr-Nobody003/B-zier-Curve",
  }
];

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

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((proj, idx) => (
            <motion.a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 flex flex-col h-full hover:shadow-[0_0_30px_rgba(20,184,166,0.15)] hover:border-teal-500/50 block"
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
                
                {/* Hover GitHub Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 backdrop-blur-sm">
                  <div className="bg-white/10 p-3 rounded-full border border-white/20">
                    <FiGithub className="text-3xl text-white drop-shadow-md" />
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-3 text-gray-100 font-display group-hover:text-teal-300 transition-colors flex items-center justify-between">
                  {proj.title}
                  <FiGithub className="text-gray-400 group-hover:text-teal-400 opacity-50 group-hover:opacity-100 transition-opacity" size={18} />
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
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
