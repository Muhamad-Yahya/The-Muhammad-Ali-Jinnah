import { ARCHIVAL_IMAGES } from "@/content/jinnah-homepage";
import type {
  TimelineMilestone,
  TimelinePeriod,
} from "@/types/heritage";

export const TIMELINE_HERO = {
  label: "A JOURNEY THROUGH HISTORY",
  heading: "72 YEARS. A NATION'S STORY.",
  supportingText:
    "Explore the defining moments of Muhammad Ali Jinnah's life, political leadership, and the historic movement that led to the creation of Pakistan.",
  spanLabel: "1876 — 1948",
  ctaLabel: "EXPLORE THE TIMELINE",
  portrait: ARCHIVAL_IMAGES.heroStudio1945,
} as const;

export const TIMELINE_PERIODS: readonly TimelinePeriod[] = [
  {
    id: "period-1876-1896",
    range: "1876 — 1896",
    title: "Early Life and Education",
    subtitle:
      "From Karachi's maritime merchant quarter to Lincoln's Inn in London, where parliamentary observation and legal training forged a constitutionalist.",
    surface: "ivory",
  },
  {
    id: "period-1896-1913",
    range: "1896 — 1913",
    title: "The Making of a Barrister and Early Political Career",
    subtitle:
      "Establishing an independent legal practice in Bombay while entering the Indian National Congress and the Imperial Legislative Council.",
    surface: "emerald",
  },
  {
    id: "period-1913-1934",
    range: "1913 — 1934",
    title: "Political Leadership and Constitutional Struggles",
    subtitle:
      "From brokering the 1916 Lucknow Pact to drafting the Fourteen Points, attending the Round Table Conferences, and practicing in London.",
    surface: "ivory",
  },
  {
    id: "period-1934-1940",
    range: "1934 — 1940",
    title: "Return to Leadership and Political Mobilization",
    subtitle:
      "Reorganizing the All-India Muslim League into a disciplined mass movement across the provinces after the 1937 elections.",
    surface: "forest",
  },
  {
    id: "period-1940-1947",
    range: "1940 — 1947",
    title: "The Pakistan Movement",
    subtitle:
      "From the Lahore Resolution through wartime missions, bilateral talks, general elections, and transfer-of-power negotiations.",
    surface: "emerald",
  },
  {
    id: "period-1947-1948",
    range: "1947 — 1948",
    title: "Founding Pakistan and Final Years",
    subtitle:
      "Establishing sovereign institutions as Pakistan's first Governor-General while enduring concealed illness until September 1948.",
    surface: "ivory",
  },
] as const;

