import { ARCHIVAL_IMAGES } from "@/content/jinnah-homepage";
import type {
  ArchivalDocumentItem,
  ArchivalImage,
  FourteenPointItem,
  MovementPersonality,
  NegotiationStage,
} from "@/types/heritage";

export const MOVEMENT_IMAGES: Record<string, ArchivalImage> = {
  sirSyed: {
    id: "sir-syed-portrait",
    src: "/images/jinnah/sir-syed-ahmad-khan.jpg",
    width: 2741,
    height: 3220,
    alt: "Archival oil portrait of educational reformer Sir Syed Ahmad Khan",
    title: "Sir Syed Ahmad Khan",
    date: "1817–1898",
    caption:
      "Sir Syed Ahmad Khan, founder of the Muhammadan Anglo-Oriental College at Aligarh and pioneer of modern Muslim education.",
    attribution: "Aligarh Collection / Public Domain, Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sir_Syed_Ahmad_Khan.jpg",
  },
  allamaIqbal: {
    id: "allama-iqbal-portrait",
    src: "/images/jinnah/allama-iqbal.jpg",
    width: 1491,
    height: 2136,
    alt: "Archival portrait of philosopher-poet Allama Muhammad Iqbal",
    title: "Allama Muhammad Iqbal",
    date: "1877–1938",
    caption:
      "Dr. Allama Muhammad Iqbal, who delivered the 29 December 1930 Presidential Address at Allahabad proposing a consolidated Muslim polity in north-western India.",
    attribution: "Iqbal Academy Pakistan, Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Allama_Iqbal.jpg",
  },
  liaquatAliKhan: {
    id: "liaquat-ali-khan-portrait",
    src: "/images/jinnah/liaquat-ali-khan.jpg",
    width: 207,
    height: 291,
    alt: "Archival portrait of Nawabzada Liaquat Ali Khan",
    title: "Nawabzada Liaquat Ali Khan",
    date: "1895–1951",
    caption:
      "Liaquat Ali Khan, General Secretary of the All-India Muslim League (1936–1947) and first Prime Minister of Pakistan.",
    attribution: "Public Domain Archive, Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Liaquat_Ali_Khan.jpg",
  },
  akFazlulHuq: {
    id: "ak-fazlul-huq-portrait",
    src: "/images/jinnah/ak-fazlul-huq.jpg",
    width: 1198,
    height: 1600,
    alt: "Archival portrait of Bengali statesman A. K. Fazlul Huq",
    title: "A. K. Fazlul Huq (Sher-e-Bangla)",
    date: "1873–1962",
    caption:
      "Abul Kasem Fazlul Huq, Premier of Bengal, who formally moved the Lahore Resolution on 23 March 1940.",
    attribution: "Public Domain Archive, Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:A_k_fazlul_hoque.jpg",
  },
  khaliquzzaman: {
    id: "chaudhry-khaliquzzaman-portrait",
    src: "/images/jinnah/chaudhry-khaliquzzaman.jpg",
    width: 200,
    height: 200,
    alt: "Archival portrait of Muslim League leader Chaudhry Khaliquzzaman",
    title: "Chaudhry Khaliquzzaman",
    date: "1889–1973",
    caption:
      "Chaudhry Khaliquzzaman, prominent United Provinces Muslim League leader who seconded the Lahore Resolution in March 1940.",
    attribution: "Public Domain Archive, Wikimedia Commons",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Chaudhry_Khaliquzzaman.JPG",
  },
  simla1945: {
    id: "simla-conference-1945",
    src: "/images/jinnah/simla-1945.jpg",
    width: 1347,
    height: 1079,
    alt: "Indian political leaders gathered at the 1945 Simla Conference including Muhammad Ali Jinnah, Maulana Abul Kalam Azad, and C. Rajagopalachari",
    title: "The Simla Conference, 1945",
    date: "June–July 1945",
    caption:
      "Indian political delegates during Lord Wavell's 1945 Simla Conference on restructuring the Viceroy's Executive Council.",
    attribution: "Historical Archive, Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Simla_conference.JPG",
  },
  cabinetMission1946: {
    id: "movement-cabinet-mission-1946",
    src: "/images/jinnah/cabinet-mission-1946.jpg",
    width: 500,
    height: 350,
    alt: "Muhammad Ali Jinnah meeting members of the 1946 British Cabinet Mission to India",
    title: "The 1946 Cabinet Mission",
    date: "May 1946",
    caption:
      "Muhammad Ali Jinnah shaking hands with members of the British Cabinet Mission during the 1946 constitutional talks.",
    attribution: "British Government Photograph, Wikimedia Commons",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Cabinet_mission_to_india1946.jpg",
  },
  gandhiJinnah1944: {
    id: "movement-gandhi-jinnah-1944",
    src: "/images/jinnah/jinnah-gandhi.jpg",
    width: 2242,
    height: 1690,
    alt: "Muhammad Ali Jinnah and Mahatma Gandhi during their 1944 bilateral negotiations in Bombay",
    title: "Gandhi–Jinnah Talks, Bombay",
    date: "September 1944",
    caption:
      "Muhammad Ali Jinnah and Mahatma Gandhi conversing in Bombay during eighteen days of talks in September 1944.",
    attribution: "Archival Photograph, Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah_and_Gandhi.jpg",
  },
  gulHassan1947: {
    id: "movement-gulhassan-1947",
    src: "/images/jinnah/jinnah-gulhassan-1947.png",
    width: 1282,
    height: 715,
    alt: "Governor-General Muhammad Ali Jinnah taking the salute in Karachi during Independence ceremonies, August 1947",
    title: "Independence Ceremonies, Karachi",
    date: "August 1947",
    caption:
      "Muhammad Ali Jinnah taking the salute in Karachi during the August 1947 independence ceremonies, flanked by Lt. Gul Hassan Khan.",
    attribution: "Public Domain Archive, Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:GulHassan1947.png",
  },
  constituent14Aug1947: {
    id: "movement-14aug-1947",
    src: "/images/jinnah/jinnah-14aug-1947.jpg",
    width: 420,
    height: 300,
    alt: "Muhammad Ali Jinnah addressing the Constituent Assembly of Pakistan on 14 August 1947 with Lord Mountbatten seated beside him",
    title: "Constituent Assembly, 14 August 1947",
    date: "14 August 1947",
    caption:
      "Muhammad Ali Jinnah replying to Lord Mountbatten's address in the Constituent Assembly of Pakistan in Karachi on 14 August 1947.",
    attribution: "Public Domain Archive, Wikimedia Commons",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Jinnah_speaking_on_14_August_1947.jpg",
  },
  patna1938: {
    id: "movement-patna-1938",
    src: "/images/jinnah/jinnah-patna-1938.jpg",
    width: 750,
    height: 479,
    alt: "26th Annual Session of the All-India Muslim League at Patna, December 1938",
    title: "26th Muslim League Session, Patna",
    date: "December 1938",
    caption:
      "Delegates assembled at the 26th Annual Session of the All-India Muslim League in Patna, December 1938.",
    attribution: "Historical Archive Photo 429-5, Wikimedia Commons",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:All_India_Muslim_League,_26th_Session_at_Patna,_December_1938_(Photo_429-5).jpg",
  },
};

