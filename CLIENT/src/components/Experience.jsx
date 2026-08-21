import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import nicLogo from "../assets/nic_logo.png";
import ongcLogo from "../assets/ongc_logo.png";

const experiences = [
  {
    role: "Summer Intern",
    company: "National Informatics Centre (NIC)",
    duration: "Jun 2025 – Jul 2025",
    location: "Agartala, Tripura",
    description: [
      <>Developed an <strong className="text-teal-300 font-semibold">Optical Character Recognition (OCR)</strong> model using <strong className="text-teal-300 font-semibold">Machine Learning (Neural Network)</strong> for the under-resourced Chakma script.</>,
      <>Engineered an end-to-end training pipeline using Python, Tesseract, and OpenCV to iteratively fine-tune a custom OCR model, achieving a final accuracy of <strong className="text-teal-300 font-semibold">90.3%</strong>.</>,
    ],
    tech: ["Tesseract-OCR", "Tesstrain", "Python", "Shell-Scripting"],
    logo: nicLogo,
    certificateLink: "https://drive.google.com/file/d/1Y9QGFrDhfh4vFSo6Dbysgt1_VP5K2hOj/view?usp=sharing",
    reportLink: "https://drive.google.com/file/d/1aRhDwC_F_pzAdoKuv4dUGoTPOd6S8N3V/view?usp=sharing",
  },
  {
    role: "Winter Intern",
    company: "Oil and Natural Gas Corporation Ltd.",
    duration: "Dec 2024 – Jan 2025",
    location: "Agartala, Tripura",
    description: [
      <>Developed a <strong className="text-teal-300 font-semibold">Real-time web-chat</strong> Application for organizational use.</>,
      <>Implemented <strong className="text-teal-300 font-semibold">WebSocket-based</strong> real-time communication with local DB.</>,
    ],
    tech: ["Express.js", "React.js", "Socket.IO", "Tailwind CSS", "MongoDB"],
    logo: ongcLogo,
    certificateLink: "https://drive.google.com/file/d/1J0JLBcBonM1q1ESzGGplAi8yIuQo30ze/view?usp=sharing",
    reportLink: "https://drive.google.com/file/d/1cTgeO4EL348DVxP-JFNpkTNGiNwd8Fn2/view?usp=sharing",
  },
];

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="snap-start scroll-mt-28 min-h-screen pt-4 pb-12 px-6 sm:px-12 bg-[#030712] relative overflow-hidden font-sans">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-8 text-center font-display tracking-tight text-white"
        >
          Work <span className="text-teal-400">Experience</span>
        </motion.h2>

        <div ref={containerRef} className="relative ml-10 md:ml-0 md:pl-8 space-y-12">
          {/* Static faded background line */}
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-teal-500/20" />
          
          {/* Animated lit-up line */}
          <motion.div 
            className="absolute left-[-1px] top-0 w-1 bg-teal-400 shadow-[0_0_20px_4px_rgba(45,212,191,0.8)] rounded-full z-0"
            style={{ height }}
          />

          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] md:-left-[41px] top-1 h-5 w-5 rounded-full bg-[#030712] shadow-[0_0_15px_rgba(20,184,166,0.8)] border-4 border-teal-500 z-10 group-hover:scale-125 group-hover:shadow-[0_0_25px_rgba(20,184,166,1)] transition-all duration-300" />
              
              {/* Content Card */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 hover:border-teal-400/50 transition-all duration-300 group">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-teal-300 group-hover:text-teal-200 transition-colors font-display">
                    {exp.role}
                  </h3>
                  <span className="text-gray-400 text-sm font-mono bg-black/40 px-3 py-1 rounded-full w-fit mt-2 md:mt-0">
                    {exp.duration}
                  </span>
                </div>
                
                <div className="flex items-center gap-3 mb-4 mt-2">
                  {exp.logo && (
                    <div className="w-10 h-10 rounded bg-white/10 p-1 flex items-center justify-center border border-white/20">
                      <img src={exp.logo} alt={exp.company} className="max-w-full max-h-full object-contain" />
                    </div>
                  )}
                  <div>
                    <h4 className="text-lg text-gray-200 font-medium">{exp.company}</h4>
                    <p className="text-gray-500 text-sm italic">{exp.location}</p>
                  </div>
                </div>
                
                <ul className="list-disc list-inside space-y-2 mb-6 text-gray-300 text-sm md:text-base leading-relaxed">
                  {exp.description.map((desc, i) => (
                    <li key={i} className="pl-2">
                      <span className="-ml-2">{desc}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {exp.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono px-3 py-1 bg-teal-500/10 text-teal-300 border border-teal-500/20 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {exp.certificateLink && (
                    <a 
                      href={exp.certificateLink} 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-lg hover:bg-teal-500/20 hover:border-teal-500/50 transition-all font-medium text-sm group/btn clickable"
                    >
                      View Certificate
                      <svg className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}

                  {exp.reportLink && (
                    <a 
                      href={exp.reportLink} 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg hover:bg-indigo-500/20 hover:border-indigo-500/50 transition-all font-medium text-sm group/btn clickable"
                    >
                      Project Report
                      <svg className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
