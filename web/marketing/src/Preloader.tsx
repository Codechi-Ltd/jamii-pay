import { useEffect } from 'react';
import { gsap } from 'gsap';
import { pauseScroll, reducedMotion, resumeScroll } from './smooth';

const MIN_SHOW = 1100; // long enough to read as a moment, not a flash
const SLOW_AFTER = 4000;
const GIVE_UP = 10000; // never trap someone behind the loader
const LIFT_MS = 900;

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
    let fade: gsap.core.Tween | undefined;
    let lift: Animation | undefined;
    let wait = 0;
    let frame = 0;
    // If the page is busy starting up, its animations wait for it instead of skipping ahead.
    gsap.ticker.lagSmoothing(100, 16);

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
          gsap.ticker.lagSmoothing(0); // Smooth scrolling needs the real time.
        };
        if (reducedMotion()) {
          onReveal();
          done();
          return;
        }
        // The page starts up while the cover still hides it, and only then does the cover lift.
        // The lift is a browser animation of transform alone, so a busy page can't make it stutter.
        const uncover = () => {
          lift = el.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], {
            duration: LIFT_MS,
            easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
            fill: 'forwards',
          });
          lift.onfinish = done;
        };
        fade = gsap.to('.pl-inner', {
          scale: 0.9,
          autoAlpha: 0,
          duration: 0.45,
          ease: 'power2.in',
          onComplete: () => {
            onReveal();
            frame = requestAnimationFrame(() => (frame = requestAnimationFrame(uncover)));
          },
        });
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
      cancelAnimationFrame(frame);
      fade?.kill();
      lift?.cancel();
    };
  }, [onReveal]);
}
