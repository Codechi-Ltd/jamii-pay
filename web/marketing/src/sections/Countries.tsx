import { useEffect, useRef, useState } from 'react';
import { reducedMotion, useOnScreen } from '../smooth';
import { WorldMap } from '../WorldMap';

/** Each country is paired with someone in Kenya. `out` routes are sent from Kenya. */
const ROUTES = [
  { flag: 'gb', country: 'United Kingdom', city: 'London', who: 'David', amount: '$200.00', handle: 'amina7', town: 'Nairobi', out: false },
  { flag: 'ae', country: 'UAE', city: 'Dubai', who: 'Halima', amount: '$60.00', handle: 'fatumah', town: 'Mombasa', out: false },
  { flag: 'ca', country: 'Canada', city: 'Toronto', who: 'Brian', amount: '$35.00', handle: 'chebeth', town: 'Eldoret', out: true },
  { flag: 'qa', country: 'Qatar', city: 'Doha', who: 'Joseph', amount: '$120.00', handle: 'barasat', town: 'Kakamega', out: false },
  { flag: 'us', country: 'United States', city: 'Houston', who: 'Grace', amount: '$150.00', handle: 'otienok', town: 'Kisumu', out: false },
  { flag: 'de', country: 'Germany', city: 'Berlin', who: 'Otieno', amount: '$80.00', handle: 'kamaur', town: 'Nakuru', out: true },
  { flag: 'au', country: 'Australia', city: 'Perth', who: 'Njeri', amount: '$95.00', handle: 'wanjiru9', town: 'Nyeri', out: false },
  { flag: 'za', country: 'South Africa', city: 'Cape Town', who: 'Moses', amount: '$42.00', handle: 'mwendea', town: 'Machakos', out: true },
];

const Flag = ({ code, size }: { code: string; size?: number }) => (
  <img className="flag" src={`/flags/${code}.svg`} alt="" width={size} height={size} draggable={false} />
);

/** Countries drift past, and whichever is in the middle trades money with Kenya below. */
export function Countries() {
  const root = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);
  const still = reducedMotion();
  const seen = useOnScreen(root);

  useEffect(() => {
    if (still || !seen) return;
    let lit: Element | null = null;
    const look = () => {
      const middle = window.innerWidth / 2;
      for (const item of root.current!.querySelectorAll<HTMLElement>('.country')) {
        const box = item.getBoundingClientRect();
        if (box.left > middle || box.right < middle) continue;
        if (item === lit) return;
        lit?.classList.remove('is-now');
        item.classList.add('is-now');
        lit = item;
        setNow(Number(item.dataset.i));
        return;
      }
    };
    const timer = window.setInterval(look, 180);
    return () => {
      window.clearInterval(timer);
      lit?.classList.remove('is-now');
    };
  }, [still, seen]);

  const route = ROUTES[now];
  return (
    <div className="countries" ref={root} aria-hidden="true">
      {still ? (
        <p className="countries-still">{ROUTES.map(r => r.country).join(', ')}</p>
      ) : (
        // One CSS animation, so the graphics chip moves it and scrolling never waits for it.
        <div className="marquee">
          <div className={`countries-row ${seen ? 'is-moving' : ''}`}>
            {[...ROUTES, ...ROUTES].map((r, i) => (
              <span className="country" data-i={i % ROUTES.length} key={i}>
                <Flag code={r.flag} />
                {r.country}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="wrap route">
        <span className="route-end" key={`from-${now}`}>
          <Flag code={route.flag} size={52} />
          <span>
            <b>{route.city}</b>
            <small>
              {route.who} {route.out ? 'receives' : 'sends'}
            </small>
          </span>
        </span>
        <span className={`route-line ${route.out ? 'is-out' : ''}`}>
          <i key={now} className="route-money">
            {route.amount}
          </i>
        </span>
        <span className="route-end route-home" key={`home-${now}`}>
          <span>
            <b>{route.town}</b>
            <small>
              {route.handle} {route.out ? 'sends' : 'receives'}
            </small>
          </span>
          <Flag code="ke" size={52} />
        </span>
      </div>
      <WorldMap now={now} code={route.flag} city={route.city} town={route.town} amount={route.amount} out={route.out} />
    </div>
  );
}
