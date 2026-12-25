/** Hero: solid "SYED" over a liquid "MAHBUB", with a 3D picture trail that follows the cursor. */
const TRAIL = ['rosora-cover', 'flower', 'tableside-cover', 'lens', 'compound-cover', 'chair', 'e-klaz-cover', 'blocks', 'day-one-clinic-cover', 'phone', 'actuways-cover', 'wireframes'];

export default function Hero() {
  const area = useRef<HTMLDivElement>(null);
  return (
    <Shell id="top" tone="dark" className="bg-black text-white">
      <div ref={area} className="relative flex h-[100svh] min-h-[540px] flex-col items-center justify-center overflow-hidden [--w:86vw] md:[--w:min(53vw,80vh)]">
        <h1 className="flex flex-col items-center">
          <span className="sr-only">Syed Mahbub, Webflow developer in Birmingham, UK</span>
          <span aria-hidden="true">
            <Rise as="span" by="char" gap={70} text="SYED" className="block ff-a text-[length:calc(var(--w)/1.792)] leading-[0.86]" />
          </span>
          <LiquidWord text="MAHBUB" color="#6B6B6B" />
        </h1>
        <Trail area={area} />
        <div className="absolute inset-x-[20px] bottom-[26px] flex items-end justify-between gap-[20px] text-[12px] font-semibold leading-[1.35] md:inset-x-[24u] md:bottom-[30u] md:text-[15u]">
          <Fade y={16} delay={900} className="max-w-[92px] md:max-w-none">Serving UK, US and EU</Fade>
          <Fade y={16} delay={1000} className="text-center md:absolute md:left-1/2 md:-translate-x-1/2">Webflow websites that win you more enquiries</Fade>
          <Fade y={16} delay={1100} className="max-w-[92px] text-right md:max-w-none">Certified Webflow Partner</Fade>
        </div>
      </div>
    </Shell>
  );
}

