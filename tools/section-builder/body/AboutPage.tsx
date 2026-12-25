/** About page: photo wall that slides sideways with the scroll, lit statement, numbers, how I work, story, ticker, credentials. */
const WALL: { x: number; y: number; w: number; h: number; img?: string; pos?: string; alt?: string }[] = [
  { x: 0, y: 420, w: 150, h: 270, img: 'chair', pos: '35% 70%' },
  { x: 170, y: 0, w: 700, h: 690, img: 'syed-bw', pos: '50% 40%', alt: 'Syed Mahbub working on his laptop' },
  { x: 890, y: 0, w: 340, h: 480, img: 'rosora-page', pos: '20% 0%' },
  { x: 890, y: 500, w: 340, h: 400 },
  { x: 1250, y: 0, w: 640, h: 420, img: 'desk', pos: '30% 50%' },
  { x: 1250, y: 440, w: 340, h: 340, img: 'phone', pos: '50% 55%' },
  { x: 1610, y: 440, w: 460, h: 460, img: 'syed', pos: '50% 12%', alt: 'Portrait of Syed Mahbub' },
  { x: 1910, y: 0, w: 380, h: 420, img: 'flower', pos: '60% 30%' },
  { x: 2090, y: 440, w: 520, h: 340, img: 'wireframes', pos: '40% 40%' },
  { x: 2310, y: 0, w: 300, h: 420, img: 'tableside-type', pos: '100% 100%' },
];
const FACTS: [number, string, string][] = [
  [200, '+', 'projects launched'],
  [8, '+', 'years in Webflow'],
  [100, '%', 'Upwork Job Success'],
];
const HOW: [string, string, string, string][] = [
  ['One point of contact', 'You talk to the person building your site, every time.', 'phone', '50% 45%'],
  ['Honest timelines', 'I give you dates I can keep, and I tell you early if anything changes.', 'wireframes', '30% 40%'],
  ['Built to last', 'Clean structure, a documented CMS and a handover your team can follow.', 'blocks', '50% 50%'],
];
const STORY: [string, string, string][] = [
  ['Sylhet', 'Business first', 'I started out with a business degree from Metropolitan University in Sylhet, then fell in love with building for the web.'],
  ['University of Birmingham', 'Then the craft', 'A diploma in Front-End Web Development and UX turned that into a career.'],
  ['Agency years', 'Learning the pace', 'I worked as a web developer at a Birmingham marketing agency before going independent.'],
  ['Devflow', 'My own studio', 'Today I work directly with clients, and as a white-label partner for agencies.'],
];
const CREDITS: [string, string][] = [
  ['Certified Webflow Partner', 'Webflow'],
  ['Top Rated, 100% Job Success', 'Upwork'],
  ['Diploma, Front-End Development & UX', 'University of Birmingham'],
  ['BBA', 'Metropolitan University, Sylhet'],
  ['Founder', 'Devflow Ltd'],
];

