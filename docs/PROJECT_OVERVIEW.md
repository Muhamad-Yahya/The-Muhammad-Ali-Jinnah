# Project overview

## Purpose

THE WORLD OF JINNAH is a digital heritage and educational website about Muhammad Ali Jinnah, the Pakistan Movement and the formation of Pakistan. It aims to make a complex political and constitutional history approachable through a combination of narrative text, archival imagery, dates, primary-source excerpts and interactive browsing.

The project uses 25 December 1876 as Jinnah's birth date. Accordingly, 25 December 2026 is the 150th anniversary of that date. The anniversary offers a timely educational frame for the project; the historical narrative still requires evidence at the level of individual claims.

## Objectives

- Present a navigable account of Jinnah's life from Karachi and legal training through political leadership and his final years.
- Place key political moments in chronological and constitutional context.
- Help visitors move between a person, event, speech, photograph and related topic.
- Distinguish quotations and archival images from editorial summaries.
- Encourage source checking and responsible use of historical evidence.

## Audience

The site is intended for general readers, students, educators, history enthusiasts, and developers or judges evaluating an educational digital experience. It should not be treated as a scholarly edition of primary documents: the source apparatus is uneven and the open verification issues in [Sources](./SOURCES.md) need resolution before formal academic use.

## Design philosophy

The implementation follows the project's [`design.md`](../design.md): cinematic heritage, editorial luxury and interactive storytelling, grounded in Pakistan's green-and-white identity with restrained gold accents. Serif display typography and archival imagery establish the historical tone; modern interface elements support search, navigation and detail views.

The design brief describes some concepts not present in the current app (for example standalone Vision and Sources routes, audio playback, Fuse.js search and 3D scenes). Those ideas are not documented as implemented features here.

## Core experience

The homepage serves as the cinematic entry point. Visitors can then choose a chronological biography, a timeline, a focused account of the Pakistan Movement, an archive of speeches and quotations, or a People & Photographs exhibition. A shared archive explorer searches indexed content and routes visitors to relevant chapters or records.

The six implemented routes provide different reading modes:

- Narrative biography organized into nine chapters.
- Event browsing across six timeline periods and category filters.
- Thematic documentary treatment of political developments and documents.
- Speech/transcript and quotation browsing.
- A photographic and personality exhibition with provenance metadata.

## How the experience presents Jinnah and the Movement

The biography establishes family, education, legal practice, political beginnings, leadership, personal life, governorship and final years. The timeline provides date-led navigation and event dossiers. The Movement page adds context around the League, constitutional proposals, the Lahore Resolution, negotiations, elections, Partition and independence. Speeches and photographs connect narrative claims to selected documentary material.

This structure supports exploration but is not a substitute for a complete documentary archive. Several source entries have no stable catalogue reference, and some quotation links lead to general reference pages; see [Historical verification issues](./SOURCES.md#historical-verification-issues).
