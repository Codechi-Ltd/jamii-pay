import { useEffect, useRef, useState } from 'react';
import { isIn, reducedMotion } from './smooth';

const COLORS = ['#FF5F3A', '#FFC23F', '#36C26A', '#2F6BFF', '#7FA6FF', '#FFFFFF', '#FF8A3D'];

/** The app's own celebration: ribbons fall each time this comes into view. */
export function Ribbons({ count = 40 }: { count?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reducedMotion()) return;
    const io = new IntersectionObserver(entries => isIn(entries) && setRun(n => n + 1), { threshold: 0.45 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  // Once they have all landed, take them away so they cost nothing.
  useEffect(() => {
    if (!run) return;
    const timer = window.setTimeout(() => setRun(0), 5200);
    return () => window.clearTimeout(timer);
  }, [run]);

  return (
    <div className="ribbons" ref={ref} aria-hidden="true">
      {run > 0 &&
        Array.from({ length: count }, (_, i) => (
          <i
            key={`${run}-${i}`}
            className={i % 3 ? '' : 'dot'}
            style={
              {
                left: `${(i * 37 + 11) % 100}%`,
                height: i % 3 ? 12 + (i % 4) * 4 : undefined,
                background: COLORS[i % COLORS.length],
                animationDelay: `${((i % 11) * 0.09).toFixed(2)}s`,
                animationDuration: `${(2.6 + (i % 5) * 0.35).toFixed(2)}s`,
                '--dx': `${((i * 53) % 160) - 80}px`,
                '--turn': `${((i * 97) % 1100) - 550}deg`,
              } as React.CSSProperties
            }
          />
        ))}
    </div>
  );
}
