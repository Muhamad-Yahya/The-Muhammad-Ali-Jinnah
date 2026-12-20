import type {
  ArchivalImage,
  HistoricalMoment,
  NavItem,
  VerifiedQuote,
  VerifiedStatistic,
} from "@/types/heritage";

export const SITE_BRAND = {
  name: "THE WORLD OF JINNAH",
  tagline: "DISCOVER THE MAN. EXPLORE THE LEGACY.",
  secondaryLine: "A LEGACY THAT SHAPED A NATION.",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/", sectionId: "hero" },
  { label: "Biography", href: "/biography", sectionId: "biography", route: "/biography" },
  { label: "Timeline", href: "/timeline", sectionId: "timeline", route: "/timeline" },
  { label: "Pakistan Movement", href: "/movement", sectionId: "movement", route: "/movement" },
  { label: "Speeches & Quotes", href: "/speeches", sectionId: "speeches", route: "/speeches" },
  { label: "People & Photos", href: "/gallery", sectionId: "gallery", route: "/gallery" },
] as const;

export const ARCHIVAL_IMAGES: Record<string, ArchivalImage> = {
  heroStudio1945: {
    id: "hero-studio-1945",
    src: "/images/jinnah/jinnah-hero-1945.png",
    width: 757,
    height: 993,
    alt: "Official studio portrait of Quaid-e-Azam Muhammad Ali Jinnah, c. 1945",
    title: "Official National Portrait",
    date: "c. 1945",
    caption:
      "Studio portrait of Muhammad Ali Jinnah distributed by the Press Information Department of Pakistan.",
    attribution: "Press Information Department of Pakistan",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Muhammad_Ali_Jinnah.png",
  },
  barrister1910: {
    id: "barrister-1910",
    src: "/images/jinnah/jinnah-1910.jpg",
    width: 1080,
    height: 1308,
    alt: "Portrait of Muhammad Ali Jinnah as a young barrister and legislator, c. 1910",
    title: "The Young Constitutionalist",
    date: "c. 1910",
    caption:
      "Early portrait of Muhammad Ali Jinnah during his distinguished legal and legislative career in Bombay.",
    attribution: "Archival reproduction (published 1945), Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mohammad_Ali_Jinnah,_1910.jpg",
  },
  withDina1930s: {
    id: "with-dina",
    src: "/images/jinnah/jinnah-dina.jpg",
    width: 1400,
    height: 1717,
    alt: "Muhammad Ali Jinnah seated outdoors beside his daughter Dina Wadia",
    title: "Jinnah and His Daughter Dina",
    date: "c. 1930s",
    caption:
      "Muhammad Ali Jinnah in a rare private moment outdoors with his daughter Dina.",
    attribution: "Archival Photograph, Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Dina_Wadia_with_her_father.jpg",
  },
  lahore1940: {
    id: "lahore-1940",
    src: "/images/jinnah/jinnah-lahore-1940.jpg",
    width: 1657,
    height: 1113,
    alt: "All-India Muslim League Working Group photographed in Lahore, March 1940",
    title: "The Lahore Resolution Session",
    date: "March 1940",
    caption:
      "Muhammad Ali Jinnah with leaders of the All-India Muslim League during the historic 27th Annual Session in Lahore.",
    attribution: "All-India Muslim League Archive, Wikimedia Commons",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:All_India_Muslim_League_Lahore_Resolution_Working_Group_March_1940.jpg",
  },
  delhi1943: {
    id: "delhi-1943",
    src: "/images/jinnah/jinnah-delhi-1943.jpg",
    width: 750,
    height: 598,
    alt: "Muhammad Ali Jinnah addressing delegates at the Muslim League session in New Delhi, 1943",
    title: "Addressing the League in New Delhi",
    date: "1943",
    caption:
      "Jinnah speaking beneath banners proclaiming Pakistan at the 1943 convention in New Delhi.",
    attribution: "Historical Archive Photo 429-8, Wikimedia Commons",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Jinnah_addresses_the_delegates_to_the_Moslem_Political_Convention_held_in_New_Delhi_during_1943_(Photo_429-8).jpg",
  },
  jinnahCap1945: {
    id: "jinnah-cap-1945",
    src: "/images/jinnah/jinnah-portrait-1945.jpg",
    width: 650,
    height: 853,
    alt: "Muhammad Ali Jinnah wearing the black karakul Jinnah cap, 1945",
    title: "The Quaid in Karakul Cap",
    date: "1945",
    caption:
      "Portrait of Muhammad Ali Jinnah in the karakul cap that became an enduring emblem of Pakistani statehood.",
    attribution: "Archival Portrait, Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah1945c.jpg",
  },
  mountbatten1947: {
    id: "mountbatten-1947",
    src: "/images/jinnah/jinnah-mountbatten-1947.jpg",
    width: 1300,
    height: 1001,
    alt: "Muhammad Ali Jinnah with Lord Louis Mountbatten and Lady Edwina Mountbatten during 1947 independence talks",
    title: "Transfer of Power Negotiations",
    date: "1947",
    caption:
      "Muhammad Ali Jinnah with Viceroy Lord Mountbatten and Lady Mountbatten ahead of the transfer of power.",
    attribution: "No. 9 Army Film & Photographic Unit / Imperial War Museum",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mountbatten_Jinnah.jpg",
  },
};

