/** Footer: big line, link columns, and a full-width name whose letters stretch under the cursor. */
const COLS: { head: string; links: [string, string][] }[] = [
  { head: 'Navigate', links: [['Work', '#/work'], ['Services', '#/services'], ['For agencies', '#/agencies'], ['Pricing', '#/pricing'], ['About', '#/about'], ['Blog', '#/blog']] },
  { head: 'Social', links: [['LinkedIn', 'https://www.linkedin.com/in/syed-mahbub-814689a6'], ['Webflow', 'https://webflow.com/@syed-mahbub'], ['Instagram', 'https://www.instagram.com/syeduix/'], ['Dribbble', 'https://dribbble.com/syedmahbub']] },
  { head: 'Say hello', links: [['hello@syeduix.co.uk', 'mailto:hello@syeduix.co.uk'], ['WhatsApp +44 7731 705315', 'https://wa.me/447731705315'], ['Book a 20-min call', 'https://calendar.app.google/1jUvzuLDhT3SssAt7']] },
  { head: 'Studio', links: [['Devflow LTD', 'https://devflow.co.uk']] },
];

export default function Footer() {
  return (
    <Shell id="contact" tone="light" className="overflow-hidden bg-[Y] px-[20px] pb-[22px] pt-[80px] text-black md:px-[24u] md:pb-[26u] md:pt-[130u]">
      <div className="flex flex-col items-start gap-[28px] md:flex-row md:items-end md:justify-between">
        <Rise text={'Let’s find the\nfirst page to fix'} className="ff-a text-[56px] leading-[1.04] md:text-[150u]" />
        <Fade className="md:pb-[18u]">
          <Btn label="Get a fixed quote" href="#/contact" tone="ink" />
        </Fade>
      </div>
      <div className="mt-[56px] grid grid-cols-2 gap-x-[20px] gap-y-[36px] md:mt-[110u] md:grid-cols-[400u_400u_460u_1fr] md:gap-0">
        {COLS.map((c, i) => (
          <Fade key={c.head} delay={i * 80} className={i > 1 ? 'col-span-2 md:col-span-1' : ''}>
            <p className="text-[14px] opacity-50 md:text-[16u]">{c.head}</p>
            <ul className="mt-[12px] space-y-[7px] md:mt-[20u] md:space-y-[10u]">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat text-[17px] font-semibold transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_2px] md:text-[21u]">
                    {label}
                  </a>
                </li>
              ))}
              {c.head === 'Studio' && <li className="text-[17px] font-semibold md:text-[21u]">Birmingham, UK</li>}
            </ul>
          </Fade>
        ))}
      </div>
      <StretchName text="SYED MAHBUB" />
      <div className="mt-[18px] flex flex-wrap justify-between gap-x-[24px] gap-y-[8px] text-[13px] font-semibold md:mt-[26u] md:text-[15u]">
        <p>© 2026 Devflow LTD. Company No. 16455327</p>
        <p className="flex gap-[24px] md:gap-[32u]">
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
    <div ref={box} role="img" aria-label="Syed Mahbub" onPointerMove={move} onPointerLeave={() => (s.current.x = -1)} className="mt-[60px] flex cursor-default select-none ff-a leading-[0.86] md:mt-[130u]" style={{ fontSize: '18.4vw' }}>
      {text.split('').map((c, i) => (
        <span key={i} aria-hidden="true" className="block shrink-0">
          <span className="inline-block origin-bottom-left whitespace-pre will-change-transform">{c}</span>
        </span>
      ))}
    </div>
  );
}
