import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { CardReveal } from '../components/CardReveal';
import { PROFILE } from '../data/profile';
import { STUDIO_EASE, VIEWPORT_ONCE } from '../utils/motion';

export function ContactSection() {
  const reducedMotion = useReducedMotion();

  const channels = [
    {
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      external: false,
      icon: Mail,
      brandClass:
        'hover:text-[#EA4335] active:text-[#EA4335] focus-visible:text-[#EA4335]',
      barClass: 'bg-[#EA4335]',
    },
    {
      label: 'Phone',
      value: PROFILE.phone,
      href: PROFILE.phoneHref,
      external: false,
      icon: Phone,
      brandClass:
        'hover:text-[#22C55E] active:text-[#22C55E] focus-visible:text-[#22C55E]',
      barClass: 'bg-[#22C55E]',
    },
    {
      label: 'GitHub',
      value: PROFILE.githubHandle,
      href: PROFILE.githubUrl,
      external: true,
      icon: Github,
      brandClass:
        'hover:text-[#FFFFFF] active:text-[#FFFFFF] focus-visible:text-[#FFFFFF]',
      barClass: 'bg-[#FFFFFF]',
    },
    {
      label: 'LinkedIn',
      value: PROFILE.linkedinHandle,
      href: PROFILE.linkedinUrl,
      external: true,
      icon: Linkedin,
      brandClass:
        'hover:text-[#0A66C2] active:text-[#0A66C2] focus-visible:text-[#0A66C2]',
      barClass: 'bg-[#0A66C2]',
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-obsidian overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 52% 46% at 50% 85%, rgba(240, 74, 36, 0.13) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.26em] text-chrome/55 mb-5">
            <span className="text-signal font-bold">07</span>
            <span className="w-6 h-px bg-signal/70" aria-hidden="true" />
            <span>Back Cover</span>
          </div>

          <motion.h2
            initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: STUDIO_EASE }}
            className="text-[clamp(2.55rem,9vw,6.4rem)] leading-[0.98] tracking-[-0.03em]"
          >
            <span className="font-display font-bold uppercase chrome-heading">
              GET IN{' '}
            </span>
            <span className="font-serif italic font-normal text-signal">
              Touch.
            </span>
          </motion.h2>

          <motion.p
            initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.1, ease: STUDIO_EASE }}
            className="mt-5 max-w-lg text-sm sm:text-base text-chrome/60 leading-relaxed"
          >
            Open to entry-level Software Developer opportunities and internships. I&apos;d be happy
            to connect and discuss meaningful projects.
          </motion.p>

          <motion.a
            initial={reducedMotion ? undefined : { opacity: 0, y: 14, scale: 0.96 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.18, ease: STUDIO_EASE }}
            href={`mailto:${PROFILE.email}`}
            className="mt-8 inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded bg-signal text-white font-mono text-xs font-bold uppercase tracking-[0.2em] signal-glow hover:brightness-110 transition-all"
          >
            <Mail className="w-4 h-4" />
            <span>Say Hello</span>
          </motion.a>
        </div>

        {/* Clean horizontal hairline directory with CardReveal */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-chrome/14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {channels.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <CardReveal
                key={channel.label}
                delay={idx * 0.08}
                variant="up"
                sweep
              >
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className={`group relative flex flex-col gap-2 py-3 text-chrome/45 transition-colors ${channel.brandClass}`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-inherit transition-colors">
                    <span className="inline-flex items-center gap-2">
                      <Icon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110 group-active:scale-110" />
                      {channel.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5" />
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-chrome group-hover:text-inherit group-active:text-inherit break-all transition-colors">
                    {channel.value}
                  </div>
                  <span
                    aria-hidden="true"
                    className={`h-[1.5px] w-full origin-left scale-x-0 group-hover:scale-x-100 group-active:scale-x-100 transition-transform duration-300 ${channel.barClass}`}
                  />
                </a>
              </CardReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
