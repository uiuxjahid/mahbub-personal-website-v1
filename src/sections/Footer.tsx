/**
 * Footer: big line, link columns, and a full-width name whose letters stretch under the cursor.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, PointerEvent } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const COLS: { head: string; links: [string, string][] }[] = [
  { head: 'Navigate', links: [['Work', '#/work'], ['Services', '#/services'], ['For agencies', '#/agencies'], ['Pricing', '#/pricing'], ['About', '#/about'], ['Blog', '#/blog']] },
  { head: 'Social', links: [['LinkedIn', 'https://www.linkedin.com/in/syed-mahbub-814689a6'], ['Webflow', 'https://webflow.com/@syed-mahbub'], ['Instagram', 'https://www.instagram.com/syeduix/'], ['Dribbble', 'https://dribbble.com/syedmahbub']] },
  { head: 'Say hello', links: [['hello@syeduix.co.uk', 'mailto:hello@syeduix.co.uk'], ['WhatsApp +44 7731 705315', 'https://wa.me/447731705315'], ['Book a 20-min call', 'https://calendar.app.google/1jUvzuLDhT3SssAt7']] },
  { head: 'Studio', links: [['Devflow LTD', 'https://devflow.co.uk']] },
];

export default function Footer() {
  return (
    <Shell id="contact" tone="light" className="overflow-hidden bg-[#F3FC78] px-[20px] pb-[22px] pt-[80px] text-black md:px-[1.5vw] md:pb-[1.625vw] md:pt-[8.125vw]">
      <div className="flex flex-col items-start gap-[28px] md:flex-row md:items-end md:justify-between">
        <Rise text={'Let’s find the\nfirst page to fix'} className="font-['Anton',Impact,sans-serif] uppercase text-[56px] leading-[1.04] md:text-[9.375vw]" />
        <Fade className="md:pb-[1.125vw]">
          <Btn label="Get a fixed quote" href="#/contact" tone="ink" />
        </Fade>
      </div>
      <div className="mt-[56px] grid grid-cols-2 gap-x-[20px] gap-y-[36px] md:mt-[6.875vw] md:grid-cols-[25vw_25vw_28.75vw_1fr] md:gap-0">
        {COLS.map((c, i) => (
          <Fade key={c.head} delay={i * 80} className={i > 1 ? 'col-span-2 md:col-span-1' : ''}>
            <p className="text-[14px] opacity-50 md:text-[max(15px,1vw)]">{c.head}</p>
            <ul className="mt-[12px] space-y-[7px] md:mt-[1.25vw] md:space-y-[0.625vw]">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat text-[17px] font-semibold transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_2px] md:text-[max(17px,1.312vw)]">
                    {label}
                  </a>
                </li>
              ))}
              {c.head === 'Studio' && <li className="text-[17px] font-semibold md:text-[max(17px,1.312vw)]">Birmingham, UK</li>}
            </ul>
          </Fade>
        ))}
      </div>
      <StretchName text="SYED MAHBUB" />
      <div className="mt-[18px] flex flex-wrap justify-between gap-x-[24px] gap-y-[8px] text-[13px] font-semibold md:mt-[1.625vw] md:text-[max(13px,0.9375vw)]">
        <p>© 2026 Devflow LTD. Company No. 16455327</p>
        <p className="flex gap-[24px] md:gap-[2vw]">
          <a href="#/privacy" className="underline-offset-4 hover:underline">Privacy</a>
          <a href="#top" className="underline-offset-4 hover:underline">Back to top</a>
        </p>
      </div>
    </Shell>
  );
}

/** The letter under the cursor gets wider, the others give up room, so the line always keeps its full width. */
function StretchName({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const s = useRef({ x: -1, on: 0, w: [] as number[], f: [] as number[], wide: 0 });
  useEffect(() => {
    const fit = () => {
      const el = box.current;
      if (!el) return;
      const cells = Array.from(el.children) as HTMLElement[];
      cells.forEach((c) => (c.style.width = 'auto'));
      el.style.fontSize = '200px';
      const sum = cells.reduce((a, c) => a + (c.firstElementChild as HTMLElement).offsetWidth, 0);
      const size = (200 * el.clientWidth) / sum;
      el.style.fontSize = `${size}px`;
      s.current.w = cells.map((c) => ((c.firstElementChild as HTMLElement).offsetWidth));
      s.current.wide = s.current.w.reduce((a, b) => a + b, 0);
      s.current.f = cells.map(() => 1);
    };
    fit();
    document.fonts?.load('400 200px Anton', text).then(fit, fit);
    const late = window.setTimeout(fit, 1500);
    window.addEventListener('resize', fit);
    return () => {
      window.clearTimeout(late);
      window.removeEventListener('resize', fit);
    };
  }, [text]);
  useFrame(box, (el, dt) => {
    const q = s.current;
    if (!q.w.length) return;
    const k = 1 - Math.exp(-dt * 0.009);
    q.on += ((q.x >= 0 ? 1 : 0) - q.on) * k;
    let at = 0;
    const g = q.w.map((w) => {
      const c = at + w / 2;
      at += w;
      return 1 + 0.95 * q.on * Math.exp(-Math.pow((q.x - c) / (q.wide * 0.075), 2));
    });
    const a = q.wide / g.reduce((t, v, i) => t + v * q.w[i], 0);
    Array.from(el.children).forEach((c, i) => {
      q.f[i] += (g[i] * a - q.f[i]) * k;
      (c as HTMLElement).style.width = `${(q.w[i] * q.f[i]).toFixed(2)}px`;
      (c.firstElementChild as HTMLElement).style.transform = `scale(${q.f[i].toFixed(4)},${(1 - 0.12 * Math.max(0, q.f[i] - 1)).toFixed(4)})`;
    });
  });
  const move = (e: PointerEvent) => {
    s.current.x = e.clientX - e.currentTarget.getBoundingClientRect().left;
  };
  return (
    <div ref={box} role="img" aria-label="Syed Mahbub" onPointerMove={move} onPointerLeave={() => (s.current.x = -1)} className="mt-[60px] flex cursor-default select-none font-['Anton',Impact,sans-serif] uppercase leading-[0.86] md:mt-[8.125vw]" style={{ fontSize: '18.4vw' }}>
      {text.split('').map((c, i) => (
        <span key={i} aria-hidden="true" className="block shrink-0">
          <span className="inline-block origin-bottom-left whitespace-pre will-change-transform">{c}</span>
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section-local helpers — kept in this file so it is 100% self-contained */
/* ------------------------------------------------------------------ */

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
