# Animations and interactions

## Runtime responsibilities

- **GSAP / ScrollTrigger:** coordinated hero sequences, section reveals, scroll progress and event/chapter activation.
- **`@gsap/react`:** React lifecycle integration through scoped `useGSAP()` hooks.
- **Motion (`motion/react`):** dialogs, overlays, menus, crossfades and smaller component transitions.
- **Lenis:** smooth wheel scrolling; its RAF is driven by the GSAP ticker and its scroll events update ScrollTrigger.

`SmoothScrollProvider` skips creating Lenis when `prefers-reduced-motion: reduce` is active. Scroll locking stops and restarts Lenis. The provider also displays a Motion-based transition overlay keyed by route pathname.

## Homepage

- **Pakistan map intro:** `PakistanMapIntro.tsx` animates an inline Pakistan SVG outline, fill, crescent/star and brand text over a full-screen background. It locks scrolling and makes `#home-content` inert while active. A module-level guard prevents replay during client-side route navigation; a full reload starts a fresh page load and replays it. Reduced-motion mode uses a short, static treatment.
- **Hero:** `HeroSection.tsx` coordinates crescent, portrait, headline lines, support copy, CTA, navigation and metadata in a GSAP timeline. It adds restrained scroll-linked movement to selected visual elements.
- **Section announcements:** `HomeSectionIndicator.tsx` uses ScrollTrigger at the 46% viewport boundary and announces one of seven existing section titles at the upper centre. The label enters, holds for one second, then exits; entering another section cancels the prior timeline.
- **Featured moments and milestone figures:** GSAP animates the progress treatment, chapter reveals and number count-ups.
- **Quotes and gallery preview:** ScrollTrigger reveals content; Motion supports quote selection/copy/share feedback and the gallery preview viewer.
- **Legacy section:** a ScrollTrigger reveal and an action that returns to the opening.

## Biography

`BiographyHero` has a coordinated GSAP hero sequence and subtle portrait movement. `BiographyExperience` uses ScrollTrigger to track active chapters and navigation progress. `BiographyChapter` reveals editorial headings/media and chapter content. `ExpandableSectionContent` animates max-height and refreshes ScrollTrigger after height changes. The closing section has its own reveal.

## Timeline

`TimelineHero` uses a GSAP opening. `HistoricalTimeline` drives each period's vertical spine fill with scrubbed ScrollTriggers, reveals period headings and image frames, and tracks the active milestone. Motion crossfades filtered period groups. Selecting a milestone opens a Motion dossier panel with Escape, previous/next and related-event controls.

## Pakistan Movement

Movement hero and sections use scoped GSAP reveals; selected images use clipped reveals. The Lahore Resolution has its own title/document treatment and a control that switches between the verbatim resolution and an explanatory reading. Other interactive pieces include Fourteen Points selection, negotiation stages, people details and archival-document dialogs. The shared expander is used in eligible text sections. The page-specific scroller was removed; global scrolling remains.

## Speeches and quotations

`SpeechesCityMap.tsx` reuses the Natural Earth Pakistan silhouette, positions markers from geographic coordinates, and builds city collections from existing speech location records. Karachi and Lahore markers are keyboard-operable buttons; a compact city list is available below the map on narrower screens. GSAP reveals the map and markers, while Motion transitions the selected city's records.

The speech hero and featured 11 August address use GSAP reveals. The speech archive has local search and year selection; quotations have search/category filters and copy/share actions. Transcript and detail panels use Motion. The sources directory uses a ScrollTrigger reveal. There is no bundled audio player or audio file.

## Gallery

Gallery hero and provenance content use GSAP reveals. People and photos can be searched/filtered and cross-linked. The Motion lightbox opens over the page, focuses its close control, responds to Escape and arrow keys, supports previous/next controls and touch-swipe navigation, and displays provenance fields.

## Navigation and expansion

The navbar's mobile menu and archive explorer are Motion dialogs/overlays. Archive Explorer supports local text/category filtering and jumps to route/hash targets. Biography and selected Movement sections use one section-level Read More/Read Less control where their content meets the component's measured expansion condition.

## Cleanup and reduced motion

GSAP hooks are scoped through `useGSAP`; route-level components use React effects to remove listeners/timers. The global stylesheet minimizes CSS animation and transition duration when reduced motion is requested. Motion is configured with `reducedMotion="user"`; Lenis is omitted; intro and some GSAP sections provide explicit alternatives.

Reduced-motion support is not uniformly gated in every GSAP component and has not been certified across all routes. The global CSS rule does not itself stop imperative GSAP tweens. Treat this as partial support, not a complete motion audit.
