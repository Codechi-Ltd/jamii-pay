import { useCallback, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { PlayIcon } from '@phosphor-icons/react';
import SplitText from '../bits/SplitText';
import { Globe, type GlobeApi } from '../Globe';
import { Phone } from '../Phone';
import { GetApp } from '../ui';
import { reducedMotion } from '../smooth';
import type { PaidEvent } from '../live/stage';

const FIRST: PaidEvent = { name: 'David', place: 'London', amount: 200, state: 'landed' };

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const still = reducedMotion();
  // Every payment that lands on the live home screen also arrives as a notification.
  const [paid, setPaid] = useState<PaidEvent | null>(still ? FIRST : null);
  const globe = useRef<GlobeApi>(null);
  const onPaid = useCallback((event: PaidEvent) => {
    if (event.state === 'sent') globe.current?.send(event.place);
    else setPaid(event);
  }, []);

  useGSAP(
    () => {
      if (!ready || still) return;
      gsap
        .timeline({ defaults: { ease: 'expo.out', duration: 1.3 } })
        .from('.hero-front', { y: 140, autoAlpha: 0, rotate: 6 }, 0.05)
        .from('.hero-back', { y: 180, autoAlpha: 0, rotate: -10 }, 0.18)
        .from('.hero-sub, .hero-cta', { y: 26, autoAlpha: 0, stagger: 0.1, duration: 1 }, 0.45);

      // The phones drift apart as the hero leaves, so the scroll feels physical.
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-front-wrap', { y: -50, ease: 'none', scrollTrigger: st });
      gsap.to('.hero-back-wrap', { y: 70, x: 30, ease: 'none', scrollTrigger: { ...st } });
      if (globe.current) gsap.to(globe.current, { turn: -26, ease: 'none', scrollTrigger: { ...st } });
    },
    { scope: root, dependencies: [ready] },
  );

  const line = (text: string, className: string, wait: number) =>
    ready && !still ? (
      <SplitText key={text} text={text} tag="span" className={className} textAlign="left" delay={28} duration={1.1 + wait} rootMargin="0px" />
    ) : (
      <span className={className} style={{ visibility: ready ? 'visible' : 'hidden' }}>
        {text}
      </span>
    );

  return (
    <section className={`hero ${ready ? 'is-ready' : ''}`} id="top" ref={root}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">
            {line('Pay simple.', 'hero-line', 0)}
            {line('Live easy.', 'hero-line hero-line-2', 0.25)}
          </h1>
          <p className="hero-sub">
            Hold US dollars. Send to a Jamii handle. Top up and cash out with M-Pesa, from anywhere.
          </p>
          <div className="hero-cta">
            <GetApp />
            <a className="btn btn-ghost" href="#tutorial">
              <PlayIcon size={16} weight="fill" /> Watch how it works
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <Globe api={globe} ready={ready} />
          <div className="hero-back-wrap">
            <Phone className="hero-back" screen="sent" alt="JamiiPay confirming that $25.00 was sent" eager play={ready} />
          </div>
          <div className="hero-front-wrap">
            <Phone
              className="hero-front"
              screen="home"
              alt="JamiiPay home screen with a balance of $1,240.50 and recent payments, one of them from London"
              eager
              play={ready}
              onPaid={onPaid}
            />
          </div>
          {paid && (
            <div className="toast" aria-hidden="true" key={paid.name}>
              <img src="/logo-128.png" alt="" width={36} height={36} />
              <span>
                <b>
                  {paid.name} sent you ${paid.amount.toFixed(2)}
                </b>
                <small>From {paid.place}, to amina7</small>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
