import { FiArrowUp } from "react-icons/fi";

const Footer = () => {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#02050d] py-8 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-400 font-mono">
        <div>
          © {new Date().getFullYear()}{" "}
          <span className="text-teal-400 font-semibold">Margan Das</span>. Built
          with React &amp; Tailwind.
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://www.freecounterstat.com"
            title="web page counter"
            target="_blank"
            rel="noreferrer"
            className="opacity-65 hover:opacity-100 transition-opacity"
          >
            <img
              src="https://counter1.optistats.ovh/private/freecounterstat.php?c=nzyskft3eda6sbdnf7ylkd584fks91bg"
              alt="web page counter"
              className="h-5 rounded"
            />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-gray-300 hover:text-teal-300 hover:border-teal-400/40 transition-all clickable"
          >
            Top
            <FiArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
