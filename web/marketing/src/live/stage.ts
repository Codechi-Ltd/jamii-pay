import type { Board } from './Board';

/** Thrown to unwind a script when its phone leaves the screen. */
class Stopped extends Error {}

const TAPPABLE = 'button, a, [role="button"], [role="radio"], [role="checkbox"], [role="option"], [role="tab"]';

/**
 * Plays an app screen the way a person would: a soft fingertip moves, taps, types and holds,
 * and the screen answers with its own animations.
 */
export class Stage {
  private finger: HTMLElement;

  constructor(
    readonly root: ShadowRoot,
    readonly board: Board,
    private surface: HTMLElement,
    private signal: AbortSignal,
    readonly emit: (event: PaidEvent) => void,
  ) {
    this.finger = document.createElement('i');
    this.finger.className = 'finger';
    surface.append(this.finger);
    signal.addEventListener('abort', () => this.finger.remove(), { once: true });
  }

  wait(ms: number) {
    return new Promise<void>((resolve, reject) => {
      if (this.signal.aborted) return reject(new Stopped());
      const stop = () => {
        clearTimeout(timer);
        reject(new Stopped());
      };
      const timer = setTimeout(() => {
        this.signal.removeEventListener('abort', stop);
        resolve();
      }, ms);
      this.signal.addEventListener('abort', stop, { once: true });
    });
  }

  /** Finds a control by CSS selector, or by its label. */
  private find(target: string): HTMLElement | null {
    if (/^[#.[]/.test(target)) return this.root.querySelector<HTMLElement>(target);
    const label = (el: Element) => (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
    const all = [...this.root.querySelectorAll<HTMLElement>(TAPPABLE)];
    return all.find(el => label(el) === target) ?? all.find(el => (el.textContent || '').includes(target)) ?? null;
  }

  private async reach(target: string) {
    const el = this.find(target);
    if (!el) return null;
    await this.scrollTo(el);
    const box = el.getBoundingClientRect();
    const frame = this.surface.getBoundingClientRect();
    const scale = frame.width / 390 || 1;
    const x = (box.left + box.width / 2 - frame.left) / scale;
    const y = (box.top + box.height / 2 - frame.top) / scale;
    this.finger.style.transform = `translate(${x - 23}px, ${y - 23}px)`;
    this.finger.classList.add('on');
    await this.wait(520);
    return el;
  }

  /** Scrolls the screen's own list, never the page. */
  private async scrollTo(el: HTMLElement) {
    for (let p = el.parentElement; p; p = p.parentElement) {
      if (!/auto|scroll/.test(getComputedStyle(p).overflowY) || p.scrollHeight <= p.clientHeight) continue;
      const scale = this.surface.getBoundingClientRect().width / 390 || 1;
      const box = el.getBoundingClientRect();
      const view = p.getBoundingClientRect();
      if (box.top >= view.top + 8 && box.bottom <= view.bottom - 8) return;
      p.scrollBy({ top: (box.top + box.height / 2 - view.top - view.height / 2) / scale, behavior: 'smooth' });
      await this.wait(520);
      return;
    }
  }

  private press(el: HTMLElement, ms = 420) {
    this.finger.classList.add('down');
    el.animate([{ transform: 'none' }, { transform: 'scale(.94)', offset: 0.25 }, { transform: 'none' }], {
      duration: ms,
      easing: 'cubic-bezier(.34,1.56,.64,1)',
    });
  }

  async tap(target: string, rest = 420) {
    const el = await this.reach(target);
    if (!el) return;
    this.press(el);
    await this.wait(110);
    // Not composed: the tap stays inside the phone.
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    await this.wait(90);
    this.finger.classList.remove('down');
    await this.wait(rest);
  }

  async hold(target: string, ms: number) {
    const el = await this.reach(target);
    if (!el) return;
    this.finger.classList.add('down');
    el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await this.wait(ms);
    el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    this.finger.classList.remove('down');
  }

  async type(target: string, text: string, pace = 105) {
    const input = this.root.querySelector<HTMLInputElement>(target);
    if (!input) return;
    this.lift();
    const set = (value: string) => {
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    while (input.value) {
      set(input.value.slice(0, -1));
      await this.wait(55);
    }
    for (let i = 1; i <= text.length; i++) {
      set(text.slice(0, i));
      await this.wait(pace);
    }
  }

  lift() {
    this.finger.classList.remove('on');
  }

  set(state: object) {
    this.board.setState(state);
  }

  /** Counts a number in the screen's state up, the way balances move in the app. */
  async count(key: string, from: number, to: number, ms = 900) {
    const steps = Math.round(ms / 40);
    for (let i = 1; i <= steps; i++) {
      const eased = 1 - Math.pow(1 - i / steps, 3);
      this.set({ [key]: from + (to - from) * eased });
      await this.wait(40);
    }
  }
}

/** How long a payment is in the air on the hero globe before the phone shows it. */
export const FLIGHT_MS = 2000;

export interface PaidEvent {
  /** 'sent' as it takes off, 'landed' when it reaches Kenya and the phone. */
  state: 'sent' | 'landed';
  name: string;
  place: string;
  amount: number;
}

/** Runs a script, then resolves true when it finished and false when it was stopped. */
export async function perform(script: ((s: Stage) => Promise<void>) | undefined, stage: Stage, rest: number) {
  try {
    if (script) await script(stage);
    stage.lift();
    await stage.wait(rest);
    return true;
  } catch (error) {
    if (error instanceof Stopped) return false;
    throw error;
  }
}
