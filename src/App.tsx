import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import { BackToTop } from './components/BackToTop';
import { HelloLoader } from './components/HelloLoader';
import { Navbar } from './components/Navbar';
import { AboutSection } from './sections/AboutSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

const Footer = lazy(() =>
  import('./components/Footer').then((mod) => ({ default: mod.Footer })),
);

const LENIS_OPTIONS = {
  lerp: 0.08,
  smoothWheel: true,
  wheelMultiplier: 0.9,
  syncTouch: false,
  touchMultiplier: 1.5,
  autoRaf: true,
  anchors: { offset: -64 },
} as const;

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const handleRevealStart = useCallback(() => setHeroRevealed(true), []);
  const handleLoaderComplete = useCallback(() => {
    setHeroRevealed(true);
    setShowLoader(false);
  }, []);

  const content = (
    <MotionConfig reducedMotion="user">
      {showLoader && (
        <HelloLoader
          onRevealStart={handleRevealStart}
          onComplete={handleLoaderComplete}
        />
      )}

      <div
        inert={showLoader}
        className="min-h-[100dvh] bg-obsidian text-chrome flex flex-col overflow-x-clip"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:bg-signal focus:text-white focus:font-mono focus:text-xs focus:font-bold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <HeroSection revealed={heroRevealed} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <BackToTop />
      </div>
    </MotionConfig>
  );

  if (reducedMotion) {
    return content;
  }

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      {content}
    </ReactLenis>
  );
}
