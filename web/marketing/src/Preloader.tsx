import { useEffect } from 'react';
import { gsap } from 'gsap';
import { pauseScroll, reducedMotion, resumeScroll } from './smooth';

const MIN_SHOW = 1100; // long enough to read as a moment, not a flash
const SLOW_AFTER = 4000;
const GIVE_UP = 10000; // never trap someone behind the loader

/** Drives the preloader that index.html already painted, then hands over to the page. */
export function usePreloader(onReveal: () => void) {
  useEffect(() => {
    const el = document.getElementById('preloader');
    if (!el) {
      onReveal();
      return;
    }
    pauseScroll();
    let left = false;
    let tl: gsap.core.Timeline | undefined;
    let wait = 0;

    const leave = () => {
      if (left) return;
      left = true;
      window.clearTimeout(slow);
      window.clearTimeout(giveUp);
      wait = window.setTimeout(() => {
        el.classList.remove('is-slow');
        const done = () => {
          el.remove();
          resumeScroll();
        };
        if (reducedMotion()) {
          onReveal();
          done();
          return;
        }
        tl = gsap
          .timeline({ onComplete: done })
          .to('.pl-inner', { scale: 0.9, autoAlpha: 0, duration: 0.45, ease: 'power2.in' })
          .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
          .call(onReveal, [], '-=0.6');
      }, Math.max(0, MIN_SHOW - performance.now()));
    };

    const slow = window.setTimeout(() => el.classList.add('is-slow'), SLOW_AFTER);
    const giveUp = window.setTimeout(leave, GIVE_UP);
    const loaded = new Promise<void>(resolve => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', () => resolve(), { once: true });
    });
    Promise.all([loaded, document.fonts.ready]).then(leave);

    return () => {
      window.clearTimeout(slow);
      window.clearTimeout(giveUp);
      window.clearTimeout(wait);
      tl?.kill();
    };
  }, [onReveal]);
}
