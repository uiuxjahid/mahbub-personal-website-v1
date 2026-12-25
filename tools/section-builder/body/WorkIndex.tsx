/** All work: giant title with a live count, filters, uneven grid of project cards. */
const CATS = ['All', 'SaaS & tech', 'Healthcare', 'Agencies', 'Education', 'Migration'];

export default function WorkIndex() {
  const [cat, setCat] = useState('All');
  const grid = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const list = PROJECTS.filter((p) => cat === 'All' || p.cat === cat);
  const rows = Array.from({ length: Math.ceil(list.length / 2) }, (_, i) => list.slice(i * 2, i * 2 + 2));

  // New set of cards: they come up one after the other.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced()) return;
    grid.current?.querySelectorAll('[data-card]').forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(90px)' }, { opacity: 1, transform: 'none' }], { duration: 1000, delay: i * 90, easing: EASE, fill: 'backwards' }));
  }, [cat]);

  return (
    <Shell id="all-work" tone="dark" className="min-h-screen bg-black px-[20px] pb-[90px] pt-[120px] text-white md:px-[24u] md:pb-[170u] md:pt-[150u]">
      <div className="flex flex-col gap-[22px] md:flex-row md:items-end md:justify-between">
        <div className="flex items-start">
          <Rise as="h1" by="char" gap={60} text="Work" className="ff-a text-[38vw] leading-[1] md:text-[430u]" />
          <span className="mt-[3vw] pl-[8px] ff-a text-[26px] leading-none text-[Y] md:mt-[34u] md:pl-[16u] md:text-[64u]">{list.length}</span>
        </div>
        <Fade delay={260} className="md:pb-[54u]">
          <p className="max-w-[34ch] text-[17px] leading-[1.5] text-white/70 md:text-[22u]">Websites for founders, clinics, agencies and B2B teams. Every one built in Webflow, fast and easy to edit.</p>
        </Fade>
      </div>
      <Fade delay={340} y={24} className="-mx-[20px] mt-[30px] border-t border-white/20 md:mx-0 md:mt-[30u]">
        <Tabs items={CATS} value={cat} onPick={setCat} label="Filter projects" className="px-[20px] py-[16px] md:px-0 md:py-[20u]" />
      </Fade>
      <div ref={grid} key={cat} className="mt-[10px] grid gap-[36px] md:mt-[20u] md:gap-[70u]">
        {rows.map((r, i) => (
          <div key={r[0].slug} className={`grid gap-[36px] md:gap-x-[16u] ${i % 2 ? 'md:grid-cols-[932u_604u]' : 'md:grid-cols-[604u_932u]'}`}>
            {r.map((p) => (
              <div key={p.slug} data-card>
                <WorkCard p={p} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Shell>
  );
}
