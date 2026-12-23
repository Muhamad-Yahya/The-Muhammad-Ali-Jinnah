# Website structure

## Shared shell

`src/app/layout.tsx` provides the global font variables, page metadata defaults, global CSS and `SmoothScrollProvider`. Each route includes the shared `Navbar` and `SiteFooter`. The navbar has desktop links, a mobile/tablet overlay menu and an Archive Explorer modal. The footer links to the same six destinations as the main navigation.

Main navigation routes: Home `/`, Biography `/biography`, Timeline `/timeline`, Pakistan Movement `/movement`, Speeches & Quotes `/speeches`, and People & Photos `/gallery`. The design brief mentions separate Sources and Vision pages, but neither route currently exists.

## `/` — Home

Composed in `src/app/page.tsx` from the Pakistan map intro, navigation, section announcement overlay and seven homepage sections:

1. Cinematic Jinnah portrait hero.
2. Biography prelude, “THE STORY OF A MAN. THE BIRTH OF A NATION.”
3. Featured historical moments.
4. Historical milestone statistics.
5. Featured quotations.
6. Archival gallery preview.
7. Legacy closing section.

The map intro is a one-time-per-document-load overlay; it appears again after a full reload and is not mounted on other routes. The homepage also has a top-centre, temporary title announcement for its sections and an existing left-side yellow progress feature. See [Animation details](./ANIMATIONS_AND_INTERACTIONS.md).

## `/biography` — Biography

`BiographyHero`, `BiographyExperience` and `BiographyClosing` present nine chronological chapters:

1. Early Life and Family Background.
2. Childhood and Education.
3. The Making of a Barrister.
4. Political Beginnings.
5. The Leadership Journey.
6. The Road to Pakistan.
7. Personal Life.
8. The First Governor-General.
9. Final Years and Lasting Legacy.

An active-chapter navigation rail/drawer supports in-page jumps and progress tracking. Chapters combine prose, facts, historical media and source-name lists; long descriptions use the shared expander. The page acknowledges a missing verified photograph for the 1916 Lucknow session rather than substituting a later image.

## `/timeline` — Interactive Historical Timeline

The route combines a timeline hero, six era bands and a closing section. The eras run from 1876–1896 through 1947–1948 and contain 23 typed milestone records. Visitors can filter by Personal Life, Political Journey or Pakistan Movement, jump to year anchors, follow the progress spine, open a historical dossier, move to adjacent milestones and follow related-event links.

## `/movement` — Pakistan Movement

The route is assembled from the following documentary/editorial sections:

1. Movement hero.
2. Constitutional background from 1857 through the early 1900s.
3. All-India Muslim League formation and development.
4. Lucknow Pact and Nehru Report.
5. Jinnah's Fourteen Points.
6. Allama Iqbal's Allahabad Address.
7. Lahore Resolution.
8. Cripps Mission, Gandhi–Jinnah talks, Simla Conference, elections and Cabinet Mission.
9. Partition and independence.
10. Historical personalities.
11. Historical documents with detail views.
12. Closing reflection.

The page retains its own documentary treatment and does not use a page-specific progress scroller. Expandable text appears only in the components that render the shared expander. Primary images and document interactions remain outside text-collapse containers.

## `/speeches` — Speeches & Quotations

The speeches route includes an interactive map of Karachi and Lahore, the two cities in the existing speech records located within present-day Pakistan. Selecting a city reveals its associated records, excerpts, transcript extracts, available images, audio status and source references. The Aligarh address remains in the archive and is not plotted on the Pakistan map.

The route contains a speeches hero, a featured treatment of the 11 August 1947 Constituent Assembly address, a searchable/year-filtered speeches archive, a searchable/category-filtered quotations archive, and a source directory. Transcript excerpts and the distinction between editorial context and quoted text are explicit parts of the UI. A transcript download is generated from local text; the site does not bundle audio recordings.

## `/gallery` — People & Photographs

The exhibition route contains a gallery hero, a people section, a photograph section, cross-links between people and events, a lightbox, and an archival provenance table. Search and filters operate over local typed records. The lightbox includes caption, date, location, identified figures, source URL, declared archive/photographer/license metadata, previous/next controls, Escape handling and touch swipes.

## Navigation and relationships

The archive explorer indexes records from multiple routes and sends a visitor to the relevant route/hash. Content links connect biography chapters with timeline entries, speeches with timeline and movement, and gallery people/photos with related events. Hash navigation is handled by the smooth-scroll provider and route-level effects.

There is no standalone page for a general source bibliography, no separate “His Vision” page, and no application route for a CMS or user accounts.