/** Draws a word row by row; every row is pushed sideways by a moving wave, stronger near the cursor. */
function LiquidWord({ text, color }: { text: string; color: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const art = useRef<HTMLCanvasElement | null>(null);
  const m = useRef({ y: 0.5, force: 0, t: 0, born: 0 });
  const [base] = useState(enterDelay);

  useEffect(() => {
    let live = true;
    const paint = () => {
      const b = box.current;
      const c = cv.current;
      if (!live || !b || !c) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = Math.round(b.offsetWidth * dpr);
      const H = Math.round(b.offsetHeight * dpr);
      c.width = Math.round(W * 1.12);
      c.height = H;
      const a = document.createElement('canvas');
      a.width = W;
      a.height = H;
      const x = a.getContext('2d');
      if (!x) return;
      x.font = '400 200px Anton, Impact, sans-serif';
      const q = x.measureText(text);
      const gw = q.actualBoundingBoxLeft + q.actualBoundingBoxRight;
      const gh = q.actualBoundingBoxAscent + q.actualBoundingBoxDescent;
      x.setTransform(W / gw, 0, 0, H / gh, 0, 0);
      x.fillStyle = color;
      x.fillText(text, q.actualBoundingBoxLeft, q.actualBoundingBoxAscent);
      art.current = a;
    };
    paint();
    document.fonts?.load('400 200px Anton', text).then(paint, paint);
    const again = window.setTimeout(paint, 1500);
    const move = (e: globalThis.PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      m.current.y = (e.clientY - r.top) / r.height;
      m.current.force = Math.min(1, m.current.force + (Math.abs(e.movementX) + Math.abs(e.movementY)) / 260);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('resize', paint);
    return () => {
      live = false;
      window.clearTimeout(again);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', paint);
    };
  }, [text, color]);

  useFrame(box, (_, dt) => {
    const c = cv.current;
    const a = art.current;
    const x = c?.getContext('2d');
    if (!c || !a || !x) return;
    const s = m.current;
    s.t += reduced() ? 0 : dt * 0.0011 * (1 + s.force * 2.2);
    s.born += dt;
    s.force *= Math.pow(0.965, dt / 16);
    const intro = clamp((s.born - base - 260) / 1500);
    const settle = 1 + 7 * Math.pow(1 - intro, 3);
    const pad = (c.width - a.width) / 2;
    const amp = a.width * 0.0125 * settle;
    x.clearRect(0, 0, c.width, c.height);
    x.globalAlpha = Math.min(1, intro * 2.4);
    for (let y = 0; y < a.height; y += 2) {
      const v = y / a.height;
      const near = Math.exp(-Math.pow((v - s.y) / 0.2, 2)) * s.force;
      const off = Math.sin(v * Math.PI * 5.2 + s.t) * amp * (1 + near * 3.2) + Math.sin(v * 21 - s.t * 2.3) * amp * near * 1.4;
      x.drawImage(a, 0, y, a.width, 2, pad + off, y, a.width, 2);
    }
  });

  return (
    <span ref={box} aria-hidden="true" className="relative mt-[calc(var(--w)*0.022)] block h-[calc(var(--w)*0.36)] w-[var(--w)]">
      <canvas ref={cv} className="absolute left-[-6%] top-0 h-full w-[112%]" />
    </span>
  );
}

/** Pictures fly from the last cursor position to the new one, tilt towards the middle of the screen, then sink away. */
function Trail({ area }: { area: RefObject<HTMLDivElement> }) {
  const box = useRef<HTMLDivElement>(null);
  const [base] = useState(enterDelay);
  useEffect(() => {
    const el = area.current;
    const b = box.current;
    if (!el || !b || reduced()) return;
    const items = Array.from(b.children) as HTMLElement[];
    const p = { x: 0, y: 0, lx: 0, ly: 0, cx: 0, cy: 0, has: false };
    let n = 0;
    let z = 1;
    let raf = 0;
    let seen = true;
    const spin = (x: number, y: number, k: number) => {
      const s = items[0].offsetWidth;
      const nx = (x - el.offsetWidth / 2) / (el.offsetWidth / 2);
      const ny = (y - el.offsetHeight / 2) / (el.offsetHeight / 2);
      return `translate3d(${x - s / 2}px,${y - s / 2}px,0) rotateX(${(-ny * 32).toFixed(1)}deg) rotateY(${(nx * 30).toFixed(1)}deg) scale(${k.toFixed(3)})`;
    };
    const drop = (x0: number, y0: number, x1: number, y1: number) => {
      const it = items[n++ % items.length];
      const pic = it.firstElementChild as HTMLElement;
      [it, pic].forEach((e) => e.getAnimations().forEach((a) => a.cancel()));
      it.style.zIndex = String(++z);
      const far = Math.hypot(x1 - el.offsetWidth / 2, y1 - el.offsetHeight / 2) / (el.offsetWidth / 2);
      const k = 0.42 + 1.08 * Math.min(1.05, far);
      it.animate([{ transform: spin(x0, y0, k) }, { transform: spin(x1, y1, k) }], { duration: 1000, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'forwards' });
      pic.animate([{ opacity: 1, transform: 'translateZ(0px)' }, { opacity: 0, transform: 'translateZ(-800px)' }], { duration: 420, delay: 300, easing: 'cubic-bezier(0.215,0.61,0.355,1)', fill: 'both' });
    };
    const reach = () => Math.max(46, el.offsetWidth * 0.052);
    const loop = () => {
      p.cx += (p.x - p.cx) * 0.12;
      p.cy += (p.y - p.cy) * 0.12;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const move = (e: globalThis.PointerEvent) => {
      const r = el.getBoundingClientRect();
      p.x = e.clientX - r.left;
      p.y = e.clientY - r.top;
      if (!p.has) Object.assign(p, { has: true, lx: p.x, ly: p.y, cx: p.x, cy: p.y });
      if (Math.hypot(p.x - p.lx, p.y - p.ly) < reach()) return;
      drop(p.cx, p.cy, p.x, p.y);
      p.lx = p.x;
      p.ly = p.y;
    };
    el.addEventListener('pointermove', move, { passive: true });
    // A short self-running pass shows the effect once; on touch screens it repeats.
    const demo = () => {
      if (!seen || document.hidden) return;
      let i = 0;
      let px = -60;
      let py = el.offsetHeight * 0.62;
      const id = window.setInterval(() => {
        const t = ++i / 15;
        const x = el.offsetWidth * (0.06 + 0.88 * t);
        const y = el.offsetHeight * (0.5 + 0.3 * Math.sin(t * Math.PI * 2 + 0.6));
        drop(px, py, x, y);
        px = x;
        py = y;
        if (i >= 15) window.clearInterval(id);
      }, 88);
    };
    const first = window.setTimeout(demo, base + 1250);
    const again = window.matchMedia('(pointer: coarse)').matches ? window.setInterval(demo, 5200) : 0;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { root: document });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(first);
      window.clearInterval(again);
      io.disconnect();
      el.removeEventListener('pointermove', move);
    };
  }, [area, base]);
  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1000px]">
      {TRAIL.map((name) => (
        <div key={name} className="absolute left-0 top-0 h-[112px] w-[112px] [transform-style:preserve-3d] md:h-[186u] md:w-[186u]">
          <img src={`${IMG}${name}.webp`} alt="" draggable={false} className="h-full w-full rounded-[16px] object-cover opacity-0 md:rounded-[24u]" />
        </div>
      ))}
    </div>
  );
}
