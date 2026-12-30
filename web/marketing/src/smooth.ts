import { useEffect, useState, type RefObject } from 'react';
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

/** Runs heavy work (starting or stopping a phone) now, or as soon as the page stops moving. Returns a cancel. */
export function whenStill(work: () => void): () => void {
  if (!ScrollTrigger.isScrolling()) {
    work();
    return () => {};
  }
  const cancel = () => ScrollTrigger.removeEventListener('scrollEnd', run);
  const run = () => {
    queueMicrotask(cancel); // Not right away: GSAP would skip the next listener in line.
    work();
  };
  ScrollTrigger.addEventListener('scrollEnd', run);
  return cancel;
}

/** The latest state in a batch: the browser can report 'left' and 'came back' together. */
export const isIn = (entries: IntersectionObserverEntry[]) => entries[entries.length - 1].isIntersecting;

/** Whether an element is on screen, for loops that should rest when nobody can see them. */
export function useOnScreen(ref: RefObject<Element>): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(entries => setOn(isIn(entries)));
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [ref]);
  return on;
}

/**
 * ScrollTrigger measures the page once. If anything changes height later (a late image, a font, an
 * opened question), measure again, or the pinned tutorial would lock before it reaches the top.
 */
export function keepMeasured(el: HTMLElement): () => void {
  let height = el.offsetHeight;
  let timer = 0;
  const watch = new ResizeObserver(() => {
    if (el.offsetHeight === height) return;
    height = el.offsetHeight;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(true), 120);
  });
  watch.observe(el);
  return () => {
    window.clearTimeout(timer);
    watch.disconnect();
  };
}

export const scrollToY = (y: number) => (lenis ? lenis.scrollTo(y) : window.scrollTo(0, y));

/** Opens the page at the section a link points to. The browser can't: the sections don't exist yet when it looks. */
export function goToLinked() {
  const section = document.getElementById(window.location.hash.slice(1));
  if (!section) return;
  if (lenis) lenis.scrollTo(section, { immediate: true, force: true });
  else section.scrollIntoView();
}

export const pauseScroll = () => {
  document.documentElement.classList.add('is-locked');
  lenis?.stop();
};
export const resumeScroll = () => {
  document.documentElement.classList.remove('is-locked');
  lenis?.start();
};
