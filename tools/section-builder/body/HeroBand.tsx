/** Big words running right to left under the hero, short intro and a bracket button. */
const ROW: (string | [string])[] = ['Websites', '*that win', ['chair'], 'enquiries', '*built in', ['earth-security-cover'], 'Webflow', '*live in', ['lens'], '3 weeks', '*one expert', ['tableside-cover']];
const SOCIAL: [string, string][] = [
  ['LinkedIn', 'https://www.linkedin.com/in/syed-mahbub-814689a6'],
  ['Webflow', 'https://webflow.com/@syed-mahbub'],
  ['Instagram', 'https://www.instagram.com/syeduix/'],
  ['Dribbble', 'https://dribbble.com/syedmahbub'],
];

export default function HeroBand() {
  return (
    <Shell tone="dark" className="bg-black pb-[88px] pt-[40px] text-[#FAFAFA] md:pb-[150u] md:pt-[60u]">
      <Band speed={150} copies={2} className="py-[6px]">
        {ROW.map((w, i) =>
          Array.isArray(w) ? (
            <img key={i} src={`${IMG}${w[0]}.webp`} alt="" data-tone={toneOf(`${w[0]}.webp`)} draggable={false} className="mr-[22px] h-[72px] w-[72px] rounded-[8px] object-cover md:mr-[44u] md:h-[206u] md:w-[206u] md:rounded-[12u]" />
          ) : (
            <span key={i} className={`mr-[22px] whitespace-nowrap ff-a text-[92px] leading-[0.95] md:mr-[44u] md:text-[256u] ${w.startsWith('*') ? 'text-[G]' : ''}`}>
              {w.replace('*', '')}
            </span>
          ),
        )}
      </Band>
      <div className="mx-auto mt-[36px] flex max-w-[560px] flex-col items-center px-[20px] text-center md:mt-[56u] md:max-w-[720u]">
        <Fade>
          <p className="text-[17px] leading-[1.55] text-white/80 md:text-[22u]">
            I’m Syed, a Webflow developer for UK businesses and agencies. I design, build and launch fast, SEO-ready sites your team can edit, in two to three weeks, with one expert from first call to launch.
          </p>
        </Fade>
      </div>
      <div className="mt-[36px] flex flex-col items-center gap-[30px] px-[20px] md:mx-auto md:mt-[54u] md:grid md:w-[1180u] md:grid-cols-[1fr_auto_1fr] md:gap-0">
        <div className="order-2 flex gap-[24px] md:order-none md:justify-around">
          {SOCIAL.slice(0, 2).map((s) => <Out key={s[0]} s={s} />)}
        </div>
        <a href="#/contact" className="group relative ff-a px-[30px] py-[18px] text-[18px] tracking-[0.02em] md:px-[44u] md:py-[24u] md:text-[22u]">
          {['left-0 top-0 border-l-2 border-t-2 group-hover:-translate-x-[8px] group-hover:-translate-y-[8px]', 'right-0 top-0 border-r-2 border-t-2 group-hover:translate-x-[8px] group-hover:-translate-y-[8px]', 'bottom-0 left-0 border-b-2 border-l-2 group-hover:-translate-x-[8px] group-hover:translate-y-[8px]', 'bottom-0 right-0 border-b-2 border-r-2 group-hover:translate-x-[8px] group-hover:translate-y-[8px]'].map((c) => (
            <span key={c} className={`absolute h-[12px] w-[12px] border-[Y] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${c}`} />
          ))}
          <span className="absolute inset-0 origin-bottom scale-y-0 bg-[Y] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100" />
          <span className="relative transition-colors duration-300 group-hover:text-black">Get a fixed quote</span>
        </a>
        <div className="order-3 flex gap-[24px] md:order-none md:justify-around">
          {SOCIAL.slice(2).map((s) => <Out key={s[0]} s={s} />)}
        </div>
      </div>
    </Shell>
  );
}

function Out({ s }: { s: [string, string] }) {
  return (
    <a href={s[1]} target="_blank" rel="noopener" className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-[3px] text-[15px] font-semibold text-white/60 transition-[background-size,color] duration-500 hover:bg-[length:100%_1px] hover:text-white md:text-[17u]">
      {s[0]}
    </a>
  );
}
