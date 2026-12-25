/**
 * Big words running right to left under the hero, short intro and a bracket button.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

/** Bright pictures. The bar at the top of the site turns black over these and white over all others. */
const LIGHT = /((blocks|box|lens|tableside-cover)|(compound|day-one-clinic|rosora|tableside)-mood|(compound|earth-security|rapid-retail|tableside)-type|-page)\.webp$/;

const ROW: (string | [string])[] = ['Websites', '*that win', ['chair'], 'enquiries', '*built in', ['earth-security-cover'], 'Webflow', '*live in', ['lens'], '3 weeks', '*one expert', ['tableside-cover']];
const SOCIAL: [string, string][] = [
  ['LinkedIn', 'https://www.linkedin.com/in/syed-mahbub-814689a6'],
  ['Webflow', 'https://webflow.com/@syed-mahbub'],
  ['Instagram', 'https://www.instagram.com/syeduix/'],
  ['Dribbble', 'https://dribbble.com/syedmahbub'],
];

export default function HeroBand() {
  return (
    <Shell tone="dark" className="bg-black pb-[88px] pt-[40px] text-[#FAFAFA] md:pb-[9.375vw] md:pt-[3.75vw]">
      <Band speed={150} copies={2} className="py-[6px]">
        {ROW.map((w, i) =>
          Array.isArray(w) ? (
            <img key={i} src={`${IMG}${w[0]}.webp`} alt="" data-tone={toneOf(`${w[0]}.webp`)} draggable={false} className="mr-[22px] h-[72px] w-[72px] rounded-[8px] object-cover md:mr-[2.75vw] md:h-[12.875vw] md:w-[12.875vw] md:rounded-[0.75vw]" />
          ) : (
            <span key={i} className={`mr-[22px] whitespace-nowrap font-['Anton',Impact,sans-serif] uppercase text-[92px] leading-[0.95] md:mr-[2.75vw] md:text-[16vw] ${w.startsWith('*') ? 'text-[#6B6B6B]' : ''}`}>
              {w.replace('*', '')}
            </span>
          ),
        )}
      </Band>
      <div className="mx-auto mt-[36px] flex max-w-[560px] flex-col items-center px-[20px] text-center md:mt-[3.5vw] md:max-w-[45vw]">
        <Fade>
          <p className="text-[17px] leading-[1.55] text-white/80 md:text-[max(17px,1.375vw)]">
            I’m Syed, a Webflow developer for UK businesses and agencies. I design, build and launch fast, SEO-ready sites your team can edit, in two to three weeks, with one expert from first call to launch.
          </p>
        </Fade>
      </div>
      <div className="mt-[36px] flex flex-col items-center gap-[30px] px-[20px] md:mx-auto md:mt-[3.375vw] md:grid md:w-[73.75vw] md:grid-cols-[1fr_auto_1fr] md:gap-0">
        <div className="order-2 flex gap-[24px] md:order-none md:justify-around">
          {SOCIAL.slice(0, 2).map((s) => <Out key={s[0]} s={s} />)}
        </div>
        <a href="#/contact" className="group relative font-['Anton',Impact,sans-serif] uppercase px-[30px] py-[18px] text-[18px] tracking-[0.02em] md:px-[2.75vw] md:py-[1.5vw] md:text-[max(17px,1.375vw)]">
          {['left-0 top-0 border-l-2 border-t-2 group-hover:-translate-x-[8px] group-hover:-translate-y-[8px]', 'right-0 top-0 border-r-2 border-t-2 group-hover:translate-x-[8px] group-hover:-translate-y-[8px]', 'bottom-0 left-0 border-b-2 border-l-2 group-hover:-translate-x-[8px] group-hover:translate-y-[8px]', 'bottom-0 right-0 border-b-2 border-r-2 group-hover:translate-x-[8px] group-hover:translate-y-[8px]'].map((c) => (
            <span key={c} className={`absolute h-[12px] w-[12px] border-[#F3FC78] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${c}`} />
          ))}
          <span className="absolute inset-0 origin-bottom scale-y-0 bg-[#F3FC78] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100" />
          <span className="relative transition-colors duration-300 group-hover:text-black">Get a fixed quote</span>
        </a>
        <div className="order-3 flex gap-[24px] md:order-none md:justify-around">
          {SOCIAL.slice(2).map((s) => <Out key={s[0]} s={s} />)}
        </div>
      </div>
    </Shell>
  );
}

function Out({ s }: { s: [string, string] }) {
  return (
    <a href={s[1]} target="_blank" rel="noopener" className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-[3px] text-[15px] font-semibold text-white/60 transition-[background-size,color] duration-500 hover:bg-[length:100%_1px] hover:text-white md:text-[max(15px,1.062vw)]">
      {s[0]}
    </a>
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

const toneOf = (src: string) => (LIGHT.test(src) ? 'light' : 'dark');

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
