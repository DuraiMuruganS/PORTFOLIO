import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { Menu, X } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certs' },
];

export function Navbar() {
  const scrollTimerRef = useRef<number | null>(null);
  const lenis = useLenis();
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 220;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveId((prev) => (prev === 'contact' ? prev : 'contact'));
        return;
      }

      if (window.scrollY < 180) {
        setActiveId((prev) => (prev === 'home' ? prev : 'home'));
        return;
      }

      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    document.body.style.overflow = 'hidden';
    lenis?.stop();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lenis, mobileOpen]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleDesktopNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
  };

  const handleMobileNavClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    event.stopPropagation();

    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    setMobileOpen(false);
    setActiveId(id);

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }

    scrollTimerRef.current = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        lenis?.start();
        if (lenis && !prefersReduced) {
          lenis.scrollTo(id === 'home' ? 0 : target, {
            offset: id === 'home' ? 0 : -64,
            duration: 0.9,
          });
        } else {
          const targetTop =
            id === 'home'
              ? 0
              : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 68);
          window.scrollTo({ top: targetTop, behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      }
      scrollTimerRef.current = null;
    }, 50);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-250 [transform:translateZ(0)] ${
          scrolled || mobileOpen
            ? 'bg-obsidian/96 md:backdrop-blur-sm border-b border-chrome/14'
            : 'bg-gradient-to-b from-obsidian/85 to-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4"
        >
          {/* Editorial Masthead Wordmark */}
          <a
            href="#home"
            onClick={(event) => {
              if (mobileOpen) handleMobileNavClick(event, 'home');
              else handleDesktopNavClick('home');
            }}
            className="font-serif italic text-[1.15rem] sm:text-2xl tracking-[-0.01em] text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
            aria-label="Durai Murugan S — Back to top"
          >
            Durai Murugan<span className="text-signal">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            <ul className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => handleDesktopNavClick(item.id)}
                      className={`relative py-1 font-mono text-[10.5px] uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${
                        isActive ? 'text-white' : 'text-chrome/60 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="editorial-nav-line"
                          className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-signal"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href="#contact"
              onClick={() => handleDesktopNavClick('contact')}
              className="inline-flex items-center justify-center h-9 px-5 rounded bg-signal text-white font-mono text-[11px] font-bold uppercase tracking-[0.18em] hover:brightness-110 transition-all whitespace-nowrap"
            >
              Contact
            </a>
          </div>

          {/* Mobile toggle */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center border border-chrome/20 bg-obsidian/90 text-chrome hover:border-signal hover:text-signal transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="lg:hidden overflow-hidden border-t border-chrome/14 bg-obsidian"
            >
              <ul className="px-5 py-4 divide-y divide-chrome/10 max-h-[calc(100dvh-4rem)] overflow-y-auto">
                {[{ id: 'home', label: 'Home' }, ...NAV_ITEMS, { id: 'contact', label: 'Contact' }].map((item, idx) => {
                  const isActive = activeId === item.id;
                  const isContact = item.id === 'contact';
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => handleMobileNavClick(event, item.id)}
                        className={`flex items-center justify-between min-h-[50px] py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                          isContact
                            ? 'text-signal font-bold'
                            : isActive
                              ? 'text-white font-semibold'
                              : 'text-chrome/70 hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-[10px] text-chrome/40">
                          {String(idx).padStart(2, '0')}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-16 z-40 bg-obsidian/75 lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
