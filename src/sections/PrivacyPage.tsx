/**
 * Privacy notice: plain text, numbered parts.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const PARTS: [string, string][] = [
  ['Who I am', 'This website is run by Syed Mahbub, Devflow LTD (Company No. 16455327), Birmingham, UK. You can reach me at hello@syeduix.co.uk.'],
  ['What I collect', 'Only what you choose to send me: your name, email, company and project details when you use the contact form, ask for the checklist, or get in touch by email, WhatsApp or a call. The form on this site opens your own email app with the details filled in, so your message is sent from your email account and is not stored by this site.'],
  ['How I use it', 'To reply to you, prepare a quote and, if you hire me, run the project. I don’t sell your details or use them for anything unrelated.'],
  ['Third parties', 'This site loads fonts from Google Fonts, which means your browser contacts Google when the page loads. Links to WhatsApp, Upwork and other sites are governed by their own policies.'],
  ['Your rights', 'You can ask to see, correct or delete the personal details I hold about you at any time by emailing hello@syeduix.co.uk. You can also complain to the Information Commissioner’s Office (ico.org.uk).'],
];

export default function PrivacyPage() {
  return (
    <Shell id="privacy" tone="light" className="bg-[#E6E6DF] px-[20px] pb-[90px] pt-[120px] text-black md:px-[1.5vw] md:pb-[11.25vw] md:pt-[10.625vw]">
      <Rise as="h1" text={'How I handle\nyour details'} gap={80} className="font-['Anton',Impact,sans-serif] uppercase text-[14vw] leading-[1.05] md:text-[11.88vw]" />
      <Fade delay={260}>
        <p className="mt-[16px] text-[16px] opacity-65 md:mt-[1.75vw] md:text-[max(15px,1.25vw)]">A short, plain-English notice. Last updated December 2026.</p>
      </Fade>
      <ol className="mt-[44px] border-b border-black/20 md:mt-[6.875vw]">
        {PARTS.map(([t, text], i) => (
          <li key={t} className="border-t border-black/20">
            <Fade y={24} className="grid gap-[10px] py-[26px] md:grid-cols-[10vw_27.5vw_1fr] md:gap-0 md:py-[2.75vw]">
              <span className="font-['Anton',Impact,sans-serif] uppercase text-[16px] opacity-40 md:text-[max(17px,1.5vw)]">0{i + 1}</span>
              <h2 className="font-['Anton',Impact,sans-serif] uppercase text-[28px] leading-[1.1] md:text-[2.75vw]">{t}</h2>
              <p className="max-w-[62ch] text-[17px] leading-[1.6] opacity-80 md:text-[max(17px,1.312vw)]">{text}</p>
            </Fade>
          </li>
        ))}
      </ol>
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
