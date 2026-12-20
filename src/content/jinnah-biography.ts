import { ARCHIVAL_IMAGES } from "@/content/jinnah-homepage";
import type { BiographyChapterData } from "@/types/heritage";

export const BIOGRAPHY_HERO = {
  label: "THE LIFE OF THE FOUNDER",
  heading: "THE MAN BEHIND THE NATION",
  supportingText:
    "Before becoming the founder of Pakistan, Muhammad Ali Jinnah was a young student, a determined barrister, a political thinker, and a leader whose journey transformed the history of the subcontinent.",
  fullName: "Muhammad Ali Jinnah",
  honorific:
    "Quaid-e-Azam (The Great Leader) · Baba-e-Qaum (Father of the Nation)",
  birthDate: "25 December 1876 — Karachi",
  deathDate: "11 September 1948 — Karachi",
  portrait: ARCHIVAL_IMAGES.jinnahCap1945,
} as const;

export const BIOGRAPHY_CHAPTERS: readonly BiographyChapterData[] = [
  {
    id: "chapter-01",
    number: "01",
    shortTitle: "Early Life & Family",
    title: "Early Life and Family Background",
    period: "1876 — 1887",
    location: "Kharadar, Karachi · Kathiawar Roots",
    surface: "ivory",
    layout: "split-right",
    lead: "Born into a mercantile household in the booming port city of Karachi, Muhammad Ali Jinnah grew up between Gujarati trading traditions and the cosmopolitan currents of British India.",
    paragraphs: [
      "Muhammad Ali Jinnah was born on 25 December 1876 at Wazir Mansion in the Kharadar quarter of Karachi, then part of the Bombay Presidency in British India. He was the eldest child of Jinnahbhai Poonja and Mithibai, an Ismaili Khoja family whose roots lay in Paneli Moti, a village in the princely state of Gondal in Kathiawar (present-day Gujarat).",
      "Seeking commercial opportunity after the opening of the Suez Canal transformed Karachi into a major maritime port, Jinnahbhai Poonja had relocated to the city and established a thriving trade in hides, wool, and gum arabic. The household was industrious, multilingual, and outward-looking — Gujarati was spoken at home alongside Kutchi, while Sindhi and English shaped daily commercial life along the harbour.",
      "Within a large family of seven children — including his brothers Ahmad Ali and Bunde Ali, and his sisters Rahmat, Maryam, Shireen, and Fatima — young Muhammad Ali was regarded as serious, independent, and deeply influenced by his parents' work ethic. Karachi's rapid growth as a modern port exposed him early to civic order, diverse trading communities, and the institutional presence of the British administration.",
    ],
    keyFacts: [
      {
        label: "Birth Date",
        value: "25 December 1876",
        detail: "Wazir Mansion, Kharadar, Karachi",
      },
      {
        label: "Parents",
        value: "Jinnahbhai Poonja & Mithibai",
        detail: "Mercantile family originally from Paneli Moti, Kathiawar",
      },
      {
        label: "Household Heritage",
        value: "Gujarati & Karachi",
        detail: "Multilingual commercial hub connecting Sindh, Kathiawar, and overseas trade",
      },
    ],
    primaryMedia: {
      kind: "archival",
      image: {
        id: "gujarati-interview",
        src: "/images/jinnah/jinnah-gujarati-interview.jpg",
        width: 1773,
        height: 1099,
        alt: "Archival Gujarati interview questionnaire filled in Muhammad Ali Jinnah's own handwriting, listing his favorite recreation, author, and personal motto",
        title: "Jinnah's Handwritten Gujarati Questionnaire",
        date: "Archival Document",
        caption:
          "Handwritten Gujarati replies by Muhammad Ali Jinnah reflecting his native family tongue — naming horseback riding as his recreation, Shakespeare as his favorite author, and 'Never despair' as his motto.",
        attribution: "Archival Document, Wikimedia Commons",
        license: "Public domain",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Gujarati_interview_of_M.A._Jinnah.jpg",
      },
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
      {
        title: "Quaid-e-Azam Birthplace Museum Records",
        authorOrInstitution: "Department of Archaeology and Museums, Pakistan",
      },
    ],
  },
  {
    id: "chapter-02",
    number: "02",
    shortTitle: "Childhood & Education",
    title: "Childhood and Education",
    period: "1887 — 1896",
    location: "Karachi · Bombay · Lincoln's Inn, London",
    surface: "emerald",
    layout: "split-left",
    lead: "From the classrooms of Sindh Madrasatul Islam to the halls of Lincoln's Inn in London, Jinnah's education forged a lifelong commitment to law, parliamentary institutions, and personal discipline.",
    paragraphs: [
      "After brief early schooling in Karachi and a stay in Bombay in 1887 — where he attended the Gokuldas Tejpal Primary School — Jinnah returned to Karachi and enrolled at Sindh Madrasatul Islam on 4 July 1887. Founded two years earlier by Hassanally Effendi to combine modern English education with Muslim cultural confidence, the institution left a lasting mark on him; decades later, he bequeathed a third of his personal residuary estate to it. He later attended the Christian Missionary Society High School in Karachi.",
      "In late 1892, at sixteen, Jinnah was offered an apprenticeship in London with Douglas Graham and Company, a British mercantile firm doing business with his father, through the intercession of Frederick Leigh Croft. Arriving in England early in 1893, he soon realized that commerce did not command his intellect as deeply as public life and jurisprudence.",
      "In June 1893, Jinnah gained admission to the Honourable Society of Lincoln's Inn — one of London's four historic Inns of Court. He frequently visited the British Museum reading room, followed parliamentary debates at Westminster during the era of Gladstone and Dadabhai Naoroji, and immersed himself in constitutional history. On 29 April 1896, at nineteen years of age, he was called to the Bar, becoming one of the youngest Indians ever admitted.",
    ],
    keyFacts: [
      {
        label: "Karachi Schooling",
        value: "Sindh Madrasatul Islam",
        detail: "Enrolled July 1887; later attended CMS High School, Karachi",
      },
      {
        label: "Inns of Court",
        value: "Lincoln's Inn, London",
        detail: "Admitted June 1893; called to the Bar on 29 April 1896",
      },
      {
        label: "Formative Influence",
        value: "Westminster & British Law",
        detail: "Exposure to parliamentary debate, Dadabhai Naoroji's 1892 campaign, and liberal constitutionalism",
      },
    ],
    primaryMedia: {
      kind: "archival",
      image: {
        id: "lincolns-inn-hall",
        src: "/images/jinnah/lincolns-inn.jpg",
        width: 2816,
        height: 2112,
        alt: "The Old Hall and Chapel buildings of the Honourable Society of Lincoln's Inn in London",
        title: "The Honourable Society of Lincoln's Inn",
        date: "London · Est. 1422",
        caption:
          "Lincoln's Inn in London, where Muhammad Ali Jinnah entered in June 1893 and was called to the Bar in April 1896.",
        attribution: "Public Domain Archive, Wikimedia Commons",
        license: "Public domain",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lincolns_Inn_1.jpg",
      },
    },
    sources: [
      {
        title: "Lincoln's Inn Admissions & Call Records (1893–1896)",
        authorOrInstitution: "The Honourable Society of Lincoln's Inn Archives",
      },
      {
        title: "Jinnah: Creator of Pakistan",
        authorOrInstitution: "Hector Bolitho (John Murray, 1954)",
      },
    ],
  },
  {
    id: "chapter-03",
    number: "03",
    shortTitle: "Making of a Barrister",
    title: "The Making of a Barrister",
    period: "1896 — 1913",
    location: "Bombay High Court",
    surface: "ivory",
    layout: "monograph-dark",
    lead: "Returning to India in 1896 at a moment of family financial adversity, Jinnah built one of Bombay's most respected legal practices through relentless preparation, independence, and courtroom lucidity.",
    paragraphs: [
      "When Jinnah returned to India in 1896, his family's business in Karachi had suffered severe financial losses and relocated to Bombay. Rather than joining trade, he enrolled on 24 August 1896 as an advocate of the Bombay High Court — then the sole Muslim barrister practicing before the court. For three austere years he waited for briefs in chambers, building his mastery of procedure and precedent.",
      "His breakthrough arrived in 1900 when Sir Charles Ollivant appointed him temporary Presidency Magistrate in Bombay. Jinnah served with such distinction that he was offered a permanent post at a generous salary of 1,500 rupees a month; he declined, stating his ambition to earn that sum in a single day through independent advocacy. Within a few years, his commercial, civil, and appellate briefs made him one of the highest-paid barristers at the Bombay Bar.",
      "In the courtroom, Jinnah became celebrated for crisp cross-examination, fearless defence of civil liberties — notably defending Bal Gangadhar Tilak in sedition proceedings — and absolute refusal to bend to judicial intimidation. That legal habit of mind never left him: throughout his political career, he approached constitutional negotiations not through emotional rhetoric, but as a brief argued strictly on evidence, precision, and enforceable law.",
    ],
    keyFacts: [
      {
        label: "High Court Enrollment",
        value: "24 August 1896",
        detail: "Admitted as advocate of the Bombay High Court",
      },
      {
        label: "Presidency Magistrate",
        value: "1900 (Temporary Term)",
        detail: "Declined permanent judicial office to retain legal independence",
      },
      {
        label: "Signature Style",
        value: "Constitutional Rigour",
        detail: "Precision of briefs, statutory safeguards, and measured advocacy",
      },
    ],
    primaryMedia: {
      kind: "archival",
      image: ARCHIVAL_IMAGES.barrister1910,
    },
    sources: [
      {
        title: "Bombay High Court Roll of Advocates",
        authorOrInstitution: "Bombay High Court Historical Records",
      },
      {
        title: "Jinnah of Pakistan",
        authorOrInstitution: "Stanley Wolpert (Oxford University Press, 1984)",
      },
    ],
  },
  {
    id: "chapter-04",
    number: "04",
    shortTitle: "Political Beginnings",
    title: "Political Beginnings",
    period: "1906 — 1920",
    location: "Calcutta · Imperial Legislative Council · Lucknow",
    surface: "forest",
    layout: "split-right",
    lead: "Long before the demand for Pakistan, Jinnah stood at the centre of Indian constitutional nationalism, earning renown as the chief architect of Hindu–Muslim political cooperation.",
    paragraphs: [
      "Jinnah entered national politics through the moderate constitutional wing of the Indian National Congress, attending the 1906 Calcutta session as private secretary to veteran statesman Dadabhai Naoroji. In January 1910, he was elected by the Muslim constituency of Bombay to the Imperial Legislative Council, where he championed the Mussalman Wakf Validating Act of 1913 — the first private member's bill to become law in British India — alongside Gokhale's elementary education initiatives.",
      "Joining the All-India Muslim League in 1913 while remaining a member of the Congress, Jinnah worked tirelessly to align both organizations behind a shared demand for self-government. His diplomacy culminated in the historic Lucknow Pact of December 1916, in which the Congress accepted separate Muslim electorates and weightage in exchange for unified pressure on British constitutional reform. Gopal Krishna Gokhale praised Jinnah as possessing 'the true stuff' and being 'free from all sectarian prejudice' — a role famously hailed as an ambassador of Hindu–Muslim unity.",
      "His departure from the Congress in December 1920 was neither sudden nor rooted in communal hostility; rather, it stemmed from fundamental constitutional disagreement. When Mahatma Gandhi led the Congress toward mass extra-constitutional non-cooperation and alignment with the Khilafat agitation, Jinnah warned at the Nagpur session that unlawful mass agitation would destabilize civic order and deepen sectarian divisions. Unable to endorse those methods, he stepped away from the Congress to continue advocating constitutional reform.",
    ],
    keyFacts: [
      {
        label: "Imperial Legislative Council",
        value: "Elected 1910",
        detail: "Sponsored the Mussalman Wakf Validating Act (1913)",
      },
      {
        label: "Lucknow Pact",
        value: "December 1916",
        detail: "Joint Congress–Muslim League constitutional agreement brokered by Jinnah",
      },
      {
        label: "Constitutional Break",
        value: "1919–1920",
        detail: "Resigned over the Rowlatt Act (1919); opposed non-cooperation at Nagpur (1920)",
      },
    ],
    primaryMedia: {
      kind: "placeholder",
      placeholderTitle:
        "All-India Muslim League Lucknow Session, December 1916",
      placeholderPeriod: "29–31 December 1916 · Lucknow",
      placeholderLocation: "Lucknow, United Provinces",
      placeholderNote:
        "An authenticated public-domain photograph specifically documenting the December 1916 Lucknow Pact assembly is pending archival verification and is marked honestly rather than substituting a later 1930s or 1940s image.",
      requiredAsset:
        "Verified archival photograph of the December 1916 Lucknow Session (All-India Muslim League / Indian National Congress).",
    },
    sources: [
      {
        title:
          "The Sole Spokesman: Jinnah, the Muslim League and the Demand for Pakistan",
        authorOrInstitution: "Ayesha Jalal (Cambridge University Press, 1985)",
      },
      {
        title:
          "Proceedings of the Imperial Legislative Council & 1916 Lucknow Pact",
        authorOrInstitution: "National Archives of India / Pakistan",
      },
    ],
  },
  {
    id: "chapter-05",
    number: "05",
    shortTitle: "The Leadership Journey",
    title: "The Leadership Journey",
    period: "1924 — 1939",
    location: "Delhi · London · Lucknow · Patna",
    surface: "ivory",
    layout: "split-left",
    lead: "Across a decade of fractured constitutional talks, voluntary exile in London, and organizational revival, Jinnah evolved from a mediator of minority safeguards into the undisputed leader of Muslim India.",
    paragraphs: [
      "Throughout the 1920s, Jinnah attempted to preserve a federal constitutional settlement within a united India. When the 1928 Nehru Report rejected separate electorates and proposed a centralized unitary framework without minority protections, Jinnah termed it 'the parting of the ways' and formulated his famous Fourteen Points in March 1929 — demanding federal autonomy, provincial safeguards, and proportional representation.",
      "Deeply discouraged by the deadlock at the Round Table Conferences in London (1930–1932) and by the death of his wife Rattanbai in 1929, Jinnah remained in England, purchasing a home in Hampstead and practicing before the Privy Council. Yet in 1934, urged by Muslim leaders including Liaquat Ali Khan and encouraged by the philosophical letters of Allama Muhammad Iqbal, he returned permanently to India and was elected to the Central Legislative Assembly.",
      "Following the 1937 provincial elections — in which the Congress formed ministries in seven provinces without coalition representation for the Muslim League — Muslim anxieties over majoritarian governance intensified sharply. At the Lucknow (1937) and Patna (1938) sessions, Jinnah transformed the All-India Muslim League from an elite club into a disciplined mass organization with branches across every province, adopting the black sherwani and karakul cap as emblems of shared national identity.",
    ],
    keyFacts: [
      {
        label: "Fourteen Points",
        value: "March 1929",
        detail: "Constitutional counter-proposal following the 1928 Nehru Report",
      },
      {
        label: "London Years & Return",
        value: "1931–1934",
        detail: "Privy Council practice in London; returned to revitalize the League in 1934",
      },
      {
        label: "Mass Reorganization",
        value: "1937–1938",
        detail: "Lucknow (1937) and Patna (1938) sessions turned the League into a mass movement",
      },
    ],
    primaryMedia: {
      kind: "archival",
      image: {
        id: "patna-1938",
        src: "/images/jinnah/jinnah-patna-1938.jpg",
        width: 750,
        height: 479,
        alt: "Muhammad Ali Jinnah presiding at the 26th Annual Session of the All-India Muslim League in Patna, December 1938",
        title: "26th Muslim League Session, Patna",
        date: "December 1938",
        caption:
          "All-India Muslim League 26th Annual Session at Patna in December 1938, as the party consolidated mass provincial support under Jinnah's presidency.",
        attribution: "Historical Archive Photo 429-5, Wikimedia Commons",
        license: "Public domain",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:All_India_Muslim_League,_26th_Session_at_Patna,_December_1938_(Photo_429-5).jpg",
      },
    },
    sources: [
      {
        title: "Fourteen Points of Jinnah (28 March 1929)",
        authorOrInstitution: "All-India Muslim League Constitutional Records",
      },
      {
        title: "Letters of Iqbal to Jinnah (1936–1937)",
        authorOrInstitution: "Sh. Muhammad Ashraf / Iqbal Academy Pakistan",
      },
    ],
  },
  {
    id: "chapter-06",
    number: "06",
    shortTitle: "The Road to Pakistan",
    title: "The Road to Pakistan",
    period: "1940 — August 1947",
    location: "Lahore · Bombay · New Delhi · London",
    surface: "emerald",
    layout: "dual-plate",
    lead: "Between March 1940 and August 1947, constitutional proposals, bilateral talks, electoral mandates, and transfer-of-power negotiations converged toward the sovereignty of Pakistan.",
    paragraphs: [
      "At the 27th Annual Session of the All-India Muslim League at Minto Park in Lahore (22–24 March 1940), Jinnah delivered the landmark presidential address articulating the Two-Nation philosophy: that Hindus and Muslims represented two distinct social orders and civilizations whose political future required autonomous Muslim-majority states. The Lahore Resolution, adopted on 23 March 1940, became the constitutional charter of the Pakistan Movement.",
      "Over the next six years, Jinnah navigated an intense sequence of negotiations while distinguishing carefully between interim proposals and sovereign guarantees. He engaged the Cripps Mission (1942), conducted eighteen days of personal talks with Mahatma Gandhi in Bombay (September 1944), and represented the League at the 1945 Simla Conference. In the decisive 1945–46 general elections, the Muslim League won all 30 Muslim seats in the Central Legislative Assembly and overwhelming Muslim majorities in the provinces — validating its claim as the sole representative of Muslim India.",
      "In May 1946, the British Cabinet Mission proposed a three-tier federal union grouping provinces; Jinnah and the Muslim League Council initially accepted the proposal as a constitutional framework containing the seed of grouped sovereignty, before Congress interpretations of compulsory grouping unraveled the compromise. Amid escalating communal unrest after Direct Action Day in August 1946 and the failure of the interim coalition, Viceroy Lord Mountbatten announced the 3 June 1947 Partition Plan. The Indian Independence Act received Royal Assent in July 1947, establishing the independent Dominion of Pakistan on 14 August 1947.",
    ],
    keyFacts: [
      {
        label: "Lahore Resolution",
        value: "23 March 1940",
        detail: "Adopted at Minto Park, Lahore during the 27th Annual Session",
      },
      {
        label: "Electoral Mandate",
        value: "1945–1946 Elections",
        detail: "100% of Muslim seats won in the Central Legislative Assembly",
      },
      {
        label: "Cabinet Mission to Partition",
        value: "1946 — 3 June 1947",
        detail: "Breakdown of federal grouping led to the 3 June Plan and Independence Act",
      },
    ],
    primaryMedia: {
      kind: "archival",
      image: {
        id: "gandhi-jinnah-1944",
        src: "/images/jinnah/jinnah-gandhi.jpg",
        width: 2242,
        height: 1690,
        alt: "Muhammad Ali Jinnah and Mahatma Gandhi conversing during political negotiations in Bombay, 1944",
        title: "Bombay Talks with Mahatma Gandhi",
        date: "September 1944",
        caption:
          "Muhammad Ali Jinnah and Mahatma Gandhi during their 1944 bilateral talks in Bombay on India's constitutional future.",
        attribution: "Archival Photograph, Wikimedia Commons",
        license: "Public domain",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Jinnah_and_Gandhi.jpg",
      },
    },
    secondaryMedia: {
      kind: "archival",
      image: {
        id: "cabinet-mission-1946",
        src: "/images/jinnah/cabinet-mission-1946.jpg",
        width: 500,
        height: 350,
        alt: "Muhammad Ali Jinnah shaking hands with members of the 1946 British Cabinet Mission to India",
        title: "The 1946 Cabinet Mission Negotiations",
        date: "1946",
        caption:
          "Muhammad Ali Jinnah meeting Lord Pethick-Lawrence, A.V. Alexander, and Sir Stafford Cripps of the 1946 Cabinet Mission.",
        attribution: "British Government Photograph, Wikimedia Commons",
        license: "Public domain",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Cabinet_mission_to_india1946.jpg",
      },
    },
    movementLink: {
      label: "Explore the Full Pakistan Movement Page",
      href: "/movement",
    },
    sources: [
      {
        title: "The Transfer of Power 1942–47 (Constitutional Documents)",
        authorOrInstitution: "Nicholas Mansergh (HMSO, London)",
      },
      {
        title: "27th Session of the All-India Muslim League, Lahore (March 1940)",
        authorOrInstitution: "National Archives of Pakistan",
      },
    ],
  },
  {
    id: "chapter-07",
    number: "07",
    shortTitle: "Personal Life",
    title: "Personal Life",
    period: "1892 — 1948",
    location: "Paneli · Bombay · London · Karachi",
    surface: "ivory",
    layout: "split-right",
    lead: "Beneath a famously reserved public exterior lay quiet personal loyalties, profound grief, an enduring bond with his sister Fatima Jinnah, and an uncompromising personal code.",
    paragraphs: [
      "Documented accounts of Jinnah's private life reveal a man of strict habits and deep family responsibilities. In early 1892, shortly before he left for London at age fifteen, his mother arranged his marriage to Emibai in Paneli. Tragedy struck soon after his arrival in England: both Emibai and his mother Mithibai died while he was away in London, leaving him solitary during his early student years.",
      "In April 1918, Jinnah married Rattanbai ('Ruttie') Petit, the brilliant, literary daughter of Sir Dinshaw Petit, a prominent Parsi baronet in Bombay. On 15 August 1919, their only child, Dina, was born in London. Though political pressures and an age gap strained their marriage in the late 1920s, Rattanbai's premature death in February 1929 at age twenty-nine deeply affected Jinnah; friends recalled it as one of the rare occasions his stoic composure broke.",
      "From 1929 onward, Jinnah's younger sister Fatima Jinnah — trained as a dental surgeon in Calcutta — closed her clinic and moved into his household, becoming his closest confidante, hostess, and political companion through London, Bombay, Delhi, and Karachi. Away from the podium, Jinnah kept a carefully curated library of constitutional history and English drama, cared deeply for his dogs at South Court in Bombay, and lived with austere personal integrity — refusing ever to spend public funds on private comforts.",
    ],
    keyFacts: [
      {
        label: "First Marriage",
        value: "Emibai (1892–1893)",
        detail: "Married prior to London departure; died in 1893 while Jinnah studied abroad",
      },
      {
        label: "Family & Daughter",
        value: "Rattanbai Petit & Dina Wadia",
        detail: "Married April 1918; daughter Dina born 15 August 1919; Rattanbai passed in 1929",
      },
      {
        label: "Lifelong Companion",
        value: "Fatima Jinnah",
        detail: "Closed her dental practice in 1929 to support his household and national mission",
      },
    ],
    primaryMedia: {
      kind: "archival",
      image: ARCHIVAL_IMAGES.withDina1930s,
    },
    sources: [
      {
        title: "My Brother",
        authorOrInstitution: "Fatima Jinnah (Quaid-e-Azam Academy, 1987)",
      },
      {
        title: "Mr. & Mrs. Jinnah: The Marriage that Shook India",
        authorOrInstitution: "Sheela Reddy (Penguin India, 2017)",
      },
    ],
  },
  {
    id: "chapter-08",
    number: "08",
    shortTitle: "First Governor-General",
    title: "The First Governor-General",
    period: "August 1947 — July 1948",
    location: "Constituent Assembly, Karachi · Dhaka",
    surface: "forest",
    layout: "editorial-wide",
    lead: "In Pakistan's founding year, Jinnah moved swiftly from constitutional negotiator to head of state — defining citizenship, safeguarding minorities, and building sovereign institutions from the ground up.",
    paragraphs: [
      "Elected President of Pakistan's first Constituent Assembly, Jinnah delivered his historic address in Karachi on 11 August 1947 — three days before formal independence. Standing before the legislators of the emerging state, he articulated a vision grounded in impartial law, administrative integrity, and equal citizenship regardless of religion, caste, or creed, declaring that religion belonged to personal faith rather than the business of the state.",
      "Following the transfer-of-power ceremonies on 14 August 1947, Muhammad Ali Jinnah took the oath as Pakistan's first Governor-General on 15 August 1947. The new nation faced immediate existential strain: the displacement of millions of refugees across Punjab and Bengal, an acute shortage of civil servants, records, and revenue, and territorial disputes that tested the survival of the fledgling administration.",
      "Despite severe fatigue, Jinnah worked relentlessly from Karachi, touring refugee camps in Lahore, addressing provincial assemblies, and travelling to East Bengal in March 1948. On 1 July 1948, in what proved to be his final major public ceremony, he inaugurated the State Bank of Pakistan, urging Pakistani economists to build an economic system anchored in social justice rather than blind imitation.",
    ],
    keyFacts: [
      {
        label: "Constituent Assembly Address",
        value: "11 August 1947",
        detail: "Defined equal citizenship, rule of law, and religious freedom in Pakistan",
      },
      {
        label: "Oath of Office",
        value: "15 August 1947",
        detail: "Sworn in as first Governor-General in Karachi following 14 August independence",
      },
      {
        label: "Final Public Ceremony",
        value: "1 July 1948",
        detail: "Inaugurated the State Bank of Pakistan in Karachi",
      },
    ],
    quote: {
      text: "You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.",
      attribution: "Presidential Address to the Constituent Assembly of Pakistan",
      date: "11 August 1947 · Karachi",
      source: "National Assembly of Pakistan Official Transcript",
    },
    primaryMedia: {
      kind: "archival",
      image: {
        id: "jinnah-gulhassan-1947",
        src: "/images/jinnah/jinnah-gulhassan-1947.png",
        width: 1282,
        height: 715,
        alt: "Governor-General Muhammad Ali Jinnah taking the salute on Independence Day in Karachi, August 1947",
        title: "First Governor-General Taking the Salute",
        date: "August 1947",
        caption:
          "Muhammad Ali Jinnah taking the salute during the independence ceremonies in Karachi, August 1947, flanked by his aide-de-camp Lt. Gul Hassan Khan.",
        attribution: "Public Domain Archive, Wikimedia Commons",
        license: "Public domain",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:GulHassan1947.png",
      },
    },
    secondaryMedia: {
      kind: "archival",
      image: {
        id: "jinnah-14aug-1947",
        src: "/images/jinnah/jinnah-14aug-1947.jpg",
        width: 420,
        height: 300,
        alt: "Muhammad Ali Jinnah addressing the Constituent Assembly of Pakistan on 14 August 1947 with Lord Mountbatten seated beside him",
        title: "Constituent Assembly Address, 14 August 1947",
        date: "14 August 1947",
        caption:
          "Muhammad Ali Jinnah replying to Lord Mountbatten's address in the Constituent Assembly of Pakistan on 14 August 1947.",
        attribution: "Public Domain Archive, Wikimedia Commons",
        license: "Public domain",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Jinnah_speaking_on_14_August_1947.jpg",
      },
    },
    sources: [
      {
        title:
          "Presidential Address to the Constituent Assembly (11 August 1947)",
        authorOrInstitution: "National Assembly of Pakistan Official Records",
      },
      {
        title:
          "Quaid-e-Azam Muhammad Ali Jinnah: Speeches as Governor-General (1947–48)",
        authorOrInstitution:
          "Ministry of Information & Broadcasting, Government of Pakistan",
      },
    ],
  },
  {
    id: "chapter-09",
    number: "09",
    shortTitle: "Final Years & Legacy",
    title: "Final Years and Lasting Legacy",
    period: "March — 11 September 1948",
    location: "Dhaka · Ziarat · Quetta · Karachi",
    surface: "ivory",
    layout: "dual-plate",
    lead: "Even as chronic pulmonary illness claimed his strength in the mountains of Balochistan, Jinnah guarded his medical privacy to steady the new republic until his final breath in Karachi.",
    paragraphs: [
      "For several years prior to 1947, Jinnah had quietly suffered from advanced tuberculosis and chronic lung disease — a diagnosis revealed only to his closest physician, Dr. Jal Patel, and kept confidential so it would not weaken the Muslim League's bargaining hand before independence. After travelling to Dhaka in March 1948 and inaugurating the State Bank of Pakistan in July, his condition deteriorated sharply, and doctors moved him to Ziarat Residency in Balochistan, and later to Quetta.",
      "Attended constantly by Fatima Jinnah and his physician Dr. Ilahi Bakhsh, Jinnah continued reviewing state files and issuing constitutional messages even at minimal body weight. On 11 September 1948, as pneumonia compounded his pulmonary failure, he was flown from Quetta back to Karachi. Following a delayed ambulance transfer from Mauripur Airfield to Governor-General's House, Muhammad Ali Jinnah passed away that evening at 10:20 p.m., aged seventy-one.",
      "His death plunged the thirteen-month-old state into profound mourning across Pakistan and the wider Muslim world; over a million citizens gathered in Karachi for his funeral prayers led by Maulana Shabbir Ahmad Usmani, while memorial congregations assembled as far afield as Jakarta. More than seven decades later, historians continue to debate his political strategies across British, Indian, and Pakistani scholarship, yet his central achievement remains beyond dispute: through constitutional argument rather than armed insurrection, he altered the political map of South Asia and left behind an enduring standard of civic integrity, institutional rule, and Faith, Unity, and Discipline.",
    ],
    keyFacts: [
      {
        label: "Final Months",
        value: "Ziarat & Quetta (1948)",
        detail: "Retreated to Balochistan under the medical care of Dr. Ilahi Bakhsh and Fatima Jinnah",
      },
      {
        label: "Date of Passing",
        value: "11 September 1948",
        detail: "Passed away in Karachi at age 71, thirteen months after independence",
      },
      {
        label: "National Memorial",
        value: "Mazar-e-Quaid, Karachi",
        detail: "Final resting place and enduring emblem of Pakistan's founding",
      },
    ],
    primaryMedia: {
      kind: "archival",
      image: {
        id: "dhaka-1948",
        src: "/images/jinnah/jinnah-dhaka-1948.jpg",
        width: 1400,
        height: 1778,
        alt: "Muhammad Ali Jinnah as Governor-General pinning a decoration on an officer during his March 1948 visit to Dhaka",
        title: "Governor-General in Dhaka, Final Year",
        date: "March 1948",
        caption:
          "Muhammad Ali Jinnah during his March 1948 tour of East Bengal (Dhaka) — one of his final public duties as Governor-General months before his passing.",
        attribution: "Historical Archive, Wikimedia Commons",
        license: "Public domain",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Jinnah_Dhaka_1948.jpg",
      },
    },
    secondaryMedia: {
      kind: "archival",
      image: {
        id: "mourning-jakarta-1948",
        src: "/images/jinnah/jinnah-mourning-1948.jpg",
        width: 700,
        height: 482,
        alt: "Memorial prayer service at Kwitang Mosque in Jakarta on 14 September 1948 following the death of Muhammad Ali Jinnah",
        title: "Global Mourning — Jakarta Memorial Service",
        date: "14 September 1948",
        caption:
          "Congregational memorial prayers held at Kwitang Mosque in Jakarta, Indonesia, three days after Muhammad Ali Jinnah's death.",
        attribution: "Tropenmuseum Collection (TMnr 10001269), Wikimedia Commons",
        license: "CC BY-SA 3.0",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:COLLECTIE_TROPENMUSEUM_Bidstond_in_de_Kwitang_moskee_te_Jakarta_naar_aanleiding_van_het_overlijden_van_Mohammed_Ali_Jinnah_de_eerste_gouverneur_van_Pakistan_(14_september_1948)_TMnr_10001269.jpg",
      },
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
      {
        title: "National Archives of Pakistan Biographical Records",
        authorOrInstitution: "Government of Pakistan / Tropenmuseum Archive",
      },
    ],
  },
];

