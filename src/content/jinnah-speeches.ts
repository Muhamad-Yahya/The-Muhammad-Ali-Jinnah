import { ARCHIVAL_IMAGES } from "@/content/jinnah-homepage";
import { MOVEMENT_IMAGES } from "@/content/jinnah-movement";
import type {
  ArchiveSourceEntry,
  CuratedQuotation,
  PakistanSpeechMapEntry,
  SpeechEntry,
} from "@/types/heritage";

export const SPEECHES_HERO = {
  label: "THE ARCHIVE",
  heading: "THE WORDS THAT SHAPED A NATION.",
  supportingDescription:
    "Explore the historic addresses, speeches, and enduring words of Quaid-e-Azam Muhammad Ali Jinnah. Discover the ideas, principles, and vision that helped shape Pakistan.",
  image: ARCHIVAL_IMAGES.delhi1943,
} as const;

export const FEATURED_AUG_11_SPEECH: SpeechEntry = {
  id: "constituent-assembly-11-aug-1947",
  title: "Presidential Address to the First Constituent Assembly of Pakistan",
  date: "11 August 1947",
  year: "1947",
  location: "Sindh Assembly Building, Karachi",
  occasion: "Elected First President of the Constituent Assembly of Pakistan",
  recordType: "Original Official Transcript",
  historicalContext:
    "Delivered three days before the formal transfer of power on 14 August 1947, upon Muhammad Ali Jinnah's election as President of Pakistan's first sovereign Constituent Assembly.",
  summary:
    "Outlined the duties of the Assembly, condemned bribery, black-marketing, and nepotism, and set forth a constitutional vision of impartial law and equal citizenship irrespective of religion, caste, or creed.",
  excerpt:
    "You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.",
  transcriptParagraphs: [
    "Ladies and Gentlemen, I cordially thank you, with the utmost sincerity, for the honour you have conferred upon me — the greatest honour that it is possible for this Sovereign Assembly to confer — by electing me as your first President.",
    "The first duty of a government is to maintain law and order, so that the life, property and religious beliefs of its subjects are fully protected by the State.",
    "One of the biggest curses from which India is suffering — I do not say that other countries are free from it, but, I think, our condition is much worse — is bribery and corruption. That really is a poison. We must put that down with an iron hand and I hope that you will take adequate measures as soon as it is possible for this Assembly to do so.",
    "You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.",
    "Now, I think we should keep that in front of us as our ideal and you will find that in course of time Hindus would cease to be Hindus and Muslims would cease to be Muslims, not in the religious sense, because that is the personal faith of each individual, but in the political sense as citizens of the State.",
  ],
  transcriptAvailableNote:
    "Verified excerpts from the Official Constituent Assembly Proceedings (11 August 1947). Complete verbatim record published by the National Assembly of Pakistan.",
  downloadPermitted: true,
  audioStatus:
    "Partial historical broadcast fragments exist in national archives; no embedded audio file is bundled here.",
  sourceTitle: "Constituent Assembly of Pakistan Debates, Vol. I, No. 2",
  sourceInstitution: "National Assembly of Pakistan Official Archive",
  sourceUrl: "https://na.gov.pk/en/content.php?id=74",
  image: MOVEMENT_IMAGES.constituent14Aug1947,
};

