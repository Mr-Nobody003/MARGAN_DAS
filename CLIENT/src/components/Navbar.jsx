import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import PacmanLoader from "react-spinners/PacmanLoader";

const links = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 font-sans ${
        scrolled ? "bg-[#030712]/80 backdrop-blur-lg border-b border-white/10 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)]" : "bg-transparent py-5"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        {/* Left section: Pac-Man + Logo */}
        <div className="flex items-center gap-3 font-display">
          <PacmanLoader size={16} color="#2dd4bf" speedMultiplier={1.3} />
          <a
            href="#hero"
            className="text-white font-bold text-xl ml-10 tracking-tight hover:text-teal-400 transition-colors"
          >
            MARGAN
          </a>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 px-2 py-1.5 rounded-full">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-1.5 text-sm font-medium text-gray-300 hover:text-teal-300 hover:bg-white/10 rounded-full transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Counter on the right side */}
        <div className="hidden md:block">
          <a
            href="https://www.freecounterstat.com"
            title="web page counter"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img
              src="https://counter1.optistats.ovh/private/freecounterstat.php?c=nzyskft3eda6sbdnf7ylkd584fks91bg"
              alt="web page counter"
              className="h-6 rounded"
            />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-300 hover:text-teal-400"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-[#030712]/95 backdrop-blur-xl border-b border-white/10 flex flex-col items-center py-6 shadow-2xl"
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="py-3 text-lg font-medium text-gray-300 hover:text-teal-400 w-full text-center"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
