import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { CardReveal } from '../components/CardReveal';
import { SectionHeading } from '../components/SectionHeading';
import { EDUCATION } from '../data/profile';

// Desktop symmetric zig-zag path flowing from top center -> right bend -> node 1 (left) -> node 2 (right) -> bottom center
const DESKTOP_ZIGZAG_PATH =
  'M 50 0 L 50 10 L 62 24 L 46 38 L 54 62 L 38 76 L 50 90 L 50 100';

// Mobile compact vertical zig-zag running cleanly down the left rail
const MOBILE_ZIGZAG_PATH =
  'M 16 0 L 16 10 L 28 24 L 8 38 L 28 62 L 8 76 L 16 90 L 16 100';

export function EducationSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Milestone node light-up opacity/scale driven purely by MotionValues (zero re-renders)
  const nodeOneGlow = useTransform(smoothProgress, [0.22, 0.38], [0, 1]);
  const nodeTwoGlow = useTransform(smoothProgress, [0.58, 0.74], [0, 1]);
  const nodeOneScale = useTransform(smoothProgress, [0.22, 0.38], [0.75, 1.15]);
  const nodeTwoScale = useTransform(smoothProgress, [0.58, 0.74], [0.75, 1.15]);

  const nodeGlows = [nodeOneGlow, nodeTwoGlow];
  const nodeScales = [nodeOneScale, nodeTwoScale];

  return (
    <section
      id="education"
      className="relative py-20 sm:py-28 bg-obsidian border-b border-chrome/14 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="05"
          label="Academics"
          title="Education & milestones."
          subtitle="Scroll to trace the journey across college and higher secondary milestones."
        />

        <div ref={timelineRef} className="relative pt-6 pb-8 md:py-12">
          {/* DESKTOP — Center Scroll-Colored Zig-Zag Line */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-56 lg:w-72 h-full pointer-events-none"
            fill="none"
          >
            {/* Base dim Chrome Silver zig-zag track */}
            <path
              d={DESKTOP_ZIGZAG_PATH}
              stroke="rgba(205, 203, 202, 0.16)"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Soft Signal Orange glow halo stroke (GPU-friendly, zero drop-shadow repaint jank) */}
            <motion.path
              d={DESKTOP_ZIGZAG_PATH}
              stroke="#F04A24"
              strokeOpacity={0.28}
              strokeWidth="10"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={reducedMotion ? 1 : undefined}
              style={reducedMotion ? undefined : { pathLength: smoothProgress }}
            />
            {/* Scroll-driven Signal Orange (#F04A24) core zig-zag fill */}
            <motion.path
              d={DESKTOP_ZIGZAG_PATH}
              stroke="#F04A24"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={reducedMotion ? 1 : undefined}
              style={reducedMotion ? undefined : { pathLength: smoothProgress }}
            />
          </svg>

          {/* MOBILE — Left Rail Scroll-Colored Zig-Zag Line */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 100"
            preserveAspectRatio="none"
            className="md:hidden absolute inset-y-0 left-0 w-9 h-full pointer-events-none"
            fill="none"
          >
            <path
              d={MOBILE_ZIGZAG_PATH}
              stroke="rgba(205, 203, 202, 0.16)"
              strokeWidth="2.2"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              d={MOBILE_ZIGZAG_PATH}
              stroke="#F04A24"
              strokeOpacity={0.28}
              strokeWidth="8.5"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={reducedMotion ? 1 : undefined}
              style={reducedMotion ? undefined : { pathLength: smoothProgress }}
            />
            <motion.path
              d={MOBILE_ZIGZAG_PATH}
              stroke="#F04A24"
              strokeWidth="2.8"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={reducedMotion ? 1 : undefined}
              style={reducedMotion ? undefined : { pathLength: smoothProgress }}
            />
          </svg>

          {/* Alternating Milestone Entries */}
          <div className="relative z-10 space-y-12 md:space-y-24">
            {EDUCATION.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              const glow = nodeGlows[idx] ?? nodeOneGlow;
              const scale = nodeScales[idx] ?? nodeOneScale;

              return (
                <div
                  key={entry.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center"
                >
                  {/* Desktop node sitting cleanly on the center zig-zag bend */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:flex absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-20 items-center justify-center ${
                      isLeft ? '-ml-[2px]' : 'ml-[2px]'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-obsidian border-2 border-chrome/35" />
                    <motion.span
                      style={{
                        opacity: reducedMotion ? 1 : glow,
                        scale: reducedMotion ? 1 : scale,
                      }}
                      className="absolute w-4 h-4 rounded-full bg-signal border-2 border-white shadow-[0_0_20px_rgba(240,74,36,0.9)]"
                    />
                  </div>

                  {/* Mobile node sitting along the left zig-zag rail */}
                  <div
                    aria-hidden="true"
                    className="md:hidden absolute top-8 left-[16px] -translate-x-1/2 z-20 flex items-center justify-center"
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-obsidian border-2 border-chrome/35" />
                    <motion.span
                      style={{
                        opacity: reducedMotion ? 1 : glow,
                        scale: reducedMotion ? 1 : scale,
                      }}
                      className="absolute w-3.5 h-3.5 rounded-full bg-signal border-2 border-white shadow-[0_0_16px_rgba(240,74,36,0.9)]"
                    />
                  </div>

                  {/* Milestone Card */}
                  <CardReveal
                    as="article"
                    delay={idx * 0.1}
                    variant={isLeft ? 'left' : 'right'}
                    sweep
                    className={`group ml-12 md:ml-0 rounded-xl bg-surface border border-chrome/15 hover:border-signal/65 transition-colors p-6 sm:p-8 flex flex-col gap-5 overflow-hidden ${
                      isLeft
                        ? 'md:col-start-1 md:mr-14 lg:mr-20'
                        : 'md:col-start-2 md:ml-14 lg:ml-20'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-serif italic text-3xl sm:text-4xl text-signal leading-none tabular-nums">
                        {entry.period}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-obsidian border border-chrome/14 font-mono text-[10px] uppercase tracking-[0.18em] text-chrome/65">
                        {entry.field}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                      {entry.degree}
                    </h3>

                    {/* Original logo on left side of institution name */}
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-chrome/25 group-hover:border-signal/80 transition-colors bg-white p-1 shrink-0 flex items-center justify-center shadow-[0_6px_20px_rgba(0,0,0,0.4)]">
                        <img
                          src={entry.logo}
                          alt={entry.logoAlt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <p className="text-sm sm:text-base font-medium text-chrome/85 leading-snug">
                        {entry.institution}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-chrome/12 flex items-center justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-chrome/45">
                        Performance
                      </span>
                      <span className="font-mono text-sm font-bold text-signal">
                        {entry.score}
                      </span>
                    </div>
                  </CardReveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