export default function AboutPage() {
  const dark = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState(0);
  // The dark part stops with its last screen in view and shrinks a little while the light part slides over it.
  useEffect(() => {
    const el = dark.current;
    if (!el) return;
    const f = () => setPin(Math.min(0, window.innerHeight - el.offsetHeight));
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    window.addEventListener('resize', f);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', f);
    };
  }, []);
  useFrame(next, (el) => {
    const p = clamp(1 - el.getBoundingClientRect().top / window.innerHeight);
    if (dark.current && !reduced()) dark.current.style.transform = p > 0 && p < 1 ? `scale(${(1 - p * 0.05).toFixed(4)})` : 'none';
  });
  return (
    <Shell id="about-syed" tone="dark" className="bg-black text-white">
      <div ref={dark} className="sticky origin-bottom overflow-hidden pt-[96px] md:pt-[150u]" style={{ top: pin }}>
        <Wall />
        <div className="mx-auto px-[20px] pb-[90px] pt-[110px] text-center md:w-[1080u] md:px-0 md:pb-[130u] md:pt-[260u]">
          <h1 className="sr-only">About Syed Mahbub</h1>
          <LitText text="Hi, I’m Syed. I build Webflow websites that work." className={LINE} />
          <LitText text="I’m a Certified Webflow Partner in Birmingham. For over 8 years I’ve helped *founders, *clinics, *agencies *and *B2B *teams launch websites that look sharp, load fast and bring in enquiries." className={`${LINE} mt-[44px] md:mt-[80u]`} />
          <LitText text="What I care about is simple: sites that are fast, *easy *to *edit and actually bring in business." className={`${LINE} mt-[44px] md:mt-[80u]`} />
          <dl className="mt-[70px] grid grid-cols-3 gap-[10px] md:mt-[130u]">
            {FACTS.map(([n, s, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-[6px] text-[12px] leading-[1.3] text-white/60 md:mt-[14u] md:text-[19u]">{label}</dt>
                <dd className="ff-a text-[13vw] leading-[1] md:text-[128u]">
                  <Count to={n} suffix={s} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div ref={next} data-tone="light" className="relative z-10 bg-white text-black">
        <div className="px-[20px] pb-[90px] pt-[96px] md:px-[24u] md:pb-[170u] md:pt-[190u]">
          <Split />
          <div className="mt-[50px] grid gap-[40px] md:mt-[110u] md:grid-cols-3 md:gap-[16u]">
            {HOW.map(([t, text, img, pos], i) => (
              <div key={t} className="group">
                <Dome src={`${IMG}${img}.webp`} alt="" pos={pos} start={1 - i * 0.07} className="aspect-[506/480] w-full rounded-[10px] md:rounded-[12u]" zoom="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]" />
                <h3 className="mt-[18px] text-center ff-a text-[28px] leading-[1.1] md:mt-[26u] md:text-[40u]">{t}</h3>
                <p className="mx-auto mt-[8px] max-w-[34ch] text-center text-[16px] leading-[1.5] opacity-65 md:mt-[12u] md:text-[19u]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <Band speed={170} className="border-y border-black/15 py-[22px] md:py-[40u]">
          {['Webflow', 'Figma', 'CMS', 'SEO', 'AEO', 'Migration'].map((w, i) => (
            <span key={w} className="flex items-center ff-a text-[84px] leading-[1.1] md:text-[250u]">
              {w}
              <Mark i={i} />
            </span>
          ))}
        </Band>

        <div data-tone="light" className="bg-[L] px-[20px] py-[90px] md:grid md:grid-cols-[640u_760u] md:justify-between md:px-[24u] md:py-[180u]">
          <div>
            <div className="md:sticky md:top-[130u]">
              <Rise text={'From Sylhet\nto Birmingham'} className="ff-a text-[54px] leading-[1.06] md:text-[104u]" />
            </div>
          </div>
          <ol className="mt-[36px] md:mt-0">
            {STORY.map(([place, t, text], i) => (
              <li key={place} className="border-t border-black/20 last:border-b">
                <Fade delay={60} className="py-[30px] md:flex md:min-h-[330u] md:flex-col md:justify-between md:py-[36u]">
                  <p className="flex justify-between text-[14px] font-semibold opacity-60 md:text-[18u]">
                    <span>{place}</span>
                    <span>0{i + 1}</span>
                  </p>
                  <div>
                    <h3 className="mt-[18px] ff-a text-[36px] leading-[1.08] md:text-[64u]">{t}</h3>
                    <p className="mt-[10px] max-w-[44ch] text-[17px] leading-[1.55] opacity-70 md:mt-[16u] md:text-[21u]">{text}</p>
                  </div>
                </Fade>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-[Y] px-[20px] py-[90px] md:px-[24u] md:py-[170u]">
          <Rise text={'Recognised by\nWebflow and clients'} className="ff-a text-[48px] leading-[1.06] md:text-[122u]" />
          <ul className="mt-[36px] md:mt-[90u]">
            {CREDITS.map(([t, by]) => (
              <li key={t} className="group relative overflow-hidden border-t border-black/25 last:border-b">
                <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-black transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100" />
                <div className="relative flex flex-col gap-[4px] py-[18px] transition-[color,padding] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:text-[Y] md:flex-row md:items-center md:justify-between md:py-[30u] md:group-hover:px-[28u]">
                  <span className="ff-a text-[26px] leading-[1.12] md:text-[50u]">{t}</span>
                  <span className="text-[15px] font-semibold opacity-70 md:text-[20u]">{by}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

const LINE = 'mx-auto text-[29px] font-semibold leading-[1.18] tracking-[-0.025em] md:text-[62u] md:leading-[1.14]';

/** The photo wall. It comes in from the right on load, then moves left as the page goes down. */
function Wall() {
  const ref = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), enterDelay() * 0.6 + 60);
    return () => window.clearTimeout(id);
  }, []);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    if (!row.current) return;
    row.current.style.transform = `translate3d(${(-window.scrollY * 0.73).toFixed(1)}px,0,0)`;
    const p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
    row.current.querySelectorAll('img').forEach((im) => (im.style.transform = `translateY(${(p * 14 - 7).toFixed(2)}%) scale(1.16)`));
  });
  const k = (n: number) => `calc(${n} * var(--k))`;
  return (
    <div ref={ref} className="[--k:0.118vw] md:[--k:0.0625vw]" style={{ height: k(900) }}>
      <div style={{ transform: on || reduced() ? 'none' : 'translateX(42vw)', opacity: on || reduced() ? 1 : 0, transition: `transform 1900ms ${EASE}, opacity 900ms ease` }}>
        <div ref={row} className="relative will-change-transform">
          {WALL.map((t, i) => (
            <div key={i} data-tone={t.img ? toneOf(`${t.img}.webp`) : 'light'} className="absolute overflow-hidden" style={{ left: k(t.x), top: k(t.y), width: k(t.w), height: k(t.h) }}>
              {t.img ? (
                <img src={`${IMG}${t.img}.webp`} alt={t.alt ?? ''} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: t.pos }} />
              ) : (
                <span aria-hidden="true" className="flex h-full w-full flex-col items-center justify-center bg-[Y] ff-a leading-[1.02] text-black" style={{ fontSize: k(104) }}>
                  <span>Syed</span>
                  <span className="opacity-40" style={{ fontSize: k(68) }}>Mahbub</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** "How — I work": the grey dash pushes the words apart when it comes into view. */
function Split() {
  const [ref, on] = useInView<HTMLDivElement>(0.5);
  const show = on || reduced();
  return (
    <div ref={ref} className="flex flex-wrap items-center justify-center ff-a text-[56px] leading-[1.05] md:flex-nowrap md:text-[170u]">
      <h2 className="sr-only">How I work</h2>
      <Rise as="span" text="How" className="block" />
      <span aria-hidden="true" className="mx-[14px] h-[6px] bg-black/25 md:mx-[34u] md:h-[14u]" style={{ width: show ? '1.05em' : '0em', transition: show ? `width 1300ms ${EASE} 200ms` : 'none' }} />
      <Rise as="span" text="I work" delay={180} className="block" />
    </div>
  );
}

/** Small drawn signs between the ticker words. */
function Mark({ i }: { i: number }) {
  const c = 'mx-[24px] h-[0.52em] w-[0.52em] shrink-0 md:mx-[60u]';
  if (i % 3 === 0)
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
        <circle cx="50" cy="50" r="50" fill="#F3FC78" />
        <path d="m34 26 38 22-17 5-8 17z" fill="#000" />
      </svg>
    );
  if (i % 3 === 1)
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
        <path d="M50 4v92M4 50h92M17.5 17.5l65 65M82.500 17.5l-65 65" stroke="currentColor" strokeWidth="13" />
      </svg>
    );
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
      <path d="M0 0h60v40H0zM68 0h32v100H68zM0 48h60v52H0z" fill="currentColor" />
    </svg>
  );
}
