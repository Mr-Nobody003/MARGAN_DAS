import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import PacmanLoader from "react-spinners/PacmanLoader";
import { FiGithub, FiArrowUpRight, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { SEASONAL_THEMES } from "../themes/seasonalConfig";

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

const Navbar = ({ themeMode, setThemeMode, activeTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef(null);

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

  useEffect(() => {
    const handleOutside = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const themeOptions = [
    { id: "auto", name: "Auto (By Date)", emoji: "🗓️" },
    ...Object.values(SEASONAL_THEMES),
  ];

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
            ? "bg-[#030712]/85 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "bg-white/[0.03] backdrop-blur-md border border-white/[0.06]"
        }`}
      >
        {/* Left: PacmanLoader + Brand Wordmark */}
        <a href="#hero" className="flex items-center gap-2 sm:gap-3 group clickable">
          <div className="w-10 sm:w-12 flex items-center justify-start overflow-visible">
            <PacmanLoader size={12} color={activeTheme?.accentHex || "#2dd4bf"} speedMultiplier={1.2} />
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

        {/* Right Actions + Seasonal Theme Selector */}
        <div className="hidden md:flex items-center gap-2">
          {/* Theme Dropdown */}
          <div className="relative" ref={themeMenuRef}>
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              title="Switch Seasonal Theme"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-teal-400/40 text-xs text-gray-200 hover:text-teal-300 transition-all clickable"
            >
              <span>{activeTheme?.emoji || "⚡"}</span>
              <span className="hidden xl:inline font-mono">{activeTheme?.name}</span>
              <FiChevronDown className="w-3 h-3 text-gray-400" />
            </button>

            <AnimatePresence>
              {themeMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#070d19]/95 backdrop-blur-xl border border-white/10 p-1.5 shadow-2xl z-50"
                >
                  {themeOptions.map((opt) => {
                    const selected = themeMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setThemeMode(opt.id);
                          setThemeMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors clickable ${
                          selected
                            ? "bg-teal-500/15 text-teal-300 border border-teal-400/25"
                            : "text-gray-300 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{opt.emoji}</span>
                          <span>{opt.name}</span>
                        </span>
                        {selected && <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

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
            className="pointer-events-auto md:hidden mt-2 max-w-6xl mx-auto rounded-2xl bg-[#030712]/95 backdrop-blur-xl border border-white/10 p-4 shadow-2xl flex flex-col gap-1"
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

            {/* Mobile Theme Picker */}
            <div className="mt-2 pt-3 border-t border-white/10">
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-500 px-2 mb-2">
                Occasion Theme ({activeTheme?.emoji} {activeTheme?.name})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {themeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setThemeMode(opt.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      themeMode === opt.id
                        ? "bg-teal-500/15 border-teal-400/40 text-teal-300"
                        : "bg-white/[0.03] border-white/10 text-gray-300"
                    }`}
                  >
                    {opt.emoji} {opt.id === "auto" ? "Auto" : opt.name}
                  </button>
                ))}
              </div>
            </div>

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
