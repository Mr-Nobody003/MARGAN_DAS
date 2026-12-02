import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { FiMapPin, FiCalendar, FiExternalLink, FiFileText } from "react-icons/fi";
import nicLogo from "../assets/nic_logo.png";
import ongcLogo from "../assets/ongc_logo.png";
import ConvergingHeading from "./ConvergingHeading";

const experiences = [
  {
    role: "Summer Intern",
    company: "National Informatics Centre (NIC)",
    duration: "Jun 2025 – Jul 2025",
    location: "Agartala, Tripura",
    description: [
      <>
        Developed an{" "}
        <strong className="text-teal-300 font-semibold">
          Optical Character Recognition (OCR)
        </strong>{" "}
        model using{" "}
        <strong className="text-teal-300 font-semibold">
          Machine Learning (Neural Network)
        </strong>{" "}
        for the under-resourced Chakma script.
      </>,
      <>
        Engineered an end-to-end training pipeline using Python, Tesseract, and
        OpenCV to iteratively fine-tune a custom OCR model, achieving a final
        accuracy of{" "}
        <strong className="text-teal-300 font-semibold">90.3%</strong>.
      </>,
    ],
    tech: ["Tesseract-OCR", "Tesstrain", "Python", "OpenCV", "Shell Scripting"],
    logo: nicLogo,
    certificateLink:
      "https://drive.google.com/file/d/1Y9QGFrDhfh4vFSo6Dbysgt1_VP5K2hOj/view?usp=sharing",
    reportLink:
      "https://drive.google.com/file/d/1aRhDwC_F_pzAdoKuv4dUGoTPOd6S8N3V/view?usp=sharing",
  },
  {
    role: "Winter Intern",
    company: "Oil and Natural Gas Corporation Ltd.",
    duration: "Dec 2024 – Jan 2025",
    location: "Agartala, Tripura",
    description: [
      <>
        Developed a{" "}
        <strong className="text-teal-300 font-semibold">
          Real-time web-chat
        </strong>{" "}
        application tailored for internal organizational communication.
      </>,
      <>
        Implemented{" "}
        <strong className="text-teal-300 font-semibold">
          WebSocket-based
        </strong>{" "}
        instant messaging backed by a persistent MongoDB store.
      </>,
    ],
    tech: ["Express.js", "React.js", "Socket.IO", "Tailwind CSS", "MongoDB"],
    logo: ongcLogo,
    certificateLink:
      "https://drive.google.com/file/d/1J0JLBcBonM1q1ESzGGplAi8yIuQo30ze/view?usp=sharing",
    reportLink:
      "https://drive.google.com/file/d/1cTgeO4EL348DVxP-JFNpkTNGiNwd8Fn2/view?usp=sharing",
  },
];

const ExperienceCard = ({ exp, idx, isSmUp }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.96", "start 0.62"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 26 });

  const xOffset = isSmUp ? (idx % 2 === 0 ? -36 : 36) : 0;
  const x = useTransform(smooth, [0, 1], [xOffset, 0]);
  const y = useTransform(smooth, [0, 1], [24, 0]);
  const scale = useTransform(smooth, [0, 1], [0.95, 1]);
  const opacity = useTransform(smooth, [0, 1], [0.2, 1]);

  return (
    <motion.div
      ref={cardRef}
      style={{ x, y, scale, opacity }}
      className="relative group"
    >
      {/* Timeline Node */}
      <div className="absolute -left-5 sm:-left-8 top-7 -translate-x-1/2 flex items-center justify-center">
        <span className="w-4 h-4 rounded-full bg-[#030712] border-[3px] border-teal-400 shadow-[0_0_14px_rgba(45,212,191,0.9)] group-hover:scale-125 transition-transform duration-300" />
      </div>

      {/* Experience Card */}
      <div className="rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-5 sm:p-8 hover:bg-white/[0.05] hover:border-teal-400/40 transition-all duration-300 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-4">
            {exp.logo && (
              <div className="w-12 h-12 rounded-xl bg-white/95 p-1.5 flex items-center justify-center border border-white/20 shrink-0 shadow-sm">
                <img
                  src={exp.logo}
                  alt={exp.company}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            )}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-teal-300 transition-colors font-display">
                {exp.role}
              </h3>
              <p className="text-sm sm:text-base text-gray-300 font-medium">
                {exp.company}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 text-xs font-mono text-gray-400">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 text-teal-300 border border-teal-400/20">
              <FiCalendar className="w-3.5 h-3.5" />
              {exp.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-gray-400">
              <FiMapPin className="w-3 h-3 text-gray-500" />
              {exp.location}
            </span>
          </div>
        </div>

        <ul className="space-y-2.5 mb-6 text-gray-300 text-sm sm:text-base leading-relaxed">
          {exp.description.map((desc, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
              <span>{desc}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-6">
          {exp.tech.map((t, i) => (
            <span
              key={i}
              className="text-xs font-mono px-2.5 py-1 bg-black/40 text-teal-300 border border-white/10 rounded-lg"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-white/[0.07]">
          {exp.certificateLink && (
            <a
              href={exp.certificateLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-300 border border-teal-400/25 rounded-xl hover:bg-teal-400 hover:text-[#030712] transition-all font-medium text-xs sm:text-sm clickable"
            >
              View Certificate
              <FiExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {exp.reportLink && (
            <a
              href={exp.reportLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-gray-200 border border-white/15 rounded-xl hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-indigo-200 transition-all font-medium text-xs sm:text-sm clickable"
            >
              <FiFileText className="w-3.5 h-3.5" />
              Project Report
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const containerRef = useRef(null);
  const [isSmUp, setIsSmUp] = useState(false);

  useEffect(() => {
    const check = () => setIsSmUp(window.innerWidth >= 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 py-16 sm:py-24 px-4 sm:px-12 overflow-x-clip"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.05)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <ConvergingHeading
          eyebrow="02 // Experience"
          leftWord="Work"
          rightWord="Experience"
        />

        <div ref={containerRef} className="relative pl-8 sm:pl-12 space-y-10">
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-white/10 -translate-x-1/2" />
          <motion.div
            className="absolute left-3 sm:left-4 top-2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-teal-400 via-emerald-400 to-cyan-400 shadow-[0_0_16px_rgba(45,212,191,0.8)] rounded-full origin-top"
            style={{ height }}
          />

          {experiences.map((exp, idx) => (
            <ExperienceCard key={idx} exp={exp} idx={idx} isSmUp={isSmUp} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
