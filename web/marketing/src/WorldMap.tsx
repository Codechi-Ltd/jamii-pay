import { useEffect, useRef } from 'react';
import { isIn, reducedMotion } from './smooth';

/** Positions on public/img/world.svg, a Natural Earth projection drawn at 1200 x 590. */
const W = 1200;
const H = 590;
type XY = readonly [number, number];
const HOME: XY = [650, 335];
const CITIES: Record<string, XY> = {
  gb: [535, 129], ae: [709, 231], ca: [290, 159], qa: [697, 231],
  us: [221, 213], de: [575, 125], au: [901, 455], za: [589, 463],
};
const SPOTS = [...Object.values(CITIES), HOME];
const MAIN = '#2f6bff';
const COLORS = ['#36c26a', '#ff7a2f', '#7fa6ff'];
const LAND_MS = 700;

interface Flight {
  from: XY;
  to: XY;
  start: number;
  ms: number;
  color: string;
  main: boolean;
}

/** The top of the curve between two places. Longer trips fly higher. */
const peak = (a: XY, b: XY): XY => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.32];
const along = (a: XY, b: XY, t: number): XY => {
  const c = peak(a, b);
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const at = ([x, y]: XY) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

interface WorldMapProps {
  now: number;
  code: string;
  city: string;
  town: string;
  amount: string;
  /** Sent from Kenya instead of to Kenya. */
  out: boolean;
}

/**
 * Money crossing the world. The land and the routes home are still pictures; only the flying
 * payments are drawn each frame, on one canvas, and only while the map is on screen.
 */
export function WorldMap({ now, code, city, town, amount, out }: WorldMapProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const flights = useRef<Flight[]>([]);
  const still = reducedMotion();

  useEffect(() => {
    if (still) return;
    const [from, to] = out ? [HOME, CITIES[code]] : [CITIES[code], HOME];
    flights.current.push({ from, to, start: performance.now() + 250, ms: 2250, color: MAIN, main: true });
  }, [still, now, code, out]);

  useEffect(() => {
    if (still) return;
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    let raf = 0;
    let next = 0;
    let turn = 0;

    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round(el.clientHeight * dpr);
    };

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (time > next) {
        next = time + 460;
        const from = turn % SPOTS.length;
        const to = (from + 2 + ((turn * 3) % (SPOTS.length - 3))) % SPOTS.length;
        turn += 1;
        flights.current.push({ from: SPOTS[from], to: SPOTS[to], start: time, ms: 2400, color: COLORS[turn % 3], main: false });
      }
      flights.current = flights.current.filter(f => time < f.start + f.ms + LAND_MS);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, el.width, el.height);
      const scale = el.width / W;
      const px = Math.max(1, (W / el.clientWidth) * 0.8); // Keeps lines visible on small phones.
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.lineCap = 'round';
      for (const f of flights.current) {
        const p = (time - f.start) / f.ms;
        if (p < 0) continue;
        ctx.strokeStyle = ctx.fillStyle = f.color;
        const head = ease(Math.min(1, p));
        const tail = ease(Math.max(0, Math.min(1, p - 0.2)));
        const strength = f.main ? 1 : 0.7;
        ctx.lineWidth = (f.main ? 3.4 : 2) * px;
        let last = along(f.from, f.to, tail);
        for (let i = 1; i <= 14 && head > tail; i++) {
          const point = along(f.from, f.to, tail + ((head - tail) * i) / 14);
          ctx.globalAlpha = strength * (i / 14);
          ctx.beginPath();
          ctx.moveTo(...last);
          ctx.lineTo(...point);
          ctx.stroke();
          last = point;
        }
        ctx.globalAlpha = strength;
        if (p < 1) {
          ctx.beginPath();
          ctx.arc(...along(f.from, f.to, head), (f.main ? 6 : 3.4) * px, 0, 7);
          ctx.fill();
        } else {
          const landed = Math.min(1, (time - f.start - f.ms) / LAND_MS);
          ctx.globalAlpha = strength * (1 - landed);
          ctx.beginPath();
          ctx.arc(...f.to, (4 + landed * (f.main ? 30 : 15)) * px, 0, 7);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };

    const size = new ResizeObserver(fit);
    size.observe(el);
    const seen = new IntersectionObserver(entries => {
      cancelAnimationFrame(raf);
      if (isIn(entries)) raf = requestAnimationFrame(draw);
    });
    seen.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      seen.disconnect();
    };
  }, [still]);

  const spot = CITIES[code];
  return (
    <div className="world">
      <div className="world-land" />
      <svg viewBox={`0 0 ${W} ${H}`}>
        {Object.entries(CITIES).map(([key, c]) => (
          <g key={key}>
            <path d={`M${c.join(' ')}Q${peak(c, HOME).join(' ')} ${HOME.join(' ')}`} />
            <circle cx={c[0]} cy={c[1]} r={5} />
          </g>
        ))}
        <circle className="world-home" cx={HOME[0]} cy={HOME[1]} r={8} />
      </svg>
      {!still && <canvas ref={canvas} />}
      {!still && (
        <span key={`c${now}`} className={`world-tag ${code === 'za' || code === 'au' ? 'is-under' : ''}`} style={at(spot)}>
          {city}
        </span>
      )}
      <span key={`t${now}`} className="world-tag is-under" style={at(HOME)}>
        {still ? 'Kenya' : town}
      </span>
      {!still && (
        <b key={`a${now}`} className="world-in" style={at(out ? spot : HOME)}>
          +{amount}
        </b>
      )}
    </div>
  );
}
