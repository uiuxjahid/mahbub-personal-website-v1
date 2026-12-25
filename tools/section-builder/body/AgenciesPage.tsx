/** For agencies: headline, moving promise, four panels, three ways to work, proof and questions. */
const HOW: [string, string][] = [
  ['Fully white-label', 'NDA as standard. I never contact your client unless you want me to.'],
  ['In your tools', 'I join your Slack, Notion, ClickUp or Jira and follow your process.'],
  ['Fast turnaround', 'Fixed quote within 24 hours. Most builds are live in 1–3 weeks.'],
  ['Clean handover', 'Client-First or Lumos structure, so your team can take over any time.'],
];
const PLANS: PlanCard[] = [
  { name: 'Per project', pre: 'Quoted per project', price: 'Fixed', note: 'One-off builds from your Figma files.', points: ['Fixed price & timeline', 'Staging link for reviews', '30 days of fixes'], cta: 'Get a quote' },
  { name: 'Monthly partner', pre: 'From, a month', price: '£2,400', note: 'A reserved block of Webflow hours for your agency.', points: ['Priority scheduling', 'Rolling hours', 'Monthly reporting', 'Direct Slack line'], cta: 'Become a partner', best: true },
  { name: 'Overflow', pre: 'When deadlines stack up', price: 'Day rate', note: 'Ad-hoc help from someone who knows Webflow inside out.', points: ['Book by the day', 'Same-week starts when free', 'Bug fixes & updates'], cta: 'Check availability' },
];
const ASKED: [string, string][] = [
  ['Do you sign an NDA?', 'Yes, as standard. I work under your brand and never contact your client directly unless you ask me to.'],
  ['Which Webflow frameworks do you use?', 'Client-First or Lumos structure, so your team can take over the project at any time.'],
  ['Can you work in our project tools?', 'Yes. I join your Slack, Notion, ClickUp or Jira and follow your process.'],
  ['What if a project needs changes after launch?', 'Per-project builds include 30 days of fixes. After that, changes can go through a monthly partner block or an overflow day.'],
];

export default function AgenciesPage() {
  return (
    <Shell id="agencies" tone="dark" className="bg-black text-white">
      <div className="px-[20px] pb-[70px] pt-[130px] md:flex md:min-h-screen md:flex-col md:justify-between md:px-[24u] md:pb-[56u] md:pt-[170u]">
        <Rise as="h1" text={'Your agency’s\nWebflow team,\n*on *demand'} gap={90} className="ff-a text-[15.4vw] leading-[1.04] md:text-[min(228u,24vh)]" />
        <div className="mt-[30px] flex flex-col gap-[26px] md:mt-[40u] md:flex-row md:items-end md:justify-between">
          <Fade delay={320}>
            <p className="max-w-[52ch] text-[17px] leading-[1.55] text-white/70 md:text-[22u]">Design agencies and studios call me when they’re at capacity, need Webflow expertise, or want a reliable developer they don’t have to manage.</p>
          </Fade>
          <Fade delay={400} className="flex flex-wrap gap-[10px] md:gap-[14u]">
            <Btn label="Book a partner call" href={BOOK} />
          </Fade>
        </div>
      </div>
      <Band speed={190} className="bg-[Y] py-[14px] text-black md:py-[26u]">
        {['Your brand', 'Your client', 'My build'].map((t) => (
          <span key={t} className="flex items-center whitespace-nowrap ff-a text-[64px] leading-[1.15] md:text-[190u]">
            {t}
            <Arrow className="mx-[22px] h-[0.5em] w-[0.5em] md:mx-[60u]" />
          </span>
        ))}
      </Band>
      <div data-tone="light" className="bg-[L] px-[20px] py-[90px] text-black md:px-[24u] md:py-[170u]">
        <Rise text={'Feels like an\nin-house developer'} className="ff-a text-[44px] leading-[1.08] md:text-[122u]" />
        <Fade className="mt-[34px] md:mt-[80u]">
          <Panels items={HOW} />
        </Fade>
      </div>
      <div data-tone="light" className="bg-white px-[20px] py-[90px] text-black md:px-[24u] md:py-[170u]">
        <Rise text={'Pick the model that\nfits your pipeline'} className="ff-a text-[44px] leading-[1.08] md:text-[122u]" />
        <Fade className="mt-[34px] md:mt-[80u]">
          <Plans items={PLANS} />
        </Fade>
      </div>
      <div className="px-[20px] py-[90px] md:px-[24u] md:py-[170u]">
        <div className="flex flex-col items-start gap-[22px] md:flex-row md:items-end md:justify-between">
          <Rise text={'Shipped for\nagency clients'} className="ff-a text-[44px] leading-[1.08] md:text-[122u]" />
          <Btn label="See all projects" href="#/work" />
        </div>
        <div className="mt-[34px] grid gap-[36px] md:mt-[80u] md:grid-cols-[932u_604u] md:gap-x-[16u]">
          {[PROJECTS[1], PROJECTS[0]].map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
      <div data-tone="light" className="bg-[L] px-[20px] py-[90px] text-black md:grid md:grid-cols-[600u_1fr] md:px-[24u] md:py-[180u]">
        <Rise text={'Before you\nget in touch'} className="ff-a text-[46px] leading-[1.08] md:text-[96u]" />
        <div className="mt-[30px] md:mt-0">
          <Faq items={ASKED} />
        </div>
      </div>
    </Shell>
  );
}
