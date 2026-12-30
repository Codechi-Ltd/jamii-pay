import { Component, useEffect, useLayoutEffect, useRef, useState, type ComponentClass, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Screen } from '../Phone';
import type { Payment } from '../payments';
import { isIn, whenStill } from '../smooth';
import type { Theme } from '../theme';
import type { Board, BoardProps } from './Board';
import { PLAYS } from './scripts';
import { perform, Stage } from './stage';

type ScreenModule = { default: ComponentClass<BoardProps>; css: string };
const MODULES = import.meta.glob<ScreenModule>('./screens/*.tsx');

// Phones never show a desktop scrollbar.
const FRAME = `
*{scrollbar-width:none}*::-webkit-scrollbar{display:none}
.surface{all:initial;display:block;position:absolute;left:0;top:0;width:390px;height:844px;transform-origin:0 0;transform:scale(var(--fit));overflow:hidden}
.hand{position:absolute;left:0;top:0;z-index:99;opacity:0;pointer-events:none;transform:translate(195px,790px);transition:transform .55s cubic-bezier(.3,.9,.3,1),opacity .25s}
.hand.on{opacity:1}
/* The tip of the finger is the point that touches: 44% across and 7% down the drawing. */
.hand svg{display:block;width:66px;height:66px;margin:-4.6px 0 0 -29px;overflow:visible;fill:#fff;stroke:#0B0B0F;stroke-width:15px;stroke-linejoin:round;paint-order:stroke;transform-origin:44% 7%;transform:rotate(-14deg);filter:drop-shadow(0 8px 10px rgba(0,0,0,.35));transition:transform .2s cubic-bezier(.3,.9,.3,1)}
.hand.down svg{transform:rotate(-14deg) scale(.86)}
.hand::before{content:'';position:absolute;left:-24px;top:-24px;width:48px;height:48px;border-radius:50%;background:rgba(47,107,255,.4);opacity:0;transform:scale(.3);transition:opacity .45s,transform .45s cubic-bezier(.2,.8,.3,1)}
.hand.down::before{opacity:1;transform:none;transition-duration:.12s}
.island{display:var(--island,block);position:absolute;left:50%;top:9px;z-index:55;translate:-50% 0;box-sizing:border-box;width:108px;height:31px;border-radius:36px;overflow:hidden;background:#050507;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);color:#F5F5F7;font-family:'Plus Jakarta Sans Variable',sans-serif;pointer-events:none;transition:width .5s cubic-bezier(.3,1,.4,1),height .5s cubic-bezier(.3,1,.4,1)}
.island.open{width:366px;height:74px;transition:width .62s cubic-bezier(.34,1.42,.64,1),height .62s cubic-bezier(.34,1.42,.64,1)}
.island::after{content:'';position:absolute;right:11px;top:10px;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#33407a,#0d1022 60%);transition:opacity .2s}
.island.open::after{opacity:0}
.island-in{position:absolute;left:50%;top:0;translate:-50% 0;box-sizing:border-box;width:366px;height:74px;padding:0 20px 0 14px;display:flex;align-items:center;gap:12px;opacity:0;transform:scale(.8);filter:blur(6px);transition:opacity .18s,transform .3s,filter .2s}
.island.open .island-in{opacity:1;transform:none;filter:none;transition:opacity .35s .14s,transform .55s .1s cubic-bezier(.34,1.4,.64,1),filter .35s .12s}
.island img{flex:none;width:46px;height:46px;border-radius:50%;object-fit:cover}
.island span{flex:1;display:flex;flex-direction:column;gap:2px}
.island b{font-size:16px;font-weight:700;letter-spacing:-.2px}
.island small{font-size:13.5px;color:#A9A9B4}
.island b:last-child{font-size:20px;font-weight:800;letter-spacing:-.5px;color:#5FDB8E}`;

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
  onPaid?: (payment: Payment) => void;
  data?: object;
  /** Plays through once and rests on the last frame, instead of starting over. */
  once?: boolean;
}

/** How long a live screen takes to fade to the still picture. Matches .live in styles.css. */
const FADE_MS = 350;

/** A real app screen that plays while it is on screen and unmounts when it is not. */
export function Live({ screen, theme, play = true, onPaid, data, once }: LiveProps) {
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
  useEffect(() => {
    if (seen && play) return whenStill(() => setTurn(true));
    // A card can dip out of view for a moment as it is swapped. That is not worth stopping for.
    let cancel = () => {};
    const timer = window.setTimeout(() => (cancel = whenStill(() => setTurn(false))), 400);
    return () => {
      window.clearTimeout(timer);
      cancel();
    };
  }, [seen, play]);

  const on = !!(root && mod && turn);

  // A screen that stops fades out first and is emptied after, or the phone would flash black.
  const [kept, setKept] = useState(false);
  const wasKept = useRef(false);
  wasKept.current = kept;
  useEffect(() => {
    if (on) {
      if (wasKept.current) setRun(n => n + 1); // Back before it was emptied: start from the top.
      setKept(true);
      return;
    }
    let cancel = () => {};
    const timer = window.setTimeout(() => (cancel = whenStill(() => setKept(false))), FADE_MS + 50);
    return () => {
      window.clearTimeout(timer);
      cancel();
    };
  }, [on]);

  // The screen is drawn at 390 wide and scaled to the phone. The scale sits on the host, so it outlives each replay.
  useLayoutEffect(() => {
    const el = host.current!;
    const fit = () => el.style.setProperty('--fit', String(el.offsetWidth / 390));
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!on || !root || !board.current || !surface.current) return;
    const abort = new AbortController();
    const stage = new Stage(root, board.current, surface.current, abort.signal, e => paid.current?.(e));
    const { run: script, rest } = PLAYS[screen];
    void perform(script, stage, rest).then(done => done && !once && setRun(n => n + 1));
    return () => abort.abort();
    // A theme change repaints the screen but must not restart what it is doing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, root, screen, run, once]);

  // New data starts the screen from the top, so it animates in like the first time.
  const last = useRef(data);
  useEffect(() => {
    if (last.current !== data) setRun(n => n + 1);
    last.current = data;
  }, [data]);

  const Body = mod?.default;
  return (
    <div ref={host} className={`live ${on ? 'is-live' : ''}`} aria-hidden="true">
      {(on || kept) && Body && root
        ? createPortal(
            <Guard key={run}>
              <style>{FRAME + mod.css}</style>
              <div className="surface" ref={surface} onClick={e => e.stopPropagation()}>
                <Body ref={board as never} theme={theme} root={root} data={data} />
                <div className="island">
                  <div className="island-in">
                    <img src="/flags/ke.svg" alt="" />
                    <span>
                      <b />
                      <small />
                    </span>
                    <b />
                  </div>
                </div>
              </div>
            </Guard>,
            root,
          )
        : null}
    </div>
  );
}
