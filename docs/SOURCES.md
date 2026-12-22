# Sources and verification register

This register connects records in the current website to sources actually named or linked in its data. It is intentionally candid: some references are useful and directly checked; many are merely labels in a content object or point to a general-purpose page. **A citation string in the UI is not proof that the source has been independently checked against the claim.**

## Verification key and audit scope

- **Verified:** opened a direct authoritative/primary source that supports the narrow claim noted.
- **Partially verified:** resource is relevant, but does not establish every detail, or metadata is incomplete.
- **Needs verification:** the source is not directly linked, is only a tertiary/generic page, was not accessible in this audit, or the claim requires a specific passage/catalogue record.

Links listed with a website section below are project-provided unless otherwise noted. The code's records and displayed excerpts were inspected. On **22 December 2026**, selected direct URLs were fetched. This was not a line-by-line archival audit of every claim, quotation, or Commons file. A transport-level fetch failure is not evidence that a URL is permanently broken.

## Primary and institutional sources

| ID | Record / institution | Direct URL | What it can support | Status |
|---|---|---|---|---|
| S01 | National Assembly of Pakistan, “Address of the Founder of Pakistan Quaid-e-Azam Muhammad Ali Jinnah on 11th August, 1947 to 1st Constituent Assembly” | <https://na.gov.pk/en/content.php?id=74> | Text and context of the 11 August address; supports the quoted passages on law/order, corruption, religious freedom and citizenship. Page fetched and relevant. | **Verified** for the 11 August address only |
| S02 | Indian Independence Act 1947, 10 & 11 Geo. 6 c. 30, section 1 | <https://www.legislation.gov.uk/ukpga/Geo6/10-11/30/section/1> | Legal text establishing the two Dominions and statutory “appointed day” of 15 August 1947. Page fetched. | **Verified** |
| S03 | The National Archives (UK), “Indian independence, part one” (teaching resource; sources cover 1940–46) | <https://www.nationalarchives.gov.uk/education/teaching-resources/indian-independence-part-one/> | Primary-document starting point for the Cripps period, wartime politics, Jinnah and the lead-up to Partition. It is a curated teaching collection, not an exhaustive account. Page fetched. | **Partially verified** |
| S04 | The National Archives (UK), “Indian independence, part two” (teaching resource; events of 1947) | <https://www.nationalarchives.gov.uk/education/teaching-resources/indian-independence-part-two/> | Primary British government records relating to partition decisions, independence and displacement, including catalogue references and a period map. Page fetched. | **Partially verified** |
| S05 | Natural Earth, “Admin 0 – Countries,” 1:110m cultural vectors | <https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/> | Dataset family cited by the intro component for the inline Pakistan boundary. The page documents scale and de-facto boundary policy. | **Verified** for dataset identity; map extraction/version details are not recorded in code |
| S06 | Wikimedia Commons, “File:Jinnah and Gandhi.jpg” | <https://commons.wikimedia.org/wiki/File:Jinnah_and_Gandhi.jpg> | Commons page describes the 1944 image, identifies Kulwant Roy, and gives its cited 1945 publication provenance. It was opened during this audit. Its licensing statement still needs jurisdiction-specific review. | **Partially verified** for image metadata |
| S07 | State Bank of Pakistan, “Inaugural Address at the State Bank of Pakistan” (as listed in app data) | <https://www.sbp.org.pk/about/speech/quaid.htm> | Intended primary source for the 1 July 1948 speech. A fetch attempt failed at the transport layer during this audit; current availability and exact wording remain to be checked. | **Needs verification** |

## S08 Primary records named in content but not directly linked

These source titles occur in `src/content/` as chapter/event provenance, but the site does not provide a stable catalogue URL, archival reference number, edition details or page number for the cited claim. Treat them as research leads, not verified citations:

