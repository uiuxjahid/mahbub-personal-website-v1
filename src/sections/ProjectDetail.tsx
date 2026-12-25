/**
 * Project details: centred name, cover that grows to full width, pinned facts beside the story, pictures that open under a curve.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, CSSProperties } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

/** Bright pictures. The bar at the top of the site turns black over these and white over all others. */
const LIGHT = /((blocks|box|lens|tableside-cover)|(compound|day-one-clinic|rosora|tableside)-mood|(compound|earth-security|rapid-retail|tableside)-type|-page)\.webp$/;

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

type Case = { client: string; live: string; url?: string; fonts: string; work: string; palette: string[]; lead: string; text: string; need: string[]; approach: string[]; result: string };
const CASES: Record<string, Case> = {
  rosora: {
    client: 'Rosora', live: 'October 2026', url: 'rosorahealth.co.uk', fonts: 'Recoleta, Manrope', work: 'Design, Webflow build, CMS',
    palette: ['#052C63', '#0A959C', '#E94F4F', '#FFFFFF'],
    lead: 'A calm, clear platform for a UK neurodiversity practice.',
    text: 'Rosora offers adult and child ADHD, autism and combined assessments, alongside individual, workplace and Access to Work coaching.',
    need: ['Turn complex clinical pathways and funding options into one clear journey.', 'Keep adult and child pathways, coaching packages and Access to Work apart, without clutter.', 'Make every tier, payment option and clinical boundary easy to scan.'],
    approach: ['A clean, readable interface with calm clinical authority.', 'Category tabs and session toggles that make the pricing interactive.', 'Dedicated blocks for payments and funding guidelines.'],
    result: 'One organised base for assessments, coaching and Access to Work. Clear pricing and direct pathways take the friction out of booking.',
  },
  tableside: {
    client: 'Tableside Creatives', live: 'March 2026', url: 'tableside.com.au', fonts: 'PP Neue Montreal', work: 'Design, Webflow build, CMS',
    palette: ['#FF3000', '#1A1A1A', '#F2F3F3'],
    lead: 'The energy of a busy service, with the polish of a high-end brand.',
    text: 'Tableside are hospitality people who help venues grow. Their site had to carry video and photography without slowing down.',
    need: ['Tell the brand story with animation and video.', 'Lead venues to “Talk to the team” and the case studies.', 'Let the team publish a new venue case study in minutes.'],
    approach: ['A Figma design system with warm tones and sharp type.', 'Every key page within two clicks.', 'A custom CMS for the team and the case studies.', 'Local Business and Agency schema for search.'],
    result: 'More authority, less friction for new leads, and a modular build that gives the team full control of their content.',
  },
  'e-klaz': {
    client: 'E-Klaz Profit Ltd', live: 'August 2026', url: 'eklaz.com', fonts: 'Lexend, Urbanist', work: 'Design, Webflow build, CMS',
    palette: ['#0E1F3A', '#FF604C', '#FFFFFF'],
    lead: 'Studying abroad, explained one clear step at a time.',
    text: 'E-Klaz connects students with accredited study pathways in eight countries, and with the advisors who manage applications and visas.',
    need: ['Explain multi-country admissions without overwhelming anyone.', 'Build trust without exaggerated claims.', 'Lead every visitor to a consultation.'],
    approach: ['A deep navy and coral design system.', 'Modular country pages with a step-by-step process.', 'FAQs and consultation prompts right where questions come up.'],
    result: 'A credible, scalable site that turns interest into qualified consultation requests. The team can update countries and institutions on their own.',
  },
  actuways: {
    client: 'Actuways AG', live: 'September 2025', url: 'actuways.com', fonts: 'Plus Jakarta Sans, Figtree', work: 'UX, design, Webflow build, animation',
    palette: ['#092DD8', '#05186A', '#FF6F00', '#21263C'],
    lead: 'Advanced engineering that still feels human.',
    text: 'Actuways uses AI to connect machine builders with manufacturers. The platform had to look technically advanced and stay easy to use.',
    need: ['Replace a template that felt restrictive.', 'Speak to a technical audience.', 'Run in several languages.', 'Set up solid SEO from the start.'],
    approach: ['UX research with engineers and manufacturers.', 'A Client-First style guide.', '3D imagery and GSAP animation.', 'A custom multi-language system.'],
    result: 'An intuitive, modern platform with global reach, ready to grow with the business.',
  },
  'day-one-clinic': {
    client: 'Day One Ltd.', live: 'August 2025', url: 'dayoneclinic.co.uk', fonts: 'NewYork, General Sans', work: 'UX audit, design, Webflow build',
    palette: ['#112925', '#00E97F', '#F8E4C6'],
    lead: 'A calm, professional front door for a private clinic.',
    text: 'The previous site failed to engage and left visitors with a confusing journey. So the project began with a UX audit.',
    need: ['A modern, clean look.', 'Clearer routes to the main services.', 'Full support for every screen size.', 'Solid SEO foundations.'],
    approach: ['A UX audit of the old site.', 'A clean layout planned around bookings.', 'On-page SEO with alt text, meta data and Open Graph.'],
    result: 'A more intuitive experience and a stronger brand, with every page focused on the next step.',
  },
  'earth-security': {
    client: 'Earth Security', live: 'September 2025', fonts: 'Arnhem Blond, Schibsted Grotesk', work: 'UX, design, Webflow build, animation',
    palette: ['#506B33', '#090A08', '#ECEFEA', '#F8F8F7'],
    lead: 'Strategic intelligence for investors, leaders and governments.',
    text: 'Earth Security has advised on systemic risk and sustainable investment for over a decade. It needed one hub for its research and blueprints.',
    need: ['Replace a template that could not carry the urgency of the work.', 'Turn dense research into something people can read.', 'Custom sliders and a Client-First build.'],
    approach: ['UX research on how leaders read financial and environmental intelligence.', 'Subtle 3D imagery and GSAP motion.', 'A custom multi-language setup.', 'A Client-First style guide.'],
    result: 'Clearer communication of complex data, a stronger voice in its field and a platform ready for future research.',
  },
  compound: {
    client: 'Compound Digital Ltd.', live: 'February 2025', fonts: 'Inter', work: 'Figma to Webflow, CMS, animation',
    palette: ['#5D21FD', '#C400D7', '#000000', '#FFFFFF'],
    lead: 'Pensions, without the jargon.',
    text: 'A fast, mobile-first site for a pension challenger, built from Figma in Webflow to inform visitors and fill a waitlist.',
    need: ['Simplify complex financial concepts.', 'A structure that search engines can follow.', 'Easy editing with the Client-First system.', 'Secure, fast and compliant pages.'],
    approach: ['A clean interface that takes the mystery out of pension data.', 'A custom CMS and secure waitlist tools.', 'Rich animation that explains instead of decorating.'],
    result: 'A pixel-perfect, mobile-first build with a CMS and a waitlist the team runs without a developer.',
  },
  'rapid-retail': {
    client: 'Rapid Retail', live: 'March 2025', url: 'rapidretail.co.uk', fonts: 'Seitu Variable', work: 'Audit, Webflow build, interactions',
    palette: ['#2D5FFE', '#1E2833', '#EFEFEF'],
    lead: 'From working template to finished brand.',
    text: 'The existing Webflow template did its job but lacked polish and custom functionality. It became a scalable, search-friendly site.',
    need: ['A product slider beyond the native tools.', 'Professional interactions.', 'Full support for every screen size.', 'An audit of accessibility, speed and SEO.'],
    approach: ['A custom slider built with Splide.js.', 'A full technical audit.', 'New page sections inside the brand guidelines.'],
    result: 'A more engaging site with one consistent look, better accessibility and room to grow.',
  },
};

