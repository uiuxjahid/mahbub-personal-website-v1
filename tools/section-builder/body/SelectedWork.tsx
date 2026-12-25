/** Selected work: uneven project grid. Clicking a card plays the curved page transition into the project. */
const PICK = [0, 1, 2, 3, 4];

export default function SelectedWork() {
  const c = PICK.map((i) => PROJECTS[i]);
  return (
    <Shell id="work" tone="light" className="bg-[L] px-[20px] pb-[40px] pt-[88px] text-black md:px-[24u] md:pb-[50u] md:pt-[150u]">
      <div className="flex flex-col gap-[20px] md:flex-row md:items-end md:justify-between">
        <Rise by="char" gap={26} text={'Selected\nwork'} className="ff-a text-[84px] leading-[1.02] md:text-[250u]" />
        <Fade className="md:pb-[30u]">
          <p className="max-w-[30ch] text-[17px] leading-[1.5] text-black/70 md:text-[22u]">Websites that went live and earn their keep. Every one built in Webflow, fast and easy to edit.</p>
        </Fade>
      </div>
      <div className="mt-[44px] grid gap-[36px] md:mt-[90u] md:grid-cols-[604u_932u] md:gap-x-[16u] md:gap-y-[70u]">
        <WorkCard p={c[0]} />
        <WorkCard p={c[1]} />
      </div>
      <div className="mt-[36px] grid gap-[36px] md:mt-[70u] md:grid-cols-[932u_604u] md:gap-x-[16u]">
        <WorkCard p={c[2]} />
        <WorkCard p={c[3]} />
      </div>
      <div className="mt-[36px] grid gap-[40px] md:mt-[70u] md:grid-cols-[604u_932u] md:gap-x-[16u]">
        <Fade className="order-2 flex flex-col items-start justify-end gap-[20px] md:order-none md:gap-[30u] md:pb-[86u]">
          <p className="ff-a text-[44px] leading-[1.06] md:text-[84u]">Three more<br />in the archive</p>
          <Btn label="See all projects" href="#/work" tone="black" />
        </Fade>
        <WorkCard p={c[4]} />
      </div>
    </Shell>
  );
}
