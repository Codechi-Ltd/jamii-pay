import { useRef } from 'react';
import { CreditCardIcon, DeviceMobileIcon, GlobeHemisphereEastIcon } from '@phosphor-icons/react';
import RotatingText from '../bits/RotatingText';
import ScrollReveal from '../bits/ScrollReveal';
import { Phone } from '../Phone';
import { Point } from '../ui';
import { Countries } from './Countries';
import { reducedMotion, useOnScreen } from '../smooth';

export function Statement() {
  return (
    <section className="statement">
      <div className="wrap">
        <h2 className="sr-only">Your dollars. Your keys. Nobody else's.</h2>
        <div aria-hidden="true">
          <ScrollReveal
            baseOpacity={0.12}
            baseRotation={0}
            blurStrength={6}
            textClassName="statement-title"
            wordAnimationEnd="center center"
          >
            Your dollars. Your keys. Nobody else's.
          </ScrollReveal>
        </div>
        <p className="lede" data-reveal>
          JamiiPay is a wallet only you control. Only you can move your money. We never can, even under legal compulsion.
        </p>
      </div>
    </section>
  );
}

const WHAT =
  'JamiiPay is a dollar wallet for your phone. You hold US dollars, not shillings. You pay people by name, not by number. Money comes in from M-Pesa or a bank card, and goes back out to M-Pesa whenever you need it. No bank sits in the middle, because the keys to your money live with you.';

export function What() {
  return (
    <section className="what" id="what">
      <div className="wrap">
        <h2 className="what-title" data-reveal>
          So, what is JamiiPay?
        </h2>
        <p className="sr-only">{WHAT}</p>
        <div aria-hidden="true">
          <ScrollReveal
            baseOpacity={0.1}
            baseRotation={0}
            blurStrength={8}
            textClassName="what-text"
            wordAnimationEnd="bottom 62%"
          >
            {WHAT}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

const HANDLES = ['amina7', 'wanjirud', 'otieno31x', 'briank2', 'fatuma88m'];

export function Handles() {
  const line = useRef<HTMLDivElement>(null);
  const seen = useOnScreen(line);
  return (
    <section className="handles" id="handles">
      <div className="wrap handles-grid">
        <div className="handles-copy">
          <h2 className="h2" data-reveal>
            Your name is your account number.
          </h2>
          <div className="handle-line" data-reveal ref={line}>
            <span className="handle-pay">Pay</span>
            {reducedMotion() ? (
              <span className="handle-name">{HANDLES[0]}</span>
            ) : (
              <RotatingText
                texts={HANDLES}
                auto={seen}
                mainClassName="handle-name"
                rotationInterval={2400}
                staggerDuration={0.022}
                staggerFrom="first"
              />
            )}
          </div>
          <p className="lede" data-reveal>
            That's a Jamii handle. Short enough to say on a phone call, and it works for anyone, anywhere.
          </p>
          <p className="small" data-reveal>
            JamiiPay adds the last character for you. If someone mistypes your handle, it catches the mistake.
          </p>
        </div>
        <div className="handles-phones">
          <Phone screen="handle" alt="Choosing a Jamii handle, with an Available check" className="ph-left" />
          <Phone screen="receive" alt="A personal QR code and handle for receiving money" className="ph-right galaxy" />
        </div>
      </div>
    </section>
  );
}

export function Abroad() {
  return (
    <section className="abroad" id="abroad">
      <div className="wrap abroad-grid">
        <figure className="abroad-photo" data-parallax>
          <img
            src="/img/family.webp"
            alt="An older Kenyan couple laughing together on a garden bench"
            width={1300}
            height={1625}
            loading="lazy"
          />
        </figure>
        <div className="abroad-copy">
          <p className="eyebrow" data-reveal>
            For Kenyans abroad
          </p>
          <h2 className="h2" data-reveal>
            You're far away. Your money isn't.
          </h2>
          <ul className="points">
            <Point icon={<CreditCardIcon size={22} />} title="Top up where you live">
              Add money with your bank card.
            </Point>
            <Point icon={<GlobeHemisphereEastIcon size={22} />} title="Send to a name back home">
              It arrives as dollars, in seconds. No agent, no queue, no form.
            </Point>
            <Point icon={<DeviceMobileIcon size={22} />} title="They choose what happens next">
              Keep it in dollars, or cash out to <span className="nb">M-Pesa</span> when they need shillings.
            </Point>
          </ul>
        </div>
      </div>
      <Countries />
    </section>
  );
}
