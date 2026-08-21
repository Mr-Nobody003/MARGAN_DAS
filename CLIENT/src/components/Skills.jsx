import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  SiCplusplus, SiC, SiPython, SiJavascript, SiTypescript, SiMongodb, SiMysql,
  SiReact, SiExpress, SiTailwindcss, SiSocketdotio, SiOpencv, SiPytorch,
  SiGit, SiGithub, SiLinux, SiDocker, SiPostman
} from "react-icons/si";
import { FaDatabase, FaBrain, FaEye, FaRobot, FaSearch, FaFileAlt, FaBolt, FaCalculator, FaAws } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const skillIcons = {
  "C++": <SiCplusplus color="#00599C" />,
  "C": <SiC color="#A8B9CC" />,
  "Python": <SiPython color="#3776AB" />,
  "JavaScript": <SiJavascript color="#F7DF1E" />,
  "TypeScript": <SiTypescript color="#3178C6" />,
  "MySQL": <SiMysql color="#4479A1" />,
  "MongoDB": <SiMongodb color="#47A248" />,
  "React.js": <SiReact color="#61DAFB" />,
  "Express.js": <SiExpress color="#ffffff" />,
  "Tailwind CSS": <SiTailwindcss color="#06B6D4" />,
  "Socket.IO": <SiSocketdotio color="#ffffff" />,
  "OpenCV": <SiOpencv color="#5C3EE8" />,
  "PyTorch": <SiPytorch color="#EE4C2C" />,
  "Computer-Vision": <FaEye color="#14b8a6" />,
  "ResNet18": <FaBrain color="#FF6F00" />,
  "YOLOv8": <FaBrain color="#FF6F00" />,
  "TF-IDF": <FaFileAlt color="#00bcd4" />,
  "Cosine Similarity": <FaCalculator color="#00bcd4" />,
  "Machine Learning": <FaRobot color="#FF6F00" />,
  "Git": <SiGit color="#F05032" />,
  "GitHub": <SiGithub color="#ffffff" />,
  "Linux": <SiLinux color="#FCC624" />,
  "Docker": <SiDocker color="#2496ED" />,
  "Postman": <SiPostman color="#FF6C37" />,
  "ThunderClient": <FaBolt color="#FFB700" />,
  "VS Code": <VscVscode color="#007ACC" />,
  "AWS EC2": <FaAws color="#FF9900" />,
  "Tesseract-OCR": <FaSearch color="#ffffff" />,
};

const skillCategories = [
  {
    title: "Languages",
    skills: ["C++", "C", "Python", "JavaScript", "TypeScript", "MySQL", "MongoDB"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React.js", "Express.js", "Tailwind CSS", "Socket.IO", "OpenCV", "PyTorch"],
  },
  {
    title: "AI & ML",
    skills: ["Computer-Vision", "ResNet18", "YOLOv8", "TF-IDF", "Cosine Similarity", "Machine Learning"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Linux", "Docker", "AWS EC2", "Postman", "ThunderClient", "VS Code", "Tesseract-OCR"],
  },
];

const Skills = () => {
  const sectionRef = useRef(null);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="snap-start scroll-mt-28 min-h-screen pt-4 pb-12 px-6 sm:px-12 bg-[#030712] relative overflow-hidden font-sans"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(20,184,166,0.05)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-8 text-center font-display tracking-tight text-white"
        >
          Technical <span className="text-teal-400">Skills</span>
        </motion.h2>

        <div className="grid gap-4 md:grid-cols-2">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50, rotate: idx % 2 === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4, delay: idx * 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:border-teal-500/50 hover:shadow-[0_0_30px_rgba(20,184,166,0.15)] group"
            >
              <h3 className="text-xl font-bold mb-6 text-teal-300 font-display border-b border-white/10 pb-3">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-black/40 text-gray-200 border border-teal-500/20 rounded-lg shadow-sm hover:border-teal-400 hover:text-white hover:bg-teal-500/10 hover:shadow-[0_0_15px_rgba(20,184,166,0.4)] transition-all duration-300 cursor-default"
                  >
                    <span className="text-lg flex items-center justify-center drop-shadow-sm">{skillIcons[skill]}</span>
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
