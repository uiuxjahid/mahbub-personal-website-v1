/**
 * For agencies: headline, moving promise, four panels, three ways to work, proof and questions.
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

/** Syed's booking page for a 20-minute call. */
const BOOK = 'https://calendar.app.google/1jUvzuLDhT3SssAt7';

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

const HOW: [string, string][] = [
  ['Fully white-label', 'NDA as standard. I never contact your client unless you want me to.'],
  ['In your tools', 'I join your Slack, Notion, ClickUp or Jira and follow your process.'],
  ['Fast turnaround', 'Fixed quote within 24 hours. Most builds are live in 1–3 weeks.'],
  ['Clean handover', 'Client-First or Lumos structure, so your team can take over any time.'],
];
const PLANS: PlanCard[] = [
  { name: 'Per project', pre: 'Quoted per project', price: 'Fixed', note: 'One-off builds from your Figma files.', points: ['Fixed price & timeline', 'Staging link for reviews', '30 days of fixes'], cta: 'Get a quote' },
  { name: 'Monthly partner', pre: 'From, a month', price: '£2,400', note: 'A reserved block of Webflow hours for your agency.', points: ['Priority scheduling', 'Rolling hours', 'Monthly reporting', 'Direct Slack line'], cta: 'Become a partner', best: true },
  { name: 'Overflow', pre: 'When deadlines stack up', price: 'Day rate', note: 'Ad-hoc help from someone who knows Webflow inside out.', points: ['Book by the day', 'Same-week starts when free', 'Bug fixes & updates'], cta: 'Check availability' },
];
const ASKED: [string, string][] = [
  ['Do you sign an NDA?', 'Yes, as standard. I work under your brand and never contact your client directly unless you ask me to.'],
  ['Which Webflow frameworks do you use?', 'Client-First or Lumos structure, so your team can take over the project at any time.'],
  ['Can you work in our project tools?', 'Yes. I join your Slack, Notion, ClickUp or Jira and follow your process.'],
  ['What if a project needs changes after launch?', 'Per-project builds include 30 days of fixes. After that, changes can go through a monthly partner block or an overflow day.'],
];

