import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";

/**
 * Thin compositor-only reading progress line beneath the top bar
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="h-[2.5px] bg-[#C8962E] origin-right w-full"
      style={{ scaleX }}
    />
  );
}

/**
 * Floating Back-to-Top button appearing gently after scrolling down
 */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          aria-label="العودة إلى أعلى الصفحة"
          className="fixed bottom-24 md:bottom-6 left-4 sm:left-5 z-30 w-11 h-11 rounded-full bg-[#1B4332] text-[#FAF7F0] border border-[#2D6A4F] shadow-md hover:bg-[#23533E] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