export const TIMELINE_MILESTONES: readonly TimelineMilestone[] = [
  {
    id: "birth-karachi-1876",
    year: "1876",
    yearNumeric: 1876,
    dateLabel: "25 December 1876",
    periodId: "period-1876-1896",
    title: "Birth in Karachi",
    category: "Personal Life",
    emphasis: "major",
    location: "Wazir Mansion, Kharadar, Karachi",
    summary:
      "Born to Jinnahbhai Poonja and Mithibai in a Gujarati mercantile household settled in Karachi's growing port district.",
    description: [
      "Muhammad Ali Jinnah was born on 25 December 1876 at Wazir Mansion in Kharadar, Karachi, then part of the Bombay Presidency in British India. He was the eldest of seven children in an Ismaili Khoja family originally from Paneli Moti in the princely state of Gondal, Kathiawar.",
      "His father, Jinnahbhai Poonja, had moved to Karachi to benefit from the city's maritime trade expansion following the opening of the Suez Canal in 1869. Growing up in a multilingual commercial household exposed young Muhammad Ali early to Gujarati, Kutchi, Sindhi, and English civic institutions.",
    ],
    jinnahRole:
      "Eldest child in a disciplined merchant household whose early stability made overseas education possible.",
    significance:
      "Karachi's cosmopolitan port culture and merchant discipline shaped Jinnah's lifelong cosmopolitanism, self-reliance, and civic outlook.",
    image: {
      id: "tl-gujarati-interview",
      src: "/images/jinnah/jinnah-gujarati-interview.jpg",
      width: 1773,
      height: 1099,
      alt: "Handwritten Gujarati questionnaire answered by Muhammad Ali Jinnah reflecting his native family tongue",
      title: "Handwritten Gujarati Questionnaire",
      date: "Archival Document",
      caption:
        "Jinnah's handwritten replies in Gujarati — the language of his Kathiawar-born household — citing 'Never despair' as his motto.",
      attribution: "Archival Document, Wikimedia Commons",
      license: "Public domain",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Gujarati_interview_of_M.A._Jinnah.jpg",
    },
    sources: [
      {
        title: "Jinnah of Pakistan",
        authorOrInstitution: "Stanley Wolpert (Oxford University Press, 1984)",
      },
      {
        title: "My Brother",
        authorOrInstitution: "Fatima Jinnah (Quaid-e-Azam Academy, 1987)",
      },
    ],
    relatedEvents: ["sindh-madrasa-1887", "emibai-london-1892"],
  },
  {
    id: "sindh-madrasa-1887",
    year: "1887",
    yearNumeric: 1887,
    dateLabel: "4 July 1887",
    periodId: "period-1876-1896",
    title: "Enrollment at Sindh Madrasatul Islam",
    category: "Personal Life",
    emphasis: "standard",
    location: "Karachi · Brief interlude in Bombay",
    summary:
      "After brief primary schooling in Karachi and Bombay's Gokuldas Tejpal School, Jinnah entered Sindh Madrasatul Islam.",
    description: [
      "In 1887, Jinnah spent several months with relatives in Bombay attending the Gokuldas Tejpal Primary School before returning to Karachi. On 4 July 1887, he was admitted to Sindh Madrasatul Islam, founded in 1885 by Hassanally Effendi.",
      "He later transferred to the Christian Missionary Society High School in Karachi. Sindh Madrasatul Islam left an enduring impression on him: in his 1939 will, he bequeathed a third of his residuary estate to the institution.",
    ],
    jinnahRole:
      "Student who received modern English and civic instruction in Karachi's foremost Muslim educational foundation.",
    significance:
      "Laid the academic foundation for his fluency in English and readiness to enter legal study in London.",
    sources: [
      {
        title: "Sindh Madrasatul Islam Admission Register (1887)",
        authorOrInstitution: "Sindh Madressatul Islam University Archives",
      },
    ],
    relatedEvents: ["birth-karachi-1876", "lincolns-inn-1893-1896"],
  },
  {
    id: "emibai-london-1892",
    year: "1892",
    yearNumeric: 1892,
    dateLabel: "1892 — Early 1893",
    periodId: "period-1876-1896",
    title: "Marriage to Emibai & Journey to England",
    category: "Personal Life",
    emphasis: "standard",
    location: "Paneli, Kathiawar · Karachi · London",
    summary:
      "Married Emibai prior to departing at sixteen for a commercial apprenticeship in London arranged through Frederick Leigh Croft.",
    description: [
      "In early 1892, before he sailed for England, Jinnah's mother arranged his marriage to Emibai, a young bride from Paneli Moti, in accordance with family custom before a long sea voyage.",
      "Offered an apprenticeship at the London office of Douglas Graham and Company through family business associate Frederick Leigh Croft, Jinnah departed for England in late 1892 or early 1893. While he was in London, both Emibai (in 1893) and his mother Mithibai passed away, leaving him deeply bereaved during his student years.",
    ],
    jinnahRole:
      "Sixteen-year-old apprentice who chose intellectual self-transformation in London over routine mercantile work.",
    significance:
      "Marked Jinnah's decisive transition from provincial Karachi commerce to the heart of British legal and parliamentary life.",
    sources: [
      {
        title: "Jinnah of Pakistan",
        authorOrInstitution: "Stanley Wolpert (Oxford University Press, 1984)",
      },
      {
        title: "Jinnah: Creator of Pakistan",
        authorOrInstitution: "Hector Bolitho (John Murray, 1954)",
      },
    ],
    relatedEvents: ["lincolns-inn-1893-1896", "ruttie-dina-1918-1919"],
  },
  {
    id: "lincolns-inn-1893-1896",
    year: "1893–1896",
    yearNumeric: 1893,
    dateLabel: "June 1893 — 29 April 1896",
    periodId: "period-1876-1896",
    title: "Lincoln's Inn & Call to the English Bar",
    category: "Personal Life",
    emphasis: "major",
    location: "The Honourable Society of Lincoln's Inn, London",
    summary:
      "Admitted to Lincoln's Inn in June 1893, Jinnah mastered constitutional law and was called to the Bar at age nineteen.",
    description: [
      "Leaving his commercial apprenticeship behind, Jinnah entered the Honourable Society of Lincoln's Inn in June 1893. Alongside formal legal dinners and examinations, he spent long hours in the British Museum reading room and followed House of Commons debates during Dadabhai Naoroji's historic tenure as the first Indian Member of Parliament.",
      "On 29 April 1896, at just nineteen years of age, Muhammad Ali Jinnah was called to the Bar — becoming one of the youngest Indians ever admitted as an English barrister.",
    ],
    jinnahRole:
      "Law student who absorbed British parliamentary procedure, civil liberties jurisprudence, and constitutional debate.",
    significance:
      "His Lincoln's Inn training provided the constitutional vocabulary and courtroom precision that defined his entire political career.",
    image: {
      id: "tl-lincolns-inn",
      src: "/images/jinnah/lincolns-inn.jpg",
      width: 2816,
      height: 2112,
      alt: "Historic buildings of the Honourable Society of Lincoln's Inn in London",
      title: "Lincoln's Inn, London",
      date: "Est. 1422 · Jinnah's Inn (1893–1896)",
      caption:
        "The Honourable Society of Lincoln's Inn, where Jinnah studied law from June 1893 until his call to the Bar on 29 April 1896.",
      attribution: "Public Domain Archive, Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lincolns_Inn_1.jpg",
    },
    sources: [
      {
        title: "Lincoln's Inn Black Books & Call Registers (1893–1896)",
        authorOrInstitution: "Honourable Society of Lincoln's Inn",
      },
    ],
    relatedEvents: ["bombay-bar-1896", "congress-calcutta-1906"],
  },
  {
    id: "bombay-bar-1896",
    year: "1896",
    yearNumeric: 1896,
    dateLabel: "24 August 1896",
    periodId: "period-1896-1913",
    title: "Return to India & Enrollment at the Bombay High Court",
    category: "Personal Life",
    emphasis: "standard",
    location: "Bombay High Court",
    summary:
      "Returning home amid family financial hardship, Jinnah enrolled at the Bombay High Court and built a preeminent legal practice.",
    description: [
      "Upon returning to India in 1896, Jinnah found his father's business in financial ruin and the family relocated to Bombay. Choosing independent legal practice over commercial rescue, he enrolled as an advocate of the Bombay High Court on 24 August 1896 — then its sole Muslim barrister.",
      "After three lean years waiting for briefs, his temporary appointment as Presidency Magistrate in Bombay in 1900 established his reputation. Declining a permanent judicial post, he rose to become one of Bombay's leading constitutional, commercial, and appellate counsel.",
    ],
    jinnahRole:
      "Independent barrister who built financial self-sufficiency and fearless courtroom authority without patronage.",
    significance:
      "His stature at the Bombay Bar gave him the financial independence to enter national politics without relying on party funds or official favour.",
    sources: [
      {
        title: "Roll of Advocates, Bombay High Court (1896)",
        authorOrInstitution: "Bombay High Court Historical Records",
      },
    ],
    relatedEvents: ["lincolns-inn-1893-1896", "congress-calcutta-1906"],
  },
  {
    id: "congress-calcutta-1906",
    year: "1906",
    yearNumeric: 1906,
    dateLabel: "December 1906",
    periodId: "period-1896-1913",
    title: "Calcutta Congress Session & Early Political Participation",
    category: "Political Journey",
    emphasis: "standard",
    location: "Calcutta",
    summary:
      "Attended the 1906 Indian National Congress session as private secretary to Dadabhai Naoroji, advocating constitutional self-government.",
    description: [
      "In December 1906, while the All-India Muslim League was separately founded in Dacca by Nawab Salimullah and Aga Khan III, Jinnah attended the Calcutta session of the Indian National Congress as honorary private secretary to Congress President Dadabhai Naoroji.",
      "At this stage, Jinnah opposed separate communal electorates and aligned with moderate constitutional nationalists such as Gopal Krishna Gokhale and Pherozeshah Mehta, arguing for unified Indian political advancement.",
    ],
    jinnahRole:
      "Young Bombay delegate and secretary to Dadabhai Naoroji, distinct from the League's original Dacca founders.",
    significance:
      "Marked Jinnah's entry onto the all-India political stage as a secular constitutionalist.",
    sources: [
      {
        title: "Indian National Congress 22nd Session Proceedings (1906)",
        authorOrInstitution: "National Archives of India",
      },
    ],
    relatedEvents: ["imperial-council-1910", "muslim-league-1913"],
  },
  {
    id: "imperial-council-1910",
    year: "1909–1910",
    yearNumeric: 1910,
    dateLabel: "1909 Reforms · Elected January 1910",
    periodId: "period-1896-1913",
    title: "Election to the Imperial Legislative Council",
    category: "Political Journey",
    emphasis: "major",
    location: "Calcutta & Delhi",
    summary:
      "Elected by the Muslim constituency of Bombay under the 1909 Morley–Minto Reforms, entering India's highest legislative body.",
    description: [
      "Following the Indian Councils Act of 1909 (Morley–Minto Reforms), which introduced expanded legislative representation, Jinnah was elected in January 1910 by the Muslim constituency of the Bombay Presidency to the Imperial Legislative Council.",
      "In the Council, he quickly earned respect across party lines for parliamentary mastery, defending Indian civil liberties, supporting Gokhale's Elementary Education Bill, and introducing the Mussalman Wakf Validating Bill.",
    ],
    jinnahRole:
      "Elected legislator representing Bombay Muslims while championing all-India civic and educational reforms.",
    significance:
      "Transformed Jinnah from a prominent Bombay lawyer into a recognized national parliamentarian.",
    image: ARCHIVAL_IMAGES.barrister1910,
    sources: [
      {
        title: "Proceedings of the Imperial Legislative Council (1910–1913)",
        authorOrInstitution: "Government of India Legislative Records",
      },
    ],
    relatedEvents: ["congress-calcutta-1906", "muslim-league-1913"],
  },
  {
    id: "muslim-league-1913",
    year: "1913",
    yearNumeric: 1913,
    dateLabel: "March – Autumn 1913",
    periodId: "period-1913-1934",
    title: "Mussalman Wakf Act & Joining the All-India Muslim League",
    category: "Political Journey",
    emphasis: "standard",
    location: "Delhi · London",
    summary:
      "Passed the Mussalman Wakf Validating Act in March 1913 and formally joined the All-India Muslim League later that year.",
    description: [
      "In March 1913, Jinnah secured passage of the Mussalman Wakf Validating Act — the first private member's bill enacted into law in British India — restoring the legal validity of Muslim family charitable endowments.",
      "Later in 1913 in London, persuaded by Maulana Mohammad Ali and Syed Wazir Hasan, Jinnah joined the All-India Muslim League on the express condition that loyalty to the League would never diminish his commitment to broader Indian self-government, holding dual membership in both Congress and League.",
    ],
    jinnahRole:
      "Legislator and bridge-builder holding simultaneous membership in Congress and the All-India Muslim League.",
    significance:
      "Positioned Jinnah uniquely to negotiate the 1916 constitutional convergence between India's two major political bodies.",
    sources: [
      {
        title: "The Sole Spokesman",
        authorOrInstitution: "Ayesha Jalal (Cambridge University Press, 1985)",
      },
    ],
    relatedEvents: ["imperial-council-1910", "lucknow-pact-1916"],
  },
  {
    id: "lucknow-pact-1916",
    year: "1916",
    yearNumeric: 1916,
    dateLabel: "December 1916",
    periodId: "period-1913-1934",
    title: "The Lucknow Pact",
    category: "Political Journey",
    emphasis: "major",
    location: "Lucknow, United Provinces",
    summary:
      "Brokered a landmark joint constitutional agreement between the Indian National Congress and the All-India Muslim League.",
    description: [
      "Presiding over the All-India Muslim League session in Lucknow in December 1916 simultaneously with the Congress session, Jinnah played the pivotal negotiating role in crafting the Lucknow Pact.",
      "Under the agreement, the Indian National Congress formally recognized separate Muslim electorates and minority weightage in provincial legislatures, while the Muslim League joined the Congress in demanding rapid constitutional self-rule from Britain. Gopal Krishna Gokhale earlier hailed Jinnah as 'the best ambassador of Hindu-Muslim unity.'",
    ],
    jinnahRole:
      "President of the Muslim League Lucknow session and primary constitutional architect of Congress–League consensus.",
    significance:
      "Represented the high-water mark of institutionalized Hindu–Muslim constitutional cooperation before the 1920s.",
    archivalExcerpt: {
      text: "Towards the Hindus our attitude should be of goodwill and brotherly feelings. Co-operation in the cause of our Motherland should be our guiding principle.",
      attribution:
        "Presidential Address, All-India Muslim League Session, Lucknow",
      source: "December 1916 Session Proceedings",
    },
    sources: [
      {
        title: "All-India Muslim League Lucknow Session Proceedings (Dec 1916)",
        authorOrInstitution: "National Archives of Pakistan",
      },
    ],
    relatedEvents: ["muslim-league-1913", "nagpur-break-1920"],
  },
  {
    id: "ruttie-dina-1918-1919",
    year: "1918–1919",
    yearNumeric: 1918,
    dateLabel: "19 April 1918 & 15 August 1919",
    periodId: "period-1913-1934",
    title: "Marriage to Rattanbai Petit & Birth of Dina",
    category: "Personal Life",
    emphasis: "standard",
    location: "Bombay · London",
    summary:
      "Married Rattanbai ('Ruttie') Petit in April 1918; their only child, Dina, was born in London on 15 August 1919.",
    description: [
      "On 19 April 1918, Jinnah married Rattanbai Petit, the cultured, spirited daughter of Bombay Parsi baronet Sir Dinshaw Petit, overcoming intense social opposition from Bombay's Parsi elite. During a trip to London, their only daughter, Dina, was born on 15 August 1919.",
      "Although political demands later strained their marriage and Rattanbai passed away prematurely in February 1929, Jinnah's younger sister Fatima Jinnah subsequently stepped into his household to care for his domestic life and stand beside him politically.",
    ],
    jinnahRole:
      "Husband and father balancing private domestic turmoil against escalating national political crises.",
    significance:
      "Rattanbai's death in 1929 marked a deeply solitary turning point prior to Jinnah's temporary relocation to London.",
    image: ARCHIVAL_IMAGES.withDina1930s,
    sources: [
      {
        title: "Mr. & Mrs. Jinnah: The Marriage that Shook India",
        authorOrInstitution: "Sheela Reddy (Penguin India, 2017)",
      },
    ],
    relatedEvents: ["emibai-london-1892", "return-india-1934"],
  },
  {
    id: "nagpur-break-1920",
    year: "1920",
    yearNumeric: 1920,
    dateLabel: "December 1920",
    periodId: "period-1913-1934",
    title: "Constitutional Disagreement & Departure from Congress",
    category: "Political Journey",
    emphasis: "standard",
    location: "Nagpur",
    summary:
      "Opposed Mahatma Gandhi's non-cooperation resolution at the Nagpur Congress, resigning from Congress over constitutional methods.",
    description: [
      "Having already resigned from the Imperial Legislative Council in 1919 to protest the repressive Rowlatt Act, Jinnah opposed Mahatma Gandhi's Non-Cooperation Movement and Khilafat alliance at the December 1920 Nagpur Congress session.",
      "Jinnah warned that abandoning strictly constitutional politics for extra-legal mass agitation and religious mobilization would provoke disorder and harden communal divisions. Outvoted, he severed his formal ties with the Indian National Congress.",
    ],
    jinnahRole:
      "Sole prominent leader at Nagpur to dissent publicly against non-cooperation on constitutional grounds.",
    significance:
      "Ended Jinnah's dual-party bridge role and set him on an independent constitutional course within Muslim politics.",
    sources: [
      {
        title: "Jinnah of Pakistan",
        authorOrInstitution: "Stanley Wolpert (Oxford University Press, 1984)",
      },
    ],
    relatedEvents: ["lucknow-pact-1916", "fourteen-points-1929"],
  },
  {
    id: "fourteen-points-1929",
    year: "1929",
    yearNumeric: 1929,
    dateLabel: "28 March 1929",
    periodId: "period-1913-1934",
    title: "Jinnah's Fourteen Points",
    category: "Political Journey",
    emphasis: "major",
    location: "Delhi",
    summary:
      "Formulated fourteen constitutional principles in response to the 1928 Nehru Report to safeguard Muslim political rights in a federal India.",
    description: [
      "When the All-Parties Conference produced the Nehru Report (1928) recommending a centralized unitary constitution and abolishing separate electorates without alternative safeguards, Jinnah's proposed amendments in Calcutta were rejected.",
      "On 28 March 1929 in Delhi, Jinnah presented his Fourteen Points: advocating a federal system with residuary powers vested in the provinces, one-third Muslim representation in the Central Legislature, separate electorates until joint electorates were mutually accepted, and full religious liberty.",
    ],
    jinnahRole:
      "Drafter of the unified Muslim constitutional charter that sought federal parity inside an undivided India.",
    significance:
      "Became the foundational Muslim constitutional benchmark during the 1930–1932 Round Table Conferences.",
    archivalExcerpt: {
      text: "The form of the future constitution should be federal, with the residuary powers vested in the provinces... No bill or resolution shall be passed in any legislature if three-fourths of the members of any community oppose it as injurious to their interests.",
      attribution: "Fourteen Points Constitutional Proposals",
      source: "Delhi, 28 March 1929 · All-India Muslim League Records",
    },
    sources: [
      {
        title: "Fourteen Points of M.A. Jinnah (March 1929)",
        authorOrInstitution: "All-India Muslim League Constitutional Documents",
      },
    ],
    relatedEvents: ["nagpur-break-1920", "iqbal-allahabad-1930"],
  },
  {
    id: "iqbal-allahabad-1930",
    year: "1930",
    yearNumeric: 1930,
    dateLabel: "29 December 1930",
    periodId: "period-1913-1934",
    title: "Allama Iqbal's Allahabad Address",
    category: "Pakistan Movement",
    emphasis: "standard",
    location: "Allahabad (while Jinnah attended Round Table Talks in London)",
    summary:
      "Philosopher-poet Sir Muhammad Iqbal envisioned a consolidated Muslim-majority state in northwestern India during his presidential address.",
    description: [
      "While Muhammad Ali Jinnah was in London attending the First Round Table Conference (1930–1931), poet-philosopher Sir Muhammad Iqbal presided over the 25th session of the All-India Muslim League at Allahabad on 29 December 1930.",
      "Iqbal proposed that Punjab, North-West Frontier Province, Sind, and Baluchistan be amalgamated into a single self-governing Muslim polity within or outside the British Empire. Although Iqbal delivered this address independently of Jinnah, his later 1936–1937 correspondence with Jinnah proved influential in shaping League thought.",
    ],
    jinnahRole:
      "Jinnah was in London at the Round Table Conference and did not attend Allahabad; years later he acknowledged Iqbal's intellectual influence in his foreword to Iqbal's letters.",
    significance:
      "Articulated the territorial idea of a Muslim polity in northwestern India a decade before the 1940 Lahore Resolution.",
    archivalExcerpt: {
      text: "I would like to see the Punjab, North-West Frontier Province, Sind and Baluchistan amalgamated into a single State. Self-government within the British Empire or without the British Empire... appears to me to be the final destiny of the Muslims, at least of North-West India.",
      attribution:
        "Sir Muhammad Iqbal — Presidential Address, All-India Muslim League",
      source: "Allahabad, 29 December 1930 · Iqbal Academy Pakistan",
    },
    sources: [
      {
        title: "Speeches, Writings and Statements of Iqbal",
        authorOrInstitution: "Iqbal Academy Pakistan",
      },
      {
        title: "Letters of Iqbal to Jinnah",
        authorOrInstitution: "Foreword by M.A. Jinnah (1943)",
      },
    ],
    relatedEvents: ["fourteen-points-1929", "lahore-resolution-1940"],
  },
  {
    id: "return-india-1934",
    year: "1934",
    yearNumeric: 1934,
    dateLabel: "Early 1934",
    periodId: "period-1934-1940",
    title: "Return to Active Leadership",
    category: "Political Journey",
    emphasis: "standard",
    location: "London · New Delhi · Bombay",
    summary:
      "Leaving his Privy Council practice in Hampstead, Jinnah returned permanently to India to revive the All-India Muslim League.",
    description: [
      "Disillusioned by political deadlocks during the Round Table Conferences, Jinnah had settled in Hampstead, London, practicing before the Privy Council between 1931 and 1934.",
      "Urgently petitioned by Liaquat Ali Khan and other Muslim leaders to rescue a divided Muslim League, Jinnah returned permanently in 1934, re-entered the Central Legislative Assembly unopposed from Bombay, and resumed leadership of a unified League.",
    ],
    jinnahRole:
      "Reluctant émigré persuaded to resume executive stewardship of the All-India Muslim League.",
    significance:
      "Provided Muslim India with an incorruptible, nationally respected negotiator ahead of the 1935 Government of India Act.",
    sources: [
      {
        title: "Jinnah of Pakistan",
        authorOrInstitution: "Stanley Wolpert (Oxford University Press, 1984)",
      },
    ],
    relatedEvents: ["ruttie-dina-1918-1919", "elections-patna-1937-1938"],
  },
  {
    id: "elections-patna-1937-1938",
    year: "1937–1938",
    yearNumeric: 1937,
    dateLabel: "1937 Elections — December 1938 Patna Session",
    periodId: "period-1934-1940",
    title: "Provincial Elections & Mass Reorganization of the League",
    category: "Political Journey",
    emphasis: "major",
    location: "Lucknow (1937) · Patna (1938)",
    summary:
      "Following Congress single-party ministries after the 1937 polls, Jinnah rebuilt the Muslim League into a nationwide grassroots force.",
    description: [
      "In the 1937 provincial elections under the Government of India Act 1935, the Muslim League won few seats outside urban constituencies, and Congress formed ministries in seven provinces without coalition power-sharing in key provinces such as the United Provinces.",
      "Convinced that minority safeguards within majoritarian rule were insufficient without mass organization, Jinnah used the Lucknow (1937) and Patna (December 1938) sessions to democratize League membership, establish provincial branches, and earn the title 'Quaid-e-Azam.'",
    ],
    jinnahRole:
      "Organizational strategist who transformed an elite political body into a mass populist movement.",
    significance:
      "Created the political machinery and popular legitimacy that made the 1940 Lahore Resolution possible.",
    image: {
      id: "tl-patna-1938",
      src: "/images/jinnah/jinnah-patna-1938.jpg",
      width: 750,
      height: 479,
      alt: "All-India Muslim League 26th Annual Session at Patna, December 1938",
      title: "26th Muslim League Session, Patna",
      date: "December 1938",
      caption:
        "Delegates gathered at the 26th Annual Session of the All-India Muslim League in Patna, December 1938.",
      attribution: "Historical Archive Photo 429-5, Wikimedia Commons",
      license: "Public domain",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:All_India_Muslim_League,_26th_Session_at_Patna,_December_1938_(Photo_429-5).jpg",
    },
    sources: [
      {
        title: "26th Session of the All-India Muslim League, Patna (Dec 1938)",
        authorOrInstitution: "National Archives of Pakistan",
      },
    ],
    relatedEvents: ["return-india-1934", "lahore-resolution-1940"],
  },
  {
    id: "lahore-resolution-1940",
    year: "1940",
    yearNumeric: 1940,
    dateLabel: "22–24 March 1940",
    periodId: "period-1940-1947",
    title: "The Lahore Resolution",
    category: "Pakistan Movement",
    emphasis: "monumental",
    location: "Minto Park (now Iqbal Park), Lahore",
    summary:
      "Presiding over the 27th Muslim League session, Jinnah made the constitutional case for sovereign Muslim-majority states; the Lahore Resolution was adopted on 23 March.",
    description: [
      "At Minto Park in Lahore between 22 and 24 March 1940, Jinnah delivered a historic presidential address arguing that Hindus and Muslims constituted two distinct nations whose coexistence demanded separate sovereign homelands rather than subordination inside a unitary central state.",
      "Drafted by the Working Committee and moved by Bengal Premier A.K. Fazlul Huq on 23 March 1940, the Lahore Resolution formally demanded that geographically contiguous Muslim-majority areas in the north-western and eastern zones of India be grouped to constitute 'Independent States.'",
    ],
    jinnahRole:
      "President of the Lahore session whose address framed the philosophical rationale, while A.K. Fazlul Huq formally moved the resolution drafted by the Working Committee.",
    significance:
      "Marked the decisive watershed shifting Muslim League policy from minority constitutional safeguards to sovereign statehood.",
    image: ARCHIVAL_IMAGES.lahore1940,
    archivalExcerpt: {
      text: "The Musalmans are a nation by any definition of a nation, and they must have their homelands, their territory and their State.",
      attribution:
        "Muhammad Ali Jinnah — Presidential Address, Lahore Session",
      source: "22 March 1940 · Minto Park, Lahore",
    },
    sources: [
      {
        title: "27th Annual Session Proceedings, All-India Muslim League (1940)",
        authorOrInstitution: "National Archives of Pakistan",
      },
    ],
    relatedEvents: ["iqbal-allahabad-1930", "cripps-mission-1942"],
  },
  {
    id: "cripps-mission-1942",
    year: "1942",
    yearNumeric: 1942,
    dateLabel: "March — April 1942",
    periodId: "period-1940-1947",
    title: "The Cripps Mission Proposals",
    category: "Pakistan Movement",
    emphasis: "standard",
    location: "New Delhi",
    summary:
      "Sir Stafford Cripps brought British wartime dominion proposals permitting provinces to opt out of an Indian Union; both Congress and the League rejected the package.",
    description: [
      "With Japanese forces advancing in Southeast Asia during World War II, the British War Cabinet sent Sir Stafford Cripps to India in March 1942 to win Indian cooperation by promising post-war Dominion status and a Constituent Assembly.",
      "Crucially, the Cripps Draft included a 'local option' allowing any province to refuse accession to the proposed Indian Union — the first British official acknowledgment that India might not remain a single constitutional unit. While Congress rejected Cripps's offer as inadequate on immediate defence control, Jinnah and the Muslim League rejected it because it did not unambiguously recognize Pakistan's separate Constituent Assembly.",
    ],
    jinnahRole:
      "Negotiator who recognized the provincial opt-out precedent while insisting on explicit recognition of Pakistan.",
    significance:
      "Established for the first time in British policy that provinces could choose independence outside a single Indian federation.",
    sources: [
      {
        title: "The Transfer of Power 1942–47, Vol. I: The Cripps Mission",
        authorOrInstitution: "Nicholas Mansergh (HMSO, London)",
      },
    ],
    relatedEvents: ["lahore-resolution-1940", "gandhi-jinnah-talks-1944"],
  },
  {
    id: "gandhi-jinnah-talks-1944",
    year: "1944",
    yearNumeric: 1944,
    dateLabel: "9–27 September 1944",
    periodId: "period-1940-1947",
    title: "The Gandhi–Jinnah Talks in Bombay",
    category: "Pakistan Movement",
    emphasis: "major",
    location: "Jinnah's Residence, Mount Pleasant Road, Bombay",
    summary:
      "Eighteen days of direct bilateral correspondence and conversations between Jinnah and Mahatma Gandhi regarding the Rajagopalachari formula and Pakistan.",
    description: [
      "Following Mahatma Gandhi's release from detention in May 1944, he met Jinnah fourteen times over eighteen days at Jinnah's Bombay home in September 1944 to discuss C. Rajagopalachari's formula for conditional partition.",
      "The talks broke down over two core disagreements: Gandhi proposed partition only after joint British withdrawal and a plebiscite of all inhabitants in delimited districts, whereas Jinnah insisted on prior recognition of Muslim nationhood, the six full provinces under the Lahore Resolution, and settlement before British departure.",
    ],
    jinnahRole:
      "Host and sole League negotiator who elevated the Muslim League to equal bilateral standing with Congress leadership.",
    significance:
      "Although inconclusive, the summit conferred immense political prestige on Jinnah and normalized the principle of negotiating over Pakistan.",
    image: {
      id: "tl-gandhi-jinnah-1944",
      src: "/images/jinnah/jinnah-gandhi.jpg",
      width: 2242,
      height: 1690,
      alt: "Muhammad Ali Jinnah and Mahatma Gandhi conversing in Bombay during their 1944 talks",
      title: "Gandhi–Jinnah Talks, Bombay",
      date: "September 1944",
      caption:
        "Muhammad Ali Jinnah and Mahatma Gandhi during their September 1944 talks in Bombay.",
      attribution: "Archival Photograph, Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah_and_Gandhi.jpg",
    },
    sources: [
      {
        title: "Jinnah–Gandhi Talks Correspondence (September 1944)",
        authorOrInstitution: "All-India Muslim League Publications",
      },
    ],
    relatedEvents: ["cripps-mission-1942", "elections-cabinet-mission-1945-1946"],
  },
  {
    id: "elections-cabinet-mission-1945-1946",
    year: "1945–1946",
    yearNumeric: 1945,
    dateLabel: "Winter 1945–46 — May 1946",
    periodId: "period-1940-1947",
    title: "General Elections & the Cabinet Mission Plan",
    category: "Pakistan Movement",
    emphasis: "major",
    location: "All-India · Simla · New Delhi",
    summary:
      "A sweeping electoral mandate in Muslim constituencies was followed by intense negotiations over Britain's three-tier 1946 Cabinet Mission Plan.",
    description: [
      "After the deadlock of the 1945 Simla Conference, the 1945–46 general elections delivered a decisive verdict: the All-India Muslim League captured all 30 Muslim seats in the Central Legislative Assembly and roughly 87% of Muslim provincial seats across British India.",
      "In May 1946, the three-member British Cabinet Mission (Lord Pethick-Lawrence, Sir Stafford Cripps, and A.V. Alexander) proposed a three-tier federal Union grouping Muslim-majority western and eastern provinces. Jinnah and the Muslim League initially accepted the Plan in June 1946 as a workable compromise, before Congress reservations over compulsory provincial grouping and interim coalition terms triggered breakdown and Direct Action Day.",
    ],
    jinnahRole:
      "Chief League negotiator who secured an overwhelming electoral mandate and initially accepted the Cabinet Mission's grouped federalism before Congress statements ended the compromise.",
    significance:
      "Failure of the 1946 Cabinet Mission Plan closed the final constitutional avenue for a united federal India.",
    image: {
      id: "tl-cabinet-mission-1946",
      src: "/images/jinnah/cabinet-mission-1946.jpg",
      width: 500,
      height: 350,
      alt: "Muhammad Ali Jinnah shaking hands with members of the 1946 British Cabinet Mission",
      title: "Cabinet Mission to India, 1946",
      date: "1946",
      caption:
        "Jinnah meeting members of the British Cabinet Mission during the 1946 constitutional negotiations.",
      attribution: "British Government Photograph, Wikimedia Commons",
      license: "Public domain",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Cabinet_mission_to_india1946.jpg",
    },
    sources: [
      {
        title: "The Transfer of Power 1942–47, Vol. VII: The Cabinet Mission",
        authorOrInstitution: "Nicholas Mansergh (HMSO, London)",
      },
    ],
    relatedEvents: ["gandhi-jinnah-talks-1944", "mountbatten-plan-1947"],
  },
  {
    id: "mountbatten-plan-1947",
    year: "1947",
    yearNumeric: 1947,
    dateLabel: "3 June 1947",
    periodId: "period-1940-1947",
    title: "The 3 June Partition Plan (Mountbatten Plan)",
    category: "Pakistan Movement",
    emphasis: "standard",
    location: "Viceroy's House, New Delhi",
    summary:
      "Viceroy Lord Mountbatten announced Britain's partition framework, leading to the Indian Independence Act of July 1947.",
    description: [
      "Appointed Viceroy in March 1947 to oversee British withdrawal, Lord Louis Mountbatten concluded that an interim coalition government was unworkable and drafted the 3 June Plan (Mountbatten Plan) partitioning British India into two independent Dominions, with Punjab and Bengal subject to boundary demarcation.",
      "Broadcasting on All India Radio on 3 June 1947 alongside Jawaharlal Nehru and Sardar Baldev Singh, Jinnah urged calm and acceptance by the Muslim League Council. The British Parliament enacted the Indian Independence Act on 18 July 1947.",
    ],
    jinnahRole:
      "Accepted the 3 June settlement for a sovereign Pakistan despite profound reservations over the partitioning of Punjab and Bengal.",
    significance:
      "Converted the demand for Pakistan into binding British parliamentary statute within ten weeks of independence.",
    image: ARCHIVAL_IMAGES.mountbatten1947,
    sources: [
      {
        title: "3 June 1947 Statement & Indian Independence Act 1947",
        authorOrInstitution: "UK Parliamentary Archives / National Archives of Pakistan",
      },
    ],
    relatedEvents: [
      "elections-cabinet-mission-1945-1946",
      "independence-governor-general-1947",
    ],
  },
  {
    id: "independence-governor-general-1947",
    year: "1947",
    yearNumeric: 1947,
    dateLabel: "11, 14 & 15 August 1947",
    periodId: "period-1947-1948",
    title: "Independence & First Governor-General of Pakistan",
    category: "Pakistan Movement",
    emphasis: "monumental",
    location: "Constituent Assembly & Governor-General's House, Karachi",
    summary:
      "Delivered the landmark 11 August citizenship address; Pakistan emerged sovereign on 14 August, and Jinnah took the oath as first Governor-General on 15 August.",
    description: [
      "On 11 August 1947, as elected President of Pakistan's first Constituent Assembly in Karachi, Jinnah outlined his constitutional vision of impartial rule of law, eradication of corruption, and equal citizenship regardless of religion, caste, or creed.",
      "Following the formal transfer-of-power ceremonies with Lord Mountbatten on 14 August 1947 — celebrated annually as Pakistan's Independence Day — Muhammad Ali Jinnah was sworn in on 15 August 1947 as the nation's first Governor-General, guiding a newborn administration amid vast refugee displacement.",
    ],
    jinnahRole:
      "Founder, President of the Constituent Assembly, and first Head of State establishing Pakistan's civil and constitutional institutions.",
    significance:
      "Crowned a seven-year constitutional movement with the birth of Pakistan while anchoring the state in civic equality.",
    image: {
      id: "tl-gulhassan-1947",
      src: "/images/jinnah/jinnah-gulhassan-1947.png",
      width: 1282,
      height: 715,
      alt: "Governor-General Muhammad Ali Jinnah taking the salute in Karachi, August 1947",
      title: "Independence Ceremonies, August 1947",
      date: "August 1947",
      caption:
        "Muhammad Ali Jinnah taking the salute in Karachi during the August 1947 independence ceremonies, flanked by Lt. Gul Hassan Khan.",
      attribution: "Public Domain Archive, Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:GulHassan1947.png",
    },
    archivalExcerpt: {
      text: "You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.",
      attribution:
        "Presidential Address to the Constituent Assembly of Pakistan",
      source: "11 August 1947 · National Assembly of Pakistan Transcript",
    },
    sources: [
      {
        title: "Constituent Assembly of Pakistan Debates (11 & 14 August 1947)",
        authorOrInstitution: "National Assembly of Pakistan",
      },
    ],
    relatedEvents: ["mountbatten-plan-1947", "final-responsibilities-1948"],
  },
  {
    id: "final-responsibilities-1948",
    year: "1948",
    yearNumeric: 1948,
    dateLabel: "March — 1 July 1948",
    periodId: "period-1947-1948",
    title: "East Bengal Tour & Opening of the State Bank",
    category: "Pakistan Movement",
    emphasis: "standard",
    location: "Dhaka · Quetta · Karachi",
    summary:
      "Despite failing health, Jinnah visited East Bengal in March 1948 and inaugurated the State Bank of Pakistan on 1 July 1948.",
    description: [
      "In March 1948, Jinnah travelled to Dhaka and Chittagong to address East Bengal's civic, military, and university audiences during the new nation's formative debates over federal administration and language.",
      "On 1 July 1948, visibly frail yet resolute, he performed his final major public duty in Karachi by inaugurating the State Bank of Pakistan — calling on Pakistani economists to forge an equitable economic system suited to the nation's needs.",
    ],
    jinnahRole:
      "Head of state establishing central banking sovereignty and visiting provincial institutions despite grave pulmonary illness.",
    significance:
      "Secured Pakistan's independent monetary institution before his departure to Balochistan for medical rest.",
    image: {
      id: "tl-dhaka-1948",
      src: "/images/jinnah/jinnah-dhaka-1948.jpg",
      width: 1400,
      height: 1778,
      alt: "Muhammad Ali Jinnah pinning a decoration on an officer in Dhaka, March 1948",
      title: "Governor-General in Dhaka, March 1948",
      date: "March 1948",
      caption:
        "Muhammad Ali Jinnah decorating an officer during his March 1948 visit to Dhaka, East Bengal.",
      attribution: "Historical Archive, Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah_Dhaka_1948.jpg",
    },
    sources: [
      {
        title: "Speech at the Opening Ceremony of the State Bank of Pakistan (1 July 1948)",
        authorOrInstitution: "State Bank of Pakistan Historical Archive",
      },
    ],
    relatedEvents: [
      "independence-governor-general-1947",
      "death-karachi-1948",
    ],
  },
  {
    id: "death-karachi-1948",
    year: "1948",
    yearNumeric: 1948,
    dateLabel: "11 September 1948",
    periodId: "period-1947-1948",
    title: "Passing in Karachi & Lasting Legacy",
    category: "Personal Life",
    emphasis: "major",
    location: "Ziarat · Quetta · Karachi",
    summary:
      "Flown from Quetta to Karachi on 11 September 1948, Muhammad Ali Jinnah passed away that night at age seventy-one.",
    description: [
      "Having spent July to early September 1948 working from Ziarat Residency and Quetta under the care of Dr. Ilahi Bakhsh and Fatima Jinnah, Jinnah's long-concealed tuberculosis and pulmonary failure grew critical in early September.",
      "Flown back to Karachi on the morning of 11 September 1948, he passed away at Governor-General's House at 10:20 p.m. Over a million citizens attended his state funeral in Karachi, while memorial prayer gatherings took place across the Muslim world, including Jakarta on 14 September 1948.",
    ],
    jinnahRole:
      "Founder who concealed his terminal illness until Pakistan's sovereignty was secured and served until his final days.",
    significance:
      "Buried at Mazar-e-Quaid in Karachi, leaving a newly independent nation guided by his constitutional legacy and motto: Faith, Unity, Discipline.",
    image: {
      id: "tl-mourning-1948",
      src: "/images/jinnah/jinnah-mourning-1948.jpg",
      width: 700,
      height: 482,
      alt: "Memorial prayers held at Kwitang Mosque in Jakarta on 14 September 1948 following Muhammad Ali Jinnah's passing",
      title: "Memorial Service in Jakarta, September 1948",
      date: "14 September 1948",
      caption:
        "Memorial prayers held at Kwitang Mosque in Jakarta, Indonesia, three days after Quaid-e-Azam's passing in Karachi.",
      attribution: "Tropenmuseum Collection (TMnr 10001269), Wikimedia Commons",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:COLLECTIE_TROPENMUSEUM_Bidstond_in_de_Kwitang_moskee_te_Jakarta_naar_aanleiding_van_het_overlijden_van_Mohammed_Ali_Jinnah_de_eerste_gouverneur_van_Pakistan_(14_september_1948)_TMnr_10001269.jpg",
    },
    sources: [
      {
        title: "With the Quaid-i-Azam During His Last Days",
        authorOrInstitution: "Lt. Col. Ilahi Bakhsh (Quaid-e-Azam Academy, 1978)",
      },
      {
        title: "My Brother",
        authorOrInstitution: "Fatima Jinnah (Quaid-e-Azam Academy, 1987)",
      },
    ],
    relatedEvents: [
      "final-responsibilities-1948",
      "birth-karachi-1876",
    ],
  },
];

