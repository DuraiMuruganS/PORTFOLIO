import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CertificationEntry } from '../data/certifications';

interface CertificateModalProps {
  certification: CertificationEntry | null;
  onClose: () => void;
}

export function CertificateModal({ certification, onClose }: CertificateModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const lenis = useLenis();

  useEffect(() => {
    setActiveIndex(0);
  }, [certification?.id]);

  const total = certification?.certificates.length ?? 0;
  const isGrouped = total > 1;
  const current = certification?.certificates[activeIndex] ?? certification?.certificates[0];

  useEffect(() => {
    if (!certification) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (isGrouped && event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % total);
      }
      if (isGrouped && event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };

    document.body.style.overflow = 'hidden';
    lenis?.stop();
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certification, isGrouped, lenis, onClose, total]);

  return (
    <AnimatePresence>
      {certification && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-obsidian/94 md:bg-obsidian/88 md:backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 [transform:translateZ(0)]"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92dvh] flex flex-col overflow-hidden rounded-xl bg-surface border border-chrome/20 shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
          >
            {/* Sticky Header */}
            <div className="shrink-0 flex items-start justify-between gap-4 px-5 py-4 bg-obsidian/96 border-b border-chrome/12">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-chrome/55 mb-1">
                  <span className="text-signal font-bold">{certification.category}</span>
                  {certification.period && (
                    <>
                      <span className="text-chrome/25">·</span>
                      <span>{certification.period}</span>
                    </>
                  )}
                  {isGrouped && (
                    <>
                      <span className="text-chrome/25">·</span>
                      <span className="text-chrome/75 tabular-nums">
                        {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </span>
                    </>
                  )}
                </div>
                <h3
                  id="certificate-modal-title"
                  className="text-lg sm:text-xl font-bold text-white leading-snug"
                >
                  {certification.title}
                </h3>
                <p className="text-xs sm:text-sm text-chrome/55">{certification.issuer}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="shrink-0 w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg flex items-center justify-center border border-chrome/20 text-chrome hover:border-signal hover:text-signal transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Trio / Multi-certificate switcher bar */}
            {isGrouped && (
              <div className="shrink-0 flex items-center justify-between gap-3 px-5 border-b border-chrome/12 bg-obsidian/65">
                <div
                  role="tablist"
                  aria-label="Select certificate inside Trio"
                  className="flex items-center gap-1 sm:gap-2 overflow-x-auto"
                >
                  {certification.certificates.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.image}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setActiveIndex(idx)}
                        className={`relative min-h-[44px] px-3.5 sm:px-4 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
                          isActive ? 'text-white font-bold' : 'text-chrome/50 hover:text-chrome'
                        }`}
                      >
                        {item.label}
                        {isActive && (
                          <motion.span
                            layoutId="cert-tab-underline"
                            className="absolute left-0 right-0 bottom-0 h-[2px] bg-signal"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5 py-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                    aria-label="Previous certificate"
                    className="w-9 h-9 rounded border border-chrome/18 flex items-center justify-center text-chrome hover:border-signal hover:text-signal transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                    aria-label="Next certificate"
                    className="w-9 h-9 rounded border border-chrome/18 flex items-center justify-center text-chrome hover:border-signal hover:text-signal transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Certificate Image Stage */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-obsidian/70 p-4 sm:p-6 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.alt}
                  loading="eager"
                  decoding="async"
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-[65dvh] w-auto max-w-full object-contain rounded-md bg-white shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
                />
              </AnimatePresence>
            </div>

            {/* Footer Metadata Bar */}
            <div className="shrink-0 px-5 py-3.5 bg-obsidian/96 border-t border-chrome/12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-chrome/60">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                {current.date && (
                  <span>
                    <span className="text-chrome/35 mr-1.5">Date</span>
                    <span className="text-chrome">{current.date}</span>
                  </span>
                )}
                {current.score && (
                  <span>
                    <span className="text-chrome/35 mr-1.5">Score</span>
                    <span className="text-signal font-bold">{current.score}</span>
                  </span>
                )}
                {current.credentialId && (
                  <span className="break-all">
                    <span className="text-chrome/35 mr-1.5">ID</span>
                    <span className="text-chrome">{current.credentialId}</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="ml-auto min-h-[38px] px-4 rounded border border-chrome/20 text-chrome/70 hover:text-white hover:border-signal transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
