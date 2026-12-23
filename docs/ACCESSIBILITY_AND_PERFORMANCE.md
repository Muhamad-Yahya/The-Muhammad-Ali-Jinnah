# Accessibility and performance

## Accessibility features present

- All six route pages include a skip link to their main content.
- The root document declares English, and pages use semantic `main`, `section`, headings, navigation and footer elements.
- Images rendered by Next Image have `alt` text in their data records.
- Global CSS supplies a visible heritage-gold `:focus-visible` outline.
- Navigation menus and dialogs use accessible names, `aria-expanded`/`aria-modal` where applicable, and Escape handling in several overlays.
- The timeline dossier and gallery lightbox move focus to their close button and support keyboard dismissal; the lightbox also supports arrow-key and touch navigation.
- Speeches map markers are keyboard-operable buttons with selected-state semantics; a separate city-selection list is exposed on narrower screens.
- Expandable sections use buttons with `aria-expanded` and `aria-controls`.
- Some page text distinguishes transcript excerpts from historical context; source URLs open in a new tab with `rel="noopener noreferrer"`.

These are implementation observations, not a complete conformance claim. Focus trapping/restoration, all dialog edge cases, reading order, every image description and every contrast pairing have not been independently audited.

## Reduced motion

The global stylesheet minimizes CSS animation and transition duration under `prefers-reduced-motion: reduce`. `SmoothScrollProvider` detects the preference, omits Lenis and configures Motion with user preference. The Pakistan map intro has a shortened static path.

Some GSAP components use `gsap.matchMedia()` for no-preference motion; others do not appear to gate every imperative tween. CSS media rules do not automatically stop GSAP animations. Reduced-motion support is therefore partial and should be tested across each route before claiming complete coverage.

## Responsive behavior

The design uses mobile-first Tailwind responsive variants. The navigation switches to an overlay menu on smaller screens; timeline, gallery, photo viewer and content layouts reflow using responsive classes. Touch gestures are implemented for the gallery lightbox. No automated viewport suite or documented device matrix is present.

## Performance measures visible in source

- Local images use Next Image, intrinsic dimensions and `sizes` in multiple components.
- Content is stored locally in static TypeScript modules; there is no runtime API or database dependency.
- Animation code generally uses opacity/transforms and scoped GSAP hooks.
- The intro is a small inline SVG animation rather than a Three.js scene.
- Lenis is not initialized in reduced-motion mode.

No Lighthouse/Core Web Vitals report, production bundle budget, image-size audit, automated performance test or verified LCP/CLS/INP measurement is checked in. Do not quote targets from `design.md` as achieved measurements.

## SEO and metadata

The root layout defines a title, description and keywords; each route exports a title and description. The repository does not contain a custom sitemap, robots policy, Open Graph image configuration or structured data implementation in the audited app tree. Verify these against the actual deployment domain before launch.

## Recommended final QA

Test keyboard-only use, focus order, screen-reader labels, color contrast, text zoom, lightbox and menu closing, touch interactions, reduced motion, direct hash navigation, all external links, and the production build at desktop/tablet/mobile widths. Repeat accessibility/performance checks after any major motion or image change.
