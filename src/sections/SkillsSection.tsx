import { CardReveal } from '../components/CardReveal';
import { SectionHeading } from '../components/SectionHeading';
import { SKILL_CATEGORIES } from '../data/skills';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 bg-surface border-b border-chrome/14 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="02"
          label="Capabilities Index"
          title="Technical repertoire."
          subtitle="Core languages, frameworks, and tools applied across real projects."
        />

        {/* Editorial 2-Column Magazine Directory with CardReveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 lg:gap-x-20 border-t border-chrome/14">
          {SKILL_CATEGORIES.map((category, idx) => (
            <CardReveal
              key={category.id}
              as="article"
              delay={(idx % 2) * 0.09 + Math.floor(idx / 2) * 0.05}
              variant="up"
              sweep
              className="group py-8 sm:py-10 border-b border-chrome/14 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h3 className="font-serif italic text-2xl sm:text-3xl text-white group-hover:text-signal transition-colors">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[10.5px] tracking-[0.22em] text-chrome/40 shrink-0 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-chrome/55 leading-relaxed max-w-md">
                  {category.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-chrome/85">
                {category.skills.map((skill, sIdx) => (
                  <span key={skill.name} className="inline-flex items-center gap-3">
                    <span>{skill.name}</span>
                    {sIdx < category.skills.length - 1 && (
                      <span className="text-signal text-[9px]" aria-hidden="true">
                        •
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </CardReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
