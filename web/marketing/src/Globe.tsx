import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { KENYA, KENYA_DOTS, LAND, WORLD_DOTS } from './land';
import { FLIGHT_MS } from './live/stage';
import { isIn, reducedMotion } from './smooth';
import { useTheme } from './theme';

type Vec = [number, number, number];
type Rgb = readonly [number, number, number];

export interface GlobeApi {
  /** Sends a payment from this city. It lands in Kenya FLIGHT_MS later. */
  send: (city: string) => void;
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
const TRAFFIC = ['Perth', 'Berlin', 'Doha', 'Houston', 'Cape Town'];

const BLUE: Rgb = [0.18, 0.42, 1];
const GREEN: Rgb = [0.21, 0.76, 0.42];
const ORANGE: Rgb = [1, 0.48, 0.18];
const SKY: Rgb = [0.5, 0.65, 1];

const SPIN_IN_MS = 2600;
const WAVE_MS = 2300;
const TRAIL = 54;
const MAX_FLYING = 900;
const STRIDE = 8; // x y z, size, r g b, alpha

const VERTEX = `
attribute vec3 p; attribute float s; attribute vec4 c;
uniform mat3 turn; uniform vec3 home; uniform float scale, zoom, front, force;
varying vec4 col;
void main() {
  float near = length(p) < 1.02 ? 1. : 0.;
  float away = acos(clamp(dot(normalize(p), home), -1., 1.));
  float wave = near * force * exp(-pow((away - front) / .1, 2.));
  vec3 q = turn * p * (1. + wave * .05);
  float inFront = smoothstep(-.02, .32, q.z);
  // Land on the far side shows faintly, as if through glass. Flights go out of sight behind the world.
  float seen = near > .5 ? mix(.1, 1., inFront) : max(smoothstep(-.05, .1, q.z), smoothstep(.985, 1.01, length(q.xy)));
  col = vec4(mix(c.rgb, vec3(.21, .76, .42), min(1., wave * 1.5)), min(1., c.a * seen + wave * .75 * inFront));
  gl_Position = vec4(q.xy * zoom, 0., 1.);
  gl_PointSize = s * scale * (1. + wave * .9) * (near > .5 ? mix(.6, 1., inFront) : 1.);
}`;
const FRAGMENT = `
precision mediump float; varying vec4 col;
void main() {
  float d = length(gl_PointCoord - .5);
  float a = col.a * (1. - smoothstep(.36, .5, d));
  gl_FragColor = vec4(col.rgb * a, a);
}`;

/** The dots that never change: the world, then Kenya drawn finer and in green. */
function land(ink: Rgb, alpha: number): Float32Array {
  const out: number[] = [];
  const bits = atob(LAND);
  for (let i = 0; i < WORLD_DOTS; i++) {
    if (bits.charCodeAt(i >> 3) & (1 << (i & 7))) out.push(...dot(i, WORLD_DOTS), 3.1, ...ink, alpha);
  }
  let k = 0;
  for (const step of KENYA.split(' ')) out.push(...dot((k += +step), KENYA_DOTS), 3.3, ...GREEN, 1);
  for (const city of Object.values(CITIES)) out.push(...city, 6.5, ...ink, 0.85);
  return new Float32Array(out);
}

interface Flight {
  from: Vec;
  to: Vec;
  start: number;
  ms: number;
  color: Rgb;
  main: boolean;
}

/** A point on the shortest way between two cities, lifted off the ground in the middle. */
function along({ from: a, to: b }: Flight, t: number): Vec {
  const angle = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
  const u = Math.sin((1 - t) * angle) / Math.sin(angle);
  const v = Math.sin(t * angle) / Math.sin(angle);
  const up = 1.03 + Math.min(0.3, angle * 0.24) * Math.sin(Math.PI * t);
  return [(a[0] * u + b[0] * v) * up, (a[1] * u + b[1] * v) * up, (a[2] * u + b[2] * v) * up];
}
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** Turns the world so that this longitude and latitude face the reader. Column by column, as WebGL wants it. */
function facing(lon: number, lat: number): Float32Array {
  const [sx, cx, sy, cy] = [Math.sin(lat * RAD), Math.cos(lat * RAD), Math.sin(lon * RAD), Math.cos(lon * RAD)];
  return new Float32Array([cy, -sx * sy, cx * sy, 0, cx, sx, -sy, -sx * cy, cx * cy]);
}

/**
 * The world behind the hero phones. Every road on it leads to Kenya: a payment flies in, and where it
 * lands a wave runs out across the land while the phone beside it shows the money arriving.
 * All of it is dots in one WebGL draw, so it costs the page almost nothing. Without WebGL the soft
 * glow behind the phones is simply all there is.
 */
export function Globe({ api, ready }: { api: Ref<GlobeApi>; ready: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const flights = useRef<Flight[]>([]);
  const control = useRef<GlobeApi>({
    turn: 0,
    send: city => {
      const from = CITIES[city];
      if (from) flights.current.push({ from, to: HOME, start: performance.now(), ms: FLIGHT_MS, color: BLUE, main: true });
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
    const gl = el.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return;
    const still = reducedMotion();
    const wide = window.matchMedia('(min-width: 901px)');

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const U = { turn: uniform('turn'), scale: uniform('scale'), zoom: uniform('zoom'), front: uniform('front'), force: uniform('force') };
    gl.uniform3fv(uniform('home'), HOME);

    const world = gl.createBuffer();
    const air = gl.createBuffer();
    const flying = new Float32Array(MAX_FLYING * STRIDE);
    gl.bindBuffer(gl.ARRAY_BUFFER, air);
    gl.bufferData(gl.ARRAY_BUFFER, flying.byteLength, gl.DYNAMIC_DRAW);
    const slots = ([['p', 3, 0], ['s', 1, 3], ['c', 4, 4]] as const).map(
      ([name, size, offset]) => [gl.getAttribLocation(program, name), size, offset * 4] as const,
    );
    const use = (buffer: WebGLBuffer | null) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      for (const [slot, size, offset] of slots) {
        gl.enableVertexAttribArray(slot);
        gl.vertexAttribPointer(slot, size, gl.FLOAT, false, STRIDE * 4, offset);
      }
    };

    let dots = 0;
    let ink: Rgb = [1, 1, 1];
    const paint = () => {
      const light = tint.current === 'light';
      ink = light ? [0.16, 0.2, 0.32] : [0.72, 0.78, 0.95];
      const data = land(ink, light ? 0.42 : 0.5);
      dots = data.length / STRIDE;
      gl.bindBuffer(gl.ARRAY_BUFFER, world);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    };
    paint();

    const born = performance.now();
    let raf = 0;
    let nextQuiet = born + SPIN_IN_MS + 900;
    let quiet = 0;
    let landed = -1e9;
    let lean = 0;
    const mouse = { x: 0 };

    const draw = (now: number) => {
      const intro = still ? 1 : Math.min(1, (now - born) / SPIN_IN_MS);
      const settle = 1 - (1 - intro) ** 4;
      lean += (mouse.x - lean) * 0.05;
      const sway = still ? 0 : Math.sin((now - born) / 5200) * 4;
      // Kenya rests left of the phones on a wide screen, and right behind them on a small one.
      const rest = wide.matches ? 78 : 50;
      const lon = rest - (1 - settle) * 200 + sway + lean * 5 + control.current.turn;

      if (!still && now > nextQuiet) {
        nextQuiet = now + 1500;
        const from = CITIES[TRAFFIC[quiet % TRAFFIC.length]];
        const out = quiet % 3 === 2; // Money leaves Kenya too.
        flights.current.push({
          from: out ? HOME : from, to: out ? from : HOME, start: now, ms: 2600, color: [ORANGE, SKY, GREEN][quiet % 3], main: false,
        });
        quiet += 1;
      }

      let n = 0;
      const put = (at: Vec, size: number, color: Rgb, alpha: number) => {
        if (n < MAX_FLYING) flying.set([...at, size, ...color, alpha], STRIDE * n++);
      };
      flights.current = flights.current.filter(f => {
        const p = (now - f.start) / f.ms;
        if (p >= 1 && f.main) landed = f.start + f.ms;
        if (p >= 1.25) return false;
        const head = ease(Math.min(1, p));
        const tail = ease(Math.max(0, Math.min(1, p - 0.25)));
        if (f.main) {
          // The route appears just ahead of the money.
          for (let i = 0; i <= 48; i++) if (i / 48 >= tail && i / 48 <= head + 0.12) put(along(f, i / 48), 2, ink, 0.4);
        }
        for (let i = 0; i < TRAIL; i++) {
          const k = i / (TRAIL - 1);
          put(along(f, tail + (head - tail) * k), (f.main ? 1.5 : 1.2) + k * (f.main ? 4.5 : 2.2), f.color, k * k * (f.main ? 1 : 0.75));
        }
        if (p < 1) put(along(f, head), f.main ? 11 : 5.5, f.color, 1);
        return true;
      });

      const wave = Math.min(1, (now - landed) / WAVE_MS);
      gl.uniformMatrix3fv(U.turn, false, facing(lon, 5));
      gl.uniform1f(U.scale, (el.width / 1000) * (wide.matches ? 1 : 1.35) * (0.4 + 0.6 * settle));
      gl.uniform1f(U.zoom, 0.8 * (0.9 + 0.1 * settle));
      gl.uniform1f(U.front, wave * 2.6);
      gl.uniform1f(U.force, landed > 0 ? (1 - wave) ** 1.4 : 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      use(world);
      gl.drawArrays(gl.POINTS, 0, dots);
      if (n) {
        use(air);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, flying.subarray(0, n * STRIDE));
        gl.drawArrays(gl.POINTS, 0, n);
      }
    };

    let seen = false;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      draw(now);
    };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      el.width = el.height = Math.round(el.clientWidth * dpr);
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
      if (e.pointerType === 'mouse') mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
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
      gl.deleteProgram(program);
    };
  }, [ready]);

  return (
    <div className="globe" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