export const BIOGRAPHY_CLOSING = {
  label: "EPILOGUE — THE ENDURING LEGACY",
  headline: "A LIFE THAT CHANGED HISTORY.",
  supportingText:
    "From a young barrister to the founder of a nation, Muhammad Ali Jinnah's journey remains an important chapter in the history of South Asia.",
  reflection:
    "His legacy endures not only in the sovereignty of Pakistan, but in the constitutional ideals he placed before its citizens: integrity in public office, equality before the law, and unity forged through discipline.",
  portrait: {
    id: "jinnah-quetta",
    src: "/images/jinnah/jinnah-quetta.jpg",
    width: 960,
    height: 720,
    alt: "Quaid-e-Azam Muhammad Ali Jinnah in Quetta, Balochistan alongside Qazi Muhammad Esa and Prime Minister Liaquat Ali Khan",
    title: "Quaid-e-Azam in Quetta, Balochistan",
    date: "c. 1947–1948",
    caption:
      "Muhammad Ali Jinnah in Quetta with Qazi Muhammad Esa and Liaquat Ali Khan during Pakistan's founding era.",
    attribution: "Archival Photograph, Wikimedia Commons",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Fazal_Ahmad_Ghazi,on_the_left,_Qazi_Muhammad_Esa,_in_the_center_and_Liaquat_Ali_Khan_on_the_right_with_Quaid_E_Azam_Muhammad_Ali_Jinnah,_at_Quetta_Baluchistan._A_memorable_pic.jpg",
  },
} as const;
