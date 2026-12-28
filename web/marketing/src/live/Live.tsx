import { Component, useEffect, useLayoutEffect, useRef, useState, type ComponentClass, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Screen } from '../Phone';
import { isIn, whenStill } from '../smooth';
import type { Theme } from '../theme';
import type { Board, BoardProps } from './Board';
import { PLAYS } from './scripts';
import { perform, Stage, type PaidEvent } from './stage';

type ScreenModule = { default: ComponentClass<BoardProps>; css: string };
const MODULES = import.meta.glob<ScreenModule>('./screens/*.tsx');

// Phones never show a desktop scrollbar.
const FRAME = `
*{scrollbar-width:none}*::-webkit-scrollbar{display:none}
.surface{all:initial;display:block;position:absolute;left:0;top:0;width:390px;height:844px;transform-origin:0 0;overflow:hidden}
.finger{position:absolute;left:0;top:0;z-index:99;width:46px;height:46px;border-radius:50%;opacity:0;pointer-events:none;
background:rgba(140,150,175,.38);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.65),0 6px 18px rgba(0,0,0,.28);
transform:translate(172px,760px);transition:transform .5s cubic-bezier(.3,.9,.3,1),opacity .25s,scale .2s,background .2s}
.finger.on{opacity:1}
.finger.down{scale:.78;background:rgba(120,150,255,.6)}`;

/** If a screen ever breaks, the still picture underneath stays and the page carries on. */
class Guard extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  render() {
    return this.state.broken ? null : this.props.children;
  }
}

interface LiveProps {
  screen: Screen;
  theme: Theme;
  /** False keeps the still picture, for phones that are waiting their turn. */
  play?: boolean;
  onPaid?: (event: PaidEvent) => void;
}

/** A real app screen that plays while it is on screen and unmounts when it is not. */
export function Live({ screen, theme, play = true, onPaid }: LiveProps) {
  const host = useRef<HTMLDivElement>(null);
  const board = useRef<Board>(null);
  const surface = useRef<HTMLDivElement>(null);
  const [root, setRoot] = useState<ShadowRoot | null>(null);
  const [mod, setMod] = useState<ScreenModule | null>(null);
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);
  const [run, setRun] = useState(0);
  const paid = useRef(onPaid);
  paid.current = onPaid;

  useEffect(() => {
    const el = host.current!;
    el.inert = true; // It plays by itself, so keep it out of the tab order.
    setRoot(el.shadowRoot ?? el.attachShadow({ mode: 'open' }));
    const nearby = new IntersectionObserver(entries => isIn(entries) && setNear(true), { rootMargin: '60% 0px' });
    const visible = new IntersectionObserver(entries => setSeen(isIn(entries)), { threshold: 0.25 });
    nearby.observe(el);
    visible.observe(el);
    return () => {
      nearby.disconnect();
      visible.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!near) return;
    let current = true;
    MODULES[`./screens/${screen}.tsx`]()
      .then(m => current && setMod(m))
      .catch(() => {}); // Offline or slow: the still picture is already there.
    return () => {
      current = false;
    };
  }, [near, screen]);

  const [turn, setTurn] = useState(false);
  // Building or removing a whole app screen mid-scroll would drop frames, so it waits for the page to settle.
  useEffect(() => whenStill(() => setTurn(seen && play)), [seen, play]);

  const on = !!(root && mod && turn);

  useLayoutEffect(() => {
    if (!on) return;
    const el = host.current!;
    const fit = () => {
      if (surface.current) surface.current.style.transform = `scale(${el.offsetWidth / 390})`;
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, [on, run]);

  useEffect(() => {
    if (!on || !root || !board.current || !surface.current) return;
    const abort = new AbortController();
    const stage = new Stage(root, board.current, surface.current, abort.signal, e => paid.current?.(e));
    const { run: script, rest } = PLAYS[screen];
    void perform(script, stage, rest).then(done => done && setRun(n => n + 1));
    return () => abort.abort();
    // A theme change repaints the screen but must not restart what it is doing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, root, screen, run]);

  const Body = mod?.default;
  return (
    <div ref={host} className={`live ${on ? 'is-live' : ''}`} aria-hidden="true">
      {on && Body && root
        ? createPortal(
            <Guard key={run}>
              <style>{FRAME + mod.css}</style>
              <div className="surface" ref={surface} onClick={e => e.stopPropagation()}>
                <Body ref={board as never} theme={theme} root={root} />
              </div>
            </Guard>,
            root,
          )
        : null}
    </div>
  );
}