export const ARCHIVED_SPEECHES: readonly SpeechEntry[] = [
  {
    id: "lahore-presidential-1940",
    title: "Presidential Address at the 27th Annual Session of the All-India Muslim League",
    date: "22 March 1940",
    year: "1940",
    location: "Minto Park, Lahore",
    occasion: "Opening of the Historic Lahore Session",
    recordType: "Published Official Transcript",
    historicalContext:
      "Delivered the day before A. K. Fazlul Huq moved the Lahore Resolution, articulating the constitutional rationale for autonomous Muslim-majority homelands.",
    summary:
      "Evaluated the failure of the 1935 federal scheme after the 1937 provincial ministries and set out the Two-Nation philosophical argument.",
    excerpt:
      "The Hindus and Muslims belong to two different religious philosophies, social customs, and literatures. They neither intermarry nor interdine together, and indeed they belong to two different civilisations which are based mainly on conflicting ideas and conceptions.",
    transcriptParagraphs: [
      "The Hindus and Muslims belong to two different religious philosophies, social customs, and literatures. They neither intermarry nor interdine together, and indeed they belong to two different civilisations which are based mainly on conflicting ideas and conceptions.",
      "The Musalmans are a nation by any definition of a nation, and they must have their homelands, their territory and their State.",
    ],
    transcriptAvailableNote:
      "Verified verbatim extracts from the published 1940 Lahore Session Presidential Address; full session volume preserved in National Archives collections.",
    downloadPermitted: true,
    audioStatus: "No verified full live audio recording in this digital archive.",
    sourceTitle: "Presidential Address, 27th Annual Session (Lahore, March 1940)",
    sourceInstitution: "All-India Muslim League / National Archives of Pakistan",
    sourceUrl: "https://en.wikipedia.org/wiki/Lahore_Resolution",
    image: ARCHIVAL_IMAGES.lahore1940,
  },
  {
    id: "aligarh-women-1944",
    title: "Address to the Muslim University Union, Aligarh",
    date: "10 March 1944",
    year: "1944",
    location: "Aligarh",
    occasion: "Address to Students and Faculty of Aligarh Muslim University",
    recordType: "Published Official Transcript",
    historicalContext:
      "Delivered during Jinnah's 1944 university tour mobilizing young scholars and challenging social restrictions on women's public participation.",
    summary:
      "Called for the full participation of women alongside men in civic, educational, and national life as an essential condition for national progress.",
    excerpt:
      "No nation can rise to the height of glory unless your women are side by side with you. We are victims of evil customs. It is a crime against humanity that our women are shut up within the four walls of the houses as prisoners.",
    transcriptParagraphs: [
      "No nation can rise to the height of glory unless your women are side by side with you. We are victims of evil customs. It is a crime against humanity that our women are shut up within the four walls of the houses as prisoners. There is no sanction anywhere for the deplorable condition in which our women have to live.",
    ],
    transcriptAvailableNote:
      "Verified extract preserved in published speeches of M.A. Jinnah; full Aligarh address text is not reproduced verbatim in this record.",
    downloadPermitted: false,
    audioStatus: "Text-only published record; no audio recording available.",
    sourceTitle: "Speeches and Writings of Mr. Jinnah (Vol. II, ed. Jamil-ud-Din Ahmad)",
    sourceInstitution: "Sh. Muhammad Ashraf, Lahore / Wikiquote Verification",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "constituent-assembly-14-aug-1947",
    title: "Address to the Constituent Assembly on Transfer of Power",
    date: "14 August 1947",
    year: "1947",
    location: "Constituent Assembly Chamber, Karachi",
    occasion: "Formal Transfer-of-Power Ceremony with Viceroy Lord Mountbatten",
    recordType: "Original Official Transcript",
    historicalContext:
      "Distinct from the 11 August inaugural presidential speech and from the 15 August radio broadcast: delivered in direct reply to Lord Mountbatten's farewell address invoking Mughal Emperor Akbar's tolerance.",
    summary:
      "Affirmed Pakistan's commitment to religious tolerance, civic goodwill, and friendly relations with the United Kingdom and neighboring states.",
    excerpt:
      "The tolerance and goodwill that great Emperor Akbar showed to all the non-Muslims is not of recent origin. It dates back thirteen centuries ago when our Prophet not only by words but by deeds treated the Jews and Christians, after he had conquered them, with the utmost tolerance and regard and respect for their faith and beliefs.",
    transcriptParagraphs: [
      "The tolerance and goodwill that great Emperor Akbar showed to all the non-Muslims is not of recent origin. It dates back thirteen centuries ago when our Prophet not only by words but by deeds treated the Jews and Christians, after he had conquered them, with the utmost tolerance and regard and respect for their faith and beliefs.",
      "The whole history of Muslims, wherever they ruled, is replete with those humane and great principles which should be followed and practiced.",
    ],
    transcriptAvailableNote:
      "Verified reply from the 14 August 1947 Constituent Assembly Transfer-of-Power proceedings. Recorded photographically in the Assembly Chamber.",
    downloadPermitted: true,
    audioStatus:
      "Historical newsreel excerpts preserved by archival film units; no audio embedded here.",
    sourceTitle: "Constituent Assembly Transfer-of-Power Proceedings (14 August 1947)",
    sourceInstitution: "National Assembly of Pakistan / Imperial War Museum Record",
    sourceUrl: "https://na.gov.pk/en/index.php",
    image: MOVEMENT_IMAGES.constituent14Aug1947,
  },
  {
    id: "inaugural-broadcast-15-aug-1947",
    title: "Inaugural Radio Broadcast to the Nation",
    date: "15 August 1947",
    year: "1947",
    location: "Karachi (Broadcast via Radio Pakistan)",
    occasion: "First Broadcast as Governor-General of Independent Pakistan",
    recordType: "Published Official Transcript",
    historicalContext:
      "Delivered on the day Muhammad Ali Jinnah took the oath as Pakistan's first Governor-General, addressing millions across West and East Pakistan.",
    summary:
      "Called on citizens to mobilize every ounce of civic energy to build Pakistan's economy, social institutions, and national character.",
    excerpt:
      "Finally, let me tell you, fellow citizens, Pakistan is a land of great potential resources. But to build it up into a country worthy of the Muslim nation, we shall require every ounce of energy that we possess and I am confident that it will come from all whole-heartedly.",
    transcriptParagraphs: [
      "Finally, let me tell you, fellow citizens, Pakistan is a land of great potential resources. But to build it up into a country worthy of the Muslim nation, we shall require every ounce of energy that we possess and I am confident that it will come from all whole-heartedly.",
    ],
    transcriptAvailableNote:
      "Verified broadcast excerpt published in Government of Pakistan official compilations (1947–48).",
    downloadPermitted: true,
    audioStatus:
      "Original Radio Pakistan broadcast archived at Pakistan Broadcasting Corporation; not embedded directly.",
    sourceTitle: "Quaid-e-Azam Muhammad Ali Jinnah: Speeches as Governor-General (1947–48)",
    sourceInstitution: "Ministry of Information & Broadcasting, Government of Pakistan",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
    image: MOVEMENT_IMAGES.gulHassan1947,
  },
  {
    id: "lahore-university-stadium-1947",
    title: "Public Address at University Stadium, Lahore",
    date: "30 October 1947",
    year: "1947",
    location: "University Stadium, Lahore",
    occasion: "Mass Public Rally & Broadcast During Post-Partition Refugee Crisis",
    recordType: "Published Official Transcript",
    historicalContext:
      "Spoken in Lahore amidst acute refugee displacement, administrative strain, and border conflict ten weeks after Independence.",
    summary:
      "Rallied citizens and officials to overcome despair through unity, discipline, and refusal to surrender Pakistan's hard-won sovereignty.",
    excerpt:
      "There is no power on earth that can undo Pakistan. It has come to stay.",
    transcriptParagraphs: [
      "There is no power on earth that can undo Pakistan. It has come to stay.",
    ],
    transcriptAvailableNote:
      "Verified passage from the 30 October 1947 Lahore rally address; complete speech published in official Governor-General speech volumes.",
    downloadPermitted: false,
    audioStatus: "Archived broadcast extracts exist externally; text verified.",
    sourceTitle: "Quaid-e-Azam Muhammad Ali Jinnah: Speeches and Statements (1947–48)",
    sourceInstitution: "Government of Pakistan Official Publications",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "educational-conference-1947",
    title: "Message to the All-Pakistan Educational Conference",
    date: "27 November 1947",
    year: "1947",
    location: "Karachi",
    occasion: "Opening of the First National Educational Conference",
    recordType: "Published Official Transcript",
    historicalContext:
      "Sent three months after Independence to guide Pakistan's educators on reforming colonial curricula toward scientific competence and civic integrity.",
    summary:
      "Urged aligning educational policy with modern scientific advancement while cultivating honour, integrity, and selfless public service.",
    excerpt:
      "If we are to make any real, speedy and substantial progress, we must bring our educational policy and programme on the lines suited to the genius of our people, consonant with our history and culture, and having regard to the modern conditions and vast development that have taken place all over the world.",
    transcriptParagraphs: [
      "If we are to make any real, speedy and substantial progress, we must bring our educational policy and programme on the lines suited to the genius of our people, consonant with our history and culture, and having regard to the modern conditions and vast development that have taken place all over the world.",
      "In short, we have to build up the character of our future generations which means highest sense of honour, integrity, selfless service to the nation, and sense of responsibility, and we have to see that they are fully qualified or equipped to play their part in the various branches of economic life in a manner which will do honour to Pakistan.",
    ],
    transcriptAvailableNote:
      "Verified verbatim passages from the 27 November 1947 conference message.",
    downloadPermitted: true,
    audioStatus: "Written message read to the Conference; no voice recording exists.",
    sourceTitle: "Proceedings of the All-Pakistan Educational Conference (1947)",
    sourceInstitution: "Ministry of Education, Government of Pakistan",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "broadcast-usa-feb-1948",
    title: "Broadcast Talk to the People of the United States",
    date: "February 1948",
    year: "1948",
    location: "Karachi (Recorded for U.S. Radio Broadcast)",
    occasion: "Introducing the New State of Pakistan to the American Public",
    recordType: "Published Official Transcript",
    historicalContext:
      "Recorded in February 1948 to outline Pakistan's constitutional structure, democratic ideals, and foreign policy to international listeners.",
    summary:
      "Affirmed Pakistan's democratic constitutional path grounded in equality, justice, fair play, and rejection of theocratic rule.",
    excerpt:
      "Brotherhood, equality and fraternity of man—these are all the basic fundamental principles of our religion in daily life. Islam and its idealism have taught us democracy. It has taught equality of man, justice and fairplay to everybody.",
    transcriptParagraphs: [
      "Brotherhood, equality and fraternity of man—these are all the basic fundamental principles of our religion in daily life. Islam and its idealism have taught us democracy. It has taught equality of man, justice and fairplay to everybody.",
    ],
    transcriptAvailableNote:
      "Verified excerpt from the February 1948 U.S. broadcast published in official compilations.",
    downloadPermitted: false,
    audioStatus:
      "Original recorded U.S. broadcast held in international broadcast archives; not hosted locally.",
    sourceTitle: "Quaid-e-Azam Muhammad Ali Jinnah: Speeches as Governor-General (1947–48)",
    sourceInstitution: "Ministry of Information & Broadcasting / Wikiquote",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "malir-regiments-1948",
    title: "Address to the 5th Heavy Ack Ack & 6th Light Ack Ack Regiments",
    date: "21 February 1948",
    year: "1948",
    location: "Malir, Karachi",
    occasion: "Regimental Inspection Address",
    recordType: "Published Official Transcript",
    historicalContext:
      "Delivered before officers and soldiers in Malir during the consolidation of Pakistan's armed forces.",
    summary:
      "Linked institutional discipline, moral faith, and selfless devotion to duty with national resilience.",
    excerpt:
      "With faith, discipline and selfless devotion to duty, there is nothing worthwhile that you cannot achieve.",
    transcriptParagraphs: [
      "With faith, discipline and selfless devotion to duty, there is nothing worthwhile that you cannot achieve.",
    ],
    transcriptAvailableNote:
      "Verified closing maxim from the 21 February 1948 Malir regimental address.",
    downloadPermitted: false,
    audioStatus: "No audio recording verified in this archive.",
    sourceTitle: "Quaid-e-Azam Muhammad Ali Jinnah: Speeches as Governor-General (1947–48)",
    sourceInstitution: "Government of Pakistan Official Publications",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "state-bank-opening-1948",
    title: "Address at the Opening Ceremony of the State Bank of Pakistan",
    date: "1 July 1948",
    year: "1948",
    location: "State Bank Building, Karachi",
    occasion: "Final Major Public Ceremony as Governor-General",
    recordType: "Original Official Transcript",
    historicalContext:
      "Delivered two months before his passing, marking the establishment of Pakistan's independent central monetary institution.",
    summary:
      "Encouraged Pakistani economists and bankers to develop financial practices anchored in social justice, equity, and human welfare.",
    excerpt:
      "I shall watch with keenness the work of your Research Organization in evolving banking practices compatible with Islamic ideas of social and economic life.",
    transcriptParagraphs: [
      "I shall watch with keenness the work of your Research Organization in evolving banking practices compatible with Islamic ideas of social and economic life.",
    ],
    transcriptAvailableNote:
      "Verified extract preserved in the State Bank of Pakistan official historical archive.",
    downloadPermitted: true,
    audioStatus:
      "State Bank archival photograph and text preserved; no audio file bundled here.",
    sourceTitle: "Inaugural Address, State Bank of Pakistan (1 July 1948)",
    sourceInstitution: "State Bank of Pakistan Official Archive",
    sourceUrl: "https://www.sbp.org.pk/about/speech/quaid.htm",
    image: {
      id: "speech-dhaka-1948",
      src: "/images/jinnah/jinnah-dhaka-1948.jpg",
      width: 1400,
      height: 1778,
      alt: "Muhammad Ali Jinnah during his final-year duties as Governor-General, 1948",
      title: "Final Year as Governor-General",
      date: "1948",
      caption: "Muhammad Ali Jinnah during his official duties in 1948.",
      attribution: "Historical Archive, Wikimedia Commons",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Jinnah_Dhaka_1948.jpg",
    },
  },
];

