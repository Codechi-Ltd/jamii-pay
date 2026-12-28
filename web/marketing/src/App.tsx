import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { usePreloader } from './Preloader';
import { ThemeProvider } from './theme';
import { keepMeasured, reducedMotion, startSmoothScroll } from './smooth';
import { Nav } from './sections/Nav';
import { Hero } from './sections/Hero';
import { Abroad, Handles, Statement, What } from './sections/Story';
import { More, Shared } from './sections/Features';
import { Tutorial } from './sections/Tutorial';
import { Difference, People, Security } from './sections/Trust';
import { Faq, Footer, Join } from './sections/Join';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const main = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(startSmoothScroll, []);
  useEffect(() => keepMeasured(main.current!), []);
  usePreloader(useCallback(() => setReady(true), []));

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      const titles = items.filter(el => el.matches('.h2'));
      gsap.set(items, { y: 36, autoAlpha: 0 });
      // Headings also come out of the frost, like the big statement does.
      gsap.set(titles, { filter: 'blur(14px)' });
      titles.forEach(title =>
        ScrollTrigger.create({
          trigger: title,
          start: 'top 88%',
          once: true,
          onEnter: () => gsap.to(title, { filter: 'blur(0px)', duration: 1.1, ease: 'power2.out', clearProps: 'filter' }),
        }),
      );
      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: batch =>
          gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.09, clearProps: 'transform,opacity,visibility' }),
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax] img').forEach(img => {
        gsap.fromTo(
          img,
          { yPercent: -7 },
          { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, scrub: true } },
        );
      });

      gsap.utils.toArray<HTMLElement>('.handles-phones, .security-phones').forEach(pair => {
        const st = { trigger: pair, start: 'top bottom', end: 'bottom top', scrub: 0.6 };
        gsap.fromTo(pair.querySelector('.ph-left'), { y: 70 }, { y: -30, ease: 'none', scrollTrigger: st });
        gsap.fromTo(pair.querySelector('.ph-right'), { y: 150 }, { y: -80, ease: 'none', scrollTrigger: { ...st } });
      });
    },
    { scope: main },
  );

  return (
    <ThemeProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav ready={ready} />
      <main id="main" ref={main}>
        <Hero ready={ready} />
        <Statement />
        <What />
        <Handles />
        <Abroad />
        <Shared />
        <More />
        <Tutorial />
        <Difference />
        <People />
        <Security />
        <Join />
        <Faq />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
