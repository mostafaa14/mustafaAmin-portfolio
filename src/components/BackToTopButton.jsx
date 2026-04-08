import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

const MotionButton = motion.button;
const easeOutCubic = (t) => 1 - (1 - t) ** 3;

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    const startY = window.scrollY;
    const duration = 650;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      window.scrollTo(0, startY * (1 - easedProgress));

      if (progress < 1) {
        window.requestAnimationFrame(animate);
      }
    };

    window.requestAnimationFrame(animate);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 280);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <MotionButton
      type="button"
      aria-label="Back to top"
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 rounded-full border border-cyan-300/40 bg-slate-900/85 p-3 text-cyan-300 shadow-[0_10px_25px_rgba(8,145,178,0.25)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:text-cyan-200 ${
        isVisible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: isVisible ? 1 : 0.8, opacity: isVisible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.94 }}
    >
      <FaArrowUp className="h-5 w-5" aria-hidden="true" />
    </MotionButton>
  );
}
