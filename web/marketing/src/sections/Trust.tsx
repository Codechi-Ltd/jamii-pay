import {
  ArrowsClockwiseIcon, CheckIcon, FingerprintIcon, PiggyBankIcon, QrCodeIcon, XIcon,
} from '@phosphor-icons/react';
import CountUp from '../bits/CountUp';
import { Phone } from '../Phone';
import { Point } from '../ui';

const DIFFERENCE: [string, string, string][] = [
  ['Who controls it', 'A company does', 'Only you do'],
  ['Who you pay', 'A long number', 'A name you can say'],
  ['What you hold', 'Shillings only', 'US dollars'],
  ['Shared money', 'Trust the treasurer', 'Everyone votes'],
  ['New person', 'They must sign up first', 'They just open a link'],
  ['Lost phone', 'Call support and hope', 'Your guardians bring you back'],
];

export function Difference() {
  return (
    <section className="diff" id="difference">
      <div className="wrap">
        <h2 className="h2" data-reveal>
          What makes JamiiPay different.
        </h2>
        <div className="diff-table" role="table" aria-label="The usual way compared with JamiiPay" data-reveal>
          <div className="diff-row diff-head" role="row">
            <span role="columnheader" className="sr-only">
              Topic
            </span>
            <span role="columnheader">The usual way</span>
            <span role="columnheader" className="diff-us">
              <img src="/logo-128.png" alt="" width={24} height={24} /> JamiiPay
            </span>
          </div>
          {DIFFERENCE.map(([topic, usual, jamii]) => (
            <div className="diff-row" role="row" key={topic}>
              <span role="rowheader" className="diff-topic">
                {topic}
              </span>
              <span role="cell" className="diff-usual">
                <XIcon size={16} weight="bold" aria-hidden="true" /> {usual}
              </span>
              <span role="cell" className="diff-us">
                <CheckIcon size={16} weight="bold" aria-hidden="true" /> {jamii}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Security() {
  return (
    <section className="security" id="security">
      <div className="wrap security-grid">
        <div className="security-phones">
          <Phone screen="guardians" alt="Choosing three ways to recover a wallet" className="ph-left galaxy" />
          <Phone
            screen="recoveryalert"
            alt="A lock screen alert: Someone is trying to recover your wallet"
            className="ph-right"
          />
        </div>
        <div className="security-copy">
          <h2 className="h2" data-reveal>
            Lose your phone. Keep your money.
          </h2>
          <dl className="stats">
            <div data-reveal>
              <dt>
                <CountUp to={2} duration={0.9} /> of <CountUp to={3} duration={1.2} />
              </dt>
              <dd>guardians must agree: a second device, a printed code or someone you trust.</dd>
            </div>
            <div data-reveal>
              <dt>
                <CountUp to={48} duration={1.6} /> hours
              </dt>
              <dd>of waiting before the wallet moves to a new phone, so there is time to stop a thief.</dd>
            </div>
            <div data-reveal>
              <dt>
                <CountUp to={1} duration={0.8} /> tap
              </dt>
              <dd>in the app from the real owner cancels it. iPhones also get an alert when a recovery starts.</dd>
            </div>
          </dl>
        </div>
      </div>
      <ul className="wrap points points-4">
        <Point icon={<FingerprintIcon size={22} />} title="Open it with a touch">
          Use your fingerprint or your face. Or stick with your PIN.
        </Point>
        <Point icon={<PiggyBankIcon size={22} />} title="Savings stay locked">
          Moving money in or out asks for your PIN again, even when the app is open.
        </Point>
        <Point icon={<QrCodeIcon size={22} />} title="A backup only you can use">
          Save your wallet key as an image. Without your PINs, it opens nothing.
        </Point>
        <Point icon={<ArrowsClockwiseIcon size={22} />} title="Change your key">
          Worried someone saw your backup? Make a new key and the old backups stop working.
        </Point>
      </ul>
    </section>
  );
}

const PEOPLE: [string, string][] = [
  ['Family abroad', 'Send dollars home to a name. No forms, and you both see when it lands.'],
  ['Freelancers paid in dollars', 'Keep what you earn in dollars and change only what you need, when you need it.'],
  ['Shop and stall owners', 'Put up one QR code. Every payment shows up in your activity with a name on it.'],
  ['Chamas and teams', 'Collect contributions in one pot, and let the group decide how it gets spent.'],
  ['Parents and first-timers', 'If they can say a name on a phone call, they can get paid.'],
];

export function People() {
  return (
    <section className="people" id="people">
      <div className="wrap">
        <h2 className="h2" data-reveal>
          Who it's for.
        </h2>
        <ul className="people-list">
          {PEOPLE.map(([who, why]) => (
            <li key={who} data-reveal>
              <h3>{who}</h3>
              <p>{why}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
