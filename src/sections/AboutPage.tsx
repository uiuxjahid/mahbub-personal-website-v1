/**
 * About page: photo wall that slides sideways with the scroll, lit statement, numbers, how I work, story, ticker, credentials.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

/** Bright pictures. The bar at the top of the site turns black over these and white over all others. */
const LIGHT = /((blocks|box|lens|tableside-cover)|(compound|day-one-clinic|rosora|tableside)-mood|(compound|earth-security|rapid-retail|tableside)-type|-page)\.webp$/;

const WALL: { x: number; y: number; w: number; h: number; img?: string; pos?: string; alt?: string }[] = [
  { x: 0, y: 420, w: 150, h: 270, img: 'chair', pos: '35% 70%' },
  { x: 170, y: 0, w: 700, h: 690, img: 'syed-bw', pos: '50% 40%', alt: 'Syed Mahbub working on his laptop' },
  { x: 890, y: 0, w: 340, h: 480, img: 'rosora-page', pos: '20% 0%' },
  { x: 890, y: 500, w: 340, h: 400 },
  { x: 1250, y: 0, w: 640, h: 420, img: 'desk', pos: '30% 50%' },
  { x: 1250, y: 440, w: 340, h: 340, img: 'phone', pos: '50% 55%' },
  { x: 1610, y: 440, w: 460, h: 460, img: 'syed', pos: '50% 12%', alt: 'Portrait of Syed Mahbub' },
  { x: 1910, y: 0, w: 380, h: 420, img: 'flower', pos: '60% 30%' },
  { x: 2090, y: 440, w: 520, h: 340, img: 'wireframes', pos: '40% 40%' },
  { x: 2310, y: 0, w: 300, h: 420, img: 'tableside-type', pos: '100% 100%' },
];
const FACTS: [number, string, string][] = [
  [200, '+', 'projects launched'],
  [8, '+', 'years in Webflow'],
  [100, '%', 'Upwork Job Success'],
];
const HOW: [string, string, string, string][] = [
  ['One point of contact', 'You talk to the person building your site, every time.', 'phone', '50% 45%'],
  ['Honest timelines', 'I give you dates I can keep, and I tell you early if anything changes.', 'wireframes', '30% 40%'],
  ['Built to last', 'Clean structure, a documented CMS and a handover your team can follow.', 'blocks', '50% 50%'],
];
const STORY: [string, string, string][] = [
  ['Sylhet', 'Business first', 'I started out with a business degree from Metropolitan University in Sylhet, then fell in love with building for the web.'],
  ['University of Birmingham', 'Then the craft', 'A diploma in Front-End Web Development and UX turned that into a career.'],
  ['Agency years', 'Learning the pace', 'I worked as a web developer at a Birmingham marketing agency before going independent.'],
  ['Devflow', 'My own studio', 'Today I work directly with clients, and as a white-label partner for agencies.'],
];
const CREDITS: [string, string][] = [
  ['Certified Webflow Partner', 'Webflow'],
  ['Top Rated, 100% Job Success', 'Upwork'],
  ['Diploma, Front-End Development & UX', 'University of Birmingham'],
  ['BBA', 'Metropolitan University, Sylhet'],
  ['Founder', 'Devflow Ltd'],
];