export default function ProjectDetail({ slug = 'rosora' }: { slug?: string }) {
  const p = PROJECTS.find((x) => x.slug === slug) ?? PROJECTS[0];
  const c = CASES[p.slug];
  const n = p.name.length;
  const long = Math.max(...p.name.split(' ').map((w) => w.length));
  const size = { '--d': `${Math.min(27, 88 / (0.47 * n)).toFixed(2)}vw`, '--m': `${Math.min(34, 86 / (0.5 * long)).toFixed(2)}vw` } as CSSProperties;
  const facts: [string, ReactNode][] = [
    ['Client', c.client],
    ['Went live', c.live],
    ['Work', c.work],
    ['Type', c.fonts],
  ];
  return (
    <Shell id="project" tone="dark" className="bg-black text-white">
      {/* Name + facts */}
      <div className="flex flex-col justify-between px-[20px] pb-[34px] pt-[104px] md:min-h-[86vh] md:px-[1.5vw] md:pb-[2.5vw] md:pt-[7.5vw]">
        <Fade y={0}>
          <a href="#/work" className="group -my-[10px] inline-flex items-center gap-[10px] py-[10px] text-[15px] font-semibold md:text-[max(15px,1.062vw)]">
            <Arrow className="h-[1.1em] w-[1.1em] rotate-180 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-[6px]" />
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">All work</span>
          </a>
        </Fade>
        <div style={size}>
          <Rise as="h1" by="char" gap={38} text={p.name} className="hidden whitespace-nowrap text-center font-['Anton',Impact,sans-serif] uppercase text-[length:var(--d)] leading-[1.04] md:block" />
          <Rise as="h1" by="char" gap={38} text={p.name.replace(/ /g, '\n')} className="py-[70px] text-center font-['Anton',Impact,sans-serif] uppercase text-[length:var(--m)] leading-[1.06] md:hidden" />
        </div>
        <div>
          <Rule className="bg-white/50" />
          <dl className="grid grid-cols-2 gap-x-[16px] gap-y-[22px] pt-[20px] md:grid-cols-4 md:gap-[1.5vw] md:pt-[1.625vw]">
            {facts.map(([k, v], i) => (
              <Fade key={k} delay={260 + i * 90} y={24}>
                <dt className="text-[13px] opacity-50 md:text-[max(13px,0.9375vw)]">{k}</dt>
                <dd className="mt-[5px] text-[15px] font-semibold leading-[1.35] md:mt-[0.5vw] md:text-[max(15px,1.125vw)]">{v}</dd>
              </Fade>
            ))}
          </dl>
        </div>
      </div>

      <Grow src={`${IMG}${p.slug}-cover.webp`} alt={`${p.name} website on a laptop and phone`} />

      {/* Overview: facts stay, story scrolls */}
      <div data-tone="light" className="bg-[#E6E6DF] px-[20px] py-[88px] text-black md:px-[1.5vw] md:py-[10.625vw]">
        <div className="md:grid md:grid-cols-[37.5vw_50vw] md:justify-between">
          <div>
            <div className="md:sticky md:top-[8.125vw] md:flex md:h-[calc(100vh-12.5vw)] md:max-h-[51.25vw] md:min-h-[32.5vw] md:flex-col md:justify-between">
              <div>
                <Fade>
                  <p className="text-[15px] font-semibold opacity-60 md:text-[max(15px,1.125vw)]">Overview</p>
                </Fade>
                <Rise text={c.lead} className="mt-[14px] font-['Anton',Impact,sans-serif] uppercase text-[40px] leading-[1.1] md:mt-[1.25vw] md:text-[4.25vw]" />
                <Fade delay={150}>
                  <p className="mt-[20px] max-w-[46ch] text-[17px] leading-[1.55] opacity-70 md:mt-[1.75vw] md:text-[max(15px,1.25vw)]">{c.text}</p>
                </Fade>
              </div>
              <Fade delay={220} className="mt-[30px] md:mt-0">
                {c.url ? <Btn label={`Visit ${c.url}`} href={`https://${c.url}`} tone="black" /> : <Btn label="Start a similar project" href="#/contact" tone="black" />}
              </Fade>
            </div>
          </div>
          <div className="mt-[64px] md:mt-0">
            <Dome src={`${IMG}${p.slug}-page.webp`} alt={`Full pages from the ${p.name} website, desktop and mobile`} className="aspect-[800/1060] w-full rounded-[10px] md:rounded-[0.75vw]" pos="50% 0%" />
            <List title="The need" items={c.need} />
            <List title="The approach" items={c.approach} />
          </div>
        </div>
      </div>

      {/* Gallery: one wide picture, then two that sit at different heights */}
      <div data-tone="light" className="bg-[#E6E6DF] px-[20px] pb-[96px] text-black md:px-[1.5vw] md:pb-[11.875vw]">
        <Dome src={`${IMG}${p.slug}-mood.webp`} alt="" className="mx-auto aspect-[5/4] w-full rounded-[10px] md:w-[70%] md:rounded-[0.75vw]" />
        <div className="mt-[16px] grid gap-[16px] md:mt-[10.625vw] md:grid-cols-[42.5vw_47.5vw] md:justify-between md:gap-0">
          <Dome src={`${IMG}${p.slug}-type.webp`} alt={`${p.name} typefaces: ${c.fonts}`} className="aspect-[680/850] w-full rounded-[10px] md:rounded-[0.75vw]" pos="100% 100%" />
          <Palette colours={c.palette} />
        </div>
      </div>

      <div className="px-[20px] py-[110px] text-center md:py-[14.375vw]">
        <p className="text-[15px] font-semibold opacity-60 md:text-[max(15px,1.125vw)]">The result</p>
        <LitText text={c.result} className="mx-auto mt-[22px] max-w-[24ch] text-[28px] font-semibold leading-[1.18] tracking-[-0.02em] md:mt-[2.125vw] md:text-[3.875vw]" />
      </div>
    </Shell>
  );
}

