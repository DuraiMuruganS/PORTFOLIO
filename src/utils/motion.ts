import { useEffect, useState } from 'react';

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
};

export function useResponsiveMotion() {
  const [state, setState] = useState({ isMobile: false, isTouch: false });

  useEffect(() => {
    const mobileMq = window.matchMedia('(max-width: 767px)');
    const touchMq = window.matchMedia('(hover: none), (pointer: coarse)');
    const sync = () => {
      setState({
        isMobile: mobileMq.matches,
        isTouch: touchMq.matches,
      });
    };
    sync();
    mobileMq.addEventListener('change', sync);
    touchMq.addEventListener('change', sync);
    return () => {
      mobileMq.removeEventListener('change', sync);
      touchMq.removeEventListener('change', sync);
    };
  }, []);

  return {
    ...state,
    revealOffsetY: state.isMobile ? 14 : 22,
    revealDuration: state.isMobile ? 0.42 : 0.54,
  };
}
