import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import PacmanLoader from "react-spinners/PacmanLoader";
import { FiGithub, FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const links = [
  { name: "Home", href: "#hero", id: "hero" },
  { name: "About", href: "#about", id: "about" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Contact", href: "#contact", id: "contact" },
];

const RESUME_URL =
  "https://drive.google.com/file/d/1eOfwo5KP9q5KX-3Zs9vxLahyeliUjxUT/view";
const GITHUB_URL = "https://github.com/Mr-Nobody003";

const Navbar = ({ activeTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      className="fixed w-full top-0 z-50 px-4 sm:px-8 pt-4 pointer-events-none"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <nav
        className={`pointer-events-auto max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-[#050b16]/95 md:bg-[#030712]/85 md:backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "bg-[#050b16]/80 md:bg-white/[0.03] md:backdrop-blur-md border border-white/[0.06]"
        }`}
      >
        {/* Left: PacmanLoader + Brand Wordmark */}
        <a href="#hero" className="flex items-center gap-2 sm:gap-3 group clickable">
          <div className="w-10 sm:w-12 flex items-center justify-start overflow-visible">
            <PacmanLoader
              size={12}
              color={activeTheme?.accentHex || "#2dd4bf"}
              speedMultiplier={1.2}
            />
          </div>
          <span className="font-display font-bold tracking-tight text-white text-sm sm:text-lg group-hover:text-teal-300 transition-colors">
            MARGAN
          </span>
        </a>

        {/* Desktop Pill Nav */}
        <div className="hidden md:flex items-center gap-1 bg-black/30 border border-white/[0.07] p-1 rounded-full">
          {links.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`relative px-3.5 py-1.5 text-xs lg:text-sm font-medium rounded-full transition-colors clickable ${
                  isActive ? "text-teal-200" : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-teal-500/15 border border-teal-400/30 shadow-[0_0_12px_rgba(45,212,191,0.18)]"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-teal-300 hover:border-teal-400/40 hover:bg-teal-500/10 transition-all clickable"
          >
            <FiGithub className="w-4 h-4" />
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-500/15 border border-teal-400/30 text-teal-300 hover:bg-teal-400 hover:text-[#030712] text-xs lg:text-sm font-semibold transition-all duration-200 clickable"
          >
            Resume
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg text-gray-300 hover:text-teal-300 hover:bg-white/5 transition-colors"
          >
            {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mt-2 max-w-6xl mx-auto rounded-2xl bg-[#050b16]/98 border border-white/10 p-4 shadow-2xl flex flex-col gap-1"
          >
            {links.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    setIsOpen(false);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-teal-500/15 text-teal-300 border border-teal-400/25"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-200 text-sm font-medium"
              >
                <FiGithub className="w-4 h-4" /> GitHub
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-teal-400 text-[#030712] text-sm font-semibold"
              >
                Resume <FiArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
