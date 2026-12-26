import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { Code2, ExternalLink, Github, Info, Star, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { isValidUrl } from '../utils/projectHelpers';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    lenis?.stop();
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lenis, project, onClose]);

  const hasGithub = isValidUrl(project?.githubUrl);
  const hasLive = isValidUrl(project?.liveUrl);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-obsidian/92 md:bg-obsidian/86 md:backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 [transform:translateZ(0)]"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-xl bg-surface border border-chrome/20 shadow-[0_32px_80px_rgba(0,0,0,0.85)]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3 bg-obsidian/96 border-b border-chrome/12">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-chrome/65">
                <span className="text-signal">{project.category}</span>
                {project.featured && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-signal text-white font-bold text-[10px]">
                    <Star className="w-2.5 h-2.5 fill-current" />
                    Featured
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg flex items-center justify-center border border-chrome/20 text-chrome hover:border-signal hover:text-signal transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full bg-obsidian border-b border-chrome/12 overflow-hidden">
              {project.image && !imageError ? (
                <img
                  src={project.image}
                  alt={project.imageCaption ? `${project.title} — ${project.imageCaption}` : project.title}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full retro-dot-bg flex flex-col items-center justify-center gap-2">
                  <Code2 className="w-10 h-10 text-signal" />
                  <span className="font-mono text-xs text-chrome/65 uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>
              )}
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold chrome-heading leading-tight"
                >
                  {project.title}
                </h3>
                {project.imageCaption && (
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-chrome/40">
                    Visual: {project.imageCaption}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base text-chrome/70 leading-relaxed">
                {project.description}
              </p>

              {project.statusNote && (
                <div className="px-3.5 py-2.5 rounded-lg border border-signal/40 bg-signal/10 flex items-start gap-2.5 text-xs font-mono text-chrome/90">
                  <Info className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                  <span>{project.statusNote}</span>
                </div>
              )}

              <div>
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-signal mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-obsidian border border-chrome/14 font-mono text-xs text-chrome"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-chrome/12">
                {hasGithub && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-md bg-signal text-white font-mono text-xs font-bold uppercase tracking-wider signal-glow hover:brightness-110 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {hasLive && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-md border border-signal text-signal font-mono text-xs uppercase tracking-wider hover:bg-signal hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live Demo</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto min-h-[44px] px-4 rounded-md border border-chrome/20 text-chrome/65 font-mono text-xs uppercase tracking-wider hover:text-chrome hover:border-chrome/50 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
