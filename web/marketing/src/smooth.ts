import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

/** Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function startSmoothScroll(): () => void {
  if (reducedMotion()) return () => {};
  const instance = new Lenis({ lerp: 0.11, anchors: true });
  lenis = instance;
  instance.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(raf);
    instance.destroy();
    lenis = null;
  };
}

export const scrollToY = (y: number) => (lenis ? lenis.scrollTo(y) : window.scrollTo(0, y));

export const pauseScroll = () => {
  document.documentElement.classList.add('is-locked');
  lenis?.stop();
};
export const resumeScroll = () => {
  document.documentElement.classList.remove('is-locked');
  lenis?.start();
};
