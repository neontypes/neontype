import { useEffect, useState } from 'react';

const STRICT_TOUCH = '(hover: none) and (pointer: coarse)';
const ANY_COARSE = '(any-pointer: coarse)';

// Sticky module-level flag: once a real touch is observed, every component
// (current and future mounts) sees isTouch immediately — no re-detection delay.
let touchConfirmed = false;

function detectTouch(): boolean {
  if (touchConfirmed) return true;
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  if (window.matchMedia(STRICT_TOUCH).matches) return true;
  // hybrid devices / misreporting browsers: coarse pointer + real touch hardware
  if (window.matchMedia(ANY_COARSE).matches && (navigator.maxTouchPoints ?? 0) > 0) return true;
  return false;
}

export function useIsTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState<boolean>(detectTouch);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia(STRICT_TOUCH);
    const onChange = () => setIsTouch(detectTouch());
    mql.addEventListener('change', onChange);
    const onTouch = () => {
      touchConfirmed = true;
      setIsTouch(true);
    };
    window.addEventListener('touchstart', onTouch, { once: true, passive: true });
    return () => {
      mql.removeEventListener('change', onChange);
      window.removeEventListener('touchstart', onTouch);
    };
  }, []);

  return isTouch;
}
