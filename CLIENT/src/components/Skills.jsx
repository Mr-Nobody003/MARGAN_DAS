import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  SiCplusplus,
  SiC,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiMysql,
  SiReact,
  SiExpress,
  SiTailwindcss,
  SiSocketdotio,
  SiOpencv,
  SiPytorch,
  SiGit,
  SiGithub,
  SiLinux,
  SiDocker,
  SiPostman,
} from "react-icons/si";
import {
  FaBrain,
  FaEye,
  FaRobot,
  FaSearch,
  FaFileAlt,
  FaBolt,
  FaCalculator,
  FaAws,
} from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { FiCode, FiLayers, FiCpu, FiTerminal } from "react-icons/fi";
import ConvergingHeading from "./ConvergingHeading";
import { useMediaQuery } from "../hooks/useBreakpoint";

const skillIcons = {
  "C++": <SiCplusplus color="#00599C" />,
  C: <SiC color="#A8B9CC" />,
  Python: <SiPython color="#3776AB" />,
  JavaScript: <SiJavascript color="#F7DF1E" />,
  TypeScript: <SiTypescript color="#3178C6" />,
  MySQL: <SiMysql color="#4479A1" />,
  MongoDB: <SiMongodb color="#47A248" />,
  "React.js": <SiReact color="#61DAFB" />,
  "Express.js": <SiExpress color="#ffffff" />,
  "Tailwind CSS": <SiTailwindcss color="#06B6D4" />,
  "Socket.IO": <SiSocketdotio color="#ffffff" />,
  OpenCV: <SiOpencv color="#5C3EE8" />,
  PyTorch: <SiPytorch color="#EE4C2C" />,
  "Computer-Vision": <FaEye color="#14b8a6" />,
  ResNet18: <FaBrain color="#FF6F00" />,
  YOLOv8: <FaBrain color="#FF6F00" />,
  "TF-IDF": <FaFileAlt color="#00bcd4" />,
  "Cosine Similarity": <FaCalculator color="#00bcd4" />,
  "Machine Learning": <FaRobot color="#FF6F00" />,
  Git: <SiGit color="#F05032" />,
  GitHub: <SiGithub color="#ffffff" />,
  Linux: <SiLinux color="#FCC624" />,
  Docker: <SiDocker color="#2496ED" />,
  Postman: <SiPostman color="#FF6C37" />,
  ThunderClient: <FaBolt color="#FFB700" />,
  "VS Code": <VscVscode color="#007ACC" />,
  "AWS EC2": <FaAws color="#FF9900" />,
  "Tesseract-OCR": <FaSearch color="#ffffff" />,
};

const skillCategories = [
  {
    title: "Languages & Databases",
    icon: <FiCode className="w-5 h-5 text-teal-400" />,
    accent: "from-teal-400/50 to-emerald-400/10",
    skills: ["C++", "C", "Python", "JavaScript", "TypeScript", "MySQL", "MongoDB"],
  },
  {
    title: "Frameworks & Libraries",
    icon: <FiLayers className="w-5 h-5 text-cyan-400" />,
    accent: "from-cyan-400/50 to-blue-400/10",
    skills: ["React.js", "Express.js", "Tailwind CSS", "Socket.IO", "OpenCV", "PyTorch"],
  },
  {
    title: "AI & Machine Learning",
    icon: <FiCpu className="w-5 h-5 text-indigo-400" />,
    accent: "from-indigo-400/50 to-purple-400/10",
    skills: [
      "Computer-Vision",
      "ResNet18",
      "YOLOv8",
      "TF-IDF",
      "Cosine Similarity",
      "Machine Learning",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: <FiTerminal className="w-5 h-5 text-emerald-400" />,
    accent: "from-emerald-400/50 to-teal-400/10",
    skills: [
      "Git",
      "GitHub",
      "Linux",
      "Docker",
      "AWS EC2",
      "Postman",
      "ThunderClient",
      "VS Code",
      "Tesseract-OCR",
    ],
  },
];

const SkillCardBody = ({ category }) => (
  <>
    <div
      className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${category.accent}`}
    />

    <div className="flex items-center justify-between mb-5 sm:mb-6 pb-4 border-b border-white/[0.08] relative z-10">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10">
          {category.icon}
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-white font-display">
          {category.title}
        </h3>
      </div>
      <span className="text-xs font-mono text-gray-400 px-2.5 py-1 rounded-full bg-black/40 border border-white/10">
        {category.skills.length}
      </span>
    </div>

    <div className="flex flex-wrap gap-2 sm:gap-2.5 relative z-10">
      {category.skills.map((skill) => (
        <span
          key={skill}
          className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-medium bg-[#070d19]/90 text-gray-200 border border-white/10 rounded-xl hover:border-teal-400/50 hover:text-white hover:bg-teal-500/10 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
        >
          <span className="text-base flex items-center justify-center">
            {skillIcons[skill]}
          </span>
          {skill}
        </span>
      ))}
    </div>
  </>
);

const DesktopSkillCard = ({ category, idx }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.96", "start 0.64"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 26 });

  const x = useTransform(smooth, [0, 1], [idx % 2 === 0 ? -36 : 36, 0]);
  const y = useTransform(smooth, [0, 1], [24, 0]);
  const scale = useTransform(smooth, [0, 1], [0.95, 1]);
  const opacity = useTransform(smooth, [0, 1], [0.22, 1]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{ x, y, scale, opacity }}
      onMouseMove={handleMouseMove}
      className="spotlight-card relative rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-7 hover:border-teal-400/40 transition-colors duration-300 overflow-hidden"
    >
      <SkillCardBody category={category} />
    </motion.div>
  );
};

const Skills = () => {
  const isMdUp = useMediaQuery("(min-width: 768px)");

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 py-16 sm:py-24 px-4 sm:px-12 overflow-x-clip"
    >
      <div
        className="hidden md:block absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(20,184,166,0.06)_0%,transparent_60%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <ConvergingHeading
          eyebrow="04 // Skills"
          leftWord="Technical"
          rightWord="Arsenal"
        />

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {skillCategories.map((category, idx) =>
            isMdUp ? (
              <DesktopSkillCard key={category.title} category={category} idx={idx} />
            ) : (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl bg-[#080f1e]/95 border border-white/10 p-5 overflow-hidden"
              >
                <SkillCardBody category={category} />
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
