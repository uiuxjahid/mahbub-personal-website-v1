/**
 * Process: every week rises over the last one under the same curved edge as the page transition.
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

const STEPS = [
  { when: 'Day 1', title: 'Discovery call', text: 'We talk through your goals, pages and timeline. You get a fixed quote within 24 hours, so there are no surprises on price.', get: ['Fixed quote', 'Page plan'], img: 'desk', bg: '#181818', ink: '#FFFFFF', tone: 'dark' },
  { when: 'Week 1', title: 'Design or Figma review', text: 'I design the site in Figma, or review your existing file and plan the Webflow build around it.', get: ['Figma file', 'Build plan'], img: 'wireframes', bg: '#F3FC78', ink: '#000000', tone: 'light' },
  { when: 'Week 2', title: 'Build in Webflow', text: 'A responsive build with CMS, interactions and on-page SEO, using clean classes so your team can follow it.', get: ['Staging site', 'Revisions'], img: 'blocks', bg: '#FFFFFF', ink: '#000000', tone: 'light' },
  { when: 'Week 3', title: 'Launch and handover', text: 'Testing, 301 redirects, analytics and form tracking, then launch. A recorded walkthrough shows your team how to edit.', get: ['Live site', 'Recorded walkthrough'], img: 'phone', bg: '#000000', ink: '#FFFFFF', tone: 'dark' },
];
/** Scroll length of one step, in screens. */
const LEN = 1.15;

export default function Process() {
  const wrap = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  useFrame(wrap, (el) => {
    const vh = window.innerHeight;
    const W = el.offsetWidth;
    const y = -el.getBoundingClientRect().top / (vh * LEN);
    const open = STEPS.map((_, i) => inOut(clamp((y - i - 0.1) / 0.78)));
    layers.current.forEach((l, i) => {
      if (!l) return;
      const p = i === 0 ? 1 : open[i - 1];
      const next = open[i] ?? 0;
      l.style.clipPath = domePath(W, vh, p, vh * 0.4, 0);
      l.style.visibility = p < 0.001 || next > 0.999 ? 'hidden' : 'visible';
      (l.firstElementChild as HTMLElement).style.transform = `translateY(${((1 - p) * 80 - next * 18).toFixed(2)}%)`;
      const pic = l.querySelector('img');
      if (pic && !reduced()) pic.style.transform = `translateY(${(6 - 12 * clamp((y - i + 0.9) / 1.8)).toFixed(2)}%) scale(1.14)`;
    });
  });
  const layer = (i: number) => (n: HTMLDivElement | null) => {
    layers.current[i] = n;
  };
  return (
    <Shell id="process" tone="light" className="bg-[#E6E6DF] text-black">
      <div ref={wrap} style={{ height: `${(STEPS.length * LEN + 1) * 100}vh` }}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <div ref={layer(0)} data-tone="light" className="absolute inset-0 bg-[#E6E6DF]">
            <div className="flex h-full flex-col justify-center px-[20px] md:px-[1.5vw]">
              <Rise text={'A short call.\nThen a site that\nwins enquiries.'} className="font-['Anton',Impact,sans-serif] uppercase text-[56px] leading-[1.05] md:text-[min(12.25vw,21vh)]" />
              <Fade delay={250} className="mt-[24px] flex flex-col items-start gap-[24px] md:mt-[2.75vw] md:flex-row md:items-end md:justify-between">
                <p className="max-w-[44ch] text-[17px] leading-[1.5] opacity-70 md:text-[max(17px,1.375vw)]">Four steps and about three weeks from the first call to a live site your team can edit. You see real progress every week.</p>
                <Btn label="Get a fixed quote" href="#/contact" tone="black" />
              </Fade>
            </div>
          </div>
          {STEPS.map((s, i) => (
            <div key={s.when} ref={layer(i + 1)} data-tone={s.tone} className="absolute inset-0" style={{ background: s.bg, color: s.ink, clipPath: 'inset(100% 0 0 0)' }}>
              <div className="grid h-full content-between gap-[20px] px-[20px] pb-[28px] pt-[84px] md:grid-cols-[1fr_32.5vw] md:grid-rows-[1fr_auto] md:gap-0 md:px-[1.5vw] md:pb-[1.5vw] md:pt-[7.5vw]">
                <div className="order-2 max-w-[640px] md:order-none md:max-w-[43.75vw] md:pt-[0.625vw]">
                  <h3 className="font-['Anton',Impact,sans-serif] uppercase text-[34px] leading-[1.06] md:text-[4.5vw]">{s.title}</h3>
                  <p className="mt-[12px] text-[16px] leading-[1.55] opacity-75 md:mt-[1.5vw] md:text-[max(17px,1.375vw)]">{s.text}</p>
                  <p className="mt-[16px] flex flex-wrap items-center gap-[8px] text-[14px] font-semibold md:mt-[2.125vw] md:gap-[0.625vw] md:text-[max(15px,1.062vw)]">
                    <span className="mr-[6px] opacity-60">You get</span>
                    {s.get.map((g) => (
                      <span key={g} className="rounded-full border border-current px-[14px] py-[6px] md:px-[1.25vw] md:py-[0.5625vw]">
                        {g}
                      </span>
                    ))}
                  </p>
                </div>
                <div data-tone={toneOf(`${s.img}.webp`)} className="order-1 h-[30svh] w-full overflow-hidden rounded-[10px] md:order-none md:row-span-2 md:h-full md:max-h-[calc(100vh-9.375vw)] md:rounded-[0.75vw]">
                  <img src={`${IMG}${s.img}.webp`} alt="" className="h-full w-full object-cover will-change-transform" />
                </div>
                <p aria-hidden="true" className="order-3 whitespace-nowrap font-['Anton',Impact,sans-serif] uppercase text-[min(118px,30vw)] leading-[0.86] md:order-none md:self-end md:text-[min(22.25vw,44vh)]">
                  {s.when}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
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

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

/** Pill button: colour sweeps in from the left, the label rolls, the arrow turns, the button lifts. */
function Btn({ label, href, tone = 'yellow', className = '' }: { label: string; href: string; tone?: 'yellow' | 'black' | 'ink'; className?: string }) {
  const look = { yellow: ['bg-[#F3FC78] text-black', 'bg-white'], black: ['bg-black text-white hover:text-black', 'bg-[#F3FC78]'], ink: ['bg-black text-white hover:text-black', 'bg-white'] }[tone];
  const out = /^https?:/.test(href);
  return (
    <a
      href={href}
      target={out ? '_blank' : undefined}
      rel={out ? 'noopener' : undefined}
      data-tone={tone === 'yellow' ? 'light' : 'dark'}
      className={`group/btn relative inline-flex h-[54px] items-center gap-[12px] overflow-hidden rounded-full px-[26px] font-['Anton',Impact,sans-serif] uppercase text-[16px] tracking-[0.02em] transition-[transform,box-shadow,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)] active:scale-[0.97] md:h-[max(46px,3.875vw)] md:gap-[0.875vw] md:px-[max(20px,2vw)] md:text-[max(15px,1.125vw)] ${look[0]} ${className}`}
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