export const HISTORICAL_MOMENTS: readonly HistoricalMoment[] = [
  {
    id: "early-life-legal",
    index: "01",
    period: "1876 – 1906",
    location: "Karachi · London · Bombay",
    category: "Early Life & Legal Career",
    title: "The Precision of the Bar",
    summary:
      "Born in Karachi on 25 December 1876, Muhammad Ali Jinnah travelled to London at sixteen and was called to the Bar at Lincoln's Inn in 1896, building one of Bombay's most respected legal practices.",
    historicalContext:
      "Trained in English constitutional law at Lincoln's Inn, Jinnah carried courtroom discipline and rigorous legal reasoning into every political negotiation of his life.",
    sourceNote: "Stanley Wolpert, Jinnah of Pakistan (Oxford University Press)",
    image: ARCHIVAL_IMAGES.barrister1910,
  },
  {
    id: "muslim-league-leadership",
    index: "02",
    period: "1913 – 1937",
    location: "Bombay · Lucknow · London",
    category: "Constitutional Leadership",
    title: "Steward of the Muslim League",
    summary:
      "Joining the All-India Muslim League in 1913, Jinnah brokered the 1916 Lucknow Pact and later returned from London in the 1930s to reorganize the League into a disciplined national movement.",
    historicalContext:
      "Elected permanent President of the All-India Muslim League, he transformed a fragmented political body into the unified voice of South Asia's Muslims.",
    sourceNote: "Hector Bolitho, Jinnah: Creator of Pakistan (John Murray)",
    image: ARCHIVAL_IMAGES.withDina1930s,
  },
  {
    id: "lahore-resolution",
    anchorId: "movement",
    index: "03",
    period: "22–24 March 1940",
    location: "Minto Park, Lahore",
    category: "The Pakistan Movement",
    title: "The Lahore Resolution",
    summary:
      "Presiding over the 27th Annual Session of the All-India Muslim League at Minto Park, Lahore, Jinnah articulated the constitutional case for sovereign Muslim-majority homelands.",
    historicalContext:
      "Adopted on 23 March 1940, the Lahore Resolution redefined the political horizon of the subcontinent and set the course toward Pakistan's independence.",
    sourceNote: "All-India Muslim League 27th Annual Session Proceedings, March 1940",
    image: ARCHIVAL_IMAGES.lahore1940,
  },
  {
    id: "mass-mandate",
    index: "04",
    period: "1943 – 1946",
    location: "New Delhi · Subcontinent",
    category: "Electoral Mandate",
    title: "A Mandate Forged by Ballot",
    summary:
      "Through relentless public mobilization from Delhi to Bengal and Punjab, Jinnah led the Muslim League to a sweeping electoral victory in the 1945–46 provincial and central polls.",
    historicalContext:
      "In the 1945–46 general elections, the All-India Muslim League won every Muslim seat in the Central Legislative Assembly, proving its democratic mandate.",
    sourceNote: "National Archives of Pakistan / 1945–46 Election Records",
    image: ARCHIVAL_IMAGES.delhi1943,
  },
  {
    id: "independence-governor-general",
    index: "05",
    period: "14–15 August 1947",
    location: "Karachi",
    category: "Independence & Statehood",
    title: "Birth of Pakistan & First Governor-General",
    summary:
      "On 14 August 1947, the sovereign state of Pakistan came into being. On 15 August 1947, Muhammad Ali Jinnah took the oath as Pakistan's first Governor-General in Karachi.",
    historicalContext:
      "Having presided over the Constituent Assembly on 11 August 1947, Jinnah dedicated his final year to building Pakistan's civil institutions, economy, and constitutional foundations.",
    sourceNote: "National Assembly of Pakistan & Cabinet Division Records, 1947",
    image: ARCHIVAL_IMAGES.mountbatten1947,
  },
];

