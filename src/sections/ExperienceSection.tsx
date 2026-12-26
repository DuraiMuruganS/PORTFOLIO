import { CardReveal } from '../components/CardReveal';
import { SectionHeading } from '../components/SectionHeading';
import { INTERNSHIPS } from '../data/experience';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 bg-surface border-b border-chrome/14 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="04"
          label="Experience"
          title="Industry internships."
        />

        <div className="border-t border-chrome/14">
          {INTERNSHIPS.map((item, idx) => (
            <CardReveal
              key={item.id}
              as="article"
              delay={idx * 0.1}
              variant={idx % 2 === 0 ? 'left' : 'right'}
              sweep
              className="group py-8 sm:py-11 border-b border-chrome/14 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <div className="md:col-span-3 font-serif italic text-xl sm:text-2xl lg:text-[1.75rem] text-signal">
                {item.duration}
              </div>

              <div className="md:col-span-6">
                <h3 className="text-xl sm:text-2xl lg:text-[1.85rem] font-bold tracking-[-0.02em] text-white group-hover:text-signal transition-colors">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-chrome/65">
                  {item.company}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right font-mono text-[10.5px] uppercase tracking-[0.2em] text-chrome/55">
                {item.domain}
              </div>
            </CardReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
