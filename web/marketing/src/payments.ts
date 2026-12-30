/** The payments that play in the hero: sent on one phone, across the globe, received on the other. */
export interface Payment {
  name: string;
  city: string;
  flag: string;
  amount: number;
  /** What the sender has left. Their fee is on top of the amount, so the receiver gets all of it. */
  left: string;
}

export const PAYMENTS: Payment[] = [
  { name: 'David', city: 'London', flag: 'gb', amount: 200, left: '$612.36' },
  { name: 'Halima', city: 'Dubai', flag: 'ae', amount: 60, left: '$318.90' },
  { name: 'Brian', city: 'Toronto', flag: 'ca', amount: 35, left: '$147.21' },
];

/** How long a payment is in the air before it reaches Kenya and the phone. */
export const FLIGHT_MS = 2400;

export const dollars = (amount: number) => `$${amount.toFixed(2)}`;