export const VERIFIED_STATISTICS: readonly VerifiedStatistic[] = [
  {
    id: "birth-year",
    numericTarget: 1876,
    displayValue: "1876",
    subDate: "25 December 1876",
    label: "Birth of Muhammad Ali Jinnah",
    detail:
      "Born at Wazir Mansion in Karachi, British India, to Jinnahbhai Poonja and Mithibai.",
    source: "Government of Pakistan Official Biography",
  },
  {
    id: "lahore-year",
    numericTarget: 1940,
    displayValue: "1940",
    subDate: "23 March 1940",
    label: "Adoption of the Lahore Resolution",
    detail:
      "Historic resolution passed at Minto Park, Lahore, charting the demand for an independent homeland.",
    source: "All-India Muslim League Session Records, 1940",
  },
  {
    id: "independence-year",
    numericTarget: 1947,
    displayValue: "1947",
    subDate: "14 & 15 August 1947",
    label: "Independence & First Governor-General",
    detail:
      "Pakistan achieved sovereignty on 14 August 1947; Jinnah was sworn in as its first Governor-General on 15 August 1947.",
    source: "Constituent Assembly of Pakistan Records",
  },
  {
    id: "passing-year",
    numericTarget: 1948,
    displayValue: "1948",
    subDate: "11 September 1948",
    label: "Passing of Quaid-e-Azam",
    detail:
      "Passed away in Karachi thirteen months after independence, leaving a sovereign nation established on constitutional ideals.",
    source: "National Archives of Pakistan",
  },
];

export const VERIFIED_QUOTES: readonly VerifiedQuote[] = [
  {
    id: "constituent-assembly-1947",
    excerpt:
      "You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.",
    speechTitle: "Presidential Address to the Constituent Assembly of Pakistan",
    date: "11 August 1947",
    location: "Karachi",
    context:
      "Delivered three days before independence upon his election as President of Pakistan's first Constituent Assembly, articulating equal citizenship and religious freedom.",
    source: "National Assembly of Pakistan Official Transcript",
    sourceUrl: "https://na.gov.pk/en/content.php?id=74",
  },
  {
    id: "lahore-stadium-1947",
    excerpt:
      "There is no power on earth that can undo Pakistan. It has come to stay.",
    speechTitle: "Public Address at University Stadium",
    date: "30 October 1947",
    location: "Lahore",
    context:
      "Spoken before a vast gathering during the acute post-partition refugee crisis, rallying the citizens of the newly independent state toward resolve and reconstruction.",
    source: "Quaid-e-Azam Muhammad Ali Jinnah: Speeches and Statements (1947–48)",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "malir-regiments-1948",
    excerpt:
      "With faith, discipline and selfless devotion to duty, there is nothing worthwhile that you cannot achieve.",
    speechTitle:
      "Address to Officers and Men of the 5th Heavy Ack Ack and 6th Light Ack Ack Regiments",
    date: "21 February 1948",
    location: "Malir, Karachi",
    context:
      "Delivered while inspecting the armed forces in Malir, underscoring moral purpose, institutional discipline, and public service.",
    source: "Quaid-e-Azam Muhammad Ali Jinnah: Speeches as Governor-General",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "karachi-motto-1947",
    excerpt:
      "But I have no doubt that with Unity, Faith and Discipline we will compare with any nation of the world. We must have faith, unity and discipline.",
    speechTitle: "Public Address in Karachi",
    date: "28 December 1947",
    location: "Karachi",
    context:
      "Reaffirming the three foundational civic principles—Faith, Unity, and Discipline—that became Pakistan's enduring national motto.",
    source: "Official Speeches and Statements of Quaid-e-Azam (1947–48)",
    sourceUrl: "https://en.wikipedia.org/wiki/Faith,_Unity,_Discipline",
  },
];

export const GALLERY_PLATES: readonly ArchivalImage[] = [
  {
    ...ARCHIVAL_IMAGES.heroStudio1945,
    aspectClass: "aspect-[3/4]",
  },
  {
    ...ARCHIVAL_IMAGES.lahore1940,
    aspectClass: "aspect-[4/3]",
  },
  {
    ...ARCHIVAL_IMAGES.barrister1910,
    aspectClass: "aspect-[4/5]",
  },
  {
    ...ARCHIVAL_IMAGES.mountbatten1947,
    aspectClass: "aspect-[4/3]",
  },
  {
    ...ARCHIVAL_IMAGES.jinnahCap1945,
    aspectClass: "aspect-[3/4]",
  },
  {
    ...ARCHIVAL_IMAGES.delhi1943,
    aspectClass: "aspect-[5/4]",
  },
];
