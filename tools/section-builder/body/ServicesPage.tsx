/** Services page: giant title, six rows with colour and picture, what every project includes. */
const ROWS: Service[] = [
  { to: '/services/webflow-development', name: 'Webflow development', text: 'Custom Webflow builds with CMS, interactions and integrations, structured so your site can grow.', price: 'From £4,500', img: 'cables', fill: '#181818', ink: '#FFFFFF' },
  { to: '/services/figma-to-webflow', name: 'Figma to Webflow', text: 'Your Figma design, built pixel-perfect and fully responsive, with clean classes your team can follow.', price: 'From £1,800', img: 'wireframes', fill: '#F3FC78', ink: '#000000' },
  { to: '/services/wordpress-to-webflow-migration', name: 'WordPress to Webflow', text: 'Pages, blog posts and SEO moved safely, with 301 redirects so rankings stay intact.', price: 'From £2,500', img: 'box', fill: '#FFFFFF', ink: '#000000' },
  { to: '/services/webflow-seo-aeo', name: 'Webflow SEO & AEO', text: 'Technical SEO, schema and answer-ready content, so you show up on Google and in AI search.', price: 'Audit from £750', img: 'lens', fill: '#F3FC78', ink: '#000000' },
  { to: '/services/webflow-design', name: 'UI/UX & web design', text: 'Conversion-focused website design in Figma, from wireframes to final UI.', price: 'With build, from £4,500', img: 'blocks', fill: '#181818', ink: '#FFFFFF' },
  { to: '/agencies', name: 'White-label for agencies', text: 'Your overflow Webflow developer, working under your brand and NDA.', price: 'From £2,400 a month', img: 'chair', fill: '#FFFFFF', ink: '#000000' },
];
const INCLUDED = ['Responsive on every device', 'Clean, scalable class names', 'CMS your team can edit', 'On-page SEO & schema', 'Speed optimisation', '301 redirects', 'Analytics & form tracking', 'Recorded handover video', '30 days of free fixes'];

export default function ServicesPage() {
  return (
    <Shell id="all-services" tone="light" className="bg-[L] text-black">
      <div data-tone="light" className="bg-[Y] px-[20px] pb-[40px] pt-[110px] md:px-[24u] md:pb-[60u] md:pt-[150u]">
        <Rise as="h1" by="char" gap={45} text="Services" className="whitespace-nowrap ff-a text-[25.5vw] leading-[1.02] md:text-[440u]" />
        <div className="mt-[20px] flex flex-col gap-[24px] md:mt-[30u] md:flex-row md:items-end md:justify-between">
          <Fade delay={260}>
            <p className="max-w-[44ch] text-[19px] font-semibold leading-[1.4] md:text-[30u]">One expert for your whole Webflow project: design, development, migration and SEO. No handoffs, no account managers, no surprises.</p>
          </Fade>
          <Fade delay={340}>
            <Btn label="Book a 20-min call" href={BOOK} tone="ink" />
          </Fade>
        </div>
      </div>
      <div className="py-[60px] md:py-[120u]">
        <Rows items={ROWS} />
      </div>
      <div data-tone="dark" className="bg-black px-[20px] py-[96px] text-white md:grid md:grid-cols-[560u_1fr] md:px-[24u] md:py-[200u]">
        <div>
          <div className="md:sticky md:top-[calc(50vh-190u)]">
            <p className="text-[15px] font-semibold opacity-60 md:text-[18u]">/ In every project</p>
            <Rise text={'The details\nagencies charge\nextra for'} className="mt-[12px] ff-a text-[42px] leading-[1.08] md:mt-[18u] md:text-[76u]" />
          </div>
        </div>
        <FocusList items={INCLUDED} className="mt-[40px] md:mt-0 md:py-[18vh]" />
      </div>
    </Shell>
  );
}