- *Constituent Assembly of Pakistan Debates*, Vol. I, No. 2 (the 11 August page S01 is direct; other sessions need individual sources).
- 27th Annual Session of the All-India Muslim League, Lahore, 22–24 March 1940.
- All-India Muslim League Lucknow Session proceedings, December 1916.
- All-Parties Conference / Nehru Committee report (1928) and Calcutta Convention proceedings (December 1928).
- All-India Muslim League Council record for the Fourteen Points, Delhi, 28 March 1929.
- Iqbal's Allahabad presidential address and *Letters of Iqbal to Jinnah*.
- Government of India official election returns for 1945–46.
- Cabinet Mission statement, 16 May 1946, and related Transfer of Power documents.
- Jinnah–Gandhi correspondence, September 1944.
- Imperial Legislative Council proceedings, Bombay High Court roll, Lincoln's Inn admission/call registers, and school admission registers.
- Speeches as Governor-General (1947–48), All-Pakistan Educational Conference proceedings (1947), and State Bank opening address (1948).
- National Archives of Pakistan biographical records, Quaid-e-Azam Birthplace Museum records, and official biographical records referenced in content.

## S09 Secondary works named by the project

The titles below are present in the website's `sources`/`sourceTitle` fields. Except where an independent direct link is provided elsewhere in this register, the site does not link the individual edition or identify page numbers. Bibliographic completeness and claim-to-page mapping remain to be done before formal academic citation.

| Work as recorded in project data | Attributed author / publisher metadata in code | Status and use |
|---|---|---|
| *Jinnah of Pakistan* | Stanley Wolpert; Oxford University Press; 1984 | **Partially verified** as project metadata; used across biography/timeline. No page references in content. |
| *Jinnah: Creator of Pakistan* | Hector Bolitho; John Murray; 1954 | **Partially verified** as project metadata; cited for early life/education. No page references. |
| *The Sole Spokesman: Jinnah, the Muslim League and the Demand for Pakistan* | Ayesha Jalal; Cambridge University Press; 1985 | **Partially verified** as project metadata; cited for League and political developments. No page references. |
| *The Transfer of Power 1942–47* (Vols. I, V and VII are named) | Nicholas Mansergh; HMSO, London (as recorded for some entries) | **Partially verified** as project metadata; exact volume title, editor/series data, page and document references are absent. |
| *My Brother* | Fatima Jinnah; Quaid-e-Azam Academy; 1987 | **Partially verified** as project metadata; used for personal life and final years. Specific edition/pages absent. |
| *Mr. & Mrs. Jinnah: The Marriage that Shook India* | Sheela Reddy; Penguin India; 2017 | **Partially verified** as project metadata; cited in personal-life chapter. No page references. |
| *The Great Partition* | Yasmin Khan | Named in Movement source summary; publisher, edition and pages are not present in the code. **Needs verification** before bibliographic use. |
| *Pathway to Pakistan* | Chaudhry Khaliquzzaman | Named in personality data; edition and pages absent. **Needs verification**. |
| *Speeches and Writings of Mr. Jinnah* (Vols. I–II) | Edited by Jamil-ud-Din Ahmad; Sh. Muhammad Ashraf, as recorded | **Needs verification** at item/page level; the site's source link for some excerpts is Wikiquote or Wikipedia rather than this edition. |

## S10 General reference pages currently linked by the app

These URLs appear in current content records. They may be useful for discovery, but are not primary-source citations and do not replace the editions or archives named in the corresponding source fields.

| Page(s) | URL(s) | Audit note |
|---|---|---|
| Muhammad Ali Jinnah quotations | <https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah> | Tertiary quotation index. Does not prove the named official compilation or exact transcript for a quote. |
| Faith, Unity, Discipline | <https://en.wikipedia.org/wiki/Faith,_Unity,_Discipline> | General encyclopedia article, not the speech transcript named in the app. |
| Lahore Resolution | <https://en.wikipedia.org/wiki/Lahore_Resolution> | General article, not the original session record/address edition. |
| Lucknow Pact, Nehru Report, Fourteen Points, Allahabad Address, Cabinet Mission | <https://en.wikipedia.org/wiki/Lucknow_Pact>, <https://en.wikipedia.org/wiki/Nehru_Report>, <https://en.wikipedia.org/wiki/Fourteen_Points_of_Jinnah>, <https://en.wikipedia.org/wiki/Allahabad_Address>, <https://en.wikipedia.org/wiki/1946_Cabinet_Mission_to_India> | Discovery links in Movement document records; replace with primary texts and archival references. |
| Biographies of Jinnah and associated figures | Wikipedia links in `personalities.ts` | Not the scholarly works named in the source-title fields. |

