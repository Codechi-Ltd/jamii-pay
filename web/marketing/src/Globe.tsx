import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { KENYA, KENYA_DOTS, LAND, WORLD_DOTS } from './land';
import { dollars, FLIGHT_MS, PAYMENTS, type Payment } from './payments';
import { isIn, reducedMotion } from './smooth';
import { useTheme } from './theme';

type Vec = [number, number, number];
type Rgb = readonly [number, number, number];

export interface GlobeApi {
  /** Sends this payment from its city. It lands in Kenya FLIGHT_MS later. */
  send: (payment: Payment) => void;
  /** Extra turn in degrees, for the scroll to drive. */
  turn: number;
}

const RAD = Math.PI / 180;
const place = (lat: number, lon: number): Vec => [
  Math.cos(lat * RAD) * Math.sin(lon * RAD),
  Math.sin(lat * RAD),
  Math.cos(lat * RAD) * Math.cos(lon * RAD),
];
/** Dot i of n, spread evenly over the sphere in a sunflower spiral. */
const dot = (i: number, n: number): Vec => {
  const y = 1 - (2 * (i + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [r * Math.sin(a), y, r * Math.cos(a)];
};

const HOME = place(0.4, 37.9);
const CITIES: Record<string, Vec> = {
  London: place(51.5, -0.1), Dubai: place(25.2, 55.3), Toronto: place(43.7, -79.4), Houston: place(29.8, -95.4),
  Berlin: place(52.5, 13.4), Perth: place(-31.9, 115.9), 'Cape Town': place(-33.9, 18.4), Doha: place(25.3, 51.5),
};
/** Quiet traffic between the big payments. */
const TRAFFIC = ['Perth', 'Berlin', 'Cape Town', 'Houston', 'Doha', 'London', 'Dubai'];

// The logo's colours.
const ORANGE: Rgb = [1, 0.37, 0.23];
const YELLOW: Rgb = [1, 0.76, 0.25];
const GREEN: Rgb = [0.21, 0.76, 0.42];
const BLUE: Rgb = [0.18, 0.42, 1];
const COMET = [BLUE, GREEN, YELLOW, ORANGE];

const REST = 78;
const SPIN_IN_MS = 2600;
const WAVE_MS = 2600;
/** The canvas is wider than the world, so high flights have room. Matches the inset of .globe-ball. */
const ZOOM = 0.8;
const POINT = 9; // x y z, size, r g b, alpha, twinkle
const LINE = 7; // x y, r g b, alpha, side
const STEPS = 56;
const MAX_LINES = 14;

const DOTS_VERTEX = `
attribute vec3 p; attribute float s, k; attribute vec4 c;
uniform mat3 turn; uniform vec3 home; uniform float scale, front, force, time, shade;
varying vec4 col;
float band(float away, float at) { return exp(-pow((away - at) / .075, 2.)); }
void main() {
  float away = acos(clamp(dot(p, home), -1., 1.));
  // The wave from Kenya: green, then yellow, then orange.
  vec3 w = force * vec3(band(away, front), band(away, front - .17), band(away, front - .34));
  float wave = min(1., w.x + w.y + w.z);
  vec3 q = turn * p * (1. + wave * .035);
  float lit = mix(shade, 1.15, smoothstep(-.35, .95, dot(q, vec3(-.52, .55, .65))));
  float glint = k > 0. ? pow(max(0., sin(time * .9 + k * 40.)), 24.) : 0.;
  vec3 brand = k < .25 ? vec3(1., .37, .23) : k < .5 ? vec3(1., .76, .25) : k < .75 ? vec3(.21, .76, .42) : vec3(.35, .55, 1.);
  vec3 rgb = mix(c.rgb, brand, glint);
  rgb = mix(rgb, (w.x * vec3(.21, .8, .44) + w.y * vec3(1., .76, .25) + w.z * vec3(1., .37, .23)) / max(.001, w.x + w.y + w.z), min(1., wave * 1.6));
  float edge = smoothstep(.0, .3, q.z);
  col = vec4(rgb, min(1., max(c.a * lit, max(glint, wave))) * edge);
  gl_Position = vec4(q.xy * ${ZOOM}, 0., 1.);
  gl_PointSize = s * scale * mix(.62, 1., edge) * (1. + wave * .9 + glint * .9);
}`;
const DOTS_FRAGMENT = `
precision mediump float; varying vec4 col;
void main() {
  float a = col.a * (1. - smoothstep(.36, .5, length(gl_PointCoord - .5)));
  gl_FragColor = vec4(col.rgb * a, a);
}`;
const LINES_VERTEX = `
attribute vec2 p; attribute vec4 c; attribute float s; varying vec4 col; varying float side;
void main() { col = c; side = s; gl_Position = vec4(p, 0., 1.); }`;
// A bright core inside a soft glow of the same colour.
const LINES_FRAGMENT = `
precision mediump float; varying vec4 col; varying float side;
void main() {
  float d = abs(side);
  float a = col.a * (1. - smoothstep(.2, .34, d) + .32 * pow(1. - d, 2.));
  gl_FragColor = vec4(col.rgb * a, a);
}`;

/** The dots that never change: the world, then Kenya drawn finer and in green. */
function land(ink: Rgb, alpha: number): Float32Array {
  const out: number[] = [];
  const bits = atob(LAND);
  for (let i = 0; i < WORLD_DOTS; i++) {
    if (!(bits.charCodeAt(i >> 3) & (1 << (i & 7)))) continue;
    const twinkle = i % 23 === 0 ? ((i * 0.618) % 0.99) + 0.01 : 0;
    out.push(...dot(i, WORLD_DOTS), 3, ...ink, alpha, twinkle);
  }
  let k = 0;
  for (const step of KENYA.split(' ')) out.push(...dot((k += +step), KENYA_DOTS), 4, ...GREEN, 1, 0);
  for (const city of Object.values(CITIES)) out.push(...city, 7, ...YELLOW, 1, 0);
  return new Float32Array(out);
}

interface Flight {
  from: Vec;
  to: Vec;
  start: number;
  ms: number;
  colors: readonly Rgb[];
  main?: Payment;
}

/** A point on the shortest way between two cities, lifted off the ground in the middle. */
function along({ from: a, to: b }: Flight, t: number): Vec {
  const angle = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
  const u = Math.sin((1 - t) * angle) / Math.sin(angle);
  const v = Math.sin(t * angle) / Math.sin(angle);
  const up = 1.01 + Math.min(0.22, angle * 0.24) * Math.sin(Math.PI * t);
  return [(a[0] * u + b[0] * v) * up, (a[1] * u + b[1] * v) * up, (a[2] * u + b[2] * v) * up];
}
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const clamp = (t: number) => Math.max(0, Math.min(1, t));

/** The colour this far along a line that runs through all of them. */
function blend(colors: readonly Rgb[], t: number): Rgb {
  const at = clamp(t) * (colors.length - 1);
  const i = Math.min(colors.length - 1, Math.floor(at));
  const [a, b, f] = [colors[i], colors[Math.min(colors.length - 1, i + 1)], at - i];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

/** Turns the world so that this longitude and latitude face the reader. Column by column, as WebGL wants it. */
function facing(lon: number, lat: number): Float32Array {
  const [sx, cx, sy, cy] = [Math.sin(lat * RAD), Math.cos(lat * RAD), Math.sin(lon * RAD), Math.cos(lon * RAD)];
  return new Float32Array([cy, -sx * sy, cx * sy, 0, cx, sx, -sy, -sx * cy, cx * cy]);
}

function build(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * The world behind the hero phones. Every payment sent on the back phone flies across it to Kenya with its
 * flag, the view follows it, and where it lands a wave runs out over the land while the front phone gets
 * the money. The ball and its light are plain CSS; the land and the flights are two small WebGL draws, so
 * it costs the page almost nothing. Without WebGL the lit ball is simply all there is.
 */
export function Globe({ api, ready }: { api: Ref<GlobeApi>; ready: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cargo = useRef<HTMLDivElement>(null);
  const flights = useRef<Flight[]>([]);
  const control = useRef<GlobeApi>({
    turn: 0,
    send: payment => {
      const [img, amount] = cargo.current!.children;
      (img as HTMLImageElement).src = `/flags/${payment.flag}.svg`;
      amount.textContent = dollars(payment.amount).replace('.00', '');
      flights.current.push({ from: CITIES[payment.city], to: HOME, start: performance.now(), ms: FLIGHT_MS, colors: COMET, main: payment });
    },
  });
  useImperativeHandle(api, () => control.current, []);
  const { theme } = useTheme();
  const tint = useRef(theme);
  const repaint = useRef<() => void>(() => {});

  useEffect(() => {
    tint.current = theme;
    repaint.current();
  }, [theme]);

  useEffect(() => {
    if (!ready) return;
    const el = canvas.current!;
    const chip = cargo.current!;
    const gl = el.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return;
    const still = reducedMotion();
    const wide = window.matchMedia('(min-width: 901px)');

    const dotsProgram = build(gl, DOTS_VERTEX, DOTS_FRAGMENT);
    const linesProgram = build(gl, LINES_VERTEX, LINES_FRAGMENT);
    if (!dotsProgram || !linesProgram) return;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const uniform = (name: string) => gl.getUniformLocation(dotsProgram, name);
    const U = { turn: uniform('turn'), scale: uniform('scale'), front: uniform('front'), force: uniform('force'), time: uniform('time'), shade: uniform('shade') };
    gl.useProgram(dotsProgram);
    gl.uniform3fv(uniform('home'), HOME);

    const world = gl.createBuffer();
    const air = gl.createBuffer();
    const lines = new Float32Array(MAX_LINES * STEPS * 6 * LINE);
    gl.bindBuffer(gl.ARRAY_BUFFER, air);
    gl.bufferData(gl.ARRAY_BUFFER, lines.byteLength, gl.DYNAMIC_DRAW);
    // Looked up once: asking the graphics card for these on every frame would hold up the page.
    const layout = (program: WebGLProgram, buffer: WebGLBuffer | null, stride: number, parts: [string, number][]) => {
      let offset = 0;
      const slots = parts.map(([name, size]) => {
        const slot = [gl.getAttribLocation(program, name), size, offset * 4] as const;
        offset += size;
        return slot;
      });
      return () => {
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        for (const [slot, size, at] of slots) {
          gl.enableVertexAttribArray(slot);
          gl.vertexAttribPointer(slot, size, gl.FLOAT, false, stride * 4, at);
        }
      };
    };
    const bindDots = layout(dotsProgram, world, POINT, [['p', 3], ['s', 1], ['c', 4], ['k', 1]]);
    const bindLines = layout(linesProgram, air, LINE, [['p', 2], ['c', 4], ['s', 1]]);

    let dots = 0;
    let side = 1; // The canvas is square: its size on the page.
    const paint = () => {
      const light = tint.current === 'light';
      const data = land(light ? [0.1, 0.27, 0.72] : [0.66, 0.77, 1], light ? 0.8 : 0.95);
      dots = data.length / POINT;
      gl.bindBuffer(gl.ARRAY_BUFFER, world);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.useProgram(dotsProgram);
      gl.uniform1f(U.shade, light ? 0.6 : 0.3);
    };
    paint();

    const born = performance.now();
    let raf = 0;
    let nextQuiet = born + SPIN_IN_MS;
    let quiet = 0;
    let landed = -1e9;
    const lean = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    // With reduced motion the world stands still, with its busiest roads drawn in.
    const roads: Flight[] = PAYMENTS.map(p => ({ from: CITIES[p.city], to: HOME, start: 0, ms: 1, colors: COMET }));

    const draw = (now: number) => {
      const settle = still ? 1 : 1 - (1 - clamp((now - born) / SPIN_IN_MS)) ** 4;
      lean.x += (mouse.x - lean.x) * 0.05;
      lean.y += (mouse.y - lean.y) * 0.05;

      if (!still && now > nextQuiet) {
        nextQuiet = now + 1000;
        const city = CITIES[TRAFFIC[quiet % TRAFFIC.length]];
        const out = quiet % 3 === 2; // Money leaves Kenya too.
        flights.current.push({ from: out ? HOME : city, to: out ? city : HOME, start: now, ms: 2800, colors: [[ORANGE, GREEN, BLUE, YELLOW][quiet % 4]] });
        quiet += 1;
      }
      flights.current = flights.current.filter(f => {
        const p = (now - f.start) / f.ms;
        if (p >= 1 && f.main) landed = f.start + f.ms;
        return p < 1.3;
      });

      // Kenya rests left of the phones on a wide screen, and behind them on a small one.
      // While a payment is in the air the view swings towards it, and comes back as it lands.
      const hero = flights.current.find(f => f.main);
      const follow = hero ? Math.sin(Math.PI * clamp((now - hero.start) / hero.ms)) : 0;
      const sway = still ? 0 : Math.sin((now - born) / 5200) * 3;
      const west = hero && hero.from[0] < 0.5 ? -15 : 15;
      const lon = (wide.matches ? REST : 50) - (1 - settle) * 220 + sway + follow * west + lean.x * 7 + control.current.turn;
      const m = facing(lon, 6 + follow * 9 - lean.y * 5);
      /** Where a point of the world is on the canvas, and how much of it the world leaves in view. */
      const project = ([x, y, z]: Vec): Vec => {
        const [px, py, pz] = [m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z];
        const clear = pz > 0 ? 1 : clamp((Math.hypot(px, py) - 0.985) / 0.03);
        return [px * ZOOM, py * ZOOM, clear];
      };

      let n = 0;
      const unit = 2 / side;
      const vertex = (x: number, y: number, c: Rgb, alpha: number, edge: number) => {
        lines[n++] = x; lines[n++] = y; lines[n++] = c[0]; lines[n++] = c[1]; lines[n++] = c[2]; lines[n++] = alpha; lines[n++] = edge;
      };
      /** A ribbon along part of a flight, `width` pixels wide at its head and thinner towards its tail. */
      const ribbon = (f: Flight, tail: number, head: number, width: number, alpha: number, even = false) => {
        if (head - tail < 0.002 || n + STEPS * 6 * LINE > lines.length) return;
        let before: [number, number, number, number, Rgb, number] | null = null;
        let last = project(along(f, tail));
        for (let i = 0; i <= STEPS; i++) {
          const k = i / STEPS;
          const next = project(along(f, tail + (head - tail) * Math.min(1, k + 1 / STEPS)));
          const here = i ? last : project(along(f, tail));
          const [dx, dy] = [next[0] - here[0], next[1] - here[1]];
          const long = Math.hypot(dx, dy);
          const half = (width / 2) * unit * (even ? 1 : 0.35 + 0.65 * k);
          const [nx, ny] = long > 1e-6 ? [(-dy / long) * half, (dx / long) * half] : before ? [(before[2] - before[0]) / 2, (before[3] - before[1]) / 2] : [0, 0];
          const color = blend(f.colors, k);
          const a = alpha * here[2] * (even ? 1 : k ** 1.3);
          const end: [number, number, number, number, Rgb, number] = [here[0] - nx, here[1] - ny, here[0] + nx, here[1] + ny, color, a];
          if (before) {
            const [ax, ay, bx, by, ca, aa] = before;
            vertex(ax, ay, ca, aa, -1); vertex(bx, by, ca, aa, 1); vertex(end[0], end[1], color, a, -1);
            vertex(bx, by, ca, aa, 1); vertex(end[2], end[3], color, a, 1); vertex(end[0], end[1], color, a, -1);
          }
          before = end;
          last = next;
        }
      };

      if (still) for (const f of roads) ribbon(f, 0, 1, 11, 0.9, true);
      for (const f of flights.current) {
        const p = (now - f.start) / f.ms;
        const head = ease(clamp(p));
        const tail = ease(clamp(p - 0.3));
        if (f.main) ribbon(f, tail, Math.min(1, head + 0.1), 5, 0.35, true); // The road opens just ahead of the money.
        ribbon(f, tail, head, f.main ? 24 : 12, f.main ? 1 : 0.85);
      }

      if (hero) {
        const p = (now - hero.start) / hero.ms;
        const [x, y, clear] = project(along(hero, ease(clamp(p))));
        const grow = Math.min(1, p / 0.12, Math.max(0, (1.04 - p) / 0.1));
        chip.style.transform = `translate(${((x + 1) / 2) * side}px, ${((1 - y) / 2) * side}px) translate(-50%, -50%) scale(${0.3 + 0.7 * grow})`;
        chip.style.opacity = String(clear * grow);
      } else if (chip.style.opacity !== '0') chip.style.opacity = '0';

      const wave = clamp((now - landed) / WAVE_MS);
      gl.clear(gl.COLOR_BUFFER_BIT);
      bindDots();
      gl.uniformMatrix3fv(U.turn, false, m);
      gl.uniform1f(U.scale, (el.width / 1000) * (wide.matches ? 1 : 1.3));
      gl.uniform1f(U.front, wave * 2.8);
      gl.uniform1f(U.force, landed > 0 ? (1 - wave) ** 1.2 : 0);
      gl.uniform1f(U.time, still ? 0 : (now - born) / 1000);
      gl.drawArrays(gl.POINTS, 0, dots);
      if (n) {
        bindLines();
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, lines.subarray(0, n));
        gl.drawArrays(gl.TRIANGLES, 0, n / LINE);
      }
    };

    let seen = false;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      draw(now);
    };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      side = el.clientWidth;
      el.width = el.height = Math.round(side * dpr);
      gl.viewport(0, 0, el.width, el.height);
      draw(performance.now());
    });
    size.observe(el);
    const watch = new IntersectionObserver(entries => {
      if (isIn(entries) === seen) return;
      seen = !seen;
      cancelAnimationFrame(raf);
      if (seen && !still) raf = requestAnimationFrame(loop);
    });
    watch.observe(el);
    repaint.current = () => {
      paint();
      draw(performance.now());
    };
    const point = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!still) window.addEventListener('pointermove', point, { passive: true });
    el.classList.add('is-on');
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      watch.disconnect();
      window.removeEventListener('pointermove', point);
      repaint.current = () => {};
      gl.deleteBuffer(world);
      gl.deleteBuffer(air);
      gl.deleteProgram(dotsProgram);
      gl.deleteProgram(linesProgram);
    };
  }, [ready]);

  return (
    <div className={`globe ${ready ? 'is-ready' : ''}`} aria-hidden="true">
      <div className="globe-ball" />
      <canvas ref={canvas} />
      <div className="globe-cargo" ref={cargo}>
        <img src="/flags/gb.svg" alt="" />
        <b />
      </div>
    </div>
  );
}
