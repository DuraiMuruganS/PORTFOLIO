import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 420;
      setVisible((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis && !reduced) {
      lenis.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      {/* Top hairline scroll progress bar (Signal Orange GPU-only scaleX) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%', transform: 'translateZ(0)' }}
        className="fixed top-0 inset-x-0 h-[2px] bg-signal shadow-[0_0_12px_rgba(240,74,36,0.75)] z-[60] pointer-events-none will-change-transform"
      />

      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-40 w-11 h-11 min-w-[44px] min-h-[44px] rounded-md bg-signal text-white signal-glow hover:brightness-110 transition-all flex items-center justify-center cursor-pointer [transform:translateZ(0)]"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
