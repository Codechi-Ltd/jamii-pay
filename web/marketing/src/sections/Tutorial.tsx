import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Phone, Shot, type Screen } from '../Phone';
import { scrollToY } from '../smooth';
import { keepWhole } from '../ui';

const STEPS: { title: string; body: string; screen: Screen; alt: string }[] = [
  {
    title: 'Create your wallet',
    body: 'Open the app and tap Create my wallet. It takes about two minutes, and no ID is needed.',
    screen: 'firstopen',
    alt: 'JamiiPay welcome screen with a Create my wallet button',
  },
  {
    title: 'Claim your handle',
    body: "Type the name you want. JamiiPay tells you right away if it's free.",
    screen: 'handle',
    alt: 'The handle wanjirud shown as available',
  },
  {
    title: 'Protect it',
    body: 'Pick three ways to prove it’s you, like a second device or a printed code. Any two get you back in.',
    screen: 'guardians',
    alt: 'Choosing three recovery methods',
  },
  {
    title: 'Add money',
    body: 'Enter an amount and approve the M-Pesa prompt. Abroad? Use your bank card.',
    screen: 'mpesawait',
    alt: 'Waiting for the M-Pesa prompt to be approved',
  },
  {
    title: 'Send to a handle',
    body: 'Pick a person, type the amount, and hold to send.',
    screen: 'sendmoney',
    alt: 'The send money screen with recent people and a keypad',
  },
  {
    title: 'Know it arrived',
    body: "You'll always see Sent, Failed or Not confirmed yet, so you never pay twice by mistake.",
    screen: 'sent',
    alt: 'A green Sent confirmation for $25.00',
  },
];

export function Tutorial() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 961px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
          trigger: pin.current,
          start: 'top top',
          end: () => `+=${STEPS.length * window.innerHeight * 0.6}`,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: self => {
            setActive(Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length)));
            if (bar.current) bar.current.style.transform = `scaleY(${self.progress})`;
          },
        });
        trigger.current = st;
        return () => {
          trigger.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const go = (index: number) => {
    const st = trigger.current;
    if (!st) {
      setActive(index);
      return;
    }
    const y = st.start + ((index + 0.5) / STEPS.length) * (st.end - st.start);
    scrollToY(y);
  };

  return (
    <section className="tutorial" id="tutorial" ref={root}>
      <div className="tut-pin" ref={pin}>
        <div className="wrap tut-grid">
          <div className="tut-copy">
            <p className="eyebrow">Tutorial</p>
            <h2 className="h2">Your first payment, start to finish.</h2>
            <div className="tut-steps">
              <span className="tut-rail" aria-hidden="true">
                <span ref={bar} />
              </span>
              <ol>
                {STEPS.map((step, i) => (
                  <li key={step.title} className={`tut-step ${i === active ? 'is-on' : ''}`}>
                    <button type="button" onClick={() => go(i)} aria-current={i === active ? 'step' : undefined}>
                      {step.title}
                    </button>
                    <div className="tut-body">
                      <p>{keepWhole(step.body)}</p>
                    </div>
                    <Phone className="tut-inline" screen={step.screen} alt={step.alt} />
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="tut-visual" aria-hidden="true">
            <div className="phone phone-lg">
              <div className="phone-glass tut-stack">
                {STEPS.map((step, i) => (
                  <div key={step.screen} className={`tut-shot ${i === active ? 'is-on' : i < active ? 'is-past' : ''}`}>
                    <Shot screen={step.screen} alt="" play={i === active} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
