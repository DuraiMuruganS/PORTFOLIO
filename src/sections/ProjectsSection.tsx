import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, Github, Info, Star } from 'lucide-react';
import { CardReveal } from '../components/CardReveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE } from '../data/profile';
import { PROJECTS, type Project } from '../data/projects';
import { STUDIO_EASE, VIEWPORT_ONCE } from '../utils/motion';
import { isValidUrl } from '../utils/projectHelpers';

const ProjectModal = lazy(() =>
  import('../components/ProjectModal').then((mod) => ({ default: mod.ProjectModal })),
);

function PreviewArtwork({
  project,
  index,
  onInspect,
}: {
  project: Project;
  index: number;
  onInspect: (project: Project) => void;
}) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project.id]);

  return (
    <button
      type="button"
      onClick={() => onInspect(project)}
      aria-label={`Open full details for ${project.title}`}
      className="group/art relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-obsidian border border-chrome/14 hover:border-signal/60 transition-colors cursor-pointer block text-left"
    >
      {project.image && !imageError ? (
        <img
          src={project.image}
          alt={project.imageCaption ? `${project.title} — ${project.imageCaption}` : project.title}
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out md:group-hover/art:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full retro-dot-bg flex flex-col items-center justify-center gap-2">
          <Code2 className="w-9 h-9 text-signal" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-chrome/60">
            {project.category}
          </span>
        </div>
      )}

      {/* Corner index & featured tag */}
      <div className="absolute top-3 left-3 flex items-center gap-2">
        <span className="px-2.5 py-1 rounded bg-obsidian/92 border border-chrome/18 font-mono text-[10px] font-bold text-signal tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
        </span>
        {project.featured && (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-signal text-white font-mono text-[9.5px] font-bold uppercase tracking-wider">
            <Star className="w-2.5 h-2.5 fill-current" />
            Featured
          </span>
        )}
      </div>
    </button>
  );
}

