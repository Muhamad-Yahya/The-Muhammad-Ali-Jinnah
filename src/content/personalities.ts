import type { ExhibitionPersonality } from "@/types/heritage";

export const EXHIBITION_PERSONALITIES: readonly ExhibitionPersonality[] = [
  {
    id: "jinnah",
    name: "Muhammad Ali Jinnah",
    honorific: "Quaid-e-Azam · Founder of Pakistan",
    dates: "1876 — 1948",
    role: "President, All-India Muslim League & First Governor-General of Pakistan",
    roleGroup: "Founding Leadership",
    intro:
      "A Lincoln's Inn barrister and constitutional statesman who guided the All-India Muslim League from minority safeguards in a united India to the sovereign establishment of Pakistan on 14 August 1947.",
    contributions:
      "Served in the Imperial Legislative Council, brokered the 1916 Lucknow Pact, formulated the 1929 Fourteen Points, reorganized the Muslim League into a mass movement in the late 1930s, led the Pakistan Movement through the 1945–46 elections and Cabinet Mission talks, and inaugurated Pakistan's Constituent Assembly and State Bank.",
    relationshipToJinnah:
      "Central subject of THE WORLD OF JINNAH and founding leader around whom these historical portraits, correspondence, and speeches converge.",
    relatedPeopleIds: ["iqbal", "liaquat", "fatima-jinnah", "fazlul-huq"],
    eventIds: [
      "birth-1876",
      "lincolns-inn-1896",
      "lucknow-1916",
      "patna-1938",
      "lahore-1940",
      "gandhi-jinnah-1944",
      "simla-1945",
      "cabinet-mission-1946",
      "independence-1947",
      "final-months-1948",
    ],
    portraitPhotoId: "photo-hero-studio-1945",
    sourceTitle: "Stanley Wolpert, Jinnah of Pakistan (Oxford University Press, 1984)",
    sourceUrl: "https://en.wikipedia.org/wiki/Muhammad_Ali_Jinnah",
    internalHref: "/biography",
  },
  {
    id: "iqbal",
    name: "Allama Muhammad Iqbal",
    honorific: "Shair-e-Mashriq · Philosopher-Poet",
    dates: "1877 — 1938",
    role: "Philosopher, Poet & President of the 1930 Allahabad Session",
    roleGroup: "Intellectual Pioneers",
    intro:
      "One of South Asia's towering twentieth-century philosophers and poets, whose Urdu and Persian works inspired Muslim intellectual renewal alongside a vision of political self-determination.",
    contributions:
      "Delivered the landmark 29 December 1930 Presidential Address at Allahabad proposing a consolidated north-western Indian Muslim state (Punjab, NWFP, Sindh, and Balochistan) and authored the 1936–1937 letters urging Jinnah to lead a reorganized Muslim League.",
    relationshipToJinnah:
      "Did not attend the 1940 Lahore Session (having passed away in April 1938), yet Jinnah published Iqbal's letters in 1943 and credited his philosophical clarity with influencing the Lahore demand.",
    relatedPeopleIds: ["jinnah", "sir-syed", "liaquat"],
    eventIds: ["allahabad-1930", "patna-1938", "lahore-1940"],
    portraitPhotoId: "photo-iqbal",
    sourceTitle: "Iqbal Academy Pakistan / Letters of Iqbal to Jinnah (1943)",
    sourceUrl: "https://en.wikipedia.org/wiki/Muhammad_Iqbal",
  },
  {
    id: "liaquat",
    name: "Nawabzada Liaquat Ali Khan",
    honorific: "Quaid-e-Millat · First Prime Minister of Pakistan",
    dates: "1895 — 1951",
    role: "General Secretary, All-India Muslim League (1936–1947)",
    roleGroup: "Founding Leadership",
    intro:
      "Jinnah's closest organizational deputy during the pivotal decade preceding Independence and Pakistan's first Prime Minister following August 1947.",
    contributions:
      "Travelled to London to persuade Jinnah to return to Indian politics in 1934, built the League's administrative machinery across provinces, managed the 1945–46 election campaign, and represented the League as Finance Member in the 1946–47 Interim Government.",
    relationshipToJinnah:
      "Served as Jinnah's chief administrative lieutenant and trusted partner from the 1936 Bombay reorganization through the founding year of Pakistan.",
    relatedPeopleIds: ["jinnah", "iqbal", "khaliquzzaman"],
    eventIds: ["patna-1938", "lahore-1940", "cabinet-mission-1946", "independence-1947", "final-months-1948"],
    portraitPhotoId: "photo-liaquat-1945",
    sourceTitle: "National Archives of Pakistan Biographical Record",
    sourceUrl: "https://en.wikipedia.org/wiki/Liaquat_Ali_Khan",
  },
  {
    id: "fatima-jinnah",
    name: "Mohtarma Fatima Jinnah",
    honorific: "Madar-e-Millat · Mother of the Nation",
    dates: "1893 — 1967",
    role: "Dental Surgeon, Women's Leader & Close Companion",
    roleGroup: "Family & Women's Movement",
    intro:
      "Qualified as a dental surgeon in Calcutta in 1923, Fatima Jinnah closed her private practice after 1929 to stand beside her brother Muhammad Ali Jinnah throughout his political and personal trials.",
    contributions:
      "Organized Muslim women's political participation via the All-India Muslim League Women's Sub-Committee, accompanied Jinnah to the 1940 Lahore Session and across 1947–48 provincial tours, led Muhajir relief committees, and authored the memoir 'My Brother.'",
    relationshipToJinnah:
      "Jinnah's younger sister, household custodian, closest confidante, and caregiver during his final months in Ziarat, Quetta, and Karachi.",
    relatedPeopleIds: ["jinnah"],
    eventIds: ["lahore-1940", "independence-1947", "final-months-1948"],
    portraitPlaceholderNote:
      "An authenticated solo public-domain archival photograph of Mohtarma Fatima Jinnah is pending verification. In keeping with strict historical authenticity rules, modern museum wax-figure photographs are excluded.",
    sourceTitle: "Fatima Jinnah, My Brother (Quaid-e-Azam Academy, 1987)",
    sourceUrl: "https://en.wikipedia.org/wiki/Fatima_Jinnah",
    internalHref: "/biography#chapter-07",
  },
  {
    id: "sir-syed",
    name: "Sir Syed Ahmad Khan",
    dates: "1817 — 1898",
    role: "Educational Reformer & Pioneer of the Aligarh Movement",
    roleGroup: "Intellectual Pioneers",
    intro:
      "Nineteenth-century jurist, writer, and educator who championed modern scientific schooling and civic confidence for South Asian Muslims in the aftermath of 1857.",
    contributions:
      "Founded the Scientific Society (1864), the Muhammadan Anglo-Oriental College at Aligarh (1875), and the All-India Muhammadan Educational Conference (1886). Raised early constitutional concerns regarding pure majoritarian elections in a multi-community empire.",
    relationshipToJinnah:
      "Passed away eight years before the Muslim League was founded, yet the Aligarh generation he educated formed the backbone of Muslim League leadership across Jinnah's lifetime.",
    relatedPeopleIds: ["iqbal", "aga-khan"],
    eventIds: ["aligarh-1875", "simla-dacca-1906"],
    portraitPhotoId: "photo-sir-syed",
    sourceTitle: "Aligarh Muslim University Historical Archives",
    sourceUrl: "https://en.wikipedia.org/wiki/Syed_Ahmad_Khan",
  },
  {
    id: "fazlul-huq",
    name: "A. K. Fazlul Huq",
    honorific: "Sher-e-Bangla · Lion of Bengal",
    dates: "1873 — 1962",
    role: "Premier of Bengal & Mover of the Lahore Resolution",
    roleGroup: "League & Regional Leaders",
    intro:
      "Eminent Bengali lawyer, orator, and peasant-rights leader who served as Premier of Bengal (1937–1943) and played a central constitutional role in 1940.",
    contributions:
      "Formally moved the historic Lahore Resolution before the 27th Annual Session of the All-India Muslim League at Minto Park on 23 March 1940, alongside advancing rural education and debt relief legislation in Bengal.",
    relationshipToJinnah:
      "Allied with Jinnah during the 1940 Lahore Session despite later political disagreements over coalition autonomy and Defence Council participation.",
    relatedPeopleIds: ["jinnah", "khaliquzzaman", "suhrawardy"],
    eventIds: ["lahore-1940"],
    portraitPhotoId: "photo-fazlul-huq",
    sourceTitle: "All-India Muslim League 27th Session Proceedings (1940)",
    sourceUrl: "https://en.wikipedia.org/wiki/A._K._Fazlul_Huq",
  },
  {
    id: "khaliquzzaman",
    name: "Chaudhry Khaliquzzaman",
    dates: "1889 — 1973",
    role: "United Provinces Leader & Seconder of the Lahore Resolution",
    roleGroup: "League & Regional Leaders",
    intro:
      "Aligarh-educated lawyer and veteran of the Khilafat Movement who emerged as a key Muslim League strategist in the United Provinces after the 1937 provincial elections.",
    contributions:
      "Led negotiations during the pivotal 1937 UP coalition ministry crisis, seconded the Lahore Resolution in March 1940, and later served as President of the Pakistan Muslim League (1948–1950).",
    relationshipToJinnah:
      "Close provincial collaborator during the League's post-1937 revival and author of the primary memoir 'Pathway to Pakistan.'",
    relatedPeopleIds: ["jinnah", "liaquat", "fazlul-huq"],
    eventIds: ["patna-1938", "lahore-1940"],
    portraitPhotoId: "photo-khaliquzzaman",
    sourceTitle: "Chaudhry Khaliquzzaman, Pathway to Pakistan (1961)",
    sourceUrl: "https://en.wikipedia.org/wiki/Chaudhry_Khaliquzzaman",
  },
  {
    id: "suhrawardy",
    name: "Huseyn Shaheed Suhrawardy",
    dates: "1892 — 1963",
    role: "Premier of Bengal (1946–47) & Mover of the 1946 Delhi Resolution",
    roleGroup: "League & Regional Leaders",
    intro:
      "Oxford-educated barrister and decisive Bengali organizer who delivered the Muslim League's overwhelming Bengal victory in the 1946 provincial elections.",
    contributions:
      "Moved the April 1946 Delhi Convention Resolution revising the Lahore formula toward a unified sovereign state of Pakistan, and later served as Pakistan's fifth Prime Minister (1956–1957).",
    relationshipToJinnah:
      "Key Bengal ally in 1946, photographed together in Calcutta; later engaged in complex talks over a proposed united Bengal prior to partition.",
    relatedPeopleIds: ["jinnah", "fazlul-huq"],
    eventIds: ["cabinet-mission-1946"],
    portraitPhotoId: "photo-suhrawardy-jinnah-1946",
    sourceTitle: "Proceedings of the Delhi Muslim League Legislators' Convention (1946)",
    sourceUrl: "https://en.wikipedia.org/wiki/Huseyn_Shaheed_Suhrawardy",
  },
  {
    id: "aga-khan",
    name: "Sir Sultan Muhammad Shah, Aga Khan III",
    dates: "1877 — 1957",
    role: "Leader of the 1906 Simla Deputation & First President of the Muslim League",
    roleGroup: "Founding Leadership",
    intro:
      "48th Imam of the Nizari Ismaili community, statesman, and President of the League of Nations Assembly (1937–1938) who helped institutionalize Muslim constitutional representation.",
    contributions:
      "Led the 35-member Simla Deputation to Viceroy Lord Minto on 1 October 1906 seeking separate electorates, and served as the All-India Muslim League's first permanent President from 1906 to 1912.",
    relationshipToJinnah:
      "Collaborated across constitutional forums including the London Round Table Conferences (1930–1932), advocating Muslim educational institutions such as Aligarh Muslim University.",
    relatedPeopleIds: ["sir-syed", "jinnah"],
    eventIds: ["simla-dacca-1906"],
    portraitPhotoId: "photo-aga-khan-iii",
    sourceTitle: "Britannica & All-India Muslim League Founding Records (1906)",
    sourceUrl: "https://en.wikipedia.org/wiki/Aga_Khan_III",
  },
];