export default function AgenciesPage() {
  return (
    <Shell id="agencies" tone="dark" className="bg-black text-white">
      <div className="px-[20px] pb-[70px] pt-[130px] md:flex md:min-h-screen md:flex-col md:justify-between md:px-[1.5vw] md:pb-[3.5vw] md:pt-[10.625vw]">
        <Rise as="h1" text={'Your agency’s\nWebflow team,\n*on *demand'} gap={90} className="font-['Anton',Impact,sans-serif] uppercase text-[15.4vw] leading-[1.04] md:text-[min(14.25vw,24vh)]" />
        <div className="mt-[30px] flex flex-col gap-[26px] md:mt-[2.5vw] md:flex-row md:items-end md:justify-between">
          <Fade delay={320}>
            <p className="max-w-[52ch] text-[17px] leading-[1.55] text-white/70 md:text-[max(17px,1.375vw)]">Design agencies and studios call me when they’re at capacity, need Webflow expertise, or want a reliable developer they don’t have to manage.</p>
          </Fade>
          <Fade delay={400} className="flex flex-wrap gap-[10px] md:gap-[0.875vw]">
            <Btn label="Book a partner call" href={BOOK} />
          </Fade>
        </div>
      </div>
      <Band speed={190} className="bg-[#F3FC78] py-[14px] text-black md:py-[1.625vw]">
        {['Your brand', 'Your client', 'My build'].map((t) => (
          <span key={t} className="flex items-center whitespace-nowrap font-['Anton',Impact,sans-serif] uppercase text-[64px] leading-[1.15] md:text-[11.88vw]">
            {t}
            <Arrow className="mx-[22px] h-[0.5em] w-[0.5em] md:mx-[3.75vw]" />
          </span>
        ))}
      </Band>
      <div data-tone="light" className="bg-[#E6E6DF] px-[20px] py-[90px] text-black md:px-[1.5vw] md:py-[10.625vw]">
        <Rise text={'Feels like an\nin-house developer'} className="font-['Anton',Impact,sans-serif] uppercase text-[44px] leading-[1.08] md:text-[7.625vw]" />
        <Fade className="mt-[34px] md:mt-[5vw]">
          <Panels items={HOW} />
        </Fade>
      </div>
      <div data-tone="light" className="bg-white px-[20px] py-[90px] text-black md:px-[1.5vw] md:py-[10.625vw]">
        <Rise text={'Pick the model that\nfits your pipeline'} className="font-['Anton',Impact,sans-serif] uppercase text-[44px] leading-[1.08] md:text-[7.625vw]" />
        <Fade className="mt-[34px] md:mt-[5vw]">
          <Plans items={PLANS} />
        </Fade>
      </div>
      <div className="px-[20px] py-[90px] md:px-[1.5vw] md:py-[10.625vw]">
        <div className="flex flex-col items-start gap-[22px] md:flex-row md:items-end md:justify-between">
          <Rise text={'Shipped for\nagency clients'} className="font-['Anton',Impact,sans-serif] uppercase text-[44px] leading-[1.08] md:text-[7.625vw]" />
          <Btn label="See all projects" href="#/work" />
        </div>
        <div className="mt-[34px] grid gap-[36px] md:mt-[5vw] md:grid-cols-[58.25vw_37.75vw] md:gap-x-[1vw]">
          {[PROJECTS[1], PROJECTS[0]].map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
      <div data-tone="light" className="bg-[#E6E6DF] px-[20px] py-[90px] text-black md:grid md:grid-cols-[37.5vw_1fr] md:px-[1.5vw] md:py-[11.25vw]">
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

/** Panels side by side: the one you point at opens, turns yellow and shows its text. Stacked on phones. */
function Panels({ items }: { items: [string, string][] }) {
  const [hot, setHot] = useState(0);
  return (
    <div className="flex flex-col gap-[8px] md:h-[37.5vw] md:flex-row md:gap-[0.75vw]">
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
            className={`relative min-w-0 overflow-hidden rounded-[10px] outline-offset-[-6px] transition-[flex-grow,color] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:rounded-[0.75vw] md:[flex-basis:0] ${on ? 'text-black md:[flex-grow:2]' : 'text-white md:[flex-grow:1]'}`}
          >
            <span aria-hidden="true" className="absolute inset-0 bg-[#181818]" />
            <span aria-hidden="true" className="absolute inset-0 bg-[#F3FC78] transition-[transform,border-radius] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'none' : 'translateY(102%)', borderRadius: on ? '0' : '50% 50% 0 0 / 40% 40% 0 0' }} />
            <div className="relative flex h-full flex-col justify-between p-[22px] md:absolute md:inset-0 md:p-[2vw]">
              <span className="font-['Anton',Impact,sans-serif] uppercase text-[17px] opacity-60 md:text-[max(17px,1.5vw)]">0{i + 1}</span>
              <div>
                <h3 className="mt-[26px] font-['Anton',Impact,sans-serif] uppercase text-[30px] leading-[1.1] md:mt-0 md:w-[16vw] md:text-[2.75vw]">
                  {title.split(' ').map((w, k) => (
                    <Fragment key={k}>
                      {k > 0 && ' '}
                      <span className="inline-block">{w}</span>
                    </Fragment>
                  ))}
                </h3>
                <div className={`grid transition-[grid-template-rows,opacity] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] opacity-70 md:grid-rows-[0fr] md:opacity-0'}`}>
                  <p className="min-h-0 overflow-hidden text-[16px] leading-[1.5] md:w-[31.25vw] md:text-[max(17px,1.312vw)]">
                    <span className="block pt-[10px] md:pt-[1.125vw]">{text}</span>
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

/** Project card: the picture zooms on hover and a round arrow button fades into the corner. */
function WorkCard({ p, className = '', ratio = 'aspect-[3/2]' }: { p: WorkItem; className?: string; ratio?: string }) {
  return (
    <a href={`#/work/${p.slug}`} className={`group block ${className}`}>
      <Dome src={`${IMG}${p.slug}-cover.webp`} alt={`${p.name} website`} start={1.04} early className={`${ratio} w-full rounded-[10px] md:rounded-[0.75vw]`} zoom="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.13]">
        <span className="absolute right-[10px] top-[10px] flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#F3FC78] text-black transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:right-[0.75vw] md:top-[0.75vw] md:h-[4.5vw] md:w-[4.5vw] md:scale-[1.15] md:opacity-0 md:group-hover:scale-100 md:group-hover:opacity-100">
          <Arrow className="h-[38%] w-[38%] -rotate-45" />
        </span>
      </Dome>
      <span className="flex items-baseline justify-between gap-[16px] pt-[14px] md:pt-[1.125vw]">
        <span className="font-['Anton',Impact,sans-serif] uppercase text-[24px] leading-[1.1] md:text-[1.875vw]">{p.name}</span>
        <span className="font-['Anton',Impact,sans-serif] uppercase shrink-0 text-[15px] opacity-60 md:text-[max(15px,1.125vw)]">© {p.year}</span>
      </span>
      <span className="block text-[14px] opacity-60 md:text-[max(15px,1vw)]">{p.line}</span>
    </a>
  );
}

type WorkItem = { slug: string; name: string; line: string; cat: string; year: string };
