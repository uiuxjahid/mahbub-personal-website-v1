/**
 * Client words: a pinned stack of cards; each scroll step lifts the front card away.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const CARDS = [
  { org: 'Earth Security', big: 'Responsive, professional, high quality', text: 'Working with Syed and Devflow was awesome. They were responsive, professional, and delivered a high-quality, easy-to-maintain website.', who: 'Simon Cottee', role: 'Director of Operations', bg: '#FFFFFF', ink: '#000000' },
  { org: 'Horizon Collective', big: 'Transformed my vision', text: 'They were professional, creative, and transformed my vision into a stunning, high-performing website.', who: 'Bonny John', role: 'Creative Consultant', bg: '#F3FC78', ink: '#000000' },
  { org: 'Compound', big: 'Above and beyond', text: 'He redesigned our site to match our new direction, delivering high-quality work quickly and going above and beyond.', who: 'Dan Klin', role: 'CEO and co-founder', bg: '#181818', ink: '#FFFFFF' },
  { org: 'Esario', big: 'Clean, modern, usable', text: 'Their designs are clean, modern, and perfectly balance aesthetics with functionality.', who: 'Simone Cossu', role: 'CEO', bg: '#B3B3B3', ink: '#000000' },
  { org: 'Actuways', big: 'Captured my needs perfectly', text: 'Syed’s team created an amazing, modern, and conversion-oriented design. They captured my needs perfectly.', who: 'Fionn Kientzler', role: 'Founder', bg: '#FFFFFF', ink: '#000000' },
];
const TEAMS = ['Earth Security', 'Compound', 'Actuways', 'Esario', 'Horizon Collective', 'Rosora', 'E-Klaz', 'Day One', 'Tableside', 'Rapid Retail'];

export default function Proof() {
  const wrap = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const ink = useRef<SVGSVGElement>(null);
  useFrame(wrap, (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp(-r.top / (r.height - vh));
    // Every card rests for a moment, straight and readable, before the next step lifts it away.
    const raw = clamp(p * 1.05) * (CARDS.length - 1);
    const whole = Math.floor(raw);
    const at = whole + 0.5 - Math.cos(Math.PI * clamp((raw - whole - 0.2) / 0.74)) / 2;
    const peek = window.innerWidth < 768 ? 30 : window.innerWidth * 0.0262;
    Array.from(deck.current?.children || []).forEach((c, i) => {
      const d = i - at;
      const s = (c as HTMLElement).style;
      if (d < 0) {
        const o = Math.min(1, -d);
        s.transform = `translateY(${(-o * o * 1.25 * vh).toFixed(1)}px) rotate(${(-o * 14).toFixed(2)}deg)`;
      } else s.transform = `translateY(${(-d * peek).toFixed(1)}px) scale(${(1 - d * 0.035).toFixed(4)})`;
      s.visibility = d <= -1 ? 'hidden' : 'visible';
    });
    const draw = inOut(clamp((vh * 0.45 - r.top) / (vh * 0.75)));
    ink.current?.querySelectorAll('path').forEach((x) => (x.style.strokeDashoffset = String(1 - draw)));
  });
  return (
    <Shell id="proof" tone="light" className="bg-[#E6E6DF] text-black">
      <div ref={wrap} className="h-[330vh]">
        <div className="sticky top-0 flex h-screen flex-col items-center overflow-hidden pt-[84px] md:pt-[6.5vw]">
          <div className="relative">
            <Rise text={'Real words\n*from *clients'} className="relative text-center font-['Anton',Impact,sans-serif] uppercase text-[48px] leading-[1.04] md:text-[min(6.5vw,11.5vh)]" />
            <svg ref={ink} viewBox="0 0 200 110" fill="none" aria-hidden="true" preserveAspectRatio="none" className="pointer-events-none absolute -left-[5%] -top-[9%] h-[66%] w-[50%] overflow-visible">
              <path d="M182 38C160 8 60 2 22 32-10 60 18 100 88 103c74 3 112-28 104-58C184 18 120 6 66 14" pathLength={1} stroke="currentColor" strokeWidth="4" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />
            </svg>
          </div>
          <div ref={deck} className="relative mt-[calc(4*30px+26px)] h-[min(400px,52svh)] w-[min(330px,84vw)] md:mt-[calc(4*2.625vw+3.4vh)] md:h-[max(310px,min(26.875vw,45vh))] md:w-[max(310px,28.125vw)]">
            {CARDS.map((c, i) => (
              <figure key={c.org} data-tone={c.ink === '#000000' ? 'light' : 'dark'} className="absolute inset-0 flex origin-top flex-col rounded-[18px] p-[20px] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] will-change-transform md:rounded-[1.5vw] md:p-[1.75vw]" style={{ zIndex: CARDS.length - i, background: c.bg, color: c.ink }}>
                <p className="-mt-[10px] text-[13px] font-bold md:-mt-[1vw] md:text-[max(15px,1vw)]">{c.org}</p>
                <p className="mt-[20px] font-['Anton',Impact,sans-serif] uppercase text-[30px] leading-[1.08] md:mt-[2.4vh] md:text-[min(2.625vw,4.6vh)]">{c.big}</p>
                <blockquote className="mt-[14px] text-[15px] leading-[1.5] opacity-80 md:mt-[1.6vh] md:text-[max(14px,min(1.125vw,2vh))]">“{c.text}”</blockquote>
                <figcaption className="mt-auto flex justify-between gap-[12px] text-[13px] md:text-[max(15px,1vw)]">
                  <span className="font-bold">{c.who}</span>
                  <span className="text-right opacity-60">{c.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      <Band speed={70} copies={2} className="border-y border-black/15 py-[18px] md:py-[1.875vw]">
        {TEAMS.map((t) => (
          <span key={t} className="mr-[36px] whitespace-nowrap font-['Anton',Impact,sans-serif] uppercase text-[24px] leading-none md:mr-[4.625vw] md:text-[2.75vw]">
            {t}
          </span>
        ))}
      </Band>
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
