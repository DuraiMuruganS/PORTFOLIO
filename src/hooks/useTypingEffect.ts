import { useEffect, useState } from 'react';

export function useTypingEffect(phrases: readonly string[], typingSpeed = 62, pauseMs = 1900) {
  const [text, setText] = useState(phrases[0] ?? '');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion || phrases.length === 0) {
      setText(phrases[0] ?? '');
      return;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let delay = isDeleting ? typingSpeed / 2 : typingSpeed;

    if (!isDeleting && text === currentPhrase) {
      delay = pauseMs;
    } else if (isDeleting && text === '') {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && text === currentPhrase) {
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setText(
          isDeleting
            ? currentPhrase.slice(0, text.length - 1)
            : currentPhrase.slice(0, text.length + 1)
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, pauseMs, reducedMotion]);

  return { text, reducedMotion };
}
