/**
 * Contact: one big centred word, the project form, then where to find me.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, FormEvent } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

/** Syed's booking page for a 20-minute call. */
const BOOK = 'https://calendar.app.google/1jUvzuLDhT3SssAt7';

const NEEDS: [string, string][] = [
  ['Figma to Webflow', 'M4 4h16v16H4zM4 9.5h16M9.5 9.5V20'],
  ['Design + build', 'M12 3 3 8l9 5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5'],
  ['Migration', 'M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4'],
  ['SEO & AEO', 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M15.5 15.5 21 21'],
  ['Agency partner', 'M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.5 20c0-3.6 2.4-6 6-6s6 2.4 6 6M16 4.4a3.5 3.5 0 0 1 0 6.3M18 14.6c2.2.8 3.5 2.8 3.5 5.4'],
  ['Something else', 'M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7'],
];
const TIMELINE = ['ASAP', '1–2 months', 'Flexible'];
const BUDGET = ['Under £3k', '£3–6k', '£6–12k', '£12k+'];
const EMAIL = 'hello@syeduix.co.uk';
const FIND: { title: string; lines: [string, string?][] }[] = [
  { title: 'Studio', lines: [['Devflow LTD'], ['Birmingham, UK']] },
  { title: 'Contact', lines: [[EMAIL, `mailto:${EMAIL}`], ['WhatsApp +44 7731 705315', 'https://wa.me/447731705315']] },
  { title: 'Talk first', lines: [['Book a 20-min call', BOOK], ['Mon to Fri, UK hours']] },
  { title: 'Social', lines: [['LinkedIn', 'https://www.linkedin.com/in/syed-mahbub-814689a6/'], ['Webflow', 'https://webflow.com/@syed-mahbub'], ['Instagram', 'https://www.instagram.com/syeduix/'], ['Dribbble', 'https://dribbble.com/syedmahbub']] },
];
const START = { name: '', email: '', timeline: '', budget: '', need: '', site: '', info: '' };
type Form = typeof START;
/** Half-written enquiries survive a reload or a visit to another page (this browser tab only). */
const DRAFT = 'enquiry-draft';
const readDraft = (): Form => {
  try {
    return { ...START, ...JSON.parse(window.sessionStorage.getItem(DRAFT) || '{}') };
  } catch {
    return START;
  }
};

export default function ContactPage() {
  const [f, setF] = useState<Form>(readDraft);
  const [bad, setBad] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT, JSON.stringify(f));
    } catch {
      /* storage is not available here */
    }
  }, [f]);
  const set = (k: keyof Form) => (v: string) => {
    setF((o) => ({ ...o, [k]: v }));
    setBad((o) => ({ ...o, [k]: undefined }));
    setSent(false);
  };
  const body = [`Name: ${f.name}`, `Email: ${f.email}`, `I need help with: ${f.need}`, f.timeline && `Timeline: ${f.timeline}`, f.budget && `Budget: ${f.budget}`, f.site && `Company or website: ${f.site}`, f.info && `\n${f.info}`].filter(Boolean).join('\n');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const miss: typeof bad = {};
    if (f.name.trim().length < 2) miss.name = 'Please add your name';
    if (!/^\S+@\S+\.\S{2,}$/.test(f.email.trim())) miss.email = 'Please check this email address';
    if (!f.need) miss.need = 'Pick the closest one';
    setBad(miss);
    const first = Object.keys(miss)[0];
    if (first) return document.getElementById(`f-${first}`)?.focus();
    const a = document.createElement('a');
    a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry: ${f.need}`)}&body=${encodeURIComponent(body)}`;
    a.click();
    setSent(true);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body);
    } catch {
      const t = document.createElement('textarea');
      t.value = body;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Shell id="start" tone="dark" className="bg-black text-white">
      <div className="flex h-[78svh] flex-col items-center justify-center px-[20px] pt-[60px] md:h-screen md:pt-[2.5vw]">
        <Rise as="h1" by="char" gap={55} text="Contact" className="font-['Anton',Impact,sans-serif] uppercase text-[27.5vw] leading-[1] text-white md:text-[26.88vw]" />
        <Fade delay={420} className="mt-[18px] md:mt-[1.625vw]">
          <p className="max-w-[44ch] text-center text-[17px] leading-[1.5] text-white/70 md:text-[max(17px,1.312vw)]">Tell me about your project. I’ll reply within one working day with questions, next steps and a time to talk.</p>
        </Fade>
      </div>

      <form onSubmit={submit} noValidate className="mx-auto w-full px-[20px] pb-[100px] md:w-[59vw] md:px-0 md:pb-[12.5vw]">
        <div className="grid gap-x-[16px] gap-y-[24px] md:grid-cols-2 md:gap-x-[1vw] md:gap-y-[2.125vw]">
          <Field id="name" label="Full name" bad={bad.name} icon="M12 12a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4M4 21c0-4.2 3.2-7 8-7s8 2.8 8 7">
            <input id="f-name" name="name" autoComplete="name" value={f.name} onChange={(e) => set('name')(e.target.value)} placeholder="Name and surname" aria-invalid={!!bad.name} className={INPUT} />
          </Field>
          <Field id="email" label="Email address" bad={bad.email} icon="M3 5.5h18v13H3zM3 6l9 7 9-7">
            <input id="f-email" name="email" type="email" autoComplete="email" value={f.email} onChange={(e) => set('email')(e.target.value)} placeholder="you@company.com" aria-invalid={!!bad.email} className={INPUT} />
          </Field>
          <Field id="timeline" label="Timeline" icon="M4 5.5h16v15H4zM4 10h16M8.5 3v5M15.5 3v5">
            <Pick id="timeline" value={f.timeline} onPick={set('timeline')} options={TIMELINE} />
          </Field>
          <Field id="budget" label="Budget" icon="M3 6.5h18v13H3zM3 6.5 16 3.5v3M16 13h2">
            <Pick id="budget" value={f.budget} onPick={set('budget')} options={BUDGET} />
          </Field>
        </div>

        <fieldset className="mt-[28px] md:mt-[2.375vw]">
          <legend className="flex w-full items-baseline justify-between text-[15px] font-semibold md:text-[max(15px,1.062vw)]">
            I need help with…
            {bad.need && <span className="text-[13px] font-medium text-[#F3FC78] md:text-[max(13px,0.9375vw)]">{bad.need}</span>}
          </legend>
          <div className="mt-[10px] grid grid-cols-1 gap-[8px] min-[420px]:grid-cols-2 md:mt-[0.875vw] md:grid-cols-3 md:gap-[0.625vw]">
            {NEEDS.map(([label, d], i) => {
              const on = f.need === label;
              return (
                <label key={label} data-tone={on ? 'light' : undefined} className={`group relative flex h-[60px] cursor-pointer items-center gap-[12px] overflow-hidden rounded-[6px] border pr-[14px] text-[15px] transition-colors duration-300 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#F3FC78] md:h-[4.5vw] md:gap-[1vw] md:rounded-[0.5vw] md:pr-[1.25vw] md:text-[max(15px,1.125vw)] ${on ? 'border-[#F3FC78] text-black' : 'border-white/15 bg-[#181818] hover:border-white/50'}`}>
                  <input id={i === 0 ? 'f-need' : undefined} type="radio" name="need" value={label} checked={on} onChange={() => set('need')(label)} className="sr-only" />
                  <span aria-hidden="true" className="absolute inset-0 origin-left bg-[#F3FC78] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ transform: on ? 'none' : 'scaleX(0)' }} />
                  <Icon d={d} on={on} />
                  <span className="relative flex-1 font-semibold">{label}</span>
                  <span className="relative h-[14px] w-[14px] shrink-0 rounded-full border border-current md:h-[1vw] md:w-[1vw]">
                    <span className="absolute inset-[2.5px] rounded-full bg-current transition-transform duration-300" style={{ transform: on ? 'none' : 'scale(0)' }} />
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-[28px] grid gap-[24px] md:mt-[2.375vw] md:gap-[2.125vw]">
          <Field id="site" label="Company or website" icon="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9">
            <input id="f-site" name="organization" autoComplete="organization" value={f.site} onChange={(e) => set('site')(e.target.value)} placeholder="yourcompany.co.uk" className={INPUT} />
          </Field>
          <Field id="info" label="More information" tall icon="M5 5h14M12 5v14">
            <textarea id="f-info" name="info" rows={6} value={f.info} onChange={(e) => set('info')(e.target.value)} placeholder="Pages, goals, a link to your Figma file or current site…" className={`${INPUT} min-h-[170px] resize-y py-[18px] leading-[1.5] md:min-h-[14.375vw] md:py-[1.5vw]`} />
          </Field>
        </div>

        <div className="mt-[30px] flex flex-col items-center gap-[16px] text-center md:mt-[2.75vw] md:gap-[1.25vw]">
          <button type="submit" className="group/btn relative inline-flex h-[60px] items-center overflow-hidden rounded-full bg-[#F3FC78] px-[40px] font-['Anton',Impact,sans-serif] uppercase text-[18px] tracking-[0.02em] text-black transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_16px_40px_-12px_rgba(243,252,120,0.5)] active:scale-[0.97] md:h-[4.75vw] md:px-[3.5vw] md:text-[max(17px,1.438vw)]">
            <span className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:scale-x-100" />
            <span className="relative block h-[1.3em] overflow-hidden leading-[1.3]">
              <span className="block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-full">Send enquiry</span>
              <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-full">Send enquiry</span>
            </span>
          </button>
          <div aria-live="polite" className="min-h-[52px] max-w-[56ch] text-[15px] [text-wrap:balance] leading-[1.6] text-white/60 md:text-[max(15px,1.062vw)]">
            {sent ? (
              <p className="text-white">
                Your email app should now be open with everything filled in. Press send there and I’ll take it from here.{' '}
                <button type="button" onClick={copy} className="font-semibold text-[#F3FC78] underline underline-offset-4">
                  {copied ? 'Copied' : 'Nothing opened? Copy the message'}
                </button>{' '}
                and send it to {EMAIL}.
              </p>
            ) : (
              <p>Opens your email app with the details filled in. I only use them to reply to you.</p>
            )}
          </div>
        </div>
      </form>

      <div className="px-[20px] pb-[90px] md:px-[5vw] md:pb-[11.875vw]">
        <div className="flex items-end gap-[18px] md:gap-[1.75vw]">
          <Rise text="Find me" className="font-['Anton',Impact,sans-serif] uppercase text-[44px] leading-[1.05] md:text-[4.75vw]" />
          <Hook />
        </div>
        <div className="mt-[18px] md:mt-[2.125vw]">
          <Rule className="bg-white/50" />
        </div>
        <div className="grid grid-cols-1 gap-[30px] pt-[28px] min-[420px]:grid-cols-2 md:grid-cols-4 md:gap-[1.5vw] md:pt-[2.75vw]">
          {FIND.map((c, i) => (
            <Fade key={c.title} delay={i * 90}>
              <p className="text-[13px] text-white/50 md:text-[max(15px,1vw)]">{c.title}</p>
              <ul className="mt-[10px] space-y-[4px] text-[16px] font-semibold leading-[1.5] md:mt-[1vw] md:text-[max(15px,1.25vw)]">
                {c.lines.map(([t, to]) => (
                  <li key={t}>{to ? <Link href={to}>{t}</Link> : t}</li>
                ))}
              </ul>
            </Fade>
          ))}
        </div>
      </div>
    </Shell>
  );
}

const INPUT = 'w-full bg-transparent pr-[16px] text-[16px] font-medium text-white outline-none placeholder:text-white/35 md:pr-[1.375vw] md:text-[max(15px,1.188vw)]';

function Icon({ d, on = false }: { d: string; on?: boolean }) {
  return (
    <span className={`relative flex w-[48px] shrink-0 items-center justify-center self-stretch border-r transition-colors duration-300 md:w-[4vw] ${on ? 'border-black/20' : 'border-white/10 text-white/70'}`}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[18px] w-[18px] md:h-[1.5vw] md:w-[1.5vw]">
        <path d={d} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Field({ id, label, icon, bad, tall, children }: { id: string; label: string; icon: string; bad?: string; tall?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="flex items-baseline justify-between text-[15px] font-semibold md:text-[max(15px,1.062vw)]">
        {label}
        {bad && <span className="text-[13px] font-medium text-[#F3FC78] md:text-[max(13px,0.9375vw)]">{bad}</span>}
      </label>
      <div className={`mt-[10px] flex gap-[14px] overflow-hidden rounded-[6px] border bg-[#181818] transition-colors duration-300 focus-within:border-[#F3FC78] md:mt-[0.875vw] md:gap-[1.25vw] md:rounded-[0.5vw] ${bad ? 'border-[#F3FC78]' : 'border-white/15 hover:border-white/40'} ${tall ? 'items-start' : 'h-[58px] items-center md:h-[4.5vw]'}`}>
        <div className={`flex self-stretch ${tall ? 'items-start [&>span]:pt-[2px]' : ''}`}>
          <Icon d={icon} />
        </div>
        {children}
      </div>
    </div>
  );
}

function Pick({ id, value, onPick, options }: { id: string; value: string; onPick: (v: string) => void; options: string[] }) {
  return (
    <div className="relative flex h-full flex-1 items-center">
      <select id={`f-${id}`} value={value} onChange={(e) => onPick(e.target.value)} className={`${INPUT} h-full cursor-pointer appearance-none [&>option]:bg-[#181818] [&>option]:text-white ${value ? '' : 'text-white/35'}`}>
        <option value="">Choose one</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 12 8" fill="none" aria-hidden="true" className="pointer-events-none absolute right-[16px] h-[8px] w-[12px] md:right-[1.375vw]">
        <path d="m1 1.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    </div>
  );
}

/** Line that runs right and turns down, drawn when it comes into view. */
function Hook() {
  const [ref, on] = useInView<HTMLSpanElement>(0.4);
  return (
    <span ref={ref} aria-hidden="true" className="mb-[8px] block h-[30px] w-[110px] md:mb-[0.875vw] md:h-[2.625vw] md:w-[11.875vw]">
      <svg viewBox="0 0 190 42" fill="none" className="h-full w-full overflow-visible">
        <path d="M0 8h176v30M166 28l10 10 10-10" pathLength={1} stroke="currentColor" strokeWidth="2" strokeDasharray="1" strokeDashoffset={on || reduced() ? 0 : 1} style={{ transition: on ? `stroke-dashoffset 1500ms cubic-bezier(0.65,0,0.35,1) 300ms` : 'none' }} />
      </svg>
    </span>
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

/** Text link: the underline grows from the left. */
function Link({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const out = /^https?:/.test(href);
  return (
    <a href={href} target={out ? '_blank' : undefined} rel={out ? 'noopener' : undefined} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] hover:bg-[length:100%_1px] ${className}`}>
      {children}
    </a>
  );
}