const GOVERNOR_GENERAL_SPEECHES_SOURCE =
  "https://books.google.com/books?id=ta2HsCRp7dsC";

export const PAKISTAN_SPEECH_MAP_ADDITIONS: readonly PakistanSpeechMapEntry[] =
  [
    {
      id: "peshawar-civil-servants-1948",
      title: "Address to Civil Servants in Peshawar",
      date: "April 1948",
      location: "Peshawar",
      category: "Address",
      historicalContext:
        "Delivered to civil servants holding important positions in the provincial administration. Jinnah cautioned them against political pressure and partisan activity.",
      summary:
        "The published address calls the services the backbone of the state and urges officials to serve the people and state fearlessly and honestly.",
      excerpt:
        "The first thing that I want to tell you is that you should never be influenced by any political pressure, by any political party or any individual politician.",
      sourceTitle:
        "Jinnah's Message: Address to Civil Servants in Peshawar, April 1948",
      sourceInstitution:
        "Federal Investigation Agency, Government of Pakistan",
      sourceUrl:
        "https://www.fia.gov.pk/files/publications/1728096587.pdf",
    },
    {
      id: "peshawar-islamia-college-1948",
      title: "Address at Islamia College, Peshawar",
      date: "12 April 1948",
      location: "Islamia College, Peshawar",
      category: "Address",
      historicalContext:
        "The 1948 speech compilation records this address at Islamia College on 12 April 1948.",
      summary:
        "An address to the Islamia College community during Jinnah's April 1948 visit to Peshawar.",
      sourceTitle:
        "Speeches by Quaid-i-Azam Mohammad Ali Jinnah, Governor-General of Pakistan, 3 June 1947–14 August 1948",
      sourceInstitution: "Saifee Printers, 1948",
      sourceUrl: GOVERNOR_GENERAL_SPEECHES_SOURCE,
    },
    {
      id: "peshawar-edwards-college-1948",
      title: "Address at Edwards College, Peshawar",
      date: "18 April 1948",
      location: "Edwards College, Peshawar",
      category: "Address",
      historicalContext:
        "The 1948 speech compilation records this address at Edwards College on 18 April 1948.",
      summary:
        "An address to the Edwards College community during Jinnah's April 1948 visit to Peshawar.",
      sourceTitle:
        "Speeches by Quaid-i-Azam Mohammad Ali Jinnah, Governor-General of Pakistan, 3 June 1947–14 August 1948",
      sourceInstitution: "Saifee Printers, 1948",
      sourceUrl: GOVERNOR_GENERAL_SPEECHES_SOURCE,
    },
    {
      id: "sibi-shahi-darbar-1948",
      title: "Speech at Shahi Darbar, Sibi",
      date: "14 February 1948",
      location: "Shahi Darbar, Sibi",
      category: "Speech",
      historicalContext:
        "Dawn's archival republication of the contemporary report records Jinnah's proposed Governor-General's Advisory Council for Baluchistan. Though its members would be nominated, it could advise the Governor-General and submit recommendations, including after reviewing the provincial budget under the Provisional Constitution.",
      summary:
        "Jinnah described the council as a way for the people of Baluchistan to take part in their province's administration and governance.",
      excerpt:
        "A body which will enable the people to play their full part in the administration and governance of their province",
      sourceTitle:
        "From the Past Pages of Dawn: 1948: Seventy-five years ago: Council for Baluchistan",
      sourceInstitution: "Dawn",
      sourceUrl: "https://www.dawn.com/news/1737173",
      additionalSources: [
        {
          title:
            "PIPS Parliamentary Research Digest, Volume 10, Issues 8–9, p. 24",
          institution: "Pakistan Institute for Parliamentary Services",
          url: "https://www.pips.gov.pk/wp-content/uploads/2023/10/PIPS-Parliamentary-Research-Digest-10-VOL-8-and-9-Issue.pdf",
        },
      ],
    },
    {
      id: "quetta-staff-college-1948",
      title: "Address at Staff College, Quetta",
      date: "14 June 1948",
      location: "Staff College, Quetta",
      category: "Address",
      historicalContext:
        "The 1948 speech compilation records Jinnah's address at Staff College, Quetta, on 14 June.",
      summary:
        "An address to the Staff College community during Jinnah's June 1948 visit to Quetta.",
      sourceTitle:
        "Speeches by Quaid-i-Azam Mohammad Ali Jinnah, Governor-General of Pakistan, 3 June 1947–14 August 1948",
      sourceInstitution: "Saifee Printers, 1948",
      sourceUrl: GOVERNOR_GENERAL_SPEECHES_SOURCE,
    },
    {
      id: "quetta-municipality-civic-address-1948",
      title: "Reply to Quetta Municipality's Civic Address",
      date: "15 June 1948",
      location: "Quetta",
      category: "Address",
      historicalContext:
        "The 1948 speech compilation records Jinnah's reply to a civic address presented by the Quetta Municipality on 15 June.",
      summary:
        "A formal reply to the civic address presented by Quetta Municipality during Jinnah's visit.",
      sourceTitle:
        "Speeches by Quaid-i-Azam Mohammad Ali Jinnah, Governor-General of Pakistan, 3 June 1947–14 August 1948",
      sourceInstitution: "Saifee Printers, 1948",
      sourceUrl: GOVERNOR_GENERAL_SPEECHES_SOURCE,
    },
  ];