export const MOVEMENT_HERO = {
  label: "THE ROAD TO INDEPENDENCE",
  heading: "THE JOURNEY TOWARDS PAKISTAN",
  supportingText:
    "Discover the political ideas, historic negotiations, defining personalities, and events that shaped the movement leading to the creation of Pakistan.",
  editorialLine:
    "A STORY OF IDEAS. A JOURNEY OF LEADERSHIP. A MOVEMENT THAT CHANGED HISTORY.",
  ctaLabel: "EXPLORE THE MOVEMENT",
  primaryImage: ARCHIVAL_IMAGES.delhi1943,
  secondaryImage: ARCHIVAL_IMAGES.jinnahCap1945,
} as const;

export const HISTORICAL_BACKGROUND = {
  index: "01 / Historical Background · 1857 — 1906",
  title: "Constitutional Awakening in British India",
  lead: "Before a separate state was imagined, Muslims across British India wrestled with imperial rule, uneven educational modernization, and the arrival of numerical representative politics.",
  developments: [
    {
      period: "1857 — 1875",
      title: "After 1857 & the Aligarh Educational Revival",
      summary:
        "Following the 1857 uprising and the formal assumption of Crown rule in 1858, traditional Muslim administrative and landed elites lost influence. Sir Syed Ahmad Khan concluded that political survival required modern scientific education, founding the Scientific Society (1864) and the Muhammadan Anglo-Oriental College at Aligarh (1875).",
    },
    {
      period: "1885 — 1892",
      title: "Representative Councils & Minority Anxiety",
      summary:
        "The founding of the Indian National Congress in 1885 and the expansion of legislative councils under the Indian Councils Act of 1892 introduced electoral representation. Sir Syed cautioned that in a land of diverse communities without safeguards, pure majoritarian voting could permanently subordinate numerical minorities.",
    },
    {
      period: "1905",
      title: "Partition of Bengal & Political Polarization",
      summary:
        "Lord Curzon's 1905 administrative division of Bengal into a Muslim-majority eastern province (with Assam) and a western province triggered intense Swadeshi opposition from Congress and hardened Hindu–Muslim political competition—prompting Muslim leaders to seek institutional political representation.",
    },
  ],
  image: MOVEMENT_IMAGES.sirSyed,
  source:
    "Francis Robinson, Separatism Among Indian Muslims; Ian Talbot, Pakistan: A Modern History",
} as const;

export const MUSLIM_LEAGUE_DATA = {
  index: "02 / Formation & Evolution · 1906 — 1938",
  title: "The All-India Muslim League",
  lead: "Founded in 1906 as a loyalist constitutional body of Muslim notables, the All-India Muslim League evolved over three decades—especially under Jinnah's post-1934 reorganization—into a mass movement.",
  milestones: [
    {
      date: "1 October 1906",
      title: "The Simla Deputation",
      detail:
        "A 35-member delegation led by Sir Aga Khan III met Viceroy Lord Minto at Simla, requesting separate electorates and weighted representation—a principle incorporated into the 1909 Morley–Minto Reforms.",
    },
    {
      date: "30 December 1906",
      title: "Founding at Dacca",
      detail:
        "Following the Muhammadan Educational Conference in Dacca hosted by Nawab Khwaja Salimullah and presided over by Nawab Viqar-ul-Mulk, delegates established the All-India Muslim League to protect Muslim political rights and foster communal goodwill.",
    },
    {
      date: "1913",
      title: "Self-Government & Jinnah's Entry",
      detail:
        "Adopting the goal of self-government suited to India, the League welcomed Muhammad Ali Jinnah in 1913 while he remained active in the Congress—bridging both parties toward the 1916 Lucknow Pact.",
    },
    {
      date: "1934 — 1938",
      title: "Reorganization into a Mass Party",
      detail:
        "After internal splits in the 1920s and a poor showing in the 1937 provincial polls, Jinnah rebuilt the League at the Lucknow (1937) and Patna (1938) sessions—lowering membership dues to two annas and organizing provincial committees.",
    },
  ],
  image: MOVEMENT_IMAGES.patna1938,
  source:
    "All-India Muslim League Founding Proceedings (Dacca, 1906) & Patna Session Archive (1938)",
} as const;

export const LUCKNOW_PACT_DATA = {
  index: "03 / Constitutional Cooperation · December 1916",
  title: "The Lucknow Pact — 1916",
  lead: "At Lucknow in December 1916, the Indian National Congress and the All-India Muslim League forged their only joint constitutional agreement—proving that negotiated safeguards could unite India's two principal parties.",
  provisions: [
    "Congress accepted separate electorates for Muslims in provincial and imperial legislative councils until mutually altered.",
    "Both parties agreed on weighted minority representation: Muslims gained fixed seats in minority provinces like the United Provinces and Bihar, while accepting lower proportions than population in Punjab and Bengal.",
    "A communal safeguard clause stipulated that no bill affecting a community could proceed if three-fourths of that community's representatives in the legislature opposed it.",
    "Jointly demanded elected majorities in legislatures, wider provincial autonomy, and rapid movement toward self-government within the British Empire.",
  ],
  jinnahRole:
    "Holding membership in both organizations and presiding over the Muslim League's Lucknow session, Muhammad Ali Jinnah played the decisive diplomatic role—earning Gopal Krishna Gokhale's earlier praise as an 'ambassador of Hindu–Muslim unity.' Yet the Pact remained a temporary constitutional compromise rather than a permanent settlement; it unraveled during the 1920s amidst non-cooperation politics and the 1928 Nehru Report.",
  excerpt: {
    text: "Towards the Hindus our attitude should be of goodwill and brotherly feelings. Co-operation in the cause of our Motherland should be our guiding principle.",
    attribution:
      "Muhammad Ali Jinnah, Presidential Address to the All-India Muslim League",
    date: "December 1916 · Lucknow",
  },
  source:
    "Proceedings of the Joint Congress–League Sessions, Lucknow (December 1916)",
} as const;

