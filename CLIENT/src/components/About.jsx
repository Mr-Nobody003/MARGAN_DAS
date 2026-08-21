import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import imgPath from "../assets/img.png";


const StaggeredText = ({ text, delayOffset = 0 }) => {
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: delayOffset }
    }
  };
  
  const child = {
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
    hidden: { opacity: 0, y: 10, filter: "blur(5px)" }
  };
  
  return (
    <motion.p
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-wrap gap-x-1.5 gap-y-1"
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      ref={ref}
      id="about"
      className="relative snap-start scroll-mt-28 pt-4 pb-12 px-6 sm:px-12 bg-[#030712] font-sans min-h-screen flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-8 text-center font-display tracking-tight text-white"
        >
          About <span className="text-teal-400">Me</span>
        </motion.h2>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Profile Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex justify-center"
          >
            <div className="relative group w-full max-w-[260px] md:max-w-[432px]">
              <div className="absolute inset-0 bg-teal-500/20 blur-3xl rounded-full transition-all duration-500 group-hover:bg-teal-400/30 group-hover:blur-2xl" />
              <img 
                src={imgPath} 
                alt="Profile" 
                className="relative z-10 w-full h-auto object-cover rounded-3xl drop-shadow-[0_0_15px_rgba(20,184,166,0.3)] transition-all duration-500 group-hover:drop-shadow-[0_0_25px_rgba(45,212,191,0.6)]"
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-emerald-400" />
              
              <div className="space-y-6 text-lg md:text-xl text-gray-300 font-light leading-relaxed">
                <StaggeredText 
                  text="I’m a passionate developer who loves turning ideas into interactive, impactful experiences. With hands-on experience in React.js, C++, and Python, I thrive at the intersection of creativity and logic — building real-time web apps, training OCR models, and crafting intuitive UI designs."
                  delayOffset={0.2}
                />
                
                <StaggeredText 
                  text="Currently pursuing my B.Tech in Computer Science at NIT Agartala, I’m constantly exploring new tools and pushing boundaries in full-stack development and machine learning."
                  delayOffset={1.5}
                />
                
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 4.0 }}
                  className="font-medium text-teal-400 mt-4"
                >
                  Let’s build something awesome together <span className="animate-pulse">_</span>
                </motion.p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
