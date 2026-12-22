# THE WORLD OF JINNAH

**DISCOVER THE MAN. EXPLORE THE LEGACY.**

An immersive digital heritage experience exploring the life, political leadership, constitutional vision and legacy of Quaid-e-Azam Muhammad Ali Jinnah and the creation of Pakistan.

## About the project

THE WORLD OF JINNAH combines editorial storytelling, archival photography, a chronological biography, an interactive timeline, a Pakistan Movement feature, and an archive of speeches, quotations, people and photographs. The site is designed as an educational work of digital heritage rather than a conventional biography article.

The project uses 25 December 1876 as Jinnah's birth date. On that basis, 25 December 2026 marks the 150th anniversary of his birth. The anniversary is an opportunity to revisit the historical record and the origins of Pakistan; it does not by itself establish any particular historical interpretation.

## What is implemented

- A homepage with a first-visit Pakistan map intro, cinematic hero, story sections, milestone figures, quotations and an archival photo preview.
- A nine-chapter biography with chapter navigation and expandable text.
- A six-period, filterable timeline with 23 milestone records, year jumps and a historical-details panel.
- A documentary-style Pakistan Movement page covering constitutional developments, personalities, negotiations, the Lahore Resolution, Partition and independence.
- A speech and quotation archive with search, year/category filtering, transcript excerpts and source links.
- A People & Photographs exhibition with searchable people, photograph filters, provenance information and a keyboard/touch-operated lightbox.
- Shared navigation, an archive explorer, smooth scrolling, motion effects, and responsive layouts.

The implemented routes are `/`, `/biography`, `/timeline`, `/movement`, `/speeches` and `/gallery`. There is no separate `/sources` or `/vision` route; source directories and vision-related material appear within other pages where implemented. See [the route guide](./docs/WEBSITE_STRUCTURE.md).

## Technology

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, GSAP with ScrollTrigger and `@gsap/react`, Motion for React (`motion/react`), Lenis, `next/image`, `next/font`, and Lucide React. The current app does not use Three.js, React Three Fiber, Drei, or Fuse.js. See [technical documentation](./docs/TECHNICAL_DOCUMENTATION.md).

## Run locally

Requirements: Node.js **20.9 or newer** (the installed Next.js package declares `>=20.9.0`) and npm.

```powershell
npm install
npm run dev
```

Open <http://localhost:3000>.

Useful scripts:

```powershell
npm run dev      # Local development
npm run lint     # ESLint
npm run build    # Production build
npm run start    # Serve a completed production build
```

No application environment variables are currently read by the source code. Do not add credentials to the repository. Detailed instructions are in [Installation and Setup](./docs/INSTALLATION_AND_SETUP.md).

## Production and deployment

`npm run build` creates a Next.js production build; `npm run start` serves it. The repository does not establish a production hosting provider, configured domain, CI/CD deployment, or hosting-specific configuration. Do not interpret the Vercel ignore entry as proof that the site is deployed on Vercel. See [Deployment](./docs/DEPLOYMENT.md).

## Project structure

```text
.
├── README.md
├── design.md                    # Established creative and motion direction
├── docs/                        # Project documentation
├── public/
│   ├── icon.svg                 # Framework starter asset (not the app favicon)
│   └── images/jinnah/           # Local archival and contextual images
└── src/
    ├── app/                     # App Router routes, metadata and global CSS
    ├── components/              # Route, shared, navigation and interaction UI
    ├── content/                 # Typed editorial, historical and image records
    ├── lib/                     # Small shared utilities
    └── types/                   # Shared content and component types
```

## Historical credibility and credits

The site contains links to primary records, institutional resources, Wikimedia Commons file pages, and secondary works. Their level of verification is not uniform. Some current quote and photo records point to general reference pages rather than the underlying primary document. The documentation therefore records source status and known gaps instead of describing every in-app attribution as independently verified.

Begin with:

- [Historical content guide](./docs/HISTORICAL_CONTENT.md)
- [Sources and verification register](./docs/SOURCES.md)
- [Assets and attribution register](./docs/ASSETS_AND_ATTRIBUTION.md)
- [Documentation index](./docs/INDEX.md)

Historical photographs are locally bundled; attribution and license statements are recorded in the content modules and shown in parts of the interface. Those declarations must be checked against each original file page before republication. The Pakistan map intro cites Natural Earth 1:110m Admin-0 country data in its component.

## Acknowledgements

The project draws on the work of historians and biographers, official Pakistani and British records, institutional archival material, Wikimedia Commons contributors, and the Natural Earth mapping project. Individual item-level credits and verification notes are maintained in the documentation rather than inferred from a generic acknowledgement.

## More documentation

Read [docs/INDEX.md](./docs/INDEX.md) for the full guide to the project, implementation, design, interactions, history, sources, assets, setup, deployment, accessibility and performance.
