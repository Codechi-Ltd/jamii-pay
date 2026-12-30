import { PlusIcon } from '@phosphor-icons/react';
import { Phone } from '../Phone';
import { GET_APP_URL } from '../links';
import { Ribbons } from '../Ribbons';
import { GetApp, keepWhole } from '../ui';

const STEPS = [
  ['Get an invite code', 'JamiiPay is invite-only for now. Codes come from Codechi.'],
  ['Install the app', 'Download JamiiPay through Codechi and enter your code.'],
  ['Claim your handle', 'Good names go first.'],
];

export function Join() {
  return (
    <section className="join" id="join">
      <div className="wrap">
        <div className="join-card">
          <img className="join-bg" src="/img/nairobi.webp" alt="" width={2000} height={1330} loading="lazy" />
          <Ribbons />
          <div className="join-copy">
            <p className="eyebrow" data-reveal>
              Early access
            </p>
            <h2 className="h2" data-reveal>
              Get JamiiPay.
            </h2>
            <ol className="join-steps">
              {STEPS.map(([title, body]) => (
                <li key={title} data-reveal>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
            {GET_APP_URL && <GetApp href={GET_APP_URL} />}
            <p className="join-note">Early access runs on a test network, so balances aren't real money yet.</p>
          </div>
          <div className="join-visual">
            <Phone screen="allset" alt="You’re all set, Amina! The wallet is ready." />
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQ = [
  [
    'Who holds my money?',
    'You do. Every person gets their own wallet, and only your keys can move what’s inside. JamiiPay never can, even under legal compulsion.',
  ],
  [
    'Can I use it outside Kenya?',
    'Yes. Top up with a bank card, then send dollars to any Jamii handle. The person at home can keep dollars or cash out to M-Pesa.',
  ],
  [
    'What is a shared account?',
    'It’s a group with one pot. Everyone contributes, everyone can see who put in what, and a withdrawal only goes through when most of the group votes yes.',
  ],
  [
    'Does the person I pay need JamiiPay?',
    'No. Send them a claim link and they can collect the money straight to M-Pesa. If they don’t claim it within 72 hours, it comes back to you.',
  ],
  [
    'What if I lose my phone?',
    'Two of your three guardians vouch for you, then a 48-hour wait starts. If it wasn’t you, open the app and stop it with one tap. iPhones also get an alert when a recovery starts. Android alerts aren’t ready yet.',
  ],
  [
    'How do I add or take out money?',
    'Add money by approving an M-Pesa prompt on your phone, or with a bank card. To take it out, cash out to any M-Pesa number. You see the exchange rate and our cut before you confirm.',
  ],
  [
    'What if I type the wrong handle?',
    'Every handle ends in a check character, so most typos are caught before you send. Still, check the name on screen first, because a payment can’t be reversed once it’s sent.',
  ],
  [
    'Why hide my savings?',
    'So anyone looking over your shoulder, or making you open the app, sees only your everyday balance. You choose the gesture that shows the rest.',
  ],
  [
    'What if my internet drops while I’m sending?',
    'You’ll see Not confirmed yet instead of a guess. Check your activity before you try again, so you never pay twice.',
  ],
  ['Is it live yet?', 'JamiiPay is in invite-only early access on a test network. Get a code from Codechi to try it.'],
];

export function Faq() {
  return (
    <section className="faq" id="faq">
      <div className="wrap faq-grid">
        <h2 className="h2" data-reveal>
          Good questions.
        </h2>
        <div className="faq-list" data-reveal>
          {FAQ.map(([q, a]) => (
            <details key={q} name="faq">
              <summary>
                {q}
                <PlusIcon size={20} aria-hidden="true" />
              </summary>
              <p>{keepWhole(a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const LINKS: [string, [string, string][]][] = [
  ['Discover', [['What it is', '#what'], ['Why it’s different', '#difference'], ['Who it’s for', '#people']]],
  ['Pay and get paid', [['Handles', '#handles'], ['Send home', '#abroad'], ['Get paid', '#get-paid']]],
  ['Your money', [['Shared account', '#shared'], ['More features', '#features'], ['Security', '#security']]],
  ['Get started', [['Tutorial', '#tutorial'], ['Get the app', '#join'], ['Questions', '#faq']]],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-note">
          JamiiPay is in invite-only early access on a test network, so balances aren’t real money yet. Names, amounts and
          exchange rates on this page are examples. <span className="nb">M-Pesa</span> and other product names belong to their owners.
        </p>
        <div className="footer-main">
          <a className="brand" href="#top">
            <img src="/logo-128.png" alt="" width={22} height={22} />
            <span>JamiiPay</span>
          </a>
          <nav aria-label="Footer">
            {LINKS.map(([title, links]) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="footer-legal">Copyright © 2026 Codechi Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
