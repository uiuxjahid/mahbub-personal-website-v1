/** Services: full-width rows that fill with colour and show a picture on hover. */
const ROWS: Service[] = [
  { to: '/services/webflow-development', name: 'Webflow development', text: 'Custom, scalable builds with CMS, animations and integrations, structured so your site can grow.', price: 'From £4,500', img: 'cables', fill: '#181818', ink: '#FFFFFF' },
  { to: '/services/figma-to-webflow', name: 'Figma to Webflow', text: 'Pixel-perfect builds from your Figma file, responsive on every screen, with classes your team can follow.', price: 'From £1,800', img: 'wireframes', fill: '#F3FC78', ink: '#000000' },
  { to: '/services/wordpress-to-webflow-migration', name: 'WordPress to Webflow', text: 'Pages, blog posts and SEO moved safely, with 301 redirects so your rankings stay intact.', price: 'From £2,500', img: 'box', fill: '#FFFFFF', ink: '#000000' },
  { to: '/services/webflow-seo-aeo', name: 'Webflow SEO & AEO', text: 'Technical SEO, schema and answer-ready content, so you show up on Google and in AI search.', price: 'In every build', img: 'lens', fill: '#F3FC78', ink: '#000000' },
];

export default function Services() {
  return (
    <Shell id="services" tone="light" className="bg-[L] pb-[80px] pt-[40px] text-black md:pb-[160u] md:pt-[60u]">
      <div className="px-[20px] md:grid md:grid-cols-[480u_1fr] md:px-[24u]">
        <p className="ff-a text-[30px] leading-none md:text-[64u]">03/</p>
        <div className="mt-[16px] md:mt-0">
          <p className="text-[15px] font-semibold opacity-60 md:text-[18u]">/ Services</p>
          <Rise text={'Four ways I help you\nlaunch on Webflow'} className="mt-[10px] ff-a text-[46px] leading-[1.06] md:mt-[14u] md:text-[104u]" />
          <Fade className="mt-[20px] flex flex-col items-start gap-[24px] md:mt-[36u] md:flex-row md:items-end md:justify-between md:pr-[24u]">
            <p className="max-w-[46ch] text-[17px] leading-[1.55] opacity-70 md:text-[20u]">Every project gets a fixed quote within 24 hours of our call, so you know the price before we start.</p>
            <Btn label="Get a fixed quote" href="#/contact" tone="black" />
          </Fade>
        </div>
      </div>
      <div className="mt-[44px] md:mt-[90u]">
        <Rows items={ROWS} />
      </div>
    </Shell>
  );
}