## Website section-to-source mapping

| Website area | Claims/material | Supporting source named by page | Status / limitation |
|---|---|---|---|
| Homepage, `VERIFIED_QUOTES`: 11 August 1947 | Equal citizenship/religious freedom excerpt | National Assembly page S01 | **Verified** for the displayed 11 August wording. |
| Homepage: 30 October 1947 quote | “There is no power on earth that can undo Pakistan…” | Wikiquote URL; source field names a Government of Pakistan compilation | **Needs verification**: linked page is not the named compilation. |
| Homepage: 21 February 1948 quote | Malir regimental address excerpt | Wikiquote URL | **Needs verification**: obtain the original/official speech compilation and page. |
| Homepage: 28 December 1947 quote | Unity/Faith/Discipline public address | Wikipedia URL | **Needs verification**: establish exact address, date, transcript and text from a primary source. |
| Biography, chapters 1–3 | Birth, family, schools, Lincoln's Inn and Bombay Bar | Wolpert, Fatima Jinnah, Bolitho, institutional records named in chapter objects | **Partially verified/Needs verification**: source names exist, but chapter-level page/call references are absent. |
| Biography, chapters 4–6 | Congress, League, Lucknow, Nehru Report, Fourteen Points, Iqbal, Lahore Resolution, negotiations | Jalal, Wolpert, Mansergh, session records named in content | **Partially verified/Needs verification**: no stable links/pages for most claims; the movement-document links often point to Wikipedia. |
| Biography, chapters 7–9 | Family, governorship, 11 August address, illness and death | Fatima Jinnah, Sheela Reddy, Ilahi Bakhsh and official-record labels | **Partially verified** for 11 August via S01; other detailed claims lack page-level evidence. |
| Timeline | 23 milestone summaries, dates, exact figures and excerpts | Several book/record names in milestone `sources`; source URLs mostly for images | **Needs verification** claim by claim, especially election totals, age/date details and exact quotations. |
| Movement: constitutional records | Lucknow Pact, Nehru Report, Fourteen Points, Allahabad Address, Lahore Resolution, Cabinet Mission | Data labels plus links to Wikipedia for several document rows; Indian Independence Act links to S02 | **Verified** only for Act text S02; most other records need primary source scans or catalogues. |
| Movement: Cripps and Partition | 1940–47 developments | The National Archives S03–S04 and Act S02 are independent context sources | **Partially verified**: use S03–S04 for documents and context; they do not validate every website statement. |
| Speeches: 11 August 1947 | Featured address, transcript excerpts and 11 August quotation cards | National Assembly page S01 | **Verified** for text displayed on that page; cross-check punctuation/omissions against a specified transcript edition. |
| Speeches: 22 March 1940 | Presidential address excerpt | Link to Wikipedia's Lahore Resolution article; source field names League proceedings | **Needs verification**: cite the original/published address and exact page. |
| Speeches: Aligarh, 10 March 1944 | Women's participation excerpt | Jamil-ud-Din Ahmad volume named; actual link is Wikiquote | **Needs verification**. |
| Speeches: 14 August 1947 | Reply to Mountbatten | National Assembly homepage URL and an archive label | **Needs verification**: the S01 page is specifically the 11 August address; supply the 14 August proceedings separately. |
| Speeches: 15 August 1947 broadcast | Inaugural broadcast excerpt | Wikiquote URL; source field names a government compilation | **Needs verification**. |
| Speeches: 30 October 1947, 27 November 1947, February 1948, 21 February 1948 | Rally, education message, US broadcast and regiment address | Primarily Wikiquote links; the source fields name government compilations or conference proceedings | **Needs verification** for exact dates, locations and wording. |
| Speeches: 1 July 1948 | State Bank speech excerpt | State Bank URL S07 | **Needs verification**: link fetch failed during audit; verify content and the quote against a stable official record. |
| Gallery / image credits | Local photos, dates, photographers, archives, license names | Wikimedia Commons pages recorded per image | **Needs verification** individually, except descriptive metadata for Gandhi–Jinnah photo S06, which is partially verified. |

