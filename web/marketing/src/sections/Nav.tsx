import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ListIcon, MoonIcon, SunIcon, XIcon } from '@phosphor-icons/react';
import { useTheme } from '../theme';
import { pauseScroll, resumeScroll } from '../smooth';
import { GetApp } from '../ui';

const LINKS = [
  ['handles', 'Handles'],
  ['abroad', 'Send home'],
  ['shared', 'Shared account'],
  ['tutorial', 'Tutorial'],
  ['security', 'Security'],
] as const;

/** Full width at the top, then the scroll itself squeezes it into a floating glass pill, like the app's menu. */
export function Nav({ ready }: { ready: boolean }) {
  const { theme, toggle } = useTheme();
  const header = useRef<HTMLElement>(null);
  const ring = useRef<HTMLSpanElement>(null);
  const links = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const [here, setHere] = useState(-1);
  const [hover, setHover] = useState(-1);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    // Only touch the page when the value really changed: every write restyles the bar.
    const write = (el: HTMLElement, name: string) => {
      let last = '';
      return (value: string) => {
        if (value === last) return;
        last = value;
        el.style.setProperty(name, value);
      };
    };
    const squeeze = write(header.current!, '--n');
    const read = write(ring.current!, '--read');
    const onSqueeze = (self: ScrollTrigger) => squeeze(self.progress.toFixed(2));
    ScrollTrigger.create({ start: 0, end: 260, onUpdate: onSqueeze, onRefresh: onSqueeze });
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => read(`${Math.round(self.progress * 120) * 3}deg`) });
  });

  // Which section is in the middle of the screen. An observer copes with the pinned tutorial by itself.
  useEffect(() => {
    const inside = new Set<string>();
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => (e.isIntersecting ? inside.add(e.target.id) : inside.delete(e.target.id)));
        setHere(LINKS.findIndex(([id]) => inside.has(id)));
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    LINKS.forEach(([id]) => io.observe(document.getElementById(id)!));
    return () => io.disconnect();
  }, []);

  // The highlight glides to the hovered link, and rests on the current section.
  const target = hover >= 0 ? hover : here;
  useEffect(() => {
    const box = links.current!;
    const link = box.querySelectorAll<HTMLElement>('a')[target];
    box.style.setProperty('--on', link ? '1' : '0');
    if (!link) return;
    box.style.setProperty('--x', `${link.offsetLeft}px`);
    box.style.setProperty('--w', `${link.offsetWidth}px`);
  }, [target]);

  const show = () => {
    sheet.current?.showModal();
    pauseScroll();
    setOpen(true);
  };
  const close = () => sheet.current?.close();
  const leave = () => {
    resumeScroll(); // Before the click reaches Lenis, or it would ignore the link.
    close();
  };

  const next = theme === 'dark' ? 'light' : 'dark';
  const themeIcon = theme === 'dark' ? <SunIcon size={20} /> : <MoonIcon size={20} />;
  return (
    <>
      <header className={`nav ${ready ? 'is-ready' : ''}`} ref={header}>
        <div className="nav-bar">
          <a className="brand" href="#top" aria-label="JamiiPay, back to top">
            <span className="brand-mark" ref={ring}>
              <img src="/logo-128.png" alt="" width={32} height={32} />
            </span>
            <span className="brand-name">JamiiPay</span>
          </a>
          <nav className="nav-links" aria-label="Main" ref={links} onPointerLeave={() => setHover(-1)}>
            {LINKS.map(([id, label], i) => (
              <a
                key={id}
                href={`#${id}`}
                className={i === here ? 'is-here' : ''}
                aria-current={i === here ? 'true' : undefined}
                onPointerEnter={() => setHover(i)}
                style={{ '--i': i } as CSSProperties}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-end">
            <button className="icon-btn nav-theme" type="button" onClick={toggle} aria-label={`Switch to ${next} mode`}>
              {themeIcon}
            </button>
            <GetApp small />
            <button className="icon-btn nav-menu" type="button" onClick={show} aria-label="Open menu" aria-expanded={open}>
              <ListIcon size={24} />
            </button>
          </div>
        </div>
      </header>

      <dialog
        className="sheet"
        ref={sheet}
        aria-label="Menu"
        onClose={() => {
          resumeScroll();
          setOpen(false);
        }}
      >
        <div className="sheet-top">
          <button className="icon-btn" type="button" onClick={toggle} aria-label={`Switch to ${next} mode`}>
            {themeIcon}
          </button>
          <button className="icon-btn" type="button" onClick={close} aria-label="Close menu">
            <XIcon size={24} />
          </button>
        </div>
        <nav aria-label="Menu">
          {[...LINKS, ['faq', 'Questions'] as const].map(([id, label], i) => (
            <a key={id} href={`#${id}`} onClick={leave} style={{ '--i': i } as CSSProperties}>
              {label}
            </a>
          ))}
        </nav>
      </dialog>
    </>
  );
}

gsap.registerPlugin(ScrollTrigger, useGSAP);
