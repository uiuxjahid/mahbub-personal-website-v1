/**
 * Pricing page: giant title, three price cards with a rising fill, care plan, what changes the price, questions.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const PLANS: PlanCard[] = [
  { name: 'Figma to Webflow', pre: 'From', price: '£1,800', note: 'You have the design, I build it properly in Webflow.', points: ['Up to 6 pages', 'Responsive on every device', 'CMS & interactions', 'On-page SEO & schema', '30 days of fixes'], cta: 'Get a fixed quote' },
  { name: 'Design + build', pre: 'From', price: '£4,500', note: 'Strategy, design and Webflow build from one expert.', points: ['Up to 10 pages', 'Custom Figma design', 'Copy & SEO structure', 'CMS & blog set-up', '2 rounds of revisions', 'Recorded handover'], cta: 'Get a fixed quote', best: true },
  { name: 'Migration', pre: 'From', price: '£2,500', note: 'Move from WordPress or Wix without losing rankings.', points: ['Content & blog migration', 'URL mapping & 301s', 'SEO audit before & after', 'CMS rebuild'], cta: 'Get a fixed quote' },
];
const MOVES = ['Number of unique page layouts', 'CMS collections & filtering', 'Complex animations', 'Integrations like HubSpot or Memberstack', 'Copywriting', 'More than one language', 'Migration volume'];
const ASKED: [string, string][] = [
  ['How much does a Webflow website cost in the UK?', 'Most of my projects fall between £1,800 and £12,000. A simple Figma to Webflow build starts at £1,800. A fully designed 10-page site with CMS usually lands between £4,500 and £8,000.'],
  ['When do I know the final price?', 'Within 24 hours of our call. You get a fixed quote, so you know exactly what you’re paying before we start.'],
  ['Do you offer care plans?', 'Yes, from £350 a month. That covers monthly updates, new pages, speed and SEO checks, and priority support. You can cancel any time.'],
];

export default function PricingPage() {
  return (
    <Shell id="pricing" tone="light" className="bg-[#E6E6DF] text-black">
      <div className="px-[20px] pb-[80px] pt-[110px] md:px-[1.5vw] md:pb-[9.375vw] md:pt-[9.375vw]">
        <div className="flex flex-col gap-[18px] md:flex-row md:items-end md:justify-between">
          <Rise as="h1" by="char" gap={50} text="Pricing" className="font-['Anton',Impact,sans-serif] uppercase text-[28vw] leading-[1.02] md:text-[25vw]" />
          <Fade delay={280} className="md:pb-[2.875vw]">
            <p className="max-w-[36ch] text-[17px] leading-[1.5] opacity-75 md:text-[max(17px,1.312vw)]">Starting prices for my most common projects. You get a fixed quote within 24 hours of our call, before anything starts.</p>
          </Fade>
        </div>
        <Fade delay={160} className="mt-[34px] md:mt-[3.125vw]">
          <Plans items={PLANS} />
        </Fade>
        <Fade className="mt-[10px] md:mt-[0.75vw]">
          <div className="flex flex-col gap-[20px] rounded-[10px] bg-white p-[24px] md:flex-row md:items-center md:justify-between md:gap-[2.5vw] md:rounded-[0.75vw] md:p-[2.25vw]">
            <h2 className="shrink-0 font-['Anton',Impact,sans-serif] uppercase text-[30px] leading-[1.1] md:text-[2.75vw]">Care plan, from £350 a month</h2>
            <p className="max-w-[48ch] text-[16px] leading-[1.5] opacity-70 md:text-[max(15px,1.188vw)]">Monthly updates, new pages, speed and SEO checks, and priority support. Cancel any time.</p>
            <Btn label="Ask about care" href="#/contact" tone="black" className="self-start md:self-auto" />
          </div>
        </Fade>
      </div>
      <div data-tone="dark" className="bg-black px-[20px] py-[90px] text-white md:px-[1.5vw] md:py-[11.25vw]">
        <Rise text={'No hidden extras.\n*Here’s *what *moves *the *price.'} className="font-['Anton',Impact,sans-serif] uppercase text-[42px] leading-[1.08] md:text-[7.625vw]" />
        <ul className="mt-[34px] flex flex-wrap gap-[8px] md:mt-[5vw] md:gap-[0.75vw]">
          {MOVES.map((t, i) => (
            <li key={t}>
              <Fade delay={i * 60} y={50}>
                <span className="group relative block overflow-hidden rounded-full border border-white/30 px-[22px] py-[13px] font-['Anton',Impact,sans-serif] uppercase text-[20px] leading-[1.2] transition-colors duration-500 hover:border-[#F3FC78] hover:text-black md:px-[2.75vw] md:py-[1.625vw] md:text-[2.625vw]">
                  <span aria-hidden="true" className="absolute inset-0 translate-y-[102%] rounded-[50%_50%_0_0/60%_60%_0_0] bg-[#F3FC78] transition-[transform,border-radius] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:rounded-none" />
                  <span className="relative">{t}</span>
                </span>
              </Fade>
            </li>
          ))}
        </ul>
      </div>
      <div className="px-[20px] py-[90px] md:grid md:grid-cols-[37.5vw_1fr] md:px-[1.5vw] md:py-[11.25vw]">
        <Rise text={'Before you\nget in touch'} className="font-['Anton',Impact,sans-serif] uppercase text-[46px] leading-[1.08] md:text-[6vw]" />
        <div className="mt-[30px] md:mt-0">
          <Faq items={ASKED} />
        </div>
      </div>
    </Shell>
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

function Faq({ items, line = 'border-black/20' }: { items: [string, string][]; line?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={`border-t ${line}`}>
      {items.map(([q, a], i) => (
        <div key={q} className={`border-b ${line}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="group flex w-full items-center justify-between gap-[20px] py-[22px] text-left md:py-[1.875vw]">
            <span className="font-['Anton',Impact,sans-serif] uppercase text-[22px] leading-[1.15] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[10px] md:text-[2.125vw]">{q}</span>
            <span className="relative h-[18px] w-[18px] shrink-0 md:h-[1.5vw] md:w-[1.5vw]">
              <span className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-current" />
              <span className={`absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-current transition-transform duration-500 ${open === i ? 'rotate-0' : 'rotate-90'}`} />
            </span>
          </button>
          <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ gridTemplateRows: open === i ? '1fr' : '0fr' }}>
            <div className="overflow-hidden">
              <p className="max-w-[60ch] pb-[26px] text-[16px] leading-[1.6] opacity-70 md:pb-[2.25vw] md:text-[max(15px,1.188vw)]">{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

type PlanCard = { name: string; pre: string; price: string; note: string; points: string[]; cta: string; best?: boolean };

/** Price cards: the yellow fill rises into whichever card you point at. */
function Plans({ items }: { items: PlanCard[] }) {
  const best = Math.max(0, items.findIndex((p) => p.best));
  const [hot, setHot] = useState(best);
  return (
    <div onPointerLeave={() => setHot(best)} className="grid gap-[10px] md:grid-cols-3 md:gap-[0.75vw]">
      {items.map((p, i) => {
        const on = hot === i;
        return (
          <article key={p.name} data-tone={on ? 'light' : 'dark'} onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(i)} className={`relative flex flex-col justify-between overflow-hidden rounded-[10px] bg-[#181818] p-[24px] transition-colors duration-500 md:min-h-[43.75vw] md:rounded-[0.75vw] md:p-[2.25vw] ${on ? 'text-black' : 'text-white'}`}>
            <span aria-hidden="true" className="absolute inset-0 bg-[#F3FC78] transition-[transform,border-radius] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'none' : 'translateY(102%)', borderRadius: on ? '0' : '50% 50% 0 0 / 30% 30% 0 0' }} />
            <div className="relative">
              <div className="flex items-center justify-between gap-[12px]">
                <h3 className="font-['Anton',Impact,sans-serif] uppercase text-[24px] leading-[1.1] md:text-[2.125vw]">{p.name}</h3>
                {p.best && <span className="shrink-0 rounded-full border border-current px-[12px] py-[5px] text-[12px] font-semibold md:text-[max(13px,0.875vw)]">Most chosen</span>}
              </div>
              <p className="mt-[40px] text-[15px] font-semibold opacity-70 md:mt-[5.625vw] md:text-[max(15px,1.125vw)]">{p.pre}</p>
              <p className="mt-[4px] font-['Anton',Impact,sans-serif] uppercase text-[52px] leading-[1.05] md:mt-[0.375vw] md:text-[5.5vw]">{p.price}</p>
              <p className="mt-[12px] text-[16px] leading-[1.5] opacity-70 md:mt-[1.125vw] md:text-[max(15px,1.188vw)]">{p.note}</p>
              <ul className="mt-[24px] md:mt-[2.25vw]">
                {p.points.map((t) => (
                  <li key={t} className="flex items-center gap-[12px] border-t border-current/20 py-[11px] text-[15px] md:gap-[0.875vw] md:py-[0.875vw] md:text-[max(15px,1.125vw)]" style={{ borderColor: 'color-mix(in srgb, currentColor 22%, transparent)' }}>
                    <Tick />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <Btn label={p.cta} href="#/contact" tone={on ? 'ink' : 'yellow'} className="relative mt-[28px] self-start md:mt-[2.75vw]" />
          </article>
        );
      })}
    </div>
  );
}

function Tick({ className = 'h-[14px] w-[14px] md:h-[1.125vw] md:w-[1.125vw]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="m2.5 9.5 4.2 4.2L15.5 4.5" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