export const TIMELINE_YEAR_ANCHORS: readonly {
  yearLabel: string;
  targetId: string;
  categoryMatch: readonly ("Personal Life" | "Political Journey" | "Pakistan Movement")[];
}[] = [
  { yearLabel: "1876", targetId: "birth-karachi-1876", categoryMatch: ["Personal Life"] },
  { yearLabel: "1893", targetId: "lincolns-inn-1893-1896", categoryMatch: ["Personal Life"] },
  { yearLabel: "1906", targetId: "congress-calcutta-1906", categoryMatch: ["Political Journey"] },
  { yearLabel: "1910", targetId: "imperial-council-1910", categoryMatch: ["Political Journey"] },
  { yearLabel: "1916", targetId: "lucknow-pact-1916", categoryMatch: ["Political Journey"] },
  { yearLabel: "1918", targetId: "ruttie-dina-1918-1919", categoryMatch: ["Personal Life"] },
  { yearLabel: "1929", targetId: "fourteen-points-1929", categoryMatch: ["Political Journey"] },
  { yearLabel: "1930", targetId: "iqbal-allahabad-1930", categoryMatch: ["Pakistan Movement"] },
  { yearLabel: "1937", targetId: "elections-patna-1937-1938", categoryMatch: ["Political Journey"] },
  { yearLabel: "1940", targetId: "lahore-resolution-1940", categoryMatch: ["Pakistan Movement"] },
  { yearLabel: "1944", targetId: "gandhi-jinnah-talks-1944", categoryMatch: ["Pakistan Movement"] },
  { yearLabel: "1946", targetId: "elections-cabinet-mission-1945-1946", categoryMatch: ["Pakistan Movement"] },
  { yearLabel: "1947", targetId: "independence-governor-general-1947", categoryMatch: ["Pakistan Movement"] },
  { yearLabel: "1948", targetId: "death-karachi-1948", categoryMatch: ["Personal Life", "Pakistan Movement"] },
] as const;