function ProjectActions({
  project,
  onInspect,
}: {
  project: Project;
  onInspect: (project: Project) => void;
}) {
  const hasGithub = isValidUrl(project.githubUrl);
  const hasLive = isValidUrl(project.liveUrl);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => onInspect(project)}
        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded bg-signal text-white font-mono text-[11px] font-bold uppercase tracking-[0.15em] signal-glow hover:brightness-110 transition-all cursor-pointer"
      >
        <span>Details</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </button>
      {hasGithub && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded border border-chrome/20 text-chrome font-mono text-[11px] uppercase tracking-[0.15em] hover:border-[#FFFFFF] hover:text-[#FFFFFF] active:border-[#FFFFFF] active:text-[#FFFFFF] focus-visible:border-[#FFFFFF] focus-visible:text-[#FFFFFF] transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
          <span>Code</span>
        </a>
      )}
      {hasLive && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded border border-signal/60 text-signal font-mono text-[11px] uppercase tracking-[0.15em] hover:bg-signal hover:text-white transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Live</span>
        </a>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const reducedMotion = useReducedMotion();

  const activeProject = PROJECTS[selectedIndex] ?? PROJECTS[0];

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-obsidian border-b border-chrome/14 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="flex-1 [&>div]:mb-0">
            <SectionHeading
              index="03"
              label="Selected Works"
              title="Project Index."
              subtitle="Hover or select any project to preview its build, stack, and live links."
            />
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded border border-chrome/20 bg-surface text-chrome font-mono text-[11px] uppercase tracking-[0.16em] hover:border-[#FFFFFF] hover:text-[#FFFFFF] active:border-[#FFFFFF] active:text-[#FFFFFF] focus-visible:border-[#FFFFFF] focus-visible:text-[#FFFFFF] transition-colors shrink-0 self-start sm:self-end"
          >
            <Github className="w-4 h-4" />
            <span>All on GitHub</span>
          </a>
        </div>

        {/* DESKTOP — Interactive Preview Index (left list + sticky right showcase) */}
        <div className="mt-10 sm:mt-14 hidden lg:grid grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Left editorial project list */}
          <div className="col-span-5 border-t border-chrome/14">
            {PROJECTS.map((project, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <motion.button
                  key={project.id}
                  type="button"
                  initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: STUDIO_EASE }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onFocus={() => setSelectedIndex(idx)}
                  onClick={() => {
                    setSelectedIndex(idx);
                    setModalProject(project);
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative w-full py-6 px-4 border-b border-chrome/14 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isActive ? 'bg-surface/90' : 'hover:bg-surface/45'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-project-rail"
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-signal"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}

                  <div className="min-w-0 flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs font-bold tabular-nums transition-colors shrink-0 ${
                        isActive ? 'text-signal' : 'text-chrome/35 group-hover:text-chrome/70'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`text-lg xl:text-xl font-bold tracking-[-0.02em] leading-snug transition-colors truncate ${
                          isActive ? 'text-white' : 'text-chrome/75 group-hover:text-white'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="font-serif italic text-sm text-signal/85 mt-0.5">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'text-signal translate-x-0.5 -translate-y-0.5'
                        : 'text-chrome/30 group-hover:text-chrome'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Right sticky preview stage */}
          <div className="col-span-7 sticky top-24">
            <CardReveal
              variant="scale"
              sweep
              delay={0.08}
              className="rounded-xl bg-surface border border-chrome/14 p-6 xl:p-7 overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reducedMotion ? 0.1 : 0.24, ease: STUDIO_EASE }}
                  className="space-y-6"
                >
                  <PreviewArtwork
                    project={activeProject}
                    index={selectedIndex}
                    onInspect={setModalProject}
                  />

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif italic text-xl text-signal">
                        {activeProject.category}
                      </span>
                      {activeProject.imageCaption && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-chrome/40">
                          {activeProject.imageCaption}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl xl:text-3xl font-bold tracking-[-0.025em] text-white leading-tight">
                      {activeProject.title}
                    </h3>

                    <p className="text-sm xl:text-[15px] text-chrome/65 leading-relaxed">
                      {activeProject.description}
                    </p>

                    {activeProject.statusNote && (
                      <div className="px-3.5 py-2.5 rounded border border-signal/35 bg-signal/10 flex items-start gap-2.5 text-xs font-mono text-chrome/85">
                        <Info className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                        <span>{activeProject.statusNote}</span>
                      </div>
                    )}
                  </div>

                  {/* Dot-separated stack strip */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-chrome/70 pt-1">
                    {activeProject.technologies.map((tech, idx) => (
                      <span key={tech}>
                        {tech}
                        {idx < activeProject.technologies.length - 1 && (
                          <span className="text-signal ml-2.5">•</span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-chrome/12">
                    <ProjectActions project={activeProject} onInspect={setModalProject} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </CardReveal>
          </div>
        </div>

        {/* MOBILE & TABLET — Smooth Interactive Accordion Index with CardReveal */}
        <div className="mt-10 lg:hidden border-t border-chrome/14">
          {PROJECTS.map((project, idx) => {
            const isOpen = idx === mobileOpenIndex;
            return (
              <CardReveal
                key={project.id}
                delay={idx * 0.05}
                variant="up"
                sweep={isOpen}
                className="border-b border-chrome/14"
              >
                <button
                  type="button"
                  onClick={() => setMobileOpenIndex((prev) => (prev === idx ? -1 : idx))}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="min-w-0 flex items-baseline gap-3.5">
                    <span
                      className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                        isOpen ? 'text-signal' : 'text-chrome/40'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`text-lg sm:text-xl font-bold tracking-[-0.02em] leading-snug ${
                          isOpen ? 'text-white' : 'text-chrome/85'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="font-serif italic text-sm text-signal mt-0.5">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'text-signal rotate-90' : 'text-chrome/40'
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: STUDIO_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 space-y-4">
                        <PreviewArtwork
                          project={project}
                          index={idx}
                          onInspect={setModalProject}
                        />
                        <p className="text-sm text-chrome/65 leading-relaxed">
                          {project.description}
                        </p>
                        {project.statusNote && (
                          <div className="px-3 py-2 rounded border border-signal/35 bg-signal/10 flex items-start gap-2 text-[11px] font-mono text-chrome/85">
                            <Info className="w-3.5 h-3.5 text-signal shrink-0 mt-0.5" />
                            <span>{project.statusNote}</span>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-chrome/65">
                          {project.technologies.map((tech, tIdx) => (
                            <span key={tech}>
                              {tech}
                              {tIdx < project.technologies.length - 1 && (
                                <span className="text-signal ml-2.5">•</span>
                              )}
                            </span>
                          ))}
                        </div>
                        <ProjectActions project={project} onInspect={setModalProject} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardReveal>
            );
          })}
        </div>
      </div>

      {modalProject && (
        <Suspense fallback={null}>
          <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
        </Suspense>
      )}
    </section>
  );
}
