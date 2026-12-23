<div align="center">
  <img src="./src/app/icon.svg" width="68" height="68" alt="The World of Jinnah crescent-and-star mark" />
  <h1>THE WORLD OF JINNAH</h1>
  <p><strong>DISCOVER THE MAN. EXPLORE THE LEGACY.</strong></p>
  <p><em>A cinematic digital heritage experience about Muhammad Ali Jinnah and the making of Pakistan.</em></p>
  <p>
    <a href="#explore-the-experience">Explore the experience</a>
    &nbsp;·&nbsp;
    <a href="#run-locally">Run locally</a>
    &nbsp;·&nbsp;
    <a href="./docs/INDEX.md">Read the documentation</a>
  </p>
  <br />
  <img src="./public/images/jinnah/jinnah-hero-1945.png" width="260" alt="Archival portrait of Muhammad Ali Jinnah from the project's image collection" />
  <p><sub>One life, told through a country's defining moments.</sub></p>
</div>

---

## A story made to be explored

History is more than a sequence of dates. **THE WORLD OF JINNAH** brings the life and political legacy of Quaid-e-Azam Muhammad Ali Jinnah into an immersive, editorial experience—connecting biography, constitutional milestones, speeches, people and photographs.

Move through the story at your own pace: enter through a cinematic Pakistan map introduction, follow a chapter-based biography, trace events across an interactive timeline, or explore the documents and voices that shaped the Pakistan Movement.

<div align="center">
  <br />
  <strong>6 EXPERIENCES</strong>&nbsp;&nbsp;·&nbsp;&nbsp;
  <strong>9 BIOGRAPHY CHAPTERS</strong>&nbsp;&nbsp;·&nbsp;&nbsp;
  <strong>23 TIMELINE MOMENTS</strong>&nbsp;&nbsp;·&nbsp;&nbsp;
  <strong>14 CURATED QUOTATIONS</strong>&nbsp;&nbsp;·&nbsp;&nbsp;
  <strong>26 PHOTO RECORDS</strong>
  <br /><br />
</div>

## Explore the experience

| Route | Experience |
|---|---|
| `/` | **The opening.** A first-visit map reveal leads into the cinematic homepage and its story, milestones, quotations and archival imagery. |
| `/biography` | **The life.** Nine chapters follow Jinnah's journey, with chapter navigation and expandable reading. |
| `/timeline` | **The chronology.** Browse 23 milestones across six periods, jump to a year and open event details. |
| `/movement` | **The political story.** Explore constitutional developments, personalities, negotiations, the Lahore Resolution, Partition and independence. |
| `/speeches` | **The words.** Explore speech records by city on an interactive Pakistan map, then search and filter transcripts and quotations. |
| `/gallery` | **The people and photographs.** Browse people and archival images, with filters, provenance details and an interactive lightbox. |

## An experience with a point of view

The visual language pairs Pakistan green and deep emerald with heritage gold and ivory. Editorial serif typography, archival photography and carefully paced motion give the history room to breathe; responsive layouts and keyboard-aware interactions keep the experience accessible across devices.

Motion is part of the storytelling—not decoration for its own sake. GSAP and ScrollTrigger shape scroll-led moments, Motion supports interface transitions, and Lenis provides smooth scrolling. The map introduction is an inline SVG experience, not a heavy 3D scene.

## Built with

| Layer | Tools |
|---|---|
| Application | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Motion and scrolling | GSAP, ScrollTrigger, `@gsap/react`, Motion for React, Lenis |
| Interface | Lucide React, `next/image`, `next/font` |
| Content | Typed local TypeScript records and locally bundled imagery |

## Run locally

**Requirements:** Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the completed production build |

No application environment variables are currently read by the source code. For detailed setup and troubleshooting, see [Installation and Setup](./docs/INSTALLATION_AND_SETUP.md).

## Project map

```text
.
├── design.md                 # Creative direction and motion principles
├── docs/                     # Project, implementation and research guides
├── public/images/jinnah/      # Locally bundled historical and contextual photos
└── src/
    ├── app/                   # Routes, metadata, global styles and app icon
    ├── components/            # Shared UI and page experiences
    ├── content/               # Typed historical and editorial records
    ├── lib/                   # Shared utilities
    └── types/                 # Shared TypeScript definitions
```

## History deserves careful sourcing

This is an educational digital experience, not a critical edition of historical documents. The source record varies by claim: some featured material is supported by direct institutional sources, while other citations lead to general reference pages or need page-level archival evidence.

The project documentation makes those distinctions explicit. Image captions and license fields reflect project metadata and **are not blanket rights clearance**; check original file pages before reuse or republication.

- [Historical content guide](./docs/HISTORICAL_CONTENT.md)
- [Sources and verification register](./docs/SOURCES.md)
- [Assets and attribution register](./docs/ASSETS_AND_ATTRIBUTION.md)

## Keep exploring

The complete guide to the project—including its architecture, routes, design system, interactions, accessibility and deployment notes—is in the [documentation index](./docs/INDEX.md). The repository does not identify a production host or deployment domain; see [Deployment](./docs/DEPLOYMENT.md) for what is known.

<div align="center">
  <br />
  <strong>THE WORLD OF JINNAH</strong><br />
  <sub>A LEGACY THAT SHAPED A NATION.</sub>
</div>
