import { useCallback, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { PlayIcon } from '@phosphor-icons/react';
import SplitText from '../bits/SplitText';
import { Globe, type GlobeApi } from '../Globe';
import { Phone } from '../Phone';
import { GetApp } from '../ui';
import { reducedMotion } from '../smooth';
import { dollars, PAYMENTS, type Payment } from '../payments';

/** The cover is still lifting when the hero starts, so it waits this long (seconds) to be seen. */
const LIFT = 0.35;

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const still = reducedMotion();
  const globe = useRef<GlobeApi>(null);
  // The phones arrive as still pictures and come alive once they have landed.
  const [landed, setLanded] = useState(false);
  // The back phone is the sender's. What it sends flies over the globe and lands on the front phone.
  const [sending, setSending] = useState<Payment | null>(null);
  const onPaid = useCallback((payment: Payment) => {
    setSending(payment);
    globe.current?.send(payment);
  }, []);
  const receipt = useMemo(
    () => sending && { name: 'Amina', base: 'amina', check: '7', amount: sending.amount, gets: dollars(sending.amount), left: sending.left },
    [sending],
  );

  useGSAP(
    () => {
      if (!ready || still) return;
      gsap
        .timeline({ defaults: { ease: 'expo.out', duration: 1.3 } })
        .from('.hero-front', { y: 140, autoAlpha: 0, rotate: 6 }, LIFT + 0.05)
        .from('.hero-back', { y: 180, autoAlpha: 0, rotate: -10 }, LIFT + 0.18)
        .from('.hero-sub, .hero-cta', { y: 26, autoAlpha: 0, stagger: 0.1, duration: 1 }, LIFT + 0.45)
        .call(() => setLanded(true), [], LIFT + 1.35);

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
      <SplitText key={text} text={text} tag="span" className={className} textAlign="left" delay={28} duration={1.1 + wait} to={{ opacity: 1, y: 0, delay: LIFT }} rootMargin="0px" />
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
            Hold US dollars. Send to a Jamii handle. Top up and cash out with <span className="nb">M-Pesa</span>, from anywhere.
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
            <Phone
              className="hero-back galaxy"
              screen="sentabroad"
              alt={`${PAYMENTS[0].name}'s phone in ${PAYMENTS[0].city}, confirming that ${dollars(PAYMENTS[0].amount)} was sent to Amina`}
              eager
              play={landed && !!sending}
              data={receipt ?? undefined}
            />
          </div>
          <div className="hero-front-wrap">
            <Phone
              className="hero-front"
              screen="home"
              alt="JamiiPay home screen with a balance of $1,240.50 and recent payments, one of them from London"
              eager
              play={landed}
              onPaid={onPaid}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
