# Design system

This document describes implemented tokens and recurring patterns, informed by [`design.md`](../design.md). The design brief is broader than the actual route set; only checked implementation details are described as current behavior.

## Brand

- **Name:** THE WORLD OF JINNAH
- **Tagline:** DISCOVER THE MAN. EXPLORE THE LEGACY.
- **Character:** cinematic heritage, editorial storytelling, archival imagery and restrained interface elements.
- **Mark:** the navbar and `src/app/icon.svg` use a crescent-and-star motif.

## Color tokens

The CSS custom properties are defined in `src/app/globals.css`.

| Token | Hex | Typical role |
|---|---|---|
| Pakistan Green | `#01411C` | Brand surfaces and accents |
| Midnight Emerald | `#071B12` | Main dark background |
| Deep Forest | `#0B2B1A` | Secondary dark surface |
| Flag White | `#FFFFFF` | High-contrast text |
| Heritage Ivory | `#F5F1E8` | Editorial light sections |
| Heritage Gold | `#D4AF37` | Focus and emphasis |
| Muted Gold | `#B99A55` | Secondary accent |
| Slate Ink | `#18221C` | Text on light surfaces |
| Muted Grey | `#8B918B` | Secondary text |
| Border Light | `#DDD9CF` | Light separators |
| Border Dark | `#294334` | Dark separators |

## Typography

The root layout loads fonts with `next/font/google`:

- **Cormorant Garamond:** display headings, editorial quotes and large dates.
- **Manrope:** body text, navigation and interface controls.
- **DM Serif Display:** selectively available as an accent font.

Tailwind theme variables expose them as `font-display`, `font-sans` and `font-accent`. Headings commonly use fluid `clamp()` sizes, tight leading and carefully limited uppercase. Exact scales vary by component; the values in `design.md` are direction, not enforced global tokens.

## Layout and surfaces

The implementation uses a centered maximum content width near 1440px, responsive horizontal padding, asymmetric split layouts and distinct light/dark editorial chapters. Dark surfaces use midnight/forest greens; light sections use warm ivory and slate ink. A low-opacity archival grain texture is implemented in global CSS. Hairline borders are color-token based; decorative rules are used selectively.

## Controls

Buttons and links use compact typography, visible hover feedback and restrained borders. Keyboard focus uses a 2px heritage-gold outline with an offset. The navigation is fixed, with a darkened backdrop after scroll; at narrower widths it switches to a menu overlay.

## Image treatment

Local historical/contextual assets are rendered with Next Image. Many are displayed in grayscale with controlled contrast and object-fit cropping. Captions and links to source files appear in relevant sections and the gallery lightbox. Image-specific attribution is data-driven; see [Assets and attribution](./ASSETS_AND_ATTRIBUTION.md) before reuse.

## Responsive implementation

Layouts are mobile-first and use Tailwind's default responsive variants such as `sm`, `md`, `lg` and `xl`; no custom breakpoint table is configured. Timeline, navigation and gallery interaction patterns adapt for small screens. The exact pixel ranges in the original design brief are guidelines, not custom breakpoints verified in code.

## Accessibility notes

Skip links, semantic sections/headings, meaningful image `alt` text, focus-visible styling and reduced-motion rules are present. Dialogs and controls include accessible names and keyboard handling in several interactions. No formal color-contrast or screen-reader audit is checked into the project; see [Accessibility and performance](./ACCESSIBILITY_AND_PERFORMANCE.md).