export const NEHRU_REPORT_DATA = {
  index: "04 / Constitutional Divergence · August–December 1928",
  title: "The Nehru Report — 1928",
  lead: "Drafted to answer Britain's challenge that Indians produce an agreed constitution, the 1928 Nehru Report instead exposed irreconcilable differences over federalism, electorates, and minority safeguards.",
  recommendations: [
    {
      heading: "Dominion Status & Strong Centre",
      detail:
        "Proposed Dominion status for India with a federal structure that vested all residuary constitutional powers in the Central Government rather than the provinces.",
    },
    {
      heading: "Abolition of Separate Electorates",
      detail:
        "Rejected the 1916 Lucknow Pact framework of separate communal electorates, proposing joint mixed electorates with seat reservations only in provinces where Muslims were a minority.",
    },
    {
      heading: "Exclusion of Punjab & Bengal Safeguards",
      detail:
        "Denied population-based seat reservations in the Muslim-majority provinces of Punjab and Bengal and rejected guaranteed one-third Muslim representation in the Central Legislature.",
    },
  ],
  jinnahAmendments: [
    "Muslims should hold no less than one-third (33%) of seats in the Central Legislature.",
    "Until adult franchise was introduced, Punjab and Bengal should have seat reservations strictly in proportion to population.",
    "Residuary powers must vest in the provinces rather than the Central Government, ensuring genuine federalism.",
  ],
  outcome:
    "At the All-Parties Convention in Calcutta in December 1928, delegates under pressure from the Hindu Mahasabha rejected all three of Jinnah's amendments. Jinnah quietly described the moment to his friend Jamshed Nusserwanjee as 'the parting of the ways'—leading directly to his Fourteen Points three months later.",
  source:
    "Report of the All-Parties Conference Committee (Motilal Nehru, 1928) & Calcutta Convention Proceedings (Dec 1928)",
} as const;