## Speeches and quotations displayed

Speaker is Muhammad Ali Jinnah unless another speaker is specified. “Source shown by site” is not an endorsement; the status column evaluates whether the evidence currently linked by the site supports the attribution.

### Speech archive entries

| Title | Date and location in site | Source shown by site | Status |
|---|---|---|---|
| Presidential Address to the First Constituent Assembly of Pakistan | 11 Aug 1947, Karachi | National Assembly of Pakistan, Vol. I, No. 2; S01 | **Verified** |
| Presidential Address at the 27th Annual Session of the All-India Muslim League | 22 Mar 1940, Lahore | League/National Archives label; actual link is Wikipedia | **Needs verification** |
| Address to the Muslim University Union, Aligarh | 10 Mar 1944, Aligarh | Jamil-ud-Din Ahmad volume named; actual link is Wikiquote | **Needs verification** |
| Address to the Constituent Assembly on Transfer of Power | 14 Aug 1947, Karachi | National Assembly homepage / Imperial War Museum label | **Needs verification** |
| Inaugural Radio Broadcast to the Nation | 15 Aug 1947, Karachi | Government compilation named; actual link is Wikiquote | **Needs verification** |
| Public Address at University Stadium, Lahore | 30 Oct 1947, Lahore | Government compilation named; actual link is Wikiquote | **Needs verification** |
| Message to the All-Pakistan Educational Conference | 27 Nov 1947, Karachi | Conference proceedings named; actual link is Wikiquote | **Needs verification** |
| Broadcast Talk to the People of the United States | Feb 1948, Karachi (site) | Government compilation named; actual link is Wikiquote | **Needs verification** |
| Address to the 5th Heavy Ack Ack & 6th Light Ack Ack Regiments | 21 Feb 1948, Malir, Karachi | Government compilation named; actual link is Wikiquote | **Needs verification** |
| Address at the Opening Ceremony of the State Bank of Pakistan | 1 Jul 1948, Karachi | State Bank URL S07 | **Needs verification** |

### Curated quotation archive

The speeches page contains 14 curated quote records. The 11 August entries are supported by S01. Other entries remain unverified from the links currently supplied, even where their records describe them as “verified.”

| Exact text in site | Stated occasion/date | Source linked by site | Status |
|---|---|---|---|
| “You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.” | Constituent Assembly address, 11 Aug 1947, Karachi | S01, National Assembly | **Verified** |
| “If we are to make any real, speedy and substantial progress, we must bring our educational policy and programme on the lines suited to the genius of our people, consonant with our history and culture, and having regard to the modern conditions and vast development that have taken place all over the world.” | Educational Conference message, 27 Nov 1947, Karachi | Wikiquote; conference proceedings named | **Needs verification** |
| “But I have no doubt that with Unity, Faith and Discipline we will compare with any nation of the world. We must have faith, unity and discipline.” | Public address, 28 Dec 1947, Karachi | Wikipedia | **Needs verification** |
| “Brotherhood, equality and fraternity of man—these are all the basic fundamental principles of our religion in daily life. Islam and its idealism have taught us democracy. It has taught equality of man, justice and fairplay to everybody.” | Broadcast to the United States, Feb 1948 | Wikiquote | **Needs verification** |
| “With faith, discipline and selfless devotion to duty, there is nothing worthwhile that you cannot achieve.” | Regimental address, 21 Feb 1948, Malir | Wikiquote | **Needs verification** |
| “There is no power on earth that can undo Pakistan. It has come to stay.” | University Stadium rally, 30 Oct 1947, Lahore | Wikiquote | **Needs verification** |
| “The first duty of a government is to maintain law and order, so that the life, property and religious beliefs of its subjects are fully protected by the State.” | Constituent Assembly address, 11 Aug 1947, Karachi | S01, National Assembly | **Verified** |
| “No nation can rise to the height of glory unless your women are side by side with you. We are victims of evil customs. It is a crime against humanity that our women are shut up within the four walls of the houses as prisoners.” | Muslim University Union address, 10 Mar 1944, Aligarh | Wikiquote; Jamil-ud-Din Ahmad volume named | **Needs verification** |
| “In short, we have to build up the character of our future generations which means highest sense of honour, integrity, selfless service to the nation, and sense of responsibility.” | Educational Conference message, 27 Nov 1947, Karachi | Wikiquote; conference proceedings named | **Needs verification** |
| “One of the biggest curses from which India is suffering — I do not say that other countries are free from it, but, I think, our condition is much worse — is bribery and corruption. That really is a poison. We must put that down with an iron hand.” | Constituent Assembly address, 11 Aug 1947, Karachi | S01, National Assembly | **Verified** |
| “The Musalmans are a nation by any definition of a nation, and they must have their homelands, their territory and their State.” | Lahore session address, 22 Mar 1940 | Wikipedia; League proceedings named | **Needs verification** |
| “The tolerance and goodwill that great Emperor Akbar showed to all the non-Muslims is not of recent origin. It dates back thirteen centuries ago when our Prophet not only by words but by deeds treated the Jews and Christians, after he had conquered them, with the utmost tolerance and regard and respect for their faith and beliefs.” | Reply to Mountbatten, 14 Aug 1947, Karachi | National Assembly homepage | **Needs verification**: S01 is the 11 August transcript, not this proceeding |
| “In our solidarity, unity and discipline lie the strength, power and sanction behind us.” | Pakistan Day message, 23 Mar 1945, New Delhi | Wikipedia | **Needs verification** |
| “Now, I think we should keep that in front of us as our ideal and you will find that in course of time Hindus would cease to be Hindus and Muslims would cease to be Muslims, not in the religious sense, because that is the personal faith of each individual, but in the political sense as citizens of the State.” | Constituent Assembly address, 11 Aug 1947, Karachi | S01, National Assembly | **Verified** |

