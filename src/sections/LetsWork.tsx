/**
 * Call to action: "LET'S WORK" with a portrait that floats after the cursor.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, PointerEvent } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

export default function LetsWork() {
  const area = useRef<HTMLAnchorElement>(null);
  const pic = useRef<HTMLSpanElement>(null);
  const m = useRef({ x: 0, y: 0, tx: 0, ty: 0, r: 0 });
  useFrame(area, (el, dt) => {
    const s = m.current;
    const k = 1 - Math.exp(-dt * 0.0052);
    const r = el.getBoundingClientRect();
    const drift = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height)) - 0.5;
    const dx = (s.tx - s.x) * k;
    s.x += dx;
    s.y += (s.ty - s.y) * k;
    s.r += (clamp(dx * 0.9, -9, 9) - s.r) * 0.12;
    if (pic.current && !reduced()) pic.current.style.transform = `translate(-50%,-50%) translate(${s.x.toFixed(1)}px,${(s.y - drift * 90).toFixed(1)}px) rotate(${s.r.toFixed(2)}deg)`;
  });
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    m.current.tx = (e.clientX - r.left - r.width / 2) * 0.72;
    m.current.ty = (e.clientY - r.top - r.height / 2) * 0.42;
  };
  return (
    <Shell id="lets-work" tone="dark" className="overflow-hidden bg-black text-[#E6E6DF]">
      <a ref={area} href="#/contact" onPointerMove={move} onPointerLeave={() => Object.assign(m.current, { tx: 0, ty: 0 })} className="group relative flex h-[86svh] items-center justify-center md:h-[max(45vw,96vh)]">
        <h2 className="sr-only">Let’s work together</h2>
        <span aria-hidden="true" className="flex w-full flex-col items-center justify-between font-['Anton',Impact,sans-serif] uppercase text-[41vw] leading-[0.9] md:w-[93.75vw] md:flex-row md:text-[21.88vw] md:leading-[0.86]">
          <Rise as="span" by="char" text="Let’s" className="block" />
          <Rise as="span" by="char" delay={180} text="work" className="block" />
        </span>
        <span ref={pic} className="absolute left-1/2 top-1/2 h-[52vw] w-[52vw] will-change-transform md:h-[27.5vw] md:w-[27.5vw]" style={{ transform: 'translate(-50%,-50%)' }}>
          <img src={`${IMG}syed-bw.webp`} alt="Syed Mahbub at his laptop" draggable={false} className="h-full w-full object-cover" />
          <span data-tone="light" className="absolute bottom-0 left-0 flex items-center gap-[10px] bg-[#F3FC78] px-[16px] py-[12px] font-['Anton',Impact,sans-serif] uppercase text-[16px] text-black transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:pr-[26px] md:gap-[0.75vw] md:px-[1.5vw] md:py-[1.125vw] md:text-[max(17px,1.375vw)] md:group-hover:pr-[2.375vw]">
            Start a project
            <Arrow className="h-[1em] w-[1em] transition-transform duration-500 group-hover:-rotate-45" />
          </span>
        </span>
      </a>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Section-local helpers — kept in this file so it is 100% self-contained */
/* ------------------------------------------------------------------ */

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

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

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}
