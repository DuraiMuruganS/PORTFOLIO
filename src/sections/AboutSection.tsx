import { motion, useReducedMotion } from 'framer-motion';
import { CardReveal } from '../components/CardReveal';
import { SectionHeading } from '../components/SectionHeading';
import { CERTIFICATIONS } from '../data/certifications';
import { INTERNSHIPS } from '../data/experience';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { STUDIO_EASE, VIEWPORT_ONCE } from '../utils/motion';

export function AboutSection() {
  const reducedMotion = useReducedMotion();

  const stats = [
    { value: String(PROJECTS.length).padStart(2, '0'), label: 'Public Projects' },
    { value: String(INTERNSHIPS.length).padStart(2, '0'), label: 'Internships' },
    { value: String(CERTIFICATIONS.length).padStart(2, '0'), label: 'Certifications' },
    { value: '7.81', label: 'Current CGPA' },
  ];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-obsidian border-b border-chrome/14 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="01"
          label="Profile Feature"
          title="Building software with clarity & craft."
          subtitle="Sethu Institute of Technology · Computer Science and Business Systems (2023–2027)."
        />

        {/* Editorial 2-column magazine spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Pull-quote column */}
          <motion.blockquote
            initial={reducedMotion ? undefined : { opacity: 0, y: 24, clipPath: 'inset(0% 0% 18% 0%)' }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.68, ease: STUDIO_EASE }}
            className="lg:col-span-5 font-serif italic text-[1.35rem] sm:text-2xl lg:text-[2.1rem] leading-[1.26] text-white"
          >
            <span className="text-signal text-4xl leading-none mr-1">&ldquo;</span>
            {PROFILE.aboutLead}
          </motion.blockquote>

          {/* Body paragraphs column */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.64, delay: 0.1, ease: STUDIO_EASE }}
            className="lg:col-span-7 md:columns-2 gap-8 space-y-5 text-sm sm:text-[15px] text-chrome/65 leading-[1.75]"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="break-inside-avoid">
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>

        {/* 4-column editorial stat strip with staggered CardReveal */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-chrome/14 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:gap-x-0 divide-x-0 lg:divide-x divide-chrome/12">
          {stats.map((stat, idx) => (
            <CardReveal
              key={stat.label}
              delay={idx * 0.08}
              variant="up"
              sweep
              className="pt-5 lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <div className="font-serif italic text-[clamp(2.5rem,7vw,3.75rem)] leading-none text-white tabular-nums">
                {stat.value}
                <span className="text-signal text-3xl">.</span>
              </div>
              <div className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-chrome/55">
                {stat.label}
              </div>
            </CardReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
