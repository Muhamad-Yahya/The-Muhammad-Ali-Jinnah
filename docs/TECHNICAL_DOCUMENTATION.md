# Technical documentation

## Runtime and architecture

- **Next.js 16.5.3** uses the App Router under `src/app`.
- **React 19.3.1** renders the route and component tree.
- **TypeScript 5** types route metadata, content records and component props.
- `src/app/layout.tsx` provides global fonts, metadata, global styles and the `SmoothScrollProvider`.
- Route pages compose their page-specific sections and export route metadata.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, and configures Tailwind's Turbopack CSS loader.

Current route files are `src/app/page.tsx`, `biography/page.tsx`, `timeline/page.tsx`, `movement/page.tsx`, `speeches/page.tsx` and `gallery/page.tsx`. There are no route handlers, API routes or server-side database integrations in the audited tree.

## Styling and assets

Tailwind CSS 4 is imported in `src/app/globals.css`; `@theme inline` exposes the CSS custom properties as Tailwind color and font tokens. Styling is primarily utility-class based, with a small number of global rules and the archival grain texture.

`next/font/google` loads Cormorant Garamond, Manrope and DM Serif Display. Local images live in `public/images/jinnah/` and are rendered with `next/image`, explicit intrinsic dimensions and responsive `sizes` values. Image descriptions, source URLs and declared licenses are stored with image records; their verification limits are documented in [Assets and attribution](./ASSETS_AND_ATTRIBUTION.md).

## Motion and scrolling

- **GSAP 3.15.1**, **ScrollTrigger** and **@gsap/react** coordinate hero timelines, section reveals, progress indicators, chapter/event activation and parallax-like movement. React integrations generally use `useGSAP()` with a scoped ref.
- **Motion 15** is imported from `motion/react` for dialogs, menus, route overlays, filters and component transitions.
- **Lenis 1.3.31** is created in `SmoothScrollProvider`. Its animation frame is driven by the GSAP ticker; Lenis scroll events call `ScrollTrigger.update()`. The provider exposes `scrollTo`, a reduced-motion flag and scroll-lock control.
- The app does not import Three.js, React Three Fiber or Drei. There are no installed 3D packages in `package.json`.

Further detail and component responsibilities are in [Animations and interactions](./ANIMATIONS_AND_INTERACTIONS.md).

## Content organization

Historical data is colocated in typed modules under `src/content/`:

| Module | Main records |
|---|---|
| `jinnah-homepage.ts` | Brand/navigation data, homepage moments, statistics, quotes and featured image records |
| `jinnah-biography.ts` | Biography hero, nine chapters, facts, source names and media |
| `jinnah-timeline.ts` | Six timeline periods, 23 milestones and year anchors |
| `jinnah-movement.ts` | Movement sections, Fourteen Points, negotiations, documents and personalities |
| `jinnah-speeches.ts` | Speech entries, 14 curated quotations and the speeches-page source directory |
| `photographs.ts` | 26 exhibition photograph records |
| `personalities.ts` | People records and links to associated photos/events |
| `historical-events.ts` | Additional historical-event data |

Shared types are in `src/types/heritage.ts`; `src/lib/utils.ts` contains shared UI class utilities. There is no CMS or external content service.

## Navigation, search and filtering

The speeches route also derives Karachi and Lahore selections from the existing speech locations and places them on a Natural Earth-based Pakistan SVG; selecting a city reveals its existing speech records and references.

`Navbar` and `SiteFooter` use the shared `NAV_ITEMS`. Route links are Next.js links; homepage section links use the smooth-scroll provider. The archive explorer in `components/navigation/ArchiveExplorer.tsx` builds a local in-memory index from biography, timeline, movement, speech, quotation, personality and photo data. It offers text matching and category filters; it is not powered by Fuse.js or a remote search API.

The timeline filters by Personal Life, Political Journey and Pakistan Movement and updates its year anchors to match. Speeches and quotations each provide local search/filter controls. The gallery supports text search, personality-role filters, photograph category filters and person/photo cross-navigation.

## Responsive behavior

Components use mobile-first Tailwind utility variants (`sm`, `md`, `lg`, `xl`, and other default variants where present); there is no project-specific breakpoint configuration. The timeline and gallery adapt their presentation and controls to narrower screens. No independent browser/device test matrix is checked into the repository.

## Dependencies actually present

Runtime dependencies in `package.json` include `next`, `react`, `react-dom`, `typescript` (tooling), `tailwindcss`, `@tailwindcss/turbopack`, `gsap`, `@gsap/react`, `motion`, `lenis`, `lucide-react`, `clsx` and `tailwind-merge`. Three.js, R3F, Drei and Fuse.js are not installed or imported.

## Performance and limitations

Local visual assets avoid runtime image-host dependency; `next/image` is used for responsive rendering. Scroll animations primarily animate opacity and transforms and use scoped GSAP contexts. There is no measured Lighthouse report, bundle budget, automated visual test, unit-test script, or end-to-end test suite in the repository.

The local image records include unverified license claims and inconsistent photographer metadata. The app footer's assertion that all imagery and quotations are strictly verified is stronger than the current evidence register supports; see [Sources](./SOURCES.md).
