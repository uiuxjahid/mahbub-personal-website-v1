/** About me: words light up while you scroll, portrait opens under a curved edge, numbers count up. */
const STATEMENT = 'Most small sites look fine and bring in nothing. I plan the pages around what your visitors need, design them in Figma, build them properly in Webflow and set up SEO and tracking, so the site keeps working after launch. You deal with one person from first call to handover.';
const FACTS: [number, string, string][] = [
  [200, '+', 'websites launched, mostly in Webflow'],
  [8, '+', 'years building in Webflow'],
  [100, '%', 'Job Success Score on Upwork'],
];

export default function AboutMe() {
  return (
    <Shell id="about" tone="light" className="bg-[L] px-[20px] pb-[80px] pt-[88px] text-black md:px-[24u] md:pb-[150u] md:pt-[150u]">
      <div className="grid gap-[44px] md:grid-cols-[880u_560u] md:justify-between md:gap-0">
        <div className="flex flex-col justify-between gap-[40px]">
          <div>
            <Rise text="About me" className="ff-a text-[64px] leading-[1] md:text-[150u]" by="char" />
            <LitText text={STATEMENT} className="mt-[28px] text-[25px] font-semibold leading-[1.24] tracking-[-0.02em] md:mt-[56u] md:text-[47u] md:leading-[1.2]" />
          </div>
          <Fade className="flex flex-wrap items-center gap-[12px] md:gap-[16u]">
            <Btn label="More about me" href="#/about" tone="black" />
            <Btn label="See the work" href="#/work" tone="yellow" className="hover:bg-white" />
          </Fade>
        </div>
        <figure>
          <Dome src={`${IMG}syed.webp`} alt="Portrait of Syed Mahbub" className="aspect-[56/74] w-full rounded-[10px] md:rounded-[12u]" pos="50% 20%" />
          <figcaption className="mt-[12px] flex flex-col justify-between gap-x-[16px] text-[14px] md:flex-row font-semibold md:mt-[16u] md:text-[16u]">
            <span>Syed Mahbub</span>
            <span className="opacity-60">Certified Webflow Partner, Birmingham</span>
          </figcaption>
        </figure>
      </div>
      <dl className="mt-[64px] grid gap-[34px] border-t border-black/20 pt-[30px] md:mt-[120u] md:grid-cols-3 md:gap-[24u] md:pt-[40u]">
        {FACTS.map(([n, s, label], i) => (
          <Fade key={label} delay={i * 110} className="flex flex-col-reverse justify-end">
            <dt className="mt-[8px] text-[16px] opacity-70 md:mt-[18u] md:text-[20u]">{label}</dt>
            <dd className="ff-a text-[92px] leading-[0.95] md:text-[210u]">
              <Count to={n} suffix={s} />
            </dd>
          </Fade>
        ))}
      </dl>
    </Shell>
  );
}