export const CURATED_QUOTATIONS: readonly CuratedQuotation[] = [
  {
    id: "q-equality-1947",
    text: "You are free; you are free to go to your temples, you are free to go to your mosques or to any other places of worship in this State of Pakistan. You may belong to any religion or caste or creed — that has nothing to do with the business of the State.",
    category: "Equality",
    date: "11 August 1947",
    occasion: "Presidential Address to the Constituent Assembly of Pakistan",
    location: "Karachi",
    recordType: "Original Official Transcript",
    sourceTitle: "National Assembly of Pakistan Official Transcript",
    sourceUrl: "https://na.gov.pk/en/content.php?id=74",
    featured: true,
  },
  {
    id: "q-education-1947",
    text: "If we are to make any real, speedy and substantial progress, we must bring our educational policy and programme on the lines suited to the genius of our people, consonant with our history and culture, and having regard to the modern conditions and vast development that have taken place all over the world.",
    category: "Education",
    date: "27 November 1947",
    occasion: "Message to the All-Pakistan Educational Conference",
    location: "Karachi",
    recordType: "Published Official Transcript",
    sourceTitle: "Proceedings of the All-Pakistan Educational Conference (1947)",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "q-unity-1947",
    text: "But I have no doubt that with Unity, Faith and Discipline we will compare with any nation of the world. We must have faith, unity and discipline.",
    category: "Unity",
    date: "28 December 1947",
    occasion: "Public Address in Karachi",
    location: "Karachi",
    recordType: "Published Official Transcript",
    sourceTitle: "Official Speeches and Statements of Quaid-e-Azam (1947–48)",
    sourceUrl: "https://en.wikipedia.org/wiki/Faith,_Unity,_Discipline",
  },
  {
    id: "q-democracy-1948",
    text: "Brotherhood, equality and fraternity of man—these are all the basic fundamental principles of our religion in daily life. Islam and its idealism have taught us democracy. It has taught equality of man, justice and fairplay to everybody.",
    category: "Democracy",
    date: "February 1948",
    occasion: "Broadcast Talk to the People of the United States",
    location: "Karachi",
    recordType: "Published Official Transcript",
    sourceTitle: "Quaid-e-Azam: Speeches as Governor-General (1947–48)",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "q-faith-malir-1948",
    text: "With faith, discipline and selfless devotion to duty, there is nothing worthwhile that you cannot achieve.",
    category: "Faith",
    date: "21 February 1948",
    occasion: "Address to 5th Heavy Ack Ack & 6th Light Ack Ack Regiments",
    location: "Malir, Karachi",
    recordType: "Published Official Transcript",
    sourceTitle: "Quaid-e-Azam: Speeches as Governor-General (1947–48)",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "q-identity-1947",
    text: "There is no power on earth that can undo Pakistan. It has come to stay.",
    category: "National Identity",
    date: "30 October 1947",
    occasion: "Public Rally at University Stadium",
    location: "Lahore",
    recordType: "Published Official Transcript",
    sourceTitle: "Quaid-e-Azam: Speeches and Statements (1947–48)",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "q-leadership-1947",
    text: "The first duty of a government is to maintain law and order, so that the life, property and religious beliefs of its subjects are fully protected by the State.",
    category: "Leadership",
    date: "11 August 1947",
    occasion: "Presidential Address to the Constituent Assembly of Pakistan",
    location: "Karachi",
    recordType: "Original Official Transcript",
    sourceTitle: "National Assembly of Pakistan Official Transcript",
    sourceUrl: "https://na.gov.pk/en/content.php?id=74",
  },
  {
    id: "q-equality-women-1944",
    text: "No nation can rise to the height of glory unless your women are side by side with you. We are victims of evil customs. It is a crime against humanity that our women are shut up within the four walls of the houses as prisoners.",
    category: "Equality",
    date: "10 March 1944",
    occasion: "Address to the Muslim University Union",
    location: "Aligarh",
    recordType: "Published Official Transcript",
    sourceTitle: "Speeches and Writings of Mr. Jinnah (Vol. II)",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "q-education-character-1947",
    text: "In short, we have to build up the character of our future generations which means highest sense of honour, integrity, selfless service to the nation, and sense of responsibility.",
    category: "Education",
    date: "27 November 1947",
    occasion: "Message to the All-Pakistan Educational Conference",
    location: "Karachi",
    recordType: "Published Official Transcript",
    sourceTitle: "Proceedings of the All-Pakistan Educational Conference (1947)",
    sourceUrl: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "q-leadership-corruption-1947",
    text: "One of the biggest curses from which India is suffering — I do not say that other countries are free from it, but, I think, our condition is much worse — is bribery and corruption. That really is a poison. We must put that down with an iron hand.",
    category: "Leadership",
    date: "11 August 1947",
    occasion: "Presidential Address to the Constituent Assembly of Pakistan",
    location: "Karachi",
    recordType: "Original Official Transcript",
    sourceTitle: "National Assembly of Pakistan Official Transcript",
    sourceUrl: "https://na.gov.pk/en/content.php?id=74",
  },
  {
    id: "q-identity-nation-1940",
    text: "The Musalmans are a nation by any definition of a nation, and they must have their homelands, their territory and their State.",
    category: "National Identity",
    date: "22 March 1940",
    occasion: "Presidential Address, 27th Annual Session of the All-India Muslim League",
    location: "Minto Park, Lahore",
    recordType: "Published Official Transcript",
    sourceTitle: "All-India Muslim League 27th Session Proceedings (1940)",
    sourceUrl: "https://en.wikipedia.org/wiki/Lahore_Resolution",
  },
  {
    id: "q-faith-tolerance-1947",
    text: "The tolerance and goodwill that great Emperor Akbar showed to all the non-Muslims is not of recent origin. It dates back thirteen centuries ago when our Prophet not only by words but by deeds treated the Jews and Christians, after he had conquered them, with the utmost tolerance and regard and respect for their faith and beliefs.",
    category: "Faith",
    date: "14 August 1947",
    occasion: "Reply to Lord Mountbatten in the Constituent Assembly",
    location: "Karachi",
    recordType: "Original Official Transcript",
    sourceTitle: "Constituent Assembly Transfer-of-Power Proceedings (14 Aug 1947)",
    sourceUrl: "https://na.gov.pk/en/index.php",
  },
  {
    id: "q-unity-1945",
    text: "In our solidarity, unity and discipline lie the strength, power and sanction behind us.",
    category: "Unity",
    date: "23 March 1945",
    occasion: "Pakistan Day Message",
    location: "New Delhi",
    recordType: "Verified Address Excerpt",
    sourceTitle: "Quaid-e-Azam Messages & Statements (1945)",
    sourceUrl: "https://en.wikipedia.org/wiki/Faith,_Unity,_Discipline",
  },
  {
    id: "q-democracy-citizens-1947",
    text: "Now, I think we should keep that in front of us as our ideal and you will find that in course of time Hindus would cease to be Hindus and Muslims would cease to be Muslims, not in the religious sense, because that is the personal faith of each individual, but in the political sense as citizens of the State.",
    category: "Democracy",
    date: "11 August 1947",
    occasion: "Presidential Address to the Constituent Assembly of Pakistan",
    location: "Karachi",
    recordType: "Original Official Transcript",
    sourceTitle: "National Assembly of Pakistan Official Transcript",
    sourceUrl: "https://na.gov.pk/en/content.php?id=74",
  },
];