export const FOURTEEN_POINTS: readonly FourteenPointItem[] = [
  {
    number: "01",
    shortTitle: "Federal Constitution",
    pillar: "Federalism",
    originalText:
      "The form of the future constitution should be federal, with the residuary powers vested in the provinces.",
    explanation:
      "Reverses the Nehru Report's centralized structure by ensuring provinces retain all unenumerated powers, limiting central overreach.",
    historicalContext:
      "Provincial residuary powers were Jinnah's core federal protection for Muslim-majority provinces.",
    source: "All-India Muslim League Council Resolution, Delhi, 28 March 1929",
  },
  {
    number: "02",
    shortTitle: "Uniform Provincial Autonomy",
    pillar: "Provinces",
    originalText:
      "A uniform measure of autonomy shall be granted to all provinces.",
    explanation:
      "Requires every province across British India to enjoy equal self-governing authority rather than unequal central supervision.",
    historicalContext:
      "Ensured peripheral and frontier provinces would not remain under tighter bureaucratic control than presidency provinces.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "03",
    shortTitle: "Minority Representation",
    pillar: "Representation",
    originalText:
      "All legislatures in the country and other elected bodies shall be constituted on the definite principle of adequate and effective representation of minorities in every province without reducing the majority in any province to a minority or even equality.",
    explanation:
      "Protects minorities in every province while forbidding gerrymandering or weightage rules from erasing Muslim majorities in Punjab and Bengal.",
    historicalContext:
      "Reflected lessons learned from the 1916 Lucknow Pact, under which Bengal and Punjab Muslims had conceded their numerical majorities.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "04",
    shortTitle: "Central Legislature Share",
    pillar: "Representation",
    originalText:
      "In the Central Legislature, Muslim representation shall not be less than one-third.",
    explanation:
      "Guarantees Muslims at least 33% of seats in the central parliament so national legislation could not ignore minority concerns.",
    historicalContext:
      "One of Jinnah's three rejected Calcutta amendments to the 1928 Nehru Report.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "05",
    shortTitle: "Separate Electorates Option",
    pillar: "Representation",
    originalText:
      "Representation of communal groups shall continue to be by means of separate electorate as at present: provided it shall be open to any community, at any time, to abandon its separate electorate in favour of a joint electorate.",
    explanation:
      "Preserves separate electorates as a voluntary constitutional safeguard that communities could relinquish once mutual trust was achieved.",
    historicalContext:
      "Maintained a pragmatic middle path between Muslim League factions led by Sir Muhammad Shafi and Jinnah's earlier Delhi Proposals.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "06",
    shortTitle: "Provincial Boundaries Integrity",
    pillar: "Provinces",
    originalText:
      "Any territorial distribution that might at any time be necessary shall not in any way affect the Muslim majority in the Punjab, Bengal and the North-West Frontier Province.",
    explanation:
      "Prohibits boundary redrawing designed to dilute existing Muslim population majorities in northern and eastern India.",
    historicalContext:
      "Anticipated future provincial reorganizations discussed during the Simon Commission era.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "07",
    shortTitle: "Full Religious Liberty",
    pillar: "Safeguards",
    originalText:
      "Full religious liberty, i.e., liberty of belief, worship and observance, propaganda, association and education, shall be guaranteed to all communities.",
    explanation:
      "Establishes universal freedom of conscience, worship, and educational institutions for every religious community in India.",
    historicalContext:
      "Prefigures the civic and religious freedom principles Jinnah later affirmed on 11 August 1947.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "08",
    shortTitle: "Three-Fourths Communal Veto",
    pillar: "Safeguards",
    originalText:
      "No bill or resolution or any part thereof shall be passed in any legislature or any other elected body if three-fourths of the members of any community in that particular body oppose such a bill, resolution or part thereof on the ground that it would be injurious to the interests of that community, or in the alternative, such other method is devised as may be found feasible and practicable to deal with such cases.",
    explanation:
      "Grants any community a supermajority legislative safeguard against laws deemed harmful to its core communal interests.",
    historicalContext:
      "Carried forward directly from the 1916 Lucknow Pact's minority protection mechanism.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "09",
    shortTitle: "Separation of Sindh",
    pillar: "Provinces",
    originalText: "Sindh should be separated from the Bombay Presidency.",
    explanation:
      "Called for Sindh to become an autonomous province with its own administration rather than being governed from distant Bombay.",
    historicalContext:
      "Realized under the Government of India Act 1935, when Sindh became a separate province in 1936.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "10",
    shortTitle: "NWFP & Balochistan Reforms",
    pillar: "Provinces",
    originalText:
      "Reforms should be introduced in the North-West Frontier Province and Baluchistan on the same footing as in other provinces.",
    explanation:
      "Demanded equal representative institutions and constitutional status for the frontier regions.",
    historicalContext:
      "NWFP gained Governor's province status in 1932; Balochistan reforms remained a major League priority.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "11",
    shortTitle: "Adequate Share in State Services",
    pillar: "Representation",
    originalText:
      "Provision should be made in the constitution giving Muslims an adequate share, along with the other Indians, in all the services of the State and in local self-governing bodies having due regard to the requirements of efficiency.",
    explanation:
      "Ensures fair administrative access in civil services and municipal governance while explicitly preserving merit and efficiency.",
    historicalContext:
      "Addressed stark disparities in provincial and central administrative employment.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "12",
    shortTitle: "Cultural & Educational Safeguards",
    pillar: "Safeguards",
    originalText:
      "The constitution should embody adequate safeguards for the protection of Muslim culture and for the protection and promotion of Muslim education, language, religion, personal laws and Muslim charitable institutions and for their due share in the grants-in-aid given by the State and by local self-governing bodies.",
    explanation:
      "Protects linguistic, cultural, personal-law, and educational institutions—including equitable public education grants.",
    historicalContext:
      "Built on Jinnah's earlier legislative work such as the 1913 Mussalman Wakf Validating Act.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "13",
    shortTitle: "One-Third Cabinet Representation",
    pillar: "Federalism",
    originalText:
      "No cabinet, either central or provincial, should be formed without there being a proportion of at least one-third Muslim ministers.",
    explanation:
      "Mandates coalition power-sharing in executive cabinets so governance could not exclude Muslim ministers.",
    historicalContext:
      "The absence of such executive coalition guarantees later fuelled crisis after the 1937 provincial elections.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
  {
    number: "14",
    shortTitle: "Federating Consent for Amendments",
    pillar: "Federalism",
    originalText:
      "No change shall be made in the constitution by the Central Legislature except with the concurrence of the States constituting the Indian Federation.",
    explanation:
      "Protects the federal compact by prohibiting unilateral constitutional amendments without the consent of federating units.",
    historicalContext:
      "Mirrored classical federal rigidity to prevent future majoritarian rewriting of minority guarantees.",
    source: "Fourteen Points of M.A. Jinnah, 1929",
  },
];

export const ALLAHABAD_ADDRESS_DATA = {
  index: "05 / Intellectual Horizon · 29 December 1930",
  title: "Allama Iqbal's Allahabad Address",
  speaker: "Dr. Allama Muhammad Iqbal (1877–1938)",
  date: "29 December 1930",
  location: "25th Session of the All-India Muslim League, Allahabad",
  lead: "Presiding over the 1930 Muslim League session while Muhammad Ali Jinnah attended the Round Table Conference in London, philosopher-poet Allama Iqbal articulated a bold territorial vision for north-western Muslim India.",
  excerpt:
    "I would like to see the Punjab, North-West Frontier Province, Sind and Baluchistan amalgamated into a single State. Self-government within the British Empire or without the British Empire, the formation of a consolidated North-West Indian Muslim State appears to me to be the final destiny of the Muslims, at least of North-West India.",
  contextParagraphs: [
    "Allama Iqbal's address did not mention the name 'Pakistan'—coined separately by Chaudhry Rahmat Ali in Cambridge in 1933—nor did it envision Bengal or an immediate break from an all-India federation in 1930; rather, Iqbal argued for a consolidated Muslim-majority unit within a loose Indian confederation or self-governing dominion.",
    "Crucially, Iqbal was the sole author and speaker of the Allahabad Address; Jinnah was in London at the time. Between 1936 and 1937, however, Iqbal wrote a series of urgent letters urging Jinnah to lead Muslim India toward a separate federation—letters Jinnah later published in 1943, acknowledging that Iqbal's ideas had become 'a concrete reality' in the 1940 Lahore Resolution.",
  ],
  image: MOVEMENT_IMAGES.allamaIqbal,
  source:
    "Speeches, Writings and Statements of Iqbal (Iqbal Academy Pakistan) & Letters of Iqbal to Jinnah (1943)",
} as const;

export const LAHORE_RESOLUTION_DATA = {
  label: "23 MARCH 1940",
  title: "THE LAHORE RESOLUTION",
  subtitle: "27th Annual Session of the All-India Muslim League · Minto Park, Lahore",
  lead: "Over three historic days in Lahore, the All-India Muslim League crossed from demanding minority constitutional safeguards within an Indian federation to claiming sovereign nationhood.",
  roles: [
    {
      name: "Muhammad Ali Jinnah",
      role: "Session President & Strategic Architect",
      detail:
        "Delivered the landmark 22 March presidential address articulating the Two-Nation philosophy—that Hindus and Muslims constituted two distinct social orders and civilizations requiring autonomous homelands.",
    },
    {
      name: "A. K. Fazlul Huq",
      role: "Mover of the Resolution (23 March 1940)",
      detail:
        "The elected Premier of Bengal formally moved the text of the Lahore Resolution before the packed gathering at Minto Park on 23 March 1940.",
    },
    {
      name: "Chaudhry Khaliquzzaman",
      role: "Seconder & Working Committee Leader",
      detail:
        "Seconded the resolution on behalf of United Provinces Muslims alongside leaders from Punjab, Sindh, NWFP, and Balochistan before its adoption on 24 March.",
    },
  ],
  documentExtract:
    "Resolved that it is the considered view of this Session of the All India Muslim League that no constitutional plan would be workable in this country or acceptable to the Muslims unless it is designed on the following basic principles, viz., that geographically contiguous units are demarcated into regions which should be so constituted, with such territorial readjustments as may be necessary, that the areas in which the Muslims are numerically in a majority as in the North-Western and Eastern Zones of India, should be grouped to constitute “Independent States” in which the constituent units shall be autonomous and sovereign.",
  plainMeaning:
    "The text intentionally spoke of 'Independent States' (plural) in the North-Western and Eastern zones of India—reflecting constitutional ambiguity that persisted until the 1946 Delhi Legislators' Convention explicitly amended the formula to a single sovereign state of Pakistan. Even in 1940, historians note Jinnah kept the resolution flexible enough to serve either as a sovereign partition goal or as maximum leverage for equal federal parity.",
  image: ARCHIVAL_IMAGES.lahore1940,
  secondaryImage: ARCHIVAL_IMAGES.delhi1943,
  source:
    "Proceedings of the 27th Annual Session of the All-India Muslim League, Lahore (22–24 March 1940)",
} as const;

export const NEGOTIATION_STAGES: readonly NegotiationStage[] = [
  {
    id: "cripps-1942",
    year: "1942",
    dateLabel: "March — April 1942",
    title: "The Cripps Mission",
    subtitle: "Wartime Dominion Offer & the Provincial Opt-Out Clause",
    context:
      "Facing Japanese advances in Southeast Asia during World War II, Britain's War Cabinet dispatched Sir Stafford Cripps to New Delhi to secure Indian political cooperation.",
    proposals: [
      "Full post-war Dominion status through an elected Indian Constituent Assembly.",
      "A 'local option' clause permitting any province unwilling to accept the new constitution to retain its existing status or frame a separate constitution.",
      "Immediate British retention of wartime Defence control.",
    ],
    positions: [
      {
        label: "Indian National Congress",
        detail:
          "Rejected the offer over immediate wartime control and the provincial opt-out precedent; Mahatma Gandhi reportedly called it a post-dated cheque.",
      },
      {
        label: "All-India Muslim League",
        detail:
          "Welcomed the implied recognition of non-accession, yet rejected the Draft because it did not explicitly establish a separate Constituent Assembly for Pakistan.",
      },
    ],
    outcome:
      "The Mission failed in April 1942, followed months later by Congress's Quit India Movement.",
    significance:
      "For the first time in official British policy, London conceded that provinces could opt out of a single Indian Union.",
    source: "Nicholas Mansergh, The Transfer of Power 1942–47, Vol. I",
  },
  {
    id: "gandhi-jinnah-1944",
    year: "1944",
    dateLabel: "9–27 September 1944",
    title: "The Gandhi–Jinnah Talks",
    subtitle: "Eighteen Days of Bilateral Negotiations in Bombay",
    context:
      "Released from detention in 1944, Mahatma Gandhi met Jinnah fourteen times at Mount Pleasant Road, Bombay, using C. Rajagopalachari's formula as a starting point.",
    proposals: [
      "Rajagopalachari Formula proposed Muslim League support for immediate independence followed by a district-level plebiscite after British withdrawal.",
      "Jinnah countered with prior recognition of the Two-Nation principle and the six Muslim-majority provinces prior to British departure.",
    ],
    positions: [
      {
        label: "Mahatma Gandhi",
        detail:
          "Rejected the Two-Nation thesis and proposed partition only after joint independence, limited to contiguous Muslim-majority districts.",
      },
      {
        label: "Muhammad Ali Jinnah",
        detail:
          "Insisted that a constitutional settlement must precede British departure and encompass full provinces rather than 'maimed, mutilated, and moth-eaten' districts.",
      },
    ],
    outcome:
      "Talks concluded without agreement on 27 September 1944, though the correspondence was published in full.",
    significance:
      "Conferred unprecedented stature on Jinnah as Congress's equal negotiating counterpart over the future of the subcontinent.",
    image: MOVEMENT_IMAGES.gandhiJinnah1944,
    source: "Jinnah–Gandhi Talks Correspondence (September 1944)",
  },
  {
    id: "simla-1945",
    year: "1945",
    dateLabel: "25 June — 14 July 1945",
    title: "The Simla Conference",
    subtitle: "Lord Wavell's Plan for an Interim Executive Council",
    context:
      "Viceroy Lord Wavell convened 21 Indian leaders at Viceregal Lodge in Simla to reconstitute the Executive Council almost entirely with Indian members, granting equal parity to caste Hindus and Muslims.",
    proposals: [
      "Reconstitute the Viceroy's Executive Council with 100% Indian representation except the Viceroy and Commander-in-Chief.",
      "Maintain equal representation between 'Caste Hindus' and Muslims in the interim cabinet.",
    ],
    positions: [
      {
        label: "All-India Muslim League",
        detail:
          "Jinnah insisted the Muslim League alone must nominate all Muslim members of the Council, rejecting Congress claims to represent Muslims.",
      },
      {
        label: "Indian National Congress & Unionists",
        detail:
          "Congress President Maulana Abul Kalam Azad and Punjab Premier Khizar Hayat Tiwana demanded the right to include non-League Muslim nominees.",
      },
    ],
    outcome:
      "Wavell adjourned the conference on 14 July 1945 without forming a council, accepting deadlock over representation.",
    significance:
      "Proved that only a general election could settle whether the Muslim League spoke for the majority of India's Muslims.",
    image: MOVEMENT_IMAGES.simla1945,
    source: "Nicholas Mansergh, The Transfer of Power 1942–47, Vol. V",
  },
  {
    id: "elections-1945-1946",
    year: "1945–46",
    dateLabel: "December 1945 — Spring 1946",
    title: "General Elections of 1945–46",
    subtitle: "A Decisive Electoral Verdict Across Muslim Constituencies",
    context:
      "Called by Britain's newly elected Labour government under Clement Attlee, the winter elections became a virtual referendum on Pakistan in Muslim constituencies.",
    proposals: [
      "Muslim League campaigned on a clear two-point mandate: Pakistan and the League as sole representative of Muslims.",
      "Congress campaigned for a united federal India and immediate transfer of power.",
    ],
    positions: [
      {
        label: "Central Legislative Assembly (Dec 1945)",
        detail:
          "The Muslim League won all 30 out of 30 seats reserved for Muslims, capturing roughly 86.6% of total Muslim votes cast.",
      },
      {
        label: "Provincial Assemblies (Early 1946)",
        detail:
          "The League won 425+ of approximately 492 Muslim provincial seats nationwide—sweeping Bengal and Sindh and emerging as the largest party in Punjab, though Congress retained NWFP.",
      },
    ],
    outcome:
      "Shattered the pre-war picture of a fragmented League and gave Jinnah an undeniable electoral mandate.",
    significance:
      "Made it politically impossible for Britain or the Congress to negotiate India's future without the Muslim League.",
    source: "Official Election Returns, Government of India (1945–46)",
  },
  {
    id: "cabinet-mission-1946",
    year: "1946",
    dateLabel: "16 May — August 1946",
    title: "The Cabinet Mission Plan",
    subtitle: "Three-Tier Federal Grouping & the Final Crossroads",
    context:
      "Sent by Attlee's government, Lord Pethick-Lawrence, Sir Stafford Cripps, and A.V. Alexander proposed a delicate compromise preserving a loose Indian Union while granting Muslim provinces regional autonomy.",
    proposals: [
      "Weak three-subject Union Centre handling only Foreign Affairs, Defence, and Communications.",
      "Provinces grouped into three sections: Group A (Hindu-majority), Group B (Punjab, NWFP, Sindh, Baluchistan), and Group C (Bengal and Assam), with a right to reconsider terms after 10 years.",
    ],
    positions: [
      {
        label: "Muslim League Response",
        detail:
          "Accepted the Plan on 6 June 1946 because compulsory provincial grouping in Sections B and C offered the substance of grouped Muslim autonomy.",
      },
      {
        label: "Congress Response & Breakdown",
        detail:
          "Accepted entering the Constituent Assembly while rejecting compulsory grouping; Jawaharlal Nehru's 10 July 1946 press statement declaring the Assembly 'sovereign' prompted the League to withdraw acceptance and call Direct Action Day (16 August 1946).",
      },
    ],
    outcome:
      "Widespread communal violence in Calcutta and Noakhali, followed by an uneasy Interim Coalition, convinced London that unity could not hold.",
    significance:
      "The collapse of the 1946 Cabinet Mission closed the final constitutional pathway to an undivided India.",
    image: MOVEMENT_IMAGES.cabinetMission1946,
    source: "Cabinet Mission Statement (16 May 1946) & Transfer of Power Vol. VII",
  },
];

export const PARTITION_INDEPENDENCE_DATA = {
  index: "08 / Sovereignty & Statehood · June — August 1947",
  title: "Partition and Independence — 1947",
  lead: "Within ten extraordinary weeks of the 3 June Plan, centuries of British rule concluded—giving birth to the sovereign state of Pakistan amidst profound human upheaval.",
  chronology: [
    {
      date: "3 June 1947",
      title: "The 3 June Plan (Mountbatten Plan)",
      detail:
        "Viceroy Lord Mountbatten announced Britain's decision to partition British India into two independent Dominions—Pakistan and India—advancing the transfer date from June 1948 to August 1947, with Punjab and Bengal assemblies voting on provincial partition.",
    },
    {
      date: "18 July 1947",
      title: "Indian Independence Act 1947",
      detail:
        "Enacted by the British Parliament, legally terminating British suzerainty and empowering the Constituent Assemblies of India and Pakistan to act as sovereign legislatures.",
    },
    {
      date: "11 August 1947",
      title: "Constituent Assembly Address in Karachi",
      detail:
        "Elected President of Pakistan's first Constituent Assembly, Jinnah declared that all citizens—regardless of religion, caste, or creed—were equal citizens of the State, urging unity against bribery, nepotism, and sectarian prejudice.",
    },
    {
      date: "14–15 August 1947",
      title: "Creation of Pakistan & First Governor-General",
      detail:
        "Following the 14 August transfer-of-power ceremony in Karachi, Pakistan emerged as an independent sovereign state. On 15 August 1947, Muhammad Ali Jinnah took the oath as Pakistan's first Governor-General.",
    },
    {
      date: "August — Autumn 1947",
      title: "Boundary Award & Human Cost of Partition",
      detail:
        "The Radcliffe Boundary Commission divided Punjab and Bengal (award announced 17 August). Partition triggered one of the largest human migrations in history—over 14 million people displaced across borders and hundreds of thousands killed in communal violence—leaving Pakistan to build its civil administration, refugee relief, and economy from near zero.",
    },
  ],
  images: {
    primary: MOVEMENT_IMAGES.gulHassan1947,
    secondary: MOVEMENT_IMAGES.constituent14Aug1947,
  },
  source:
    "Indian Independence Act 1947; National Assembly of Pakistan Debates (11 & 14 August 1947); Yasmin Khan, The Great Partition",
} as const;

export const MOVEMENT_PERSONALITIES: readonly MovementPersonality[] = [
  {
    id: "jinnah",
    name: "Muhammad Ali Jinnah",
    dates: "1876 — 1948",
    role: "Founder of Pakistan & President of the All-India Muslim League",
    contribution:
      "Transformed a fractured political league into a disciplined constitutional movement, leading negotiations from the 1916 Lucknow Pact and 1929 Fourteen Points to the 1947 birth of Pakistan.",
    biographyNote:
      "A Lincoln's Inn barrister who insisted strictly on constitutional methods, legal safeguards, and popular electoral legitimacy.",
    keyEvents: ["Lucknow Pact (1916)", "Fourteen Points (1929)", "Lahore Resolution (1940)", "First Governor-General (1947)"],
    image: ARCHIVAL_IMAGES.jinnahCap1945,
    source: "Stanley Wolpert, Jinnah of Pakistan",
    internalHref: "/biography",
  },
  {
    id: "iqbal",
    name: "Allama Muhammad Iqbal",
    dates: "1877 — 1938",
    role: "Philosopher-Poet & Ideological Visionary",
    contribution:
      "Articulated the philosophical renewal of Islamic political thought and proposed a consolidated north-western Indian Muslim polity in his 1930 Allahabad Address.",
    biographyNote:
      "Though he passed away in April 1938 before the Lahore Resolution, his 1936–37 letters deeply encouraged Jinnah to assume leadership of Muslim India.",
    keyEvents: ["Allahabad Address (1930)", "Round Table Conferences (1931–32)", "Letters to Jinnah (1936–37)"],
    image: MOVEMENT_IMAGES.allamaIqbal,
    source: "Iqbal Academy Pakistan",
  },
  {
    id: "liaquat",
    name: "Nawabzada Liaquat Ali Khan",
    dates: "1895 — 1951",
    role: "General Secretary of the Muslim League & First Prime Minister",
    contribution:
      "Persuaded Jinnah to return from London in 1934 and managed the League's organizational machinery as Honorary General Secretary from 1936 until Independence.",
    biographyNote:
      "Served as Finance Member in the 1946–47 Interim Government before becoming Pakistan's first Prime Minister in August 1947.",
    keyEvents: ["Reorganization of League (1936)", "1945–46 Election Campaign", "First Prime Minister (1947)"],
    image: MOVEMENT_IMAGES.liaquatAliKhan,
    source: "National Archives of Pakistan",
  },
  {
    id: "fatima-jinnah",
    name: "Mohtarma Fatima Jinnah",
    dates: "1893 — 1967",
    role: "Madar-e-Millat · Organizer of Women's Participation",
    contribution:
      "Stood beside her brother from 1929 onward as his closest political confidante while mobilizing Muslim women across British India into the All-India Muslim League Women's Sub-Committee.",
    biographyNote:
      "Trained as a dental surgeon in Calcutta, she later spearheaded refugee relief committees in 1947 and authored the memoir 'My Brother.'",
    keyEvents: ["Women's Sub-Committee (1938)", "Lahore Session (1940)", "Muhajir Relief Committee (1947)"],
    placeholderNote:
      "Authentic solo public-domain portrait pending verification in local archive; museum statue photos excluded per historical authenticity standard.",
    source: "Fatima Jinnah, My Brother (Quaid-e-Azam Academy)",
    internalHref: "/biography#chapter-07",
  },
  {
    id: "fazlul-huq",
    name: "A. K. Fazlul Huq",
    dates: "1873 — 1962",
    role: "Premier of Bengal & Mover of the Lahore Resolution",
    contribution:
      "Represented Bengal's decisive Muslim majority within the League and formally moved the historic Lahore Resolution at Minto Park on 23 March 1940.",
    biographyNote:
      "Known as Sher-e-Bangla (Lion of Bengal), he championed agrarian debt relief and rural education in Bengal alongside his role in 1940.",
    keyEvents: ["Bengal Premiership (1937)", "Moved Lahore Resolution (23 March 1940)"],
    image: MOVEMENT_IMAGES.akFazlulHuq,
    source: "All-India Muslim League 1940 Proceedings",
  },
  {
    id: "khaliquzzaman",
    name: "Chaudhry Khaliquzzaman",
    dates: "1889 — 1973",
    role: "United Provinces Leader & Seconder of the Lahore Resolution",
    contribution:
      "Led Muslim League negotiations in the pivotal United Provinces after the 1937 ministry crisis and seconded the Lahore Resolution in March 1940.",
    biographyNote:
      "Later served as Organizer and President of the Pakistan Muslim League following independence.",
    keyEvents: ["UP Ministry Crisis (1937)", "Seconded Lahore Resolution (1940)", "Pathway to Pakistan Memoir"],
    image: MOVEMENT_IMAGES.khaliquzzaman,
    source: "Chaudhry Khaliquzzaman, Pathway to Pakistan",
  },
  {
    id: "sir-syed",
    name: "Sir Syed Ahmad Khan",
    dates: "1817 — 1898",
    role: "19th-Century Educational & Intellectual Pioneer",
    contribution:
      "Laid the pre-movement intellectual and educational foundations through the Aligarh Movement, warning early against majoritarian electoral exclusion.",
    biographyNote:
      "Died eight years before the Muslim League was founded, yet Aligarh graduates formed the core leadership of Muslim politics for the next half-century.",
    keyEvents: ["MAO College Aligarh (1875)", "Educational Conference (1886)", "Constitutional Warnings (1887–88)"],
    image: MOVEMENT_IMAGES.sirSyed,
    source: "Aligarh Muslim University Historical Archives",
  },
];

export const ARCHIVAL_DOCUMENTS: readonly ArchivalDocumentItem[] = [
  {
    id: "doc-lucknow-1916",
    title: "The Lucknow Pact",
    date: "December 1916",
    category: "Constitutional Agreement",
    shortDescription:
      "Joint Congress–Muslim League scheme of post-war constitutional reforms agreeing on separate electorates and provincial weightage.",
    historicalContext:
      "Represented the closest constitutional convergence between the Indian National Congress and the All-India Muslim League.",
    archiveSource: "National Archives of India / Pakistan",
    externalUrl: "https://en.wikipedia.org/wiki/Lucknow_Pact",
    transcriptionExcerpt:
      "No bill, nor any clause thereof, nor a resolution introduced by a non-official member affecting one or the other community, which question is to be determined by the members of that community in the Legislative Council concerned, shall be proceeded with, if three-fourths of the members of that community in the particular Council, Imperial or Provincial, oppose the bill or any clause thereof or the resolution.",
    attributionNote:
      "Authenticated historical constitutional clause, December 1916.",
  },
  {
    id: "doc-nehru-1928",
    title: "The Nehru Report (All-Parties Conference)",
    date: "August 1928",
    category: "Constitutional Proposal",
    shortDescription:
      "Committee report chaired by Motilal Nehru advocating Dominion Status, a unitary centre, and abolition of separate electorates.",
    historicalContext:
      "Its rejection of Jinnah's three Calcutta amendments in December 1928 fractured consensus and triggered the Fourteen Points.",
    archiveSource: "Constitution of India Archives",
    externalUrl: "https://en.wikipedia.org/wiki/Nehru_Report",
    transcriptionExcerpt:
      "There shall be no reservation of seats for any community in the Punjab and Bengal... Joint mixed electorates shall be the rule throughout India, with reservation of seats for minorities in proportion to their population in provinces where they are in a minority.",
    attributionNote:
      "Summary & clause extract from the 1928 Nehru Committee Report.",
  },
  {
    id: "doc-fourteen-points-1929",
    title: "Jinnah's Fourteen Points",
    date: "28 March 1929",
    category: "Constitutional Charter",
    shortDescription:
      "Fourteen constitutional principles presented by Muhammad Ali Jinnah in Delhi defining federal safeguards for Muslim India.",
    historicalContext:
      "Served as the unified Muslim League benchmark throughout the Round Table Conferences (1930–1932).",
    archiveSource: "All-India Muslim League Constitutional Records",
    externalUrl: "https://en.wikipedia.org/wiki/Fourteen_Points_of_Jinnah",
    transcriptionExcerpt:
      "1. The form of the future constitution should be federal, with the residuary powers vested in the provinces. 2. A uniform measure of autonomy shall be granted to all provinces... 4. In the Central Legislature, Muslim representation shall not be less than one-third.",
    attributionNote: "Verbatim opening clauses, Delhi, 28 March 1929.",
  },
  {
    id: "doc-allahabad-1930",
    title: "Allahabad Presidential Address (Allama Iqbal)",
    date: "29 December 1930",
    category: "Presidential Address",
    shortDescription:
      "Philosopher-poet Sir Muhammad Iqbal's address proposing a consolidated north-western Muslim-majority state.",
    historicalContext:
      "Delivered independently by Iqbal while Jinnah was in London, later shaping Muslim League ideological horizons.",
    archiveSource: "Iqbal Academy Pakistan",
    externalUrl: "https://en.wikipedia.org/wiki/Allahabad_Address",
    transcriptionExcerpt:
      "I would like to see the Punjab, North-West Frontier Province, Sind and Baluchistan amalgamated into a single State. Self-government within the British Empire or without the British Empire, the formation of a consolidated North-West Indian Muslim State appears to me to be the final destiny of the Muslims, at least of North-West India.",
    attributionNote: "Verified verbatim extract, 29 December 1930.",
  },
  {
    id: "doc-lahore-1940",
    title: "The Lahore Resolution",
    date: "23–24 March 1940",
    category: "Foundational Resolution",
    shortDescription:
      "Historic Muslim League resolution moved by A. K. Fazlul Huq in Lahore demanding independent states in Muslim-majority zones.",
    historicalContext:
      "Transformed the constitutional struggle from minority safeguards into the movement for sovereign statehood.",
    archiveSource: "National Archives of Pakistan",
    externalUrl: "https://en.wikipedia.org/wiki/Lahore_Resolution",
    transcriptionExcerpt:
      "Resolved that it is the considered view of this Session of the All India Muslim League that no constitutional plan would be workable in this country or acceptable to the Muslims unless it is designed on the following basic principles, viz., that geographically contiguous units are demarcated into regions which should be so constituted, with such territorial readjustments as may be necessary, that the areas in which the Muslims are numerically in a majority as in the North-Western and Eastern Zones of India, should be grouped to constitute 'Independent States' in which the constituent units shall be autonomous and sovereign.",
    attributionNote:
      "Authenticated core resolution text, Minto Park, Lahore, March 1940.",
  },
  {
    id: "doc-cabinet-mission-1946",
    title: "Cabinet Mission Statement",
    date: "16 May 1946",
    category: "British Constitutional Plan",
    shortDescription:
      "Three-tier federal grouping scheme (Groups A, B, and C) proposed by the British Cabinet Mission to preserve an Indian Union.",
    historicalContext:
      "Initially accepted by the Muslim League in June 1946 before disagreements over compulsory grouping led to collapse.",
    archiveSource: "UK Parliamentary & Transfer of Power Records",
    externalUrl: "https://en.wikipedia.org/wiki/1946_Cabinet_Mission_to_India",
    transcriptionExcerpt:
      "There should be a Union of India, embracing both British India and the States, which should deal with the following subjects: Foreign Affairs, Defence, and Communications... Provinces should be free to form Groups with executives and legislatures, and each Group could determine the Provincial subjects to be taken in common.",
    attributionNote: "Official Cabinet Mission Statement extract, 16 May 1946.",
  },
  {
    id: "doc-independence-act-1947",
    title: "Indian Independence Act 1947",
    date: "18 July 1947",
    category: "Parliamentary Statute",
    shortDescription:
      "Act of the British Parliament partitioning British India into the independent Dominions of Pakistan and India.",
    historicalContext:
      "Enacted the 3 June 1947 Plan into binding law ahead of 14–15 August independence.",
    archiveSource: "UK National Archives / Legislation.gov.uk",
    externalUrl: "https://www.legislation.gov.uk/ukpga/Geo6/10-11/30/contents",
    transcriptionExcerpt:
      "As from the fifteenth day of August, nineteen hundred and forty-seven, two independent Dominions shall be set up in India, to be known respectively as India and Pakistan.",
    attributionNote:
      "Section 1(1), Indian Independence Act 1947 (10 & 11 Geo. 6, c. 30).",
  },
  {
    id: "doc-constituent-assembly-1947",
    title: "Presidential Address to the Constituent Assembly",
    date: "11 August 1947",
    category: "Founding Address",
    shortDescription:
      "Muhammad Ali Jinnah's foundational address in Karachi defining equal citizenship, rule of law, and religious liberty.",
    historicalContext:
      "Delivered three days before Pakistan's independence upon Jinnah's election as Assembly President.",
    archiveSource: "National Assembly of Pakistan Official Transcript",
    externalUrl: "https://na.gov.pk/en/content.php?id=74",
    transcriptionExcerpt:
      "You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.",
    attributionNote: "Verbatim extract, National Assembly of Pakistan, 11 August 1947.",
  },
];

export const MOVEMENT_CLOSING = {
  label: "1906 — 1947 · ARCHIVE CONCLUSION",
  headline: "A MOVEMENT THAT CHANGED HISTORY.",
  supportingText:
    "From early constitutional demands and political negotiations to the creation of an independent state, the Pakistan Movement remains a defining chapter in the history of South Asia.",
  reflection:
    "What began in classrooms, legislative chambers, and provincial halls ended with a sovereign homeland—forged not by a single moment, but by decades of constitutional argument, organization, and collective resolve.",
  image: MOVEMENT_IMAGES.gulHassan1947,
} as const;
