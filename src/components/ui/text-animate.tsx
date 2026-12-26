import { useRef, type FC } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from 'framer-motion';

export type AnimationType =
  | 'fadeIn'
  | 'fadeInUp'
  | 'popIn'
  | 'shiftInUp'
  | 'rollIn'
  | 'whipIn'
  | 'whipInUp'
  | 'calmInUp';

export interface TextAnimateProps extends Omit<HTMLMotionProps<'h2'>, 'children'> {
  text: string;
  type?: AnimationType;
  delay?: number;
  duration?: number;
}

const animationVariants: Record<
  AnimationType,
  { container: Variants; child: Variants }
> = {
  fadeIn: {
    container: {
      hidden: { opacity: 0 },
      visible: (custom = 0) => ({
        opacity: 1,
        transition: { staggerChildren: 0.035, delayChildren: custom },
      }),
    },
    child: {
      hidden: { opacity: 0, y: 10 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          type: 'spring' as const,
          damping: 14,
          stiffness: 120,
        },
      },
    },
  },
  fadeInUp: {
    container: {
      hidden: { opacity: 0 },
      visible: (custom = 0) => ({
        opacity: 1,
        transition: { staggerChildren: 0.055, delayChildren: custom },
      }),
    },
    child: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.48 } },
    },
  },
  popIn: {
    container: {
      hidden: {},
      visible: (custom = 0) => ({
        transition: { staggerChildren: 0.03, delayChildren: custom },
      }),
    },
    child: {
      hidden: { opacity: 0, scale: 0 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { type: 'spring' as const, damping: 14, stiffness: 380 },
      },
    },
  },
  calmInUp: {
    container: {
      hidden: {},
      visible: (custom = 0) => ({
        transition: { staggerChildren: 0.012, delayChildren: custom },
      }),
    },
    child: {
      hidden: {
        y: '120%',
        transition: {
          ease: [0.455, 0.03, 0.515, 0.955] as const,
          duration: 0.65,
        },
      },
      visible: {
        y: 0,
        transition: {
          ease: [0.125, 0.92, 0.69, 0.975] as const,
          duration: 0.72,
        },
      },
    },
  },
  shiftInUp: {
    container: {
      hidden: {},
      visible: (custom = 0) => ({
        transition: { staggerChildren: 0.012, delayChildren: custom },
      }),
    },
    child: {
      hidden: {
        y: '115%',
        transition: {
          ease: [0.75, 0, 0.25, 1] as const,
          duration: 0.55,
        },
      },
      visible: {
        y: 0,
        transition: {
          duration: 0.68,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      },
    },
  },
  whipInUp: {
    container: {
      hidden: {},
      visible: (custom = 0) => ({
        transition: { staggerChildren: 0.014, delayChildren: custom },
      }),
    },
    child: {
      hidden: {
        y: '130%',
        transition: {
          ease: [0.455, 0.03, 0.515, 0.955] as const,
          duration: 0.42,
        },
      },
      visible: {
        y: 0,
        transition: {
          ease: [0.5, -0.15, 0.25, 1.05] as const,
          duration: 0.68,
        },
      },
    },
  },
  rollIn: {
    container: {
      hidden: {},
      visible: {},
    },
    child: {
      hidden: {
        opacity: 0,
        y: '0.28em',
      },
      visible: {
        opacity: 1,
        y: '0em',
        transition: {
          duration: 0.6,
          ease: [0.65, 0, 0.75, 1] as const,
        },
      },
    },
  },
  whipIn: {
    container: {
      hidden: {},
      visible: {},
    },
    child: {
      hidden: {
        opacity: 0,
        y: '0.35em',
      },
      visible: {
        opacity: 1,
        y: '0em',
        transition: {
          duration: 0.45,
          ease: [0.85, 0.1, 0.9, 1.2] as const,
        },
      },
    },
  },
};

export const TextAnimate: FC<TextAnimateProps> = ({
  text,
  type = 'whipInUp',
  delay = 0,
  duration,
  className = 'text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight chrome-heading leading-[1.08]',
  ...props
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <h2 className={className} aria-label={text}>
        {text}
      </h2>
    );
  }

  const { container, child } = animationVariants[type];
  const words = text.split(' ');
  const isWordCascade = type === 'rollIn' || type === 'whipIn';
  const charTransitionOverride = duration ? { duration } : undefined;

  let charOffset = 0;

  return (
    <motion.h2
      ref={ref}
      aria-label={text}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      custom={delay}
      variants={isWordCascade ? undefined : container}
      className={`flex flex-wrap gap-x-[0.26em] gap-y-[0.04em] ${className}`}
      {...props}
    >
      {words.map((word, wordIndex) => {
        const wordStart = charOffset;
        charOffset += word.length + 1;

        if (isWordCascade) {
          return (
            <motion.span
              key={`${word}-${wordIndex}`}
              aria-hidden="true"
              className="inline-flex overflow-hidden py-[0.06em] whitespace-nowrap"
              variants={container}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              transition={{
                delayChildren: delay + wordIndex * 0.09,
                staggerChildren: 0.024,
              }}
            >
              {Array.from(word).map((character, charIndex) => (
                <motion.span
                  key={`${wordStart + charIndex}`}
                  aria-hidden="true"
                  variants={child}
                  transition={charTransitionOverride}
                  className="inline-block"
                >
                  {character}
                </motion.span>
              ))}
            </motion.span>
          );
        }

        return (
          <span
            key={`${word}-${wordIndex}`}
            aria-hidden="true"
            className="inline-flex overflow-hidden py-[0.06em] whitespace-nowrap"
          >
            {Array.from(word).map((character, charIndex) => (
              <motion.span
                key={`${wordStart + charIndex}`}
                aria-hidden="true"
                variants={child}
                transition={charTransitionOverride}
                className="inline-block"
              >
                {character}
              </motion.span>
            ))}
          </span>
        );
      })}
    </motion.h2>
  );
};

export default TextAnimate;