export const ARCHIVE_SOURCES_DIRECTORY: readonly ArchiveSourceEntry[] = [
  {
    id: "src-governor-general-speeches",
    title:
      "Speeches by Quaid-i-Azam Mohammad Ali Jinnah, Governor-General of Pakistan, 3 June 1947–14 August 1948",
    institutionOrAuthor: "Saifee Printers",
    category: "Official Compilation",
    yearOrPeriod: "1948",
    note: "Contemporary compilation used for the documented Peshawar college and Quetta addresses in the city map.",
    url: GOVERNOR_GENERAL_SPEECHES_SOURCE,
  },
  {
    id: "src-jinnah-message-peshawar",
    title: "Jinnah's Message: Address to Civil Servants in Peshawar",
    institutionOrAuthor: "Federal Investigation Agency, Government of Pakistan",
    category: "Original Transcript",
    yearOrPeriod: "April 1948",
    note: "Government publication preserving Jinnah's address to civil servants in Peshawar.",
    url: "https://www.fia.gov.pk/files/publications/1728096587.pdf",
  },
  {
    id: "src-pips-sibi",
    title: "PIPS Parliamentary Research Digest, Volume 10, Issues 8–9",
    institutionOrAuthor: "Pakistan Institute for Parliamentary Services",
    category: "Institutional Archive",
    yearOrPeriod: "2023",
    note: "Cites Jinnah's 14 February 1948 speech at Shahi Darbar, Sibi, with an excerpt on democratic consultation.",
    url: "https://www.pips.gov.pk/wp-content/uploads/2023/10/PIPS-Parliamentary-Research-Digest-10-VOL-8-and-9-Issue.pdf",
  },
  {
    id: "src-dawn-sibi",
    title:
      "From the Past Pages of Dawn: 1948: Seventy-five years ago: Council for Baluchistan",
    institutionOrAuthor: "Dawn",
    category: "Institutional Archive",
    yearOrPeriod: "15 February 2023 (reprinting the 1948 report)",
    note: "Reproduces the contemporary report on the Sibi address and proposed Governor-General's Advisory Council for Baluchistan.",
    url: "https://www.dawn.com/news/1737173",
  },
  {
    id: "src-na-pk",
    title: "Constituent Assembly of Pakistan Debates (11 & 14 August 1947)",
    institutionOrAuthor: "National Assembly of Pakistan",
    category: "Original Transcript",
    yearOrPeriod: "1947",
    note: "Official verbatim parliamentary transcript of Jinnah's 11 August Presidential Address and 14 August Transfer-of-Power reply.",
    url: "https://na.gov.pk/en/content.php?id=74",
  },
  {
    id: "src-sbp",
    title: "Inaugural Address at the State Bank of Pakistan",
    institutionOrAuthor: "State Bank of Pakistan Historical Archive",
    category: "Original Transcript",
    yearOrPeriod: "1 July 1948",
    note: "Official institutional transcript of Quaid-e-Azam's final major public speech.",
    url: "https://www.sbp.org.pk/about/speech/quaid.htm",
  },
  {
    id: "src-ministry",
    title: "Quaid-e-Azam Muhammad Ali Jinnah: Speeches and Statements as Governor-General",
    institutionOrAuthor: "Ministry of Information & Broadcasting, Government of Pakistan",
    category: "Official Compilation",
    yearOrPeriod: "1947–1948",
    note: "Authoritative compilation of broadcasts, stadium rallies, regimental addresses, and policy messages.",
    url: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "src-jamiluddin",
    title: "Speeches and Writings of Mr. Jinnah (Vols. I & II)",
    institutionOrAuthor: "Edited by Jamil-ud-Din Ahmad (Sh. Muhammad Ashraf)",
    category: "Official Compilation",
    yearOrPeriod: "1936–1948",
    note: "Primary pre-independence and independence-era compilation of Muslim League addresses, including the 1940 Lahore and 1944 Aligarh speeches.",
    url: "https://en.wikipedia.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    id: "src-wolpert",
    title: "Jinnah of Pakistan",
    institutionOrAuthor: "Stanley Wolpert (Oxford University Press)",
    category: "Scholarly Reference",
    yearOrPeriod: "1984",
    note: "Standard academic biography cross-referencing British India Office records, League papers, and parliamentary proceedings.",
    url: "https://en.wikipedia.org/wiki/Jinnah_of_Pakistan",
  },
  {
    id: "src-wikimedia",
    title: "Archival Photographs (1940 Lahore, 1943 Delhi, 1947 Karachi, 1948 Dhaka)",
    institutionOrAuthor: "Press Information Department of Pakistan & Wikimedia Commons",
    category: "Photographic Credit",
    yearOrPeriod: "1940–1948",
    note: "Public-domain archival photography retained with date, event, and collection attribution.",
    url: "https://commons.wikimedia.org/wiki/Category:Muhammad_Ali_Jinnah",
  },
];
