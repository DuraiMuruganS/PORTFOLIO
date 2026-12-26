import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { STUDIO_EASE, VIEWPORT_ONCE } from '../utils/motion';

export function Footer() {
  const year = new Date().getFullYear();
  const reducedMotion = useReducedMotion();

  return (
    <footer className="bg-obsidian border-t border-chrome/14 py-8 sm:py-10 overflow-x-clip">
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.48, ease: STUDIO_EASE }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-chrome/45"
      >
        <span>
          &copy; {year} {PROFILE.name}
        </span>
        <span className="text-signal">Built for clarity &amp; speed</span>
      </motion.div>
    </footer>
  );
}
