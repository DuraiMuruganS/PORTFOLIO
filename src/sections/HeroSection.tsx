import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { STUDIO_EASE } from '../utils/motion';

const TYPING_PHRASES = [
  'Aspiring Software Developer',
  'Python, Java & SQL Builder',
  'Web, App & AI Engineer',
] as const;

interface HeroSectionProps {
  /** Triggers the landing page entrance choreography right as the loader begins revealing */
  revealed?: boolean;
}

export function HeroSection({ revealed = true }: HeroSectionProps) {
  const { text: typedText, reducedMotion: typingReduced } = useTypingEffect(TYPING_PHRASES, 55, 1900);
  const reducedMotion = useReducedMotion();
  const isShown = revealed || Boolean(reducedMotion);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] lg:h-[100dvh] lg:max-h-[960px] w-full bg-obsidian overflow-x-clip border-b border-chrome/14 grid grid-cols-1 lg:grid-cols-12"
    >
      {/* LEFT HALF — High-Contrast Editorial Magazine Typography */}
      <div className="relative z-10 lg:col-span-6 flex flex-col justify-between px-5 sm:px-8 lg:pl-12 xl:pl-16 lg:pr-8 pt-24 pb-6 sm:pt-28 sm:pb-8 lg:pt-24 lg:pb-10 order-1">
        {/* Center editorial masthead */}
        <div className="my-3 sm:my-6 lg:my-auto py-2">
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.72, delay: 0.16, ease: STUDIO_EASE }}
            className="leading-[0.98]"
          >
            <span className="block font-display font-bold uppercase tracking-[-0.04em] text-[clamp(2rem,8.4vw,3.85rem)] lg:text-[clamp(2.55rem,4.05vw,4.25rem)] whitespace-nowrap chrome-heading">
              DURAI MURUGAN
            </span>
            <span className="block font-display font-bold uppercase tracking-[-0.04em] text-[clamp(2rem,8.4vw,3.85rem)] lg:text-[clamp(2.55rem,4.05vw,4.25rem)] whitespace-nowrap chrome-heading">
              SANKAR
            </span>
            <span className="block font-serif italic font-normal text-[clamp(2.05rem,8vw,3.75rem)] lg:text-[clamp(2.5rem,3.95vw,4.15rem)] text-signal mt-1">
              Developer<span className="text-white">.</span>
            </span>
          </motion.h1>

          {/* Subtle role line */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.55, delay: 0.3, ease: STUDIO_EASE }}
            className="mt-4 sm:mt-5 font-serif italic text-lg sm:text-xl lg:text-[1.45rem] text-chrome/85 min-h-[1.75rem]"
          >
            <span>{typingReduced ? PROFILE.title : typedText}</span>
            {!typingReduced && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.65, repeat: Infinity, repeatType: 'reverse' }}
                className="inline-block w-[2px] h-4 sm:h-5 bg-signal ml-1 align-middle"
              />
            )}
          </motion.div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.36, ease: STUDIO_EASE }}
            className="mt-3.5 sm:mt-4 max-w-md text-[13.5px] sm:text-[15px] lg:text-base text-chrome/60 leading-relaxed"
          >
            &ldquo;{PROFILE.tagline}&rdquo; — Building practical web applications, backend APIs,
            and AI-based software solutions.
          </motion.p>

          {/* Primary editorial actions */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.58, delay: 0.42, ease: STUDIO_EASE }}
            className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[46px] px-5 sm:px-6 rounded bg-signal text-white font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] signal-glow hover:brightness-110 transition-all"
            >
              <span>View Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[46px] px-4 sm:px-5 rounded border border-chrome/22 text-chrome font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] hover:border-signal hover:text-signal transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom social directory & scroll cue */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.55, delay: 0.48, ease: STUDIO_EASE }}
          className="pt-4 sm:pt-5 border-t border-chrome/14 flex flex-wrap items-center justify-between gap-3 sm:gap-4"
        >
          <div className="flex items-center gap-4 sm:gap-5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.15em] text-chrome/60">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-1.5 min-h-[44px] hover:text-[#FFFFFF] active:text-[#FFFFFF] focus-visible:text-[#FFFFFF] transition-colors"
            >
              <Github className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110 group-active:scale-110" />
              <span>GitHub</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 bottom-2 h-[1.5px] bg-[#FFFFFF] origin-left scale-x-0 group-hover:scale-x-100 group-active:scale-x-100 transition-transform duration-300"
              />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-1.5 min-h-[44px] hover:text-[#0A66C2] active:text-[#0A66C2] focus-visible:text-[#0A66C2] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110 group-active:scale-110" />
              <span>LinkedIn</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 bottom-2 h-[1.5px] bg-[#0A66C2] origin-left scale-x-0 group-hover:scale-x-100 group-active:scale-x-100 transition-transform duration-300"
              />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="group relative inline-flex items-center gap-1.5 min-h-[44px] hover:text-[#EA4335] active:text-[#EA4335] focus-visible:text-[#EA4335] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110 group-active:scale-110" />
              <span>Email</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 bottom-2 h-[1.5px] bg-[#EA4335] origin-left scale-x-0 group-hover:scale-x-100 group-active:scale-x-100 transition-transform duration-300"
              />
            </a>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="hidden sm:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-chrome/50 hover:text-signal transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>

      {/* RIGHT HALF — Full-Height Dramatic Split-Screen Portrait (second on mobile, right on desktop) */}
      <div className="relative lg:col-span-6 order-2 min-h-[40dvh] max-h-[58dvh] aspect-[1061/1239] w-full max-w-[460px] mx-auto lg:max-w-none lg:mx-0 lg:aspect-auto lg:h-full lg:max-h-none lg:min-h-0 bg-obsidian overflow-hidden">
        <motion.img
          src="/profile.jpg"
          alt={PROFILE.name}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          initial={reducedMotion ? false : { scale: 1.05, opacity: 0.75 }}
          animate={isShown ? { scale: 1, opacity: 1 } : { scale: 1.05, opacity: 0.75 }}
          transition={{ duration: 0.95, delay: 0.08, ease: STUDIO_EASE }}
          className="w-full h-full object-cover object-top"
        />

        {/* Subtle editorial gradient seam merging left edge & bottom edge into #080808 */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-obsidian via-obsidian/55 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent pointer-events-none"
        />
      </div>
    </section>
  );
}
