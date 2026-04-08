import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const MotionHeader = motion.header;

const easeOutCubic = (t) => 1 - (1 - t) ** 3;

export default function Navbar({ items, activeSection }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  const scrollToSection = (sectionId, event) => {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }

    const navbarOffset = 96;
    const startY = window.scrollY;
    const targetY = section.getBoundingClientRect().top + startY - navbarOffset;
    const distance = targetY - startY;
    const duration = 650;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      window.scrollTo(0, startY + distance * easedProgress);

      if (progress < 1) {
        window.requestAnimationFrame(animate);
      }
    };

    window.requestAnimationFrame(animate);
    window.history.replaceState(null, "", `#${sectionId}`);
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined;
    }

    const handleOutsideClick = (event) => {
      const menuContainer = mobileMenuRef.current;
      if (!menuContainer) {
        return;
      }

      if (!menuContainer.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [isMobileMenuOpen]);

  return (
    <MotionHeader
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/50 bg-slate-950/70 backdrop-blur-xl"
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-4 md:px-10">
        <Link
          to="/#home"
          onClick={(event) => scrollToSection("home", event)}
          className="text-base font-semibold tracking-[0.2em] text-cyan-300 md:text-lg"
        >
          Mustafa Amin
        </Link>
        <div ref={mobileMenuRef} className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-200 md:hidden"
          >
            {isMobileMenuOpen ? <FaTimes className="h-5 w-5" aria-hidden="true" /> : <FaBars className="h-5 w-5" aria-hidden="true" />}
          </button>

          <ul className="hidden items-center gap-1 rounded-full border border-slate-800 bg-slate-900/70 p-1 md:flex md:gap-2">
            {items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    to={`/#${item.id}`}
                    onClick={(event) => scrollToSection(item.id, event)}
                    className={`rounded-full px-3 py-1.5 text-sm transition-all duration-300 ${
                      isActive
                        ? "bg-cyan-400/20 text-cyan-300 shadow-[0_0_0_1px_rgba(34,211,238,0.35)]"
                        : "text-slate-300 hover:text-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mb-4 rounded-2xl border border-slate-800 bg-slate-900/95 p-3 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={`mobile-${item.id}`}>
                    <Link
                      to={`/#${item.id}`}
                      onClick={(event) => scrollToSection(item.id, event)}
                      className={`block rounded-lg px-3 py-2 text-sm transition ${
                        isActive ? "bg-cyan-400/20 text-cyan-300" : "text-slate-200 hover:bg-slate-800"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionHeader>
  );
}
