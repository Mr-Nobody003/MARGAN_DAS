import { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { FiMail, FiCopy, FiCheck, FiGithub, FiArrowUpRight } from "react-icons/fi";
import ConvergingHeading from "./ConvergingHeading";
import { useMediaQuery } from "../hooks/useBreakpoint";

const EMAIL = "margandas03@gmail.com";
const GITHUB_URL = "https://github.com/Mr-Nobody003";
const RESUME_URL =
  "https://drive.google.com/file/d/1eOfwo5KP9q5KX-3Zs9vxLahyeliUjxUT/view";

const ContactInner = ({ copied, onCopy }) => (
  <>
    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent" />

    <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto leading-relaxed mb-9">
      I&apos;m always open to exciting engineering roles, impactful collaborations, or interesting technical conversations. Let&apos;s build something great together.
    </p>

    <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
      <a
        href={`mailto:${EMAIL}`}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-[#030712] font-semibold text-sm sm:text-base shadow-[0_0_24px_rgba(45,212,191,0.35)] hover:shadow-[0_0_32px_rgba(45,212,191,0.55)] transition-all duration-200 hover:-translate-y-0.5 clickable"
      >
        <FiMail className="w-4 h-4" />
        Send an Email
      </a>

      <button
        type="button"
        onClick={onCopy}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-teal-400/40 text-gray-200 font-mono text-xs sm:text-sm transition-all duration-200 clickable"
      >
        {copied ? (
          <>
            <FiCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-300">Copied to clipboard!</span>
          </>
        ) : (
          <>
            <FiCopy className="w-4 h-4 text-teal-400" />
            <span>{EMAIL}</span>
          </>
        )}
      </button>
    </div>

    <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-400">
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors clickable"
      >
        <FiGithub className="w-4 h-4" />
        GitHub
        <FiArrowUpRight className="w-3.5 h-3.5" />
      </a>
      <span className="text-gray-700">·</span>
      <a
        href={RESUME_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors clickable"
      >
        Resume
        <FiArrowUpRight className="w-3.5 h-3.5" />
      </a>
    </div>
  </>
);

const DesktopContact = ({ copied, onCopy }) => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 24 });
  const cardScale = useTransform(smooth, [0, 0.45, 0.65, 1], [0.9, 1, 1, 0.94]);
  const cardY = useTransform(smooth, [0, 0.45, 0.65, 1], [44, 0, 0, -24]);
  const cardOpacity = useTransform(smooth, [0, 0.3, 0.85, 1], [0.2, 1, 1, 0.45]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative scroll-mt-24 py-24 px-12 overflow-x-clip"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(20,184,166,0.1)_0%,transparent_60%)] pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-3xl mx-auto">
        <ConvergingHeading eyebrow="05 // Contact" leftWord="Let's" rightWord="Connect" />
        <motion.div
          style={{ scale: cardScale, y: cardY, opacity: cardOpacity }}
          className="relative -mt-4 rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-14 text-center shadow-2xl overflow-hidden"
        >
          <ContactInner copied={copied} onCopy={onCopy} />
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const isMdUp = useMediaQuery("(min-width: 768px)");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  if (isMdUp) return <DesktopContact copied={copied} onCopy={handleCopy} />;

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 py-16 px-4 sm:px-8 overflow-x-clip"
    >
      <div className="relative z-10 max-w-3xl mx-auto">
        <ConvergingHeading eyebrow="05 // Contact" leftWord="Let's" rightWord="Connect" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35 }}
          className="relative -mt-2 rounded-3xl bg-[#080f1e]/95 border border-white/10 p-6 sm:p-10 text-center shadow-2xl overflow-hidden"
        >
          <ContactInner copied={copied} onCopy={handleCopy} />
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
