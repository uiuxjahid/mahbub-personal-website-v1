# Mahbub Personal Website v1

Portfolio website for Syed Mahbub (Certified Webflow Partner, Birmingham).
Version 1, saved 25 December 2026. Version 2 lives in its own folder, so this one stays as it is.
React 18 + TypeScript + Vite + Tailwind CSS v3. No other packages: every animation is plain browser code.

## Run it

```
npm install
npm run dev      # local preview
npm run build    # finished site in /dist, ready for Netlify, Vercel or GitHub Pages
```

## Structure: one file per section

```
src/sections/     23 files, each one works on its own
src/App.tsx       pages, page transition, smooth scrolling
public/images/    all pictures (webp)
tools/            optional, not part of the website (see below)
```

Home page order: `Hero, HeroBand, SelectedWork, AboutMe, Services, InsideBuild, Proof, Process, LetsWork, Footer`.

Other pages: `WorkIndex, ProjectDetail, MoreWork, ServicesPage, ServiceDetail, PricingPage, AboutPage, AgenciesPage, BlogIndex, BlogPost, ContactPage, PrivacyPage`. `Header` (bar + menu) is on every page.

## Copy one section to another project

1. Copy the file from `src/sections/` into any React + Tailwind project and import it. Nothing to install.
2. Copy the pictures it uses from `public/images/`, or change the `IMG` line at the top of the file to your CDN folder.

Links use `#/work/rosora` style addresses. `App.tsx` turns them into page changes.

## Where to change things

| What | Where |
| --- | --- |
| Text, prices, links | arrays at the top of each section file |
| Project stories, colours, live links | `CASES` in `ProjectDetail.tsx` |
| Service pages | `INFO` in `ServiceDetail.tsx` |
| Articles | `POSTS` in `BlogPost.tsx` and `BlogIndex.tsx` |
| Picture folder or CDN | `IMG` at the top of each section file |
| Fonts | `FONT_URL` at the top of each section file (Anton + Manrope, Google Fonts) |
| Page transition | `TRANSITION_CSS` in `App.tsx` |

Project pictures follow one naming rule: `name-cover`, `name-type`, `name-page`, `name-mood`.

## Good to know

- The bar at the top is white over dark areas and black over yellow and light ones, cut along the exact edge. When you add a new block, mark it with `data-tone="dark"` or `data-tone="light"`. Bright pictures are listed in `LIGHT` at the top of the files.
- Desktop starts at 768px and scales with the screen (designed at 1600px). Phones have their own layout.
- With "reduce motion" switched on, all animation is off and everything stays visible.
- The page transition uses the browser's View Transitions. Older browsers change the page without it.
- The contact form opens the visitor's email app with the details filled in. To receive messages directly, connect a form service in `submit` in `ContactPage.tsx`.

## tools/ (optional)

- `section-builder/`: the same small parts (picture reveal, buttons, header colours) sit inside every section file. For a change that touches many sections, edit `helpers.tsx` or `body/` and run `python3 tools/section-builder/gen.py`. It overwrites `src/sections`, so if you changed a section file by hand, make the same change in `body/` first.
- `preview/build.sh`: makes a preview copy of the site in `preview/`.
