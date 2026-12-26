import { motion, useReducedMotion } from 'framer-motion';
import { STUDIO_EASE, VIEWPORT_ONCE, useResponsiveMotion } from '../utils/motion';
import { TextAnimate, type AnimationType } from './ui/text-animate';

interface SectionHeadingProps {
  index?: string;
  label: string;
  title: string;
  subtitle?: string;
  animationType?: AnimationType;
}

export function SectionHeading({
  index,
  label,
  title,
  subtitle,
  animationType = 'shiftInUp',
}: SectionHeadingProps) {
  const reducedMotion = useReducedMotion();
  const { revealOffsetY, revealDuration } = useResponsiveMotion();

  return (
    <motion.div
      initial={reducedMotion ? undefined : { opacity: 0, y: revealOffsetY * 0.45 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: revealDuration, ease: STUDIO_EASE }}
      className="mb-10 sm:mb-14 pb-6 border-b border-chrome/14 flex flex-col md:flex-row md:items-end justify-between gap-5"
    >
      <div className="max-w-3xl">
        <div className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-chrome/55 mb-3">
          {index && <span className="text-signal font-bold">{index}</span>}
          <span className="w-6 h-px bg-signal/70" aria-hidden="true" />
          <span>{label}</span>
        </div>

        <TextAnimate
          text={title}
          type={animationType}
          delay={0.04}
          className="text-[clamp(1.9rem,6vw,3.35rem)] font-serif italic font-normal tracking-[-0.015em] text-white leading-[1.06]"
        />
      </div>

      {subtitle && (
        <p className="max-w-xs text-xs sm:text-sm text-chrome/55 leading-relaxed md:text-right shrink-0">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
