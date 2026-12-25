//# FONT_URL
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';
//# IMG
/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';
//# EASE
const EASE = 'cubic-bezier(0.16,1,0.3,1)';
//# clamp
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
//# inOut
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
//# reduced
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//# enterDelay
/** Extra wait (ms) while a page transition is still running; 0 on a normal load. */
const enterDelay = () => Number(document.documentElement.dataset.enter || 0);
//# useGoogleFonts
function useGoogleFonts() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_URL}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    document.head.appendChild(link);
  }, []);
}
//# Shell
function Shell({ id, tone, className = '', children }: { id?: string; tone: 'dark' | 'light'; className?: string; children: ReactNode }) {
  useGoogleFonts();
  return (
    <section id={id} data-tone={tone} className={`relative font-['Manrope',sans-serif] font-medium antialiased ${className}`}>
      {children}
    </section>
  );
}
//# useFrame
/** Runs the callback on every frame while the element is on (or close to) the screen. */
function useFrame(ref: RefObject<HTMLElement>, cb: (el: HTMLElement, dt: number) => void) {
  const fn = useRef(cb);
  fn.current = cb;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let last = 0;
    let on = false;
    const tick = (t: number) => {
      fn.current(el, last ? Math.min(50, t - last) : 16);
      last = t;
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        on = e.isIntersecting;
        if (on && !raf) {
          last = 0;
          raf = requestAnimationFrame(tick);
        }
      },
      { root: document, rootMargin: '30% 0px' },
    );
    io.observe(el);
    return () => {
      on = false;
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}
//# useInView
/** True once 15% shows; false only when the element is well off screen, so nothing flickers at the edge. */
function useInView<T extends HTMLElement>(amount = 0.15): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { root: document, threshold: amount });
    const hide = new IntersectionObserver(([e]) => !e.isIntersecting && setOn(false), { root: document, rootMargin: '160px 0px' });
    show.observe(el);
    hide.observe(el);
    return () => {
      show.disconnect();
      hide.disconnect();
    };
  }, [amount]);
  return [ref, on];
}
//# Rise
/** Heading motion: every word (or letter) rises out of a mask, one after the other. "\n" starts a new line on desktop (phones wrap on their own), *word is dimmed. */
function Rise({ text, by = 'word', as: Tag = 'h2', className = '', delay = 0, gap, dim = 'opacity-40' }: { text: string; by?: 'word' | 'char'; as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'; className?: string; delay?: number; gap?: number; dim?: string }) {
  const [ref, on] = useInView<HTMLElement>();
  const [base] = useState(enterDelay);
  const step = gap ?? (by === 'char' ? 34 : 62);
  let n = 0;
  return (
    <Tag ref={ref as never} aria-label={text.replace(/[*]/g, '').replace(/\n/g, ' ')} className={`[text-wrap:balance] ${className}`}>
      {text.split('\n').map((line, l) => (
        <span key={l} aria-hidden="true" className="md:block">
          {l > 0 && ' '}
          {line.split(' ').map((raw, w) => {
            const soft = raw.startsWith('*');
            const word = raw.replace(/[*]/g, '');
            return (
              <Fragment key={w}>
                {w > 0 && ' '}
                <span className={`-my-[0.12em] inline-flex overflow-hidden py-[0.12em] align-baseline ${soft ? dim : ''}`}>
                  {(by === 'char' ? word.split('') : [word]).map((bit, b) => (
                    <span
                      key={b}
                      className="inline-block"
                      style={{ transform: on || reduced() ? 'none' : 'translateY(125%)', transition: on ? `transform 1100ms ${EASE} ${base + delay + n++ * step}ms` : 'none' }}
                    >
                      {bit}
                    </span>
                  ))}
                </span>
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
//# Fade
function Fade({ children, delay = 0, y = 40, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const [ref, on] = useInView<HTMLDivElement>();
  const [base] = useState(enterDelay);
  const show = on || reduced();
  const at = (ms: number) => `${ms}ms ${EASE} ${base + delay}ms`;
  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: show ? 1 : 0, transform: show ? 'none' : `translateY(${y}px)`, filter: show ? 'none' : 'blur(8px)', transition: on ? `opacity ${at(1000)}, transform ${at(1100)}, filter ${at(900)}` : 'none' }}
    >
      {children}
    </div>
  );
}
//# domePath
/** The curved edge used for picture reveals: p 0 = closed at the bottom, 1 = fully open. */
function domePath(W: number, H: number, p: number, bulge: number, side = Math.min(70, W * 0.08)) {
  if (p >= 0.999) return 'none';
  const s = Math.sin(Math.PI * p);
  const y = H * (1 - p);
  const m = (H + y) / 2;
  const e = side * s;
  const f = (n: number) => n.toFixed(1);
  return `path("M 0 ${f(H)} Q ${f(e)} ${f(m)} 0 ${f(y)} Q ${f(W / 2)} ${f(y - bulge * s)} ${f(W)} ${f(y)} Q ${f(W - e)} ${f(m)} ${f(W)} ${f(H)} Z")`;
}
//# LIGHT
/** Bright pictures. The bar at the top of the site turns black over these and white over all others. */
const LIGHT = /((blocks|box|lens|tableside-cover)|(compound|day-one-clinic|rosora|tableside)-mood|(compound|earth-security|rapid-retail|tableside)-type|-page)\.webp$/;
//# toneOf
const toneOf = (src: string) => (LIGHT.test(src) ? 'light' : 'dark');
//# Dome
/** Scroll-linked picture: it grows out of its bottom edge under a curved dome while it drifts inside the frame. */
function Dome({ src, alt, className = '', pos = '50% 50%', start = 0.94, early = false, zoom = '', children }: { src: string; alt: string; className?: string; pos?: string; start?: number; early?: boolean; zoom?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLImageElement>(null);
  useFrame(ref, (el) => {
    if (!clip.current || !pic.current) return;
    const top = el.getBoundingClientRect().top;
    const vh = window.innerHeight;
    const W = el.offsetWidth;
    const H = el.offsetHeight;
    // Fully open when the picture is centred. `early`: as soon as its lower edge is on screen.
    const done = early ? vh - H * 0.96 : Math.max(vh * 0.16, (vh - H) / 2);
    const p = reduced() ? 1 : inOut(clamp((start * vh - top) / (start * vh - done)));
    clip.current.style.clipPath = domePath(W, H, p, Math.min(0.55 * vh, 0.72 * W));
    pic.current.style.transform = `translateY(${(clamp((vh - top) / (vh + H)) * 12 - 6).toFixed(2)}%) scale(1.12)`;
  });
  return (
    <div ref={ref} className={`relative ${className}`}>
      <div ref={clip} data-tone={toneOf(src)} className="absolute inset-0 overflow-hidden rounded-[inherit]" style={{ clipPath: 'inset(100% 0 0 0)' }}>
        <div className={`h-full w-full ${zoom}`}>
          <img ref={pic} src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" style={{ objectPosition: pos }} />
        </div>
        {children}
      </div>
    </div>
  );
}
//# LitText
/** Paragraph whose words light up one by one while you scroll through it. *word stays grey. */
function LitText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // Starts when the first line is at 88% of the screen, done when the last line is at 64%.
    const p = clamp((0.88 * vh - r.top) / (0.24 * vh + r.height));
    const n = el.children.length;
    for (let i = 0; i < n; i++) {
      const w = el.children[i] as HTMLElement;
      const top = w.dataset.dim ? 0.45 : 1;
      w.style.opacity = reduced() ? `${top}` : (0.16 + (top - 0.16) * clamp((p * (n + 5) - i) / 5)).toFixed(3);
    }
  });
  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((w, i) => (
        <span key={i} data-dim={w.startsWith('*') ? 1 : undefined} style={{ opacity: 0.16 }}>
          {w.replace('*', '')}{' '}
        </span>
      ))}
    </p>
  );
}
//# Band
/** Endless row, right to left (dir -1). Scrolling gives it an extra push. speed = design px per second. */
function Band({ children, speed = 110, dir = -1, copies = 3, className = '' }: { children: ReactNode; speed?: number; dir?: 1 | -1; copies?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const s = useRef({ x: 0, y: 0, push: 0 });
  useFrame(ref, (_, dt) => {
    const t = track.current;
    if (!t || reduced()) return;
    const w = (t.firstElementChild as HTMLElement).offsetWidth;
    if (!w) return;
    const gone = Math.abs(window.scrollY - s.current.y);
    const v = gone > 400 ? 0 : gone / dt;
    s.current.y = window.scrollY;
    s.current.push += (Math.min(1.2, v * 0.45) - s.current.push) * 0.05;
    const k = Math.max(0.6, window.innerWidth / 1600);
    s.current.x = (s.current.x + (dt / 1000) * speed * k * (1 + s.current.push)) % w;
    t.style.transform = `translate3d(${dir < 0 ? -s.current.x : s.current.x - w}px,0,0)`;
  });
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max will-change-transform">
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} aria-hidden={i > 0} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
//# Count
function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [ref, on] = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return setN(0);
    if (reduced()) return setN(to);
    let raf = 0;
    const t0 = performance.now();
    const f = (t: number) => {
      const p = clamp((t - t0) / 1500);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}
//# Arrow
function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}
//# Btn
/** Pill button: colour sweeps in from the left, the label rolls, the arrow turns, the button lifts. */
function Btn({ label, href, tone = 'yellow', className = '' }: { label: string; href: string; tone?: 'yellow' | 'black' | 'ink'; className?: string }) {
  const look = { yellow: ['bg-[Y] text-black', 'bg-white'], black: ['bg-black text-white hover:text-black', 'bg-[Y]'], ink: ['bg-black text-white hover:text-black', 'bg-white'] }[tone];
  const out = /^https?:/.test(href);
  return (
    <a
      href={href}
      target={out ? '_blank' : undefined}
      rel={out ? 'noopener' : undefined}
      data-tone={tone === 'yellow' ? 'light' : 'dark'}
      className={`group/btn relative inline-flex h-[54px] items-center gap-[12px] overflow-hidden rounded-full px-[26px] ff-a text-[16px] tracking-[0.02em] transition-[transform,box-shadow,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)] active:scale-[0.97] md:h-[max(46px,62u)] md:gap-[14u] md:px-[max(20px,32u)] md:text-[18u] ${look[0]} ${className}`}
    >
      <span className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:scale-x-100 ${look[1]}`} />
      <span className="relative block h-[1.3em] overflow-hidden leading-[1.3]">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-full">{label}</span>
        <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-full">
          {label}
        </span>
      </span>
      <Arrow className="relative h-[1em] w-[1em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-[3px] group-hover/btn:-rotate-45" />
    </a>
  );
}
//# Faq
function Faq({ items, line = 'border-black/20' }: { items: [string, string][]; line?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={`border-t ${line}`}>
      {items.map(([q, a], i) => (
        <div key={q} className={`border-b ${line}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="group flex w-full items-center justify-between gap-[20px] py-[22px] text-left md:py-[30u]">
            <span className="ff-a text-[22px] leading-[1.15] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[10px] md:text-[34u]">{q}</span>
            <span className="relative h-[18px] w-[18px] shrink-0 md:h-[24u] md:w-[24u]">
              <span className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-current" />
              <span className={`absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-current transition-transform duration-500 ${open === i ? 'rotate-0' : 'rotate-90'}`} />
            </span>
          </button>
          <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ gridTemplateRows: open === i ? '1fr' : '0fr' }}>
            <div className="overflow-hidden">
              <p className="max-w-[60ch] pb-[26px] text-[16px] leading-[1.6] opacity-70 md:pb-[36u] md:text-[19u]">{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
//# Service
type Service = { to: string; name: string; text: string; price: string; img: string; fill: string; ink: string };
//# Rows
/** Full-width rows: the one you point at fills with colour and shows its picture at the right end. */
function Rows({ items, line = 'border-black/20' }: { items: Service[]; line?: string }) {
  const [hot, setHot] = useState(-1);
  const list = useRef<HTMLDivElement>(null);
  // Touch screens have no hover: the row in the middle of the screen lights up instead.
  useFrame(list, (el) => {
    if (!window.matchMedia('(hover: none)').matches) return;
    const mid = window.innerHeight * 0.5;
    const i = Array.from(el.children).findIndex((c) => {
      const r = c.getBoundingClientRect();
      return r.top <= mid && r.bottom > mid;
    });
    if (i !== hot) setHot(i);
  });
  return (
    <div ref={list} className="md:mx-[24u]" onPointerLeave={() => setHot(-1)}>
      {items.map((r, i) => {
        const on = hot === i;
        return (
          <a
            key={r.to}
            href={`#${r.to}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(i)}
            onFocus={() => setHot(i)}
            data-tone={on ? (r.ink === '#000000' ? 'light' : 'dark') : undefined}
            className={`relative block border-t last:border-b ${line}`}
            style={{ color: on ? r.ink : '#000000', transition: 'color 300ms' }}
          >
            <span className="absolute -inset-y-px inset-x-0 transition-opacity duration-300 md:rounded-[6u]" style={{ background: r.fill, opacity: on ? 1 : 0 }} />
            <span className="relative grid grid-cols-[34px_1fr] gap-x-[12px] px-[20px] py-[26px] md:min-h-[184u] md:grid-cols-[388u_620u_1fr] md:items-center md:gap-0 md:py-[22u] md:pl-[92u] md:pr-[230u]">
              <span className="ff-a pt-[6px] text-[16px] md:pt-0 md:text-[22u]">0{i + 1}</span>
              <span>
                <span className="block ff-a text-[32px] leading-[1.06] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:text-[54u]" style={{ transform: on ? 'translateX(0.18em)' : 'none' }}>
                  {r.name}
                </span>
                <span className="mt-[8px] block text-[15px] leading-[1.5] opacity-70 md:mt-[10u] md:text-[17u]">{r.text}</span>
              </span>
              <span className="col-start-2 mt-[12px] block text-[15px] font-semibold md:col-start-auto md:mt-0 md:text-right md:text-[18u]">{r.price}</span>
            </span>
            <span className="pointer-events-none absolute inset-y-0 right-0 hidden w-[184u] overflow-hidden transition-[opacity,clip-path] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:block md:rounded-r-[6u]" style={{ opacity: on ? 1 : 0, clipPath: on ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}>
              <img src={`${IMG}${r.img}.webp`} alt="" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'scale(1)' : 'scale(1.35)' }} />
            </span>
          </a>
        );
      })}
    </div>
  );
}
//# Rule
/** Hairline that draws itself from the left. */
function Rule({ className = 'bg-current opacity-30' }: { className?: string }) {
  const [ref, on] = useInView<HTMLDivElement>(0);
  const [base] = useState(enterDelay);
  return (
    <div ref={ref}>
      <div className={`h-px w-full origin-left ${className}`} style={{ transform: on || reduced() ? 'none' : 'scaleX(0)', transition: on ? `transform 1500ms ${EASE} ${base + 200}ms` : 'none' }} />
    </div>
  );
}
//# Tabs
/** Filter tabs with one pill that slides to the active label. */
function Tabs({ items, value, onPick, label, className = '' }: { items: string[]; value: string; onPick: (v: string) => void; label: string; className?: string }) {
  const row = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ x: 0, w: 0 });
  useEffect(() => {
    const place = () => {
      const b = row.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (b) setBox({ x: b.offsetLeft, w: b.offsetWidth });
    };
    place();
    const ro = new ResizeObserver(place);
    if (row.current) ro.observe(row.current);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [value]);
  return (
    <div className={`overflow-x-auto [scrollbar-width:none] ${className}`}>
      <div ref={row} role="group" aria-label={label} className="relative flex w-max gap-[2px] md:gap-[4u]">
        <span aria-hidden="true" data-tone="light" className="absolute inset-y-0 left-0 rounded-full bg-[Y] transition-[transform,width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ width: box.w, transform: `translateX(${box.x}px)` }} />
        {items.map((t) => (
          <button key={t} type="button" aria-pressed={t === value} onClick={() => onPick(t)} className={`relative h-[44px] whitespace-nowrap rounded-full px-[18px] ff-a text-[16px] tracking-[0.02em] transition-[color,opacity] duration-300 md:h-[max(44px,54u)] md:px-[26u] md:text-[19u] ${t === value ? 'text-black' : 'opacity-55 hover:opacity-100'}`}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
//# Panels
/** Panels side by side: the one you point at opens, turns yellow and shows its text. Stacked on phones. */
function Panels({ items }: { items: [string, string][] }) {
  const [hot, setHot] = useState(0);
  return (
    <div className="flex flex-col gap-[8px] md:h-[600u] md:flex-row md:gap-[12u]">
      {items.map(([title, text], i) => {
        const on = hot === i;
        return (
          <div
            key={title}
            data-tone={on ? 'light' : 'dark'}
            tabIndex={0}
            onPointerEnter={() => setHot(i)}
            onFocus={() => setHot(i)}
            onClick={() => setHot(i)}
            className={`relative min-w-0 overflow-hidden rounded-[10px] outline-offset-[-6px] transition-[flex-grow,color] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:rounded-[12u] md:[flex-basis:0] ${on ? 'text-black md:[flex-grow:2]' : 'text-white md:[flex-grow:1]'}`}
          >
            <span aria-hidden="true" className="absolute inset-0 bg-[D]" />
            <span aria-hidden="true" className="absolute inset-0 bg-[Y] transition-[transform,border-radius] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'none' : 'translateY(102%)', borderRadius: on ? '0' : '50% 50% 0 0 / 40% 40% 0 0' }} />
            <div className="relative flex h-full flex-col justify-between p-[22px] md:absolute md:inset-0 md:p-[32u]">
              <span className="ff-a text-[17px] opacity-60 md:text-[24u]">0{i + 1}</span>
              <div>
                <h3 className="mt-[26px] ff-a text-[30px] leading-[1.1] md:mt-0 md:w-[256u] md:text-[44u]">
                  {title.split(' ').map((w, k) => (
                    <Fragment key={k}>
                      {k > 0 && ' '}
                      <span className="inline-block">{w}</span>
                    </Fragment>
                  ))}
                </h3>
                <div className={`grid transition-[grid-template-rows,opacity] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] opacity-70 md:grid-rows-[0fr] md:opacity-0'}`}>
                  <p className="min-h-0 overflow-hidden text-[16px] leading-[1.5] md:w-[500u] md:text-[21u]">
                    <span className="block pt-[10px] md:pt-[18u]">{text}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
//# PlanCard
type PlanCard = { name: string; pre: string; price: string; note: string; points: string[]; cta: string; best?: boolean };
//# Plans
/** Price cards: the yellow fill rises into whichever card you point at. */
function Plans({ items }: { items: PlanCard[] }) {
  const best = Math.max(0, items.findIndex((p) => p.best));
  const [hot, setHot] = useState(best);
  return (
    <div onPointerLeave={() => setHot(best)} className="grid gap-[10px] md:grid-cols-3 md:gap-[12u]">
      {items.map((p, i) => {
        const on = hot === i;
        return (
          <article key={p.name} data-tone={on ? 'light' : 'dark'} onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(i)} className={`relative flex flex-col justify-between overflow-hidden rounded-[10px] bg-[D] p-[24px] transition-colors duration-500 md:min-h-[700u] md:rounded-[12u] md:p-[36u] ${on ? 'text-black' : 'text-white'}`}>
            <span aria-hidden="true" className="absolute inset-0 bg-[Y] transition-[transform,border-radius] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'none' : 'translateY(102%)', borderRadius: on ? '0' : '50% 50% 0 0 / 30% 30% 0 0' }} />
            <div className="relative">
              <div className="flex items-center justify-between gap-[12px]">
                <h3 className="ff-a text-[24px] leading-[1.1] md:text-[34u]">{p.name}</h3>
                {p.best && <span className="shrink-0 rounded-full border border-current px-[12px] py-[5px] text-[12px] font-semibold md:text-[14u]">Most chosen</span>}
              </div>
              <p className="mt-[40px] text-[15px] font-semibold opacity-70 md:mt-[90u] md:text-[18u]">{p.pre}</p>
              <p className="mt-[4px] ff-a text-[52px] leading-[1.05] md:mt-[6u] md:text-[88u]">{p.price}</p>
              <p className="mt-[12px] text-[16px] leading-[1.5] opacity-70 md:mt-[18u] md:text-[19u]">{p.note}</p>
              <ul className="mt-[24px] md:mt-[36u]">
                {p.points.map((t) => (
                  <li key={t} className="flex items-center gap-[12px] border-t border-current/20 py-[11px] text-[15px] md:gap-[14u] md:py-[14u] md:text-[18u]" style={{ borderColor: 'color-mix(in srgb, currentColor 22%, transparent)' }}>
                    <Tick />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <Btn label={p.cta} href="#/contact" tone={on ? 'ink' : 'yellow'} className="relative mt-[28px] self-start md:mt-[44u]" />
          </article>
        );
      })}
    </div>
  );
}
//# FocusList
/** Big lines: the one crossing the middle of the screen is fully lit, the rest stay grey. */
function FocusList({ items, className = '' }: { items: string[]; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  useFrame(ref, (el) => {
    const mid = window.innerHeight * 0.52;
    for (const li of Array.from(el.children) as HTMLElement[]) {
      const r = li.getBoundingClientRect();
      const near = reduced() ? 1 : clamp(1.25 - Math.abs(r.top + r.height / 2 - mid) / (r.height * 1.15));
      li.style.opacity = (0.22 + near * 0.78).toFixed(3);
      li.style.transform = `translateX(${(near * 1.6).toFixed(3)}vw)`;
    }
  });
  return (
    <ul ref={ref} className={`pr-[1.7vw] ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-[14px] py-[7px] ff-a text-[34px] leading-[1.12] md:gap-[24u] md:py-[14u] md:text-[72u]">
          <Tick className="h-[0.5em] w-[0.5em] text-[Y]" />
          {t}
        </li>
      ))}
    </ul>
  );
}
//# Tick
function Tick({ className = 'h-[14px] w-[14px] md:h-[18u] md:w-[18u]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="m2.5 9.5 4.2 4.2L15.5 4.5" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
//# Link
/** Text link: the underline grows from the left. */
function Link({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const out = /^https?:/.test(href);
  return (
    <a href={href} target={out ? '_blank' : undefined} rel={out ? 'noopener' : undefined} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] hover:bg-[length:100%_1px] ${className}`}>
      {children}
    </a>
  );
}
//# BOOK
/** Syed's booking page for a 20-minute call. */
const BOOK = 'https://calendar.app.google/1jUvzuLDhT3SssAt7';
//# WorkCard
/** Project card: the picture zooms on hover and a round arrow button fades into the corner. */
function WorkCard({ p, className = '', ratio = 'aspect-[3/2]' }: { p: WorkItem; className?: string; ratio?: string }) {
  return (
    <a href={`#/work/${p.slug}`} className={`group block ${className}`}>
      <Dome src={`${IMG}${p.slug}-cover.webp`} alt={`${p.name} website`} start={1.04} early className={`${ratio} w-full rounded-[10px] md:rounded-[12u]`} zoom="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.13]">
        <span className="absolute right-[10px] top-[10px] flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[Y] text-black transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:right-[12u] md:top-[12u] md:h-[72u] md:w-[72u] md:scale-[1.15] md:opacity-0 md:group-hover:scale-100 md:group-hover:opacity-100">
          <Arrow className="h-[38%] w-[38%] -rotate-45" />
        </span>
      </Dome>
      <span className="flex items-baseline justify-between gap-[16px] pt-[14px] md:pt-[18u]">
        <span className="ff-a text-[24px] leading-[1.1] md:text-[30u]">{p.name}</span>
        <span className="ff-a shrink-0 text-[15px] opacity-60 md:text-[18u]">© {p.year}</span>
      </span>
      <span className="block text-[14px] opacity-60 md:text-[16u]">{p.line}</span>
    </a>
  );
}
//# WorkItem
type WorkItem = { slug: string; name: string; line: string; cat: string; year: string };
//# PROJECTS
const PROJECTS: WorkItem[] = [
  { slug: 'rosora', name: 'Rosora', line: 'Neurodiversity assessment and coaching platform', cat: 'Healthcare', year: '26' },
  { slug: 'tableside', name: 'Tableside', line: 'Hospitality growth agency, Melbourne', cat: 'Agencies', year: '26' },
  { slug: 'e-klaz', name: 'E-Klaz', line: 'Global education consultancy', cat: 'Education', year: '26' },
  { slug: 'actuways', name: 'Actuways', line: 'AI matchmaking for machine builders', cat: 'SaaS & tech', year: '25' },
  { slug: 'day-one-clinic', name: 'Day One Clinic', line: 'Private clinic website, Liverpool', cat: 'Healthcare', year: '25' },
  { slug: 'earth-security', name: 'Earth Security', line: 'Sustainability intelligence for investors', cat: 'SaaS & tech', year: '25' },
  { slug: 'compound', name: 'Compound', line: 'Marketing site for a pension app', cat: 'SaaS & tech', year: '25' },
  { slug: 'rapid-retail', name: 'Rapid Retail', line: 'Modular retail, website refinement', cat: 'Migration', year: '25' },
];
