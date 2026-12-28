import type { ReactNode } from 'react';
import { Phone, type Screen } from '../Phone';

const WAYS: { screen: Screen; title: string; body: ReactNode; alt: string; galaxy?: boolean }[] = [
  {
    screen: 'receiveamount',
    title: 'Ask for the exact amount',
    body: 'Put the price in your QR code. They scan it, check it and approve.',
    alt: 'A JamiiPay QR code asking for exactly $10',
  },
  {
    screen: 'mpesawait',
    galaxy: true,
    title: 'They don’t need the app',
    body: (
      <>
        Type a customer’s number and the <span className="nb">M-Pesa</span> prompt opens on their phone.
      </>
    ),
    alt: 'Waiting for a customer to approve KSh 1,293 on their own phone',
  },
  {
    screen: 'activity',
    title: 'See the rate you really got',
    body: 'When shillings become dollars, the receipt keeps the exact rate.',
    alt: 'A receipt for $10.00 from M-Pesa showing the rate used, 129.30 shillings to the dollar',
  },
];

/** One $10 sale, from the asking to the receipt. */
export function GetPaid() {
  return (
    <section className="paid" id="get-paid">
      <div className="wrap">
        <h2 className="h2" data-reveal>
          Made for getting paid.
        </h2>
        <ol className="paid-row">
          {WAYS.map(way => (
            <li key={way.screen} data-reveal>
              <h3>{way.title}</h3>
              <p>{way.body}</p>
              <Phone className={way.galaxy ? 'galaxy' : ''} screen={way.screen} alt={way.alt} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
