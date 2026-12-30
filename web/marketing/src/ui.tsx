import type { ReactNode } from 'react';
import Magnet from './bits/Magnet';

/** The one primary action on the page. Same label everywhere. */
export function GetApp({ href = '#join', small }: { href?: string; small?: boolean }) {
  const external = /^https?:/.test(href);
  return (
    <Magnet padding={36} magnetStrength={5}>
      <a
        className={`btn btn-primary ${small ? 'btn-sm' : ''}`}
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        Get the app
      </a>
    </Magnet>
  );
}

/** M-Pesa never splits over two lines. */
export const keepWhole = (text: string): ReactNode[] =>
  text.split(/(M-Pesa)/).map((part, i) => (i % 2 ? <span className="nb" key={i}>{part}</span> : part));

export function Point({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="point" data-reveal>
      <span className="point-ico">{icon}</span>
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </li>
  );
}
