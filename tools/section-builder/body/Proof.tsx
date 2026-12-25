/** Client words: a pinned stack of cards; each scroll step lifts the front card away. */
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
    <Shell id="proof" tone="light" className="bg-[L] text-black">
      <div ref={wrap} className="h-[330vh]">
        <div className="sticky top-0 flex h-screen flex-col items-center overflow-hidden pt-[84px] md:pt-[104u]">
          <div className="relative">
            <Rise text={'Real words\n*from *clients'} className="relative text-center ff-a text-[48px] leading-[1.04] md:text-[min(104u,11.5vh)]" />
            <svg ref={ink} viewBox="0 0 200 110" fill="none" aria-hidden="true" preserveAspectRatio="none" className="pointer-events-none absolute -left-[5%] -top-[9%] h-[66%] w-[50%] overflow-visible">
              <path d="M182 38C160 8 60 2 22 32-10 60 18 100 88 103c74 3 112-28 104-58C184 18 120 6 66 14" pathLength={1} stroke="currentColor" strokeWidth="4" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />
            </svg>
          </div>
          <div ref={deck} className="relative mt-[calc(4*30px+26px)] h-[min(400px,52svh)] w-[min(330px,84vw)] md:mt-[calc(4*42u+3.4vh)] md:h-[max(310px,min(430u,45vh))] md:w-[max(310px,450u)]">
            {CARDS.map((c, i) => (
              <figure key={c.org} data-tone={c.ink === '#000000' ? 'light' : 'dark'} className="absolute inset-0 flex origin-top flex-col rounded-[18px] p-[20px] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] will-change-transform md:rounded-[24u] md:p-[28u]" style={{ zIndex: CARDS.length - i, background: c.bg, color: c.ink }}>
                <p className="-mt-[10px] text-[13px] font-bold md:-mt-[16u] md:text-[16u]">{c.org}</p>
                <p className="mt-[20px] ff-a text-[30px] leading-[1.08] md:mt-[2.4vh] md:text-[min(42u,4.6vh)]">{c.big}</p>
                <blockquote className="mt-[14px] text-[15px] leading-[1.5] opacity-80 md:mt-[1.6vh] md:text-[max(14px,min(18u,2vh))]">“{c.text}”</blockquote>
                <figcaption className="mt-auto flex justify-between gap-[12px] text-[13px] md:text-[16u]">
                  <span className="font-bold">{c.who}</span>
                  <span className="text-right opacity-60">{c.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      <Band speed={70} copies={2} className="border-y border-black/15 py-[18px] md:py-[30u]">
        {TEAMS.map((t) => (
          <span key={t} className="mr-[36px] whitespace-nowrap ff-a text-[24px] leading-none md:mr-[74u] md:text-[44u]">
            {t}
          </span>
        ))}
      </Band>
    </Shell>
  );
}
