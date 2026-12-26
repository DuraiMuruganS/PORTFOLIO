import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { STUDIO_EASE, VIEWPORT_ONCE, useResponsiveMotion } from '../utils/motion';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale';

interface CardRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  /** Shows a subtle Signal Orange sweep hairline along the top edge as the card reveals */
  sweep?: boolean;
  /** Renders the outer wrapper as a specific semantic element (default: div) */
  as?: 'div' | 'article';
}

export function CardReveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
  sweep = true,
  as = 'div',
}: CardRevealProps) {
  const reducedMotion = useReducedMotion();
  const { isMobile } = useResponsiveMotion();

  const offset = isMobile ? 18 : 28;
  const duration = isMobile ? 0.5 : 0.68;

  const initialState = reducedMotion
    ? undefined
    : variant === 'left'
      ? {
          opacity: 0,
          x: -offset,
          clipPath: 'inset(0% 14% 0% 0% round 12px)',
        }
      : variant === 'right'
        ? {
            opacity: 0,
            x: offset,
            clipPath: 'inset(0% 0% 0% 14% round 12px)',
          }
        : variant === 'scale'
          ? {
              opacity: 0,
              y: offset * 0.65,
              scale: 0.96,
              clipPath: 'inset(8% 0% 0% 0% round 12px)',
            }
          : {
              opacity: 0,
              y: offset,
              clipPath: 'inset(0% 0% 16% 0% round 8px)',
            };

  const revealedState = reducedMotion
    ? undefined
    : {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        clipPath: 'inset(0% 0% 0% 0% round 12px)',
      };

  const MotionTag = as === 'article' ? motion.article : motion.div;

  return (
    <MotionTag
      initial={initialState}
      whileInView={revealedState}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: STUDIO_EASE }}
      className={`relative ${className}`}
    >
      {children}

      {sweep && !reducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0.95 }}
          whileInView={{ scaleX: 1, opacity: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{
            scaleX: { duration: duration * 0.72, delay: delay + 0.04, ease: STUDIO_EASE },
            opacity: { duration: 0.45, delay: delay + duration * 0.65, ease: 'easeOut' },
          }}
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-signal origin-left z-20"
        />
      )}
    </MotionTag>
  );
}
