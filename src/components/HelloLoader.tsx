import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';

/**
 * Natural DOM order stays h-e-l-l-o-. for accurate kerning & accessibility,
 * while staggered delays roll every letter in from completely off the far-left
 * edge of the screen: "." -> o -> l -> l -> e -> h.
 */
const HELLO_LETTERS = [
  { char: 'h', delay: 0.74, duration: 0.78, rotate: -630, extraX: 0, accent: false },
  { char: 'e', delay: 0.6, duration: 0.8, rotate: -720, extraX: 40, accent: false },
  { char: 'l', delay: 0.46, duration: 0.82, rotate: -810, extraX: 80, accent: false },
  { char: 'l', delay: 0.32, duration: 0.84, rotate: -900, extraX: 120, accent: false },
  { char: 'o', delay: 0.18, duration: 0.86, rotate: -990, extraX: 160, accent: false },
  { char: '.', delay: 0.04, duration: 0.88, rotate: -1080, extraX: 200, accent: true },
] as const;

const GRID_COLS = 4;
const GRID_ROWS = 4;
const TOTAL_TILES = GRID_COLS * GRID_ROWS;
const ROLL_EASE = [0.16, 1, 0.3, 1] as const;
const SILKY_EASE = [0.22, 1, 0.36, 1] as const;

interface HelloLoaderProps {
  /** Fires right as the exit dissolve begins so the Hero starts revealing in sync */
  onRevealStart: () => void;
  /** Fires once the loader completes and can unmount cleanly */
  onComplete: () => void;
}

export function HelloLoader({ onRevealStart, onComplete }: HelloLoaderProps) {
  const reducedMotion = useReducedMotion();
  const lenis = useLenis();
  const [exiting, setExiting] = useState(false);

  // Measure distance from centered word past the far-left viewport edge on any screen size
  const [leftEdgeOffset] = useState(() =>
    typeof window !== 'undefined' ? Math.ceil(window.innerWidth * 0.62 + 160) : 1100,
  );

  // Lock scrolling & pause Lenis while the loader is active
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();
    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [lenis]);

  // Exact 3.0s total: .->o->l->l->e->h finish rolling at 1.52s, hold to 2.18s, reveal finishes at 3.00s
  useEffect(() => {
    if (reducedMotion) {
      const fadeTimer = window.setTimeout(() => {
        onRevealStart();
        setExiting(true);
      }, 280);
      const doneTimer = window.setTimeout(onComplete, 540);
      return () => {
        window.clearTimeout(fadeTimer);
        window.clearTimeout(doneTimer);
      };
    }

    const exitTimer = window.setTimeout(() => {
      onRevealStart();
      setExiting(true);
    }, 2180);

    // Final tile delay (6 * 0.05s = 0.30s) + duration (0.52s) = 0.82s -> 2.18 + 0.82 = 3.00s
    const doneTimer = window.setTimeout(onComplete, 3000);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, onRevealStart, reducedMotion]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      initial={{ opacity: 1 }}
      animate={reducedMotion ? { opacity: exiting ? 0 : 1 } : { opacity: 1 }}
      transition={reducedMotion ? { duration: 0.22, ease: 'easeOut' } : undefined}
      className={`fixed inset-0 z-[100] h-[100dvh] overflow-hidden select-none flex items-center justify-center [transform:translateZ(0)] ${
        exiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      <span className="sr-only">Loading</span>

      {/* Lightweight 4x4 diagonal tile dissolve (pure GPU opacity + scale) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-4 grid-rows-4 pointer-events-none"
      >
        {Array.from({ length: TOTAL_TILES }, (_, idx) => {
          const row = Math.floor(idx / GRID_COLS);
          const col = idx % GRID_COLS;
          const diag = row + col; // 0..6

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 1, scale: 1 }}
              animate={
                exiting && !reducedMotion
                  ? { opacity: 0, scale: 0.9 }
                  : { opacity: 1, scale: 1 }
              }
              transition={{
                duration: 0.52,
                delay: exiting ? diag * 0.05 : 0,
                ease: SILKY_EASE,
              }}
              className="w-[calc(100%+2px)] h-[calc(100%+2px)] bg-obsidian"
            />
          );
        })}
      </div>

      {/* Soft Signal Orange & Chrome ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.36, ease: SILKY_EASE }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 48% 52%, rgba(240, 74, 36, 0.14) 0%, transparent 48%), radial-gradient(circle at 60% 48%, rgba(205, 203, 202, 0.05) 0%, transparent 44%)',
        }}
      />

      {/* Frameless giant lowercase "hello." — rolls in from far-left screen edge at opacity: 1 */}
      <motion.div
        animate={
          exiting && !reducedMotion
            ? { opacity: 0, y: -12, scale: 0.95 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.36, ease: SILKY_EASE }}
        className="relative z-10 w-full flex flex-col items-center justify-center px-6"
      >
        <div
          aria-label="hello."
          className="inline-flex items-baseline font-display font-bold lowercase text-[clamp(3.6rem,15vw,9.2rem)] tracking-[-0.04em] leading-none text-chrome"
        >
          {HELLO_LETTERS.map((item, idx) => (
            <motion.span
              key={`${item.char}-${idx}`}
              aria-hidden="true"
              initial={
                reducedMotion
                  ? { x: 0, rotate: 0 }
                  : { x: -(leftEdgeOffset + item.extraX), rotate: item.rotate }
              }
              animate={{ x: 0, rotate: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0.01 }
                  : {
                      duration: item.duration,
                      delay: item.delay,
                      ease: ROLL_EASE,
                    }
              }
              style={{ transformOrigin: '50% 55%' }}
              className={`inline-block will-change-transform ${
                item.accent ? 'text-signal' : 'text-chrome'
              }`}
            >
              {item.char}
            </motion.span>
          ))}
        </div>

        {/* Soft ambient floor reflection beneath the rolling letters */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0.25 }}
            animate={{ opacity: 0.52, scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.12, ease: ROLL_EASE }}
            className="mt-5 w-[68%] h-3 rounded-full bg-[radial-gradient(ellipse,rgba(240,74,36,0.32)_0%,rgba(205,203,202,0.06)_48%,transparent_76%)] pointer-events-none"
          />
        )}
      </motion.div>
    </motion.div>
  );
}
