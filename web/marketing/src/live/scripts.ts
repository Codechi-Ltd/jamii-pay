import type { Screen } from '../Phone';
import { FLIGHT_MS, type Stage } from './stage';

interface Play {
  /** What the fingertip does. Without one, the screen just plays its own entrance. */
  run?: (s: Stage) => Promise<void>;
  /** How long to rest on the last frame before starting over. */
  rest: number;
}

const START = [
  { id: 'w', i: 'W', name: 'Wanjiru M.', sub: 'Received · 9:41 am', amt: '+$50.00' },
  { id: 'k', i: 'K', name: 'Kevin Otieno', sub: 'Sent · Yesterday', amt: '−$12.50' },
  { id: 'n', i: 'N', name: 'Njeri K.', sub: 'Received · Yesterday', amt: '+$18.00' },
];
const INCOMING = [
  { name: 'David', place: 'London', amount: 200 },
  { name: 'Halima', place: 'Dubai', amount: 60 },
  { name: 'Brian', place: 'Toronto', amount: 35 },
];

export const PLAYS: Record<Screen, Play> = {
  home: {
    rest: 4200,
    async run(s) {
      let balance = 1040.5;
      let pays = START;
      s.set({ bal: balance, pays });
      await s.wait(1100);
      for (const [n, paid] of INCOMING.entries()) {
        s.emit({ ...paid, state: 'sent' });
        await s.wait(FLIGHT_MS);
        s.emit({ ...paid, state: 'landed' });
        pays = [
          { id: `in${n}`, i: paid.name[0], name: `${paid.name}, ${paid.place}`, sub: 'Received from abroad · now', amt: `+$${paid.amount.toFixed(2)}`, fresh: true } as (typeof START)[number],
          ...pays,
        ].slice(0, 3);
        s.set({ pays });
        await s.count('bal', balance, balance + paid.amount);
        balance += paid.amount;
        await s.wait(2600);
        if (n === 0) {
          await s.tap('Hide balance', 1300);
          await s.tap('Show balance', 700);
          s.lift();
        }
        await s.wait(500);
      }
    },
  },
  sent: { rest: 7500 },
  allset: { rest: 7500 },
  sendmoney: {
    rest: 900,
    async run(s) {
      await s.wait(900);
      await s.tap('James', 500);
      await s.tap('2', 120);
      await s.tap('5', 650);
      await s.hold('Hold to send', 1350);
      s.lift();
      await s.wait(1500);
    },
  },
  handle: {
    rest: 3200,
    async run(s) {
      await s.wait(800);
      await s.type('#hb', 'james');
      await s.wait(2300);
      await s.type('#hb', 'amina');
      await s.wait(1700);
    },
  },
  receive: {
    rest: 1800,
    async run(s) {
      await s.wait(1700);
      await s.tap('M-Pesa', 1900);
      await s.tap('JamiiPay', 1000);
      await s.tap('amina7', 2300);
    },
  },
  receiveamount: {
    rest: 2600,
    async run(s) {
      await s.wait(1200);
      await s.tap('$5', 1100);
      await s.tap('$10', 900);
      s.lift();
      await s.wait(3200);
    },
  },
  activity: {
    rest: 1600,
    async run(s) {
      await s.wait(1700);
      await s.tap('[aria-label^="M-Pesa payment"]', 300);
      s.lift();
      await s.wait(4800);
      s.set({ open: null });
    },
  },
  mpesawait: { rest: 15500 },
  claim: {
    rest: 6000,
    async run(s) {
      await s.wait(1900);
      await s.type('#ph', '0712345678', 90);
      await s.wait(500);
      await s.tap('Claim now');
      s.lift();
    },
  },
  guardians: {
    rest: 900,
    async run(s) {
      s.set({ picked: [] });
      await s.wait(1100);
      await s.tap('Another device', 450);
      await s.tap('A printed code', 450);
      await s.tap('Jamii Pay', 800);
      await s.tap('.press[aria-disabled]', 0);
      s.lift();
      await s.wait(2900);
    },
  },
  recoveryalert: {
    rest: 3200,
    async run(s) {
      await s.wait(2400);
      await s.tap('.notif', 2600);
      await s.tap('Stop this recovery', 600);
    },
  },
  hidesavings: {
    rest: 5200,
    async run(s) {
      const balance = '[aria-label^="Everyday balance"]';
      await s.wait(1300);
      for (let i = 0; i < 3; i++) await s.tap(balance, 40);
      s.lift();
    },
  },
  groupchat: {
    rest: 4200,
    async run(s) {
      await s.wait(1500);
      await s.type('#msg', 'Voting yes. Asante all!', 62);
      await s.wait(350);
      await s.tap('Send message', 200);
      s.lift();
    },
  },
  groups: {
    rest: 3000,
    async run(s) {
      await s.wait(1200);
      await s.tap('Mama Mboga Chama', 1500);
      await s.tap('Vote open', 1700);
      await s.tap('Approve', 500);
      s.lift();
    },
  },
  members: {
    rest: 2200,
    async run(s) {
      await s.wait(1300);
      await s.tap('Invite Yusuf Hassan to the group', 300);
      s.lift();
      await s.wait(2600);
    },
  },
  groupnew: {
    rest: 5200,
    async run(s) {
      await s.wait(900);
      await s.type('#gname', 'Mwangi Family', 70);
      await s.tap('Wanjiku Mwangi', 200);
      await s.tap('Otieno Kamau', 500);
      await s.tap('Create group', 100);
      s.lift();
    },
  },
  firstopen: {
    rest: 60,
    async run(s) {
      await s.wait(4300);
      await s.tap('Create my wallet', 900);
      await s.tap('Kiswahili', 1000);
      await s.tap('Continue', 800);
      for (const digit of '274913') await s.tap(digit, 0);
      s.lift();
      await s.wait(2100);
      await s.tap('Enable fingerprint', 0);
      s.lift();
      await s.wait(650);
    },
  },
};