The Movement page additionally attributes “Towards the Hindus our attitude should be of goodwill and brotherly feelings…” to Jinnah's 1916 Lucknow address. The source is only described as “December 1916 Session Proceedings,” without a direct edition or record URL. **Needs verification.**

## Historical photographs and visual evidence

All local image paths and project-entered credits are inventoried in [Assets and attribution](./ASSETS_AND_ATTRIBUTION.md). The application frequently links Wikimedia Commons file pages; a Commons listing is useful for discovery but does not, by itself, prove that the local copy matches the page or that its asserted license permits this particular reuse.

The following documentation sources are relevant:

- S06 identifies Kulwant Roy as photographer of the 1944 Jinnah–Gandhi photograph and cites a 1945 publication. The app currently says “Unknown press photographer.” Correct the record after reviewing the Commons file history and license rationale.
- The gallery data labels the Tropenmuseum Jakarta memorial image CC BY-SA 3.0. This claim has not been independently fetched in this audit; preserve that as project-supplied metadata until the museum/Commons source page is checked.
- `jinnah-quetta.jpg` is labeled CC BY-SA 4.0 in the data; other photos are often labeled public domain without a stated legal basis. All such license labels need per-file verification.
- The intro's inline Pakistan map path is attributed in a component comment to Natural Earth 1:110m Admin-0 Pakistan data. S05 verifies the dataset family and its boundary policy, but the app does not record the source feature ID, extraction process, modification history or dataset release.

## Historical verification issues

