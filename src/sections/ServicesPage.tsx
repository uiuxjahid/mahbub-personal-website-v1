/**
 * Services page: giant title, six rows with colour and picture, what every project includes.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

/** Syed's booking page for a 20-minute call. */
const BOOK = 'https://calendar.app.google/1jUvzuLDhT3SssAt7';

const ROWS: Service[] = [
  { to: '/services/webflow-development', name: 'Webflow development', text: 'Custom Webflow builds with CMS, interactions and integrations, structured so your site can grow.', price: 'From £4,500', img: 'cables', fill: '#181818', ink: '#FFFFFF' },
  { to: '/services/figma-to-webflow', name: 'Figma to Webflow', text: 'Your Figma design, built pixel-perfect and fully responsive, with clean classes your team can follow.', price: 'From £1,800', img: 'wireframes', fill: '#F3FC78', ink: '#000000' },
  { to: '/services/wordpress-to-webflow-migration', name: 'WordPress to Webflow', text: 'Pages, blog posts and SEO moved safely, with 301 redirects so rankings stay intact.', price: 'From £2,500', img: 'box', fill: '#FFFFFF', ink: '#000000' },
  { to: '/services/webflow-seo-aeo', name: 'Webflow SEO & AEO', text: 'Technical SEO, schema and answer-ready content, so you show up on Google and in AI search.', price: 'Audit from £750', img: 'lens', fill: '#F3FC78', ink: '#000000' },
  { to: '/services/webflow-design', name: 'UI/UX & web design', text: 'Conversion-focused website design in Figma, from wireframes to final UI.', price: 'With build, from £4,500', img: 'blocks', fill: '#181818', ink: '#FFFFFF' },
  { to: '/agencies', name: 'White-label for agencies', text: 'Your overflow Webflow developer, working under your brand and NDA.', price: 'From £2,400 a month', img: 'chair', fill: '#FFFFFF', ink: '#000000' },
];
const INCLUDED = ['Responsive on every device', 'Clean, scalable class names', 'CMS your team can edit', 'On-page SEO & schema', 'Speed optimisation', '301 redirects', 'Analytics & form tracking', 'Recorded handover video', '30 days of free fixes'];

export default function ServicesPage() {
  return (
    <Shell id="all-services" tone="light" className="bg-[#E6E6DF] text-black">
      <div data-tone="light" className="bg-[#F3FC78] px-[20px] pb-[40px] pt-[110px] md:px-[1.5vw] md:pb-[3.75vw] md:pt-[9.375vw]">
        <Rise as="h1" by="char" gap={45} text="Services" className="whitespace-nowrap font-['Anton',Impact,sans-serif] uppercase text-[25.5vw] leading-[1.02] md:text-[27.5vw]" />
        <div className="mt-[20px] flex flex-col gap-[24px] md:mt-[1.875vw] md:flex-row md:items-end md:justify-between">
          <Fade delay={260}>
            <p className="max-w-[44ch] text-[19px] font-semibold leading-[1.4] md:text-[1.875vw]">One expert for your whole Webflow project: design, development, migration and SEO. No handoffs, no account managers, no surprises.</p>
          </Fade>
          <Fade delay={340}>
            <Btn label="Book a 20-min call" href={BOOK} tone="ink" />
          </Fade>
        </div>
      </div>
      <div className="py-[60px] md:py-[7.5vw]">
        <Rows items={ROWS} />
      </div>
      <div data-tone="dark" className="bg-black px-[20px] py-[96px] text-white md:grid md:grid-cols-[35vw_1fr] md:px-[1.5vw] md:py-[12.5vw]">
        <div>
          <div className="md:sticky md:top-[calc(50vh-11.875vw)]">
            <p className="text-[15px] font-semibold opacity-60 md:text-[max(15px,1.125vw)]">/ In every project</p>
            <Rise text={'The details\nagencies charge\nextra for'} className="mt-[12px] font-['Anton',Impact,sans-serif] uppercase text-[42px] leading-[1.08] md:mt-[1.125vw] md:text-[4.75vw]" />
          </div>
        </div>
        <FocusList items={INCLUDED} className="mt-[40px] md:mt-0 md:py-[18vh]" />
      </div>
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

type Service = { to: string; name: string; text: string; price: string; img: string; fill: string; ink: string };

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
    <div ref={list} className="md:mx-[1.5vw]" onPointerLeave={() => setHot(-1)}>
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
            <span className="absolute -inset-y-px inset-x-0 transition-opacity duration-300 md:rounded-[0.375vw]" style={{ background: r.fill, opacity: on ? 1 : 0 }} />
            <span className="relative grid grid-cols-[34px_1fr] gap-x-[12px] px-[20px] py-[26px] md:min-h-[11.5vw] md:grid-cols-[24.25vw_38.75vw_1fr] md:items-center md:gap-0 md:py-[1.375vw] md:pl-[5.75vw] md:pr-[14.375vw]">
              <span className="font-['Anton',Impact,sans-serif] uppercase pt-[6px] text-[16px] md:pt-0 md:text-[max(17px,1.375vw)]">0{i + 1}</span>
              <span>
                <span className="block font-['Anton',Impact,sans-serif] uppercase text-[32px] leading-[1.06] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:text-[3.375vw]" style={{ transform: on ? 'translateX(0.18em)' : 'none' }}>
                  {r.name}
                </span>
                <span className="mt-[8px] block text-[15px] leading-[1.5] opacity-70 md:mt-[0.625vw] md:text-[max(15px,1.062vw)]">{r.text}</span>
              </span>
              <span className="col-start-2 mt-[12px] block text-[15px] font-semibold md:col-start-auto md:mt-0 md:text-right md:text-[max(15px,1.125vw)]">{r.price}</span>
            </span>
            <span className="pointer-events-none absolute inset-y-0 right-0 hidden w-[11.5vw] overflow-hidden transition-[opacity,clip-path] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:block md:rounded-r-[0.375vw]" style={{ opacity: on ? 1 : 0, clipPath: on ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}>
              <img src={`${IMG}${r.img}.webp`} alt="" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'scale(1)' : 'scale(1.35)' }} />
            </span>
          </a>
        );
      })}
    </div>
  );
}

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
        <li key={t} className="flex items-center gap-[14px] py-[7px] font-['Anton',Impact,sans-serif] uppercase text-[34px] leading-[1.12] md:gap-[1.5vw] md:py-[0.875vw] md:text-[4.5vw]">
          <Tick className="h-[0.5em] w-[0.5em] text-[#F3FC78]" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function Tick({ className = 'h-[14px] w-[14px] md:h-[1.125vw] md:w-[1.125vw]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="m2.5 9.5 4.2 4.2L15.5 4.5" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
