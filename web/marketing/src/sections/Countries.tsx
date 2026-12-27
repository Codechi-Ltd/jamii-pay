import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import ScrollVelocity from '../bits/ScrollVelocity';
import { reducedMotion } from '../smooth';

const ROUTES = [
  { flag: 'gb', country: 'United Kingdom', city: 'London', who: 'David', amount: '$200.00' },
  { flag: 'ae', country: 'UAE', city: 'Dubai', who: 'Halima', amount: '$60.00' },
  { flag: 'ca', country: 'Canada', city: 'Toronto', who: 'Brian', amount: '$35.00' },
  { flag: 'qa', country: 'Qatar', city: 'Doha', who: 'Joseph', amount: '$120.00' },
  { flag: 'us', country: 'United States', city: 'Houston', who: 'Grace', amount: '$150.00' },
  { flag: 'de', country: 'Germany', city: 'Berlin', who: 'Otieno', amount: '$80.00' },
  { flag: 'au', country: 'Australia', city: 'Perth', who: 'Njeri', amount: '$95.00' },
  { flag: 'za', country: 'South Africa', city: 'Cape Town', who: 'Moses', amount: '$42.00' },
];

const Flag = ({ code, size }: { code: string; size?: number }) => (
  <img className="flag" src={`/flags/${code}.svg`} alt="" width={size} height={size} draggable={false} />
);

/** Countries drift past, and whichever is in the middle sends its money home below. */
export function Countries() {
  const root = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);
  const still = reducedMotion();

  useEffect(() => {
    const el = root.current!;
    if (still) return;
    let seen = false;
    let lit: Element | null = null;
    let last = 0;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(el);
    const look = (time: number) => {
      if (!seen || time - last < 0.12) return;
      last = time;
      const middle = window.innerWidth / 2;
      for (const item of el.querySelectorAll<HTMLElement>('.country')) {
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
    gsap.ticker.add(look);
    return () => {
      io.disconnect();
      gsap.ticker.remove(look);
    };
  }, [still]);

  const route = ROUTES[now];
  return (
    <div className="countries" ref={root} aria-hidden="true">
      {still ? (
        <p className="countries-still">{ROUTES.map(r => r.country).join(', ')}</p>
      ) : (
        <ScrollVelocity
          texts={[
            ROUTES.map((r, i) => (
              <span className="country" data-i={i} key={r.flag}>
                <Flag code={r.flag} />
                {r.country}
              </span>
            )),
          ]}
          velocity={-120}
          numCopies={3}
          scrollerClassName="scroller countries-row"
        />
      )}
      <div className="wrap route">
        <span className="route-end" key={`from-${now}`}>
          <Flag code={route.flag} size={52} />
          <span>
            <b>{route.city}</b>
            <small>{route.who} sends</small>
          </span>
        </span>
        <span className="route-line">
          <i key={now} className="route-money">
            {route.amount}
          </i>
        </span>
        <span className="route-end route-home">
          <span>
            <b>Kenya</b>
            <small>amina7 receives</small>
          </span>
          <Flag code="ke" size={52} />
        </span>
      </div>
    </div>
  );
}
