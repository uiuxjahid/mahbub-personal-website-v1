/** Call to action: "LET'S WORK" with a portrait that floats after the cursor. */
export default function LetsWork() {
  const area = useRef<HTMLAnchorElement>(null);
  const pic = useRef<HTMLSpanElement>(null);
  const m = useRef({ x: 0, y: 0, tx: 0, ty: 0, r: 0 });
  useFrame(area, (el, dt) => {
    const s = m.current;
    const k = 1 - Math.exp(-dt * 0.0052);
    const r = el.getBoundingClientRect();
    const drift = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height)) - 0.5;
    const dx = (s.tx - s.x) * k;
    s.x += dx;
    s.y += (s.ty - s.y) * k;
    s.r += (clamp(dx * 0.9, -9, 9) - s.r) * 0.12;
    if (pic.current && !reduced()) pic.current.style.transform = `translate(-50%,-50%) translate(${s.x.toFixed(1)}px,${(s.y - drift * 90).toFixed(1)}px) rotate(${s.r.toFixed(2)}deg)`;
  });
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    m.current.tx = (e.clientX - r.left - r.width / 2) * 0.72;
    m.current.ty = (e.clientY - r.top - r.height / 2) * 0.42;
  };
  return (
    <Shell id="lets-work" tone="dark" className="overflow-hidden bg-black text-[L]">
      <a ref={area} href="#/contact" onPointerMove={move} onPointerLeave={() => Object.assign(m.current, { tx: 0, ty: 0 })} className="group relative flex h-[86svh] items-center justify-center md:h-[max(720u,96vh)]">
        <h2 className="sr-only">Let’s work together</h2>
        <span aria-hidden="true" className="flex w-full flex-col items-center justify-between ff-a text-[41vw] leading-[0.9] md:w-[1500u] md:flex-row md:text-[350u] md:leading-[0.86]">
          <Rise as="span" by="char" text="Let’s" className="block" />
          <Rise as="span" by="char" delay={180} text="work" className="block" />
        </span>
        <span ref={pic} className="absolute left-1/2 top-1/2 h-[52vw] w-[52vw] will-change-transform md:h-[440u] md:w-[440u]" style={{ transform: 'translate(-50%,-50%)' }}>
          <img src={`${IMG}syed-bw.webp`} alt="Syed Mahbub at his laptop" draggable={false} className="h-full w-full object-cover" />
          <span data-tone="light" className="absolute bottom-0 left-0 flex items-center gap-[10px] bg-[Y] px-[16px] py-[12px] ff-a text-[16px] text-black transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:pr-[26px] md:gap-[12u] md:px-[24u] md:py-[18u] md:text-[22u] md:group-hover:pr-[38u]">
            Start a project
            <Arrow className="h-[1em] w-[1em] transition-transform duration-500 group-hover:-rotate-45" />
          </span>
        </span>
      </a>
    </Shell>
  );
}