| Affected page/data | Claim or issue | Why it needs attention | Recommended action |
|---|---|---|---|
| Site footer, all pages | “All archival imagery & quotations strictly verified & attributed” | Multiple speech/quote URLs point to Wikiquote or Wikipedia; many image licenses and exact attributions have not been checked item by item. | Change the claim only after the evidence register is complete; for now do not present it as a verified blanket statement. |
| `/speeches`, `/` | Most post-1947 quotations link to Wikiquote or Wikipedia while the metadata names official government compilations. | The link does not lead to the named source. A commonly repeated quote is not established by a quotation repository. | Link to the exact official volume/page, government transcript, or contemporaneous proceedings; otherwise mark the quotation unverified and do not label it verified. |
| `/speeches` | 14 August 1947 quotation links to the National Assembly homepage. | The checked National Assembly page S01 is specifically the 11 August address; it does not establish the cited 14 August reply. | Locate and link the 14 August transfer-of-power proceedings or a verified official transcript. |
| `/speeches`, `/movement` | 22 March 1940 excerpts are linked to Wikipedia's Lahore Resolution article. | The article is not the source edition for the address, and the exact text/transcription is not established by the in-app link. | Cite the published address or original session proceedings with page/scan. |
| `/movement`, `/biography` | The 1916 “Towards the Hindus…” excerpt and other historical quotations are described as verbatim. | No precise page, record identifier or direct source is attached. | Verify against a named contemporary speech collection and add edition/page details. |
| `/gallery`, `/biography`, `/timeline` | Jinnah–Gandhi image lists “Unknown press photographer.” | Commons page S06 identifies Kulwant Roy and cites a 1945 publication. | Update photographer/provenance after source-page review; independently verify the license basis and local file identity. |
| Gallery image records | Many local images are labeled “Public domain” with no jurisdiction, publication/capture date basis or rights statement. | “Historical” or “on Commons” does not automatically mean public domain in every jurisdiction. | Verify each individual file page, author/death dates, publication record and license; record attribution wording and local derivative identity. |
| `/timeline`, `/movement` | 1945–46 election figures vary: “425+ of approximately 492” seats and “roughly 87%” of provincial Muslim votes appear in different records. | The denominator, electorate, level and precise returns are not supplied. | Cite original election returns and state precisely which seats/votes are being counted; avoid false precision. |
| `/movement` | The 1940 Resolution is described as a turn to sovereign nationhood. | The text says “Independent States” (plural) and does not use “Pakistan”; the intended constitutional end-state is debated. | Preserve the wording distinction and label claims about strategic intent as interpretation, citing scholarship as well as the resolution. |
| `/movement`, `/timeline` | Independence is described as 14 August, while the Act defines 15 August as its appointed day. | Ceremony, local commemoration and statutory date are related but distinct. | Explain the distinction in the timeline and cite both the Act and transfer-of-power records. |
| `/biography`, `/timeline` | Jinnah is described as leaving for England in late 1892 “at sixteen.” | With the site's own birth date (25 December 1876), a late-1892 departure before his birthday would make him fifteen; the exact sailing date is not supplied. | Verify the departure date and edit either date or age only after checking a primary/authoritative biography. |
| `/biography`, `/timeline` | Birth at Wazir Mansion and exact 25 December 1876 birth date. | The claim is central but source fields name secondary works/museum records without a direct register or page citation. | Provide the actual museum/archival record and acknowledge documentary disputes if supported by scholarship. |
| `/biography` | The Wakf Validating Act is described as the “first private member's bill to become law in British India.” | This is a broad superlative and the page does not cite the legislative record establishing priority. | Verify against the legislative record and specialist scholarship; remove “first” if it cannot be proven. |
| `/timeline`, `/biography` | Exact death time (10:20 p.m.), million-plus funeral attendance and detailed final-journey claims. | These are precise claims sourced only to generic memoir/archive labels, without page references. | Cite the physician's memoir and contemporaneous records with pages/catalogue references; identify estimates as estimates. |
| `/movement`, `/timeline` | Cabinet Mission breakdown is reduced to one-sided causal language about Congress statements and the League's withdrawal. | The sequence involved competing readings of grouping, assembly powers and interim arrangements. | Present both parties' dated statements and distinguish chronology from contested causal interpretation. |
| `/movement` | Partition estimate says over 14 million displaced and “hundreds of thousands” killed. | Estimates vary by method, geography and definition; no citation is attached to the figures in the data. | Attribute a range to named scholarship and explain uncertainty, rather than present one number as settled. |
| `/speeches` and sources labels | “Verified” is used in content fields even where the direct link is Wikiquote, Wikipedia, or a non-specific homepage. | The display label overstates the evidence represented by the actual URL. | Reserve “verified” for independently checked wording and source links; use “source lead” or “needs verification” otherwise. |

## Audit conclusion

The 11 August 1947 address page and the Indian Independence Act are the strongest directly verified primary sources in this pass. The National Archives (UK) educational collections are valuable, relevant primary-document gateways but do not prove every website claim. Most other citations require a direct edition, page, archive catalogue number or institutional transcript before the site can responsibly claim complete verification.