export default function AboutPage() {
  const dark = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState(0);
  // The dark part stops with its last screen in view and shrinks a little while the light part slides over it.
  useEffect(() => {
    const el = dark.current;
    if (!el) return;
    const f = () => setPin(Math.min(0, window.innerHeight - el.offsetHeight));
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    window.addEventListener('resize', f);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', f);
    };
  }, []);
  useFrame(next, (el) => {
    const p = clamp(1 - el.getBoundingClientRect().top / window.innerHeight);
    if (dark.current && !reduced()) dark.current.style.transform = p > 0 && p < 1 ? `scale(${(1 - p * 0.05).toFixed(4)})` : 'none';
  });
  return (
    <Shell id="about-syed" tone="dark" className="bg-black text-white">
      <div ref={dark} className="sticky origin-bottom overflow-hidden pt-[96px] md:pt-[9.375vw]" style={{ top: pin }}>
        <Wall />
        <div className="mx-auto px-[20px] pb-[90px] pt-[110px] text-center md:w-[67.5vw] md:px-0 md:pb-[8.125vw] md:pt-[16.25vw]">
          <h1 className="sr-only">About Syed Mahbub</h1>
          <LitText text="Hi, I’m Syed. I build Webflow websites that work." className={LINE} />
          <LitText text="I’m a Certified Webflow Partner in Birmingham. For over 8 years I’ve helped *founders, *clinics, *agencies *and *B2B *teams launch websites that look sharp, load fast and bring in enquiries." className={`${LINE} mt-[44px] md:mt-[5vw]`} />
          <LitText text="What I care about is simple: sites that are fast, *easy *to *edit and actually bring in business." className={`${LINE} mt-[44px] md:mt-[5vw]`} />
          <dl className="mt-[70px] grid grid-cols-3 gap-[10px] md:mt-[8.125vw]">
            {FACTS.map(([n, s, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-[6px] text-[12px] leading-[1.3] text-white/60 md:mt-[0.875vw] md:text-[max(15px,1.188vw)]">{label}</dt>
                <dd className="font-['Anton',Impact,sans-serif] uppercase text-[13vw] leading-[1] md:text-[8vw]">
                  <Count to={n} suffix={s} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div ref={next} data-tone="light" className="relative z-10 bg-white text-black">
        <div className="px-[20px] pb-[90px] pt-[96px] md:px-[1.5vw] md:pb-[10.625vw] md:pt-[11.875vw]">
          <Split />
          <div className="mt-[50px] grid gap-[40px] md:mt-[6.875vw] md:grid-cols-3 md:gap-[1vw]">
            {HOW.map(([t, text, img, pos], i) => (
              <div key={t} className="group">
                <Dome src={`${IMG}${img}.webp`} alt="" pos={pos} start={1 - i * 0.07} className="aspect-[506/480] w-full rounded-[10px] md:rounded-[0.75vw]" zoom="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]" />
                <h3 className="mt-[18px] text-center font-['Anton',Impact,sans-serif] uppercase text-[28px] leading-[1.1] md:mt-[1.625vw] md:text-[2.5vw]">{t}</h3>
                <p className="mx-auto mt-[8px] max-w-[34ch] text-center text-[16px] leading-[1.5] opacity-65 md:mt-[0.75vw] md:text-[max(15px,1.188vw)]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <Band speed={170} className="border-y border-black/15 py-[22px] md:py-[2.5vw]">
          {['Webflow', 'Figma', 'CMS', 'SEO', 'AEO', 'Migration'].map((w, i) => (
            <span key={w} className="flex items-center font-['Anton',Impact,sans-serif] uppercase text-[84px] leading-[1.1] md:text-[15.62vw]">
              {w}
              <Mark i={i} />
            </span>
          ))}
        </Band>

        <div data-tone="light" className="bg-[#E6E6DF] px-[20px] py-[90px] md:grid md:grid-cols-[40vw_47.5vw] md:justify-between md:px-[1.5vw] md:py-[11.25vw]">
          <div>
            <div className="md:sticky md:top-[8.125vw]">
              <Rise text={'From Sylhet\nto Birmingham'} className="font-['Anton',Impact,sans-serif] uppercase text-[54px] leading-[1.06] md:text-[6.5vw]" />
            </div>
          </div>
          <ol className="mt-[36px] md:mt-0">
            {STORY.map(([place, t, text], i) => (
              <li key={place} className="border-t border-black/20 last:border-b">
                <Fade delay={60} className="py-[30px] md:flex md:min-h-[20.625vw] md:flex-col md:justify-between md:py-[2.25vw]">
                  <p className="flex justify-between text-[14px] font-semibold opacity-60 md:text-[max(15px,1.125vw)]">
                    <span>{place}</span>
                    <span>0{i + 1}</span>
                  </p>
                  <div>
                    <h3 className="mt-[18px] font-['Anton',Impact,sans-serif] uppercase text-[36px] leading-[1.08] md:text-[4vw]">{t}</h3>
                    <p className="mt-[10px] max-w-[44ch] text-[17px] leading-[1.55] opacity-70 md:mt-[1vw] md:text-[max(17px,1.312vw)]">{text}</p>
                  </div>
                </Fade>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-[#F3FC78] px-[20px] py-[90px] md:px-[1.5vw] md:py-[10.625vw]">
          <Rise text={'Recognised by\nWebflow and clients'} className="font-['Anton',Impact,sans-serif] uppercase text-[48px] leading-[1.06] md:text-[7.625vw]" />
          <ul className="mt-[36px] md:mt-[5.625vw]">
            {CREDITS.map(([t, by]) => (
              <li key={t} className="group relative overflow-hidden border-t border-black/25 last:border-b">
                <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-black transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100" />
                <div className="relative flex flex-col gap-[4px] py-[18px] transition-[color,padding] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:text-[#F3FC78] md:flex-row md:items-center md:justify-between md:py-[1.875vw] md:group-hover:px-[1.75vw]">
                  <span className="font-['Anton',Impact,sans-serif] uppercase text-[26px] leading-[1.12] md:text-[3.125vw]">{t}</span>
                  <span className="text-[15px] font-semibold opacity-70 md:text-[max(15px,1.25vw)]">{by}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

const LINE = 'mx-auto text-[29px] font-semibold leading-[1.18] tracking-[-0.025em] md:text-[3.875vw] md:leading-[1.14]';

/** The photo wall. It comes in from the right on load, then moves left as the page goes down. */
function Wall() {
  const ref = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), enterDelay() * 0.6 + 60);
    return () => window.clearTimeout(id);
  }, []);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    if (!row.current) return;
    row.current.style.transform = `translate3d(${(-window.scrollY * 0.73).toFixed(1)}px,0,0)`;
    const p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
    row.current.querySelectorAll('img').forEach((im) => (im.style.transform = `translateY(${(p * 14 - 7).toFixed(2)}%) scale(1.16)`));
  });
  const k = (n: number) => `calc(${n} * var(--k))`;
  return (
    <div ref={ref} className="[--k:0.118vw] md:[--k:0.0625vw]" style={{ height: k(900) }}>
      <div style={{ transform: on || reduced() ? 'none' : 'translateX(42vw)', opacity: on || reduced() ? 1 : 0, transition: `transform 1900ms ${EASE}, opacity 900ms ease` }}>
        <div ref={row} className="relative will-change-transform">
          {WALL.map((t, i) => (
            <div key={i} data-tone={t.img ? toneOf(`${t.img}.webp`) : 'light'} className="absolute overflow-hidden" style={{ left: k(t.x), top: k(t.y), width: k(t.w), height: k(t.h) }}>
              {t.img ? (
                <img src={`${IMG}${t.img}.webp`} alt={t.alt ?? ''} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: t.pos }} />
              ) : (
                <span aria-hidden="true" className="flex h-full w-full flex-col items-center justify-center bg-[#F3FC78] font-['Anton',Impact,sans-serif] uppercase leading-[1.02] text-black" style={{ fontSize: k(104) }}>
                  <span>Syed</span>
                  <span className="opacity-40" style={{ fontSize: k(68) }}>Mahbub</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** "How — I work": the grey dash pushes the words apart when it comes into view. */
function Split() {
  const [ref, on] = useInView<HTMLDivElement>(0.5);
  const show = on || reduced();
  return (
    <div ref={ref} className="flex flex-wrap items-center justify-center font-['Anton',Impact,sans-serif] uppercase text-[56px] leading-[1.05] md:flex-nowrap md:text-[10.62vw]">
      <h2 className="sr-only">How I work</h2>
      <Rise as="span" text="How" className="block" />
      <span aria-hidden="true" className="mx-[14px] h-[6px] bg-black/25 md:mx-[2.125vw] md:h-[0.875vw]" style={{ width: show ? '1.05em' : '0em', transition: show ? `width 1300ms ${EASE} 200ms` : 'none' }} />
      <Rise as="span" text="I work" delay={180} className="block" />
    </div>
  );
}

/** Small drawn signs between the ticker words. */
function Mark({ i }: { i: number }) {
  const c = 'mx-[24px] h-[0.52em] w-[0.52em] shrink-0 md:mx-[3.75vw]';
  if (i % 3 === 0)
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
        <circle cx="50" cy="50" r="50" fill="#F3FC78" />
        <path d="m34 26 38 22-17 5-8 17z" fill="#000" />
      </svg>
    );
  if (i % 3 === 1)
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
        <path d="M50 4v92M4 50h92M17.5 17.5l65 65M82.500 17.5l-65 65" stroke="currentColor" strokeWidth="13" />
      </svg>
    );
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
      <path d="M0 0h60v40H0zM68 0h32v100H68zM0 48h60v52H0z" fill="currentColor" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section-local helpers — kept in this file so it is 100% self-contained */
/* ------------------------------------------------------------------ */

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Extra wait (ms) while a page transition is still running; 0 on a normal load. */
const enterDelay = () => Number(document.documentElement.dataset.enter || 0);

function useGoogleFonts() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_URL}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    document.head.appendChild(link);
  }, []);
}

function Shell({ id, tone, className = '', children }: { id?: string; tone: 'dark' | 'light'; className?: string; children: ReactNode }) {
  useGoogleFonts();
  return (
    <section id={id} data-tone={tone} className={`relative font-['Manrope',sans-serif] font-medium antialiased ${className}`}>
      {children}
    </section>
  );
}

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

const toneOf = (src: string) => (LIGHT.test(src) ? 'light' : 'dark');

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