/** The cover shows 62% of its width, stays on screen and opens to the full width while you scroll. */
function Grow({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const pic = useRef<HTMLImageElement>(null);
  const [zoom, setZoom] = useState(1.5);
  useEffect(() => {
    const id = window.setTimeout(() => setZoom(1.12), enterDelay() + 60);
    return () => window.clearTimeout(id);
  }, []);
  useFrame(ref, (el) => {
    if (!box.current || !mark.current || !pic.current) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const desk = window.innerWidth >= 768;
    const p = reduced() ? 1 : inOut(clamp((vh * 0.86 - r.top) / (vh * 0.86 + (r.height - vh) * 0.82)));
    const side = ((desk ? 19 : 7) * (1 - p)).toFixed(3);
    mark.current.style.left = mark.current.style.right = `${side}%`;
    box.current.style.clipPath = `inset(0 ${side}% round ${desk ? window.innerWidth * 0.0075 : 10}px)`;
    // The picture keeps drifting for as long as the frame is on screen, so the scroll never feels stuck.
    const way = clamp((vh * 0.86 - r.top) / (vh * 0.86 + r.height));
    pic.current.style.transform = `translateY(${(way * 11 - 5).toFixed(2)}%)`;
  });
  return (
    <div ref={ref} className="h-[110svh] md:h-[175vh]">
      <div className="sticky top-0 flex h-[60svh] items-center justify-center px-[10px] md:h-screen md:px-[1vw]">
        <div className="relative w-full">
          <div ref={box} data-tone={toneOf(src)} className="aspect-[4/3] max-h-full w-full overflow-hidden md:aspect-auto md:h-[calc(100vh-2vw)]" style={{ clipPath: 'inset(0 19% round 12px)' }}>
            <div className="h-full w-full" style={{ transform: `scale(${reduced() ? 1.12 : zoom})`, transition: `transform 2200ms ${EASE}` }}>
              <img ref={pic} src={src} alt={alt} className="h-full w-full object-cover" />
            </div>
          </div>
          {/* Tells the bar at the top where the visible part of the picture begins and ends. */}
          <span ref={mark} aria-hidden="true" data-tone={toneOf(src)} className="absolute inset-y-0" style={{ left: '19%', right: '19%' }} />
        </div>
      </div>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-[64px] md:mt-[7.5vw]">
      <Rise as="h3" text={title} className="font-['Anton',Impact,sans-serif] uppercase text-[36px] leading-[1.1] md:text-[3.5vw]" />
      <ul className="mt-[18px] md:mt-[1.875vw]">
        {items.map((t, i) => (
          <li key={t} className="border-t border-black/20 last:border-b">
            <Fade delay={i * 80} y={26} className="grid grid-cols-[40px_1fr] py-[18px] text-[17px] leading-[1.5] md:grid-cols-[5.625vw_1fr] md:py-[1.625vw] md:text-[max(17px,1.375vw)]">
              <span className="font-['Anton',Impact,sans-serif] uppercase opacity-40">0{i + 1}</span>
              <span>{t}</span>
            </Fade>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Brand colours as tall bands. They rise with the scroll; pointing at one gives it more room. */
function Palette({ colours }: { colours: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState(-1);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = reduced() ? 1 : clamp((vh * 0.92 - r.top) / (vh * 0.62));
    for (let i = 0; i < el.children.length; i++) (el.children[i] as HTMLElement).style.transform = `translateY(${((1 - inOut(clamp(p * 1.5 - i * 0.16))) * 130).toFixed(2)}%)`;
  });
  return (
    <div ref={ref} onPointerLeave={() => setHot(-1)} className="flex aspect-[760/950] w-full gap-[6px] overflow-hidden rounded-[10px] md:mt-[14.375vw] md:gap-[0.5vw] md:rounded-[0.75vw]">
      {colours.map((hex, i) => {
        const [r, g, b] = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));
        const ink = r * 0.299 + g * 0.587 + b * 0.114 > 150 ? '#000000' : '#FFFFFF';
        return (
          <div key={hex} data-tone={ink === '#000000' ? 'light' : 'dark'} onPointerEnter={() => setHot(i)} className="relative min-w-0 rounded-[8px] md:rounded-[0.625vw]" style={{ background: hex, color: ink, flexGrow: hot === i ? 2.4 : 1, flexBasis: 0, transition: `flex-grow 800ms ${EASE}` }}>
            <span className="absolute bottom-[18px] left-[14px] origin-bottom-left whitespace-nowrap font-['Anton',Impact,sans-serif] uppercase text-[22px] leading-none [writing-mode:vertical-rl] md:bottom-[1.5vw] md:left-[1.25vw] md:text-[2.125vw]">{hex}</span>
          </div>
        );
      })}
    </div>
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

type WorkItem = { slug: string; name: string; line: string; cat: string; year: string };
