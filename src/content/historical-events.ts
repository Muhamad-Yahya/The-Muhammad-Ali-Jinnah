import type { HistoricalConnectionEvent } from "@/types/heritage";

export const HISTORICAL_CONNECTION_EVENTS: readonly HistoricalConnectionEvent[] =
  [
    {
      id: "aligarh-1875",
      year: "1875",
      dateLabel: "May 1875",
      title: "Founding of MAO College, Aligarh",
      summary:
        "Sir Syed Ahmad Khan established the Muhammadan Anglo-Oriental College, cultivating the generation of educated Muslim leaders who later entered national constitutional politics.",
      peopleIds: ["sir-syed"],
      photoIds: ["photo-sir-syed"],
      targetHref: "/movement#historical-background",
    },
    {
      id: "birth-1876",
      year: "1876",
      dateLabel: "25 December 1876",
      title: "Birth of Muhammad Ali Jinnah in Karachi",
      summary:
        "Born at Wazir Mansion in Kharadar, Karachi, into a multilingual Gujarati merchant family.",
      peopleIds: ["jinnah"],
      photoIds: ["photo-gujarati-interview"],
      targetHref: "/timeline#birth-karachi-1876",
    },
    {
      id: "lincolns-inn-1896",
      year: "1896",
      dateLabel: "29 April 1896",
      title: "Called to the Bar at Lincoln's Inn",
      summary:
        "Completed legal studies in London at nineteen, forging the constitutional precision that shaped his political career.",
      peopleIds: ["jinnah"],
      photoIds: ["photo-lincolns-inn", "photo-barrister-1910"],
      targetHref: "/timeline#lincolns-inn-1893-1896",
    },
    {
      id: "simla-dacca-1906",
      year: "1906",
      dateLabel: "October — December 1906",
      title: "Simla Deputation & Founding of the Muslim League",
      summary:
        "Aga Khan III led the Simla Deputation seeking separate electorates, followed by the December 1906 founding of the All-India Muslim League in Dacca.",
      peopleIds: ["aga-khan", "sir-syed"],
      photoIds: ["photo-aga-khan-iii"],
      targetHref: "/movement#muslim-league",
    },
    {
      id: "lucknow-1916",
      year: "1916",
      dateLabel: "December 1916",
      title: "The Lucknow Pact",
      summary:
        "Jinnah brokered the only joint Congress–Muslim League constitutional agreement recognizing separate electorates and provincial safeguards.",
      peopleIds: ["jinnah"],
      photoIds: ["photo-barrister-1910"],
      targetHref: "/movement#lucknow-pact",
    },
    {
      id: "allahabad-1930",
      year: "1930",
      dateLabel: "29 December 1930",
      title: "Allama Iqbal's Allahabad Address",
      summary:
        "Delivered independently by Allama Iqbal while Jinnah attended the London Round Table Conference, proposing a consolidated north-western Muslim polity.",
      peopleIds: ["iqbal"],
      photoIds: ["photo-iqbal"],
      targetHref: "/movement#allahabad-address",
    },
    {
      id: "patna-1938",
      year: "1938",
      dateLabel: "December 1938",
      title: "26th Muslim League Session, Patna",
      summary:
        "Jinnah and Liaquat Ali Khan consolidated the All-India Muslim League's provincial organization into a nationwide mass political force.",
      peopleIds: ["jinnah", "liaquat", "khaliquzzaman"],
      photoIds: ["photo-patna-1938", "photo-liaquat-1945"],
      targetHref: "/timeline#elections-patna-1937-1938",
    },
    {
      id: "lahore-1940",
      year: "1940",
      dateLabel: "22–24 March 1940",
      title: "The Lahore Resolution",
      summary:
        "Jinnah presided over the 27th Annual Session at Minto Park, A. K. Fazlul Huq moved the resolution, and Chaudhry Khaliquzzaman seconded it.",
      peopleIds: ["jinnah", "fazlul-huq", "khaliquzzaman", "liaquat", "fatima-jinnah"],
      photoIds: ["photo-lahore-1940", "photo-fazlul-huq", "photo-khaliquzzaman"],
      targetHref: "/movement#lahore-resolution",
    },
    {
      id: "gandhi-jinnah-1944",
      year: "1944",
      dateLabel: "9–27 September 1944",
      title: "Gandhi–Jinnah Talks, Bombay",
      summary:
        "Eighteen days of direct bilateral negotiations between Jinnah and Mahatma Gandhi regarding the Rajagopalachari formula and Pakistan.",
      peopleIds: ["jinnah"],
      photoIds: ["photo-gandhi-jinnah-1944"],
      targetHref: "/timeline#gandhi-jinnah-talks-1944",
    },
    {
      id: "simla-1945",
      year: "1945",
      dateLabel: "June–July 1945",
      title: "The Simla Conference",
      summary:
        "Lord Wavell's conference on reconstituting the Executive Council ended in deadlock over Muslim representation.",
      peopleIds: ["jinnah"],
      photoIds: ["photo-simla-1945"],
      targetHref: "/movement#negotiations",
    },
    {
      id: "cabinet-mission-1946",
      year: "1946",
      dateLabel: "April–June 1946",
      title: "Delhi Convention & Cabinet Mission Plan",
      summary:
        "H. S. Suhrawardy moved the 1946 Delhi Resolution, followed by negotiations with Britain's three-tier Cabinet Mission.",
      peopleIds: ["jinnah", "liaquat", "suhrawardy"],
      photoIds: ["photo-cabinet-mission-1946", "photo-suhrawardy-jinnah-1946"],
      targetHref: "/movement#negotiations",
    },
    {
      id: "independence-1947",
      year: "1947",
      dateLabel: "11–15 August 1947",
      title: "Independence & First Governor-General",
      summary:
        "Following the 11 August Constituent Assembly address and 14 August transfer of power, Jinnah took the oath as Governor-General and Liaquat Ali Khan became Prime Minister.",
      peopleIds: ["jinnah", "liaquat", "fatima-jinnah"],
      photoIds: [
        "photo-mountbatten-1947",
        "photo-14aug-1947",
        "photo-gulhassan-1947",
      ],
      targetHref: "/speeches#featured-11-august",
    },
    {
      id: "final-months-1948",
      year: "1948",
      dateLabel: "March — 11 September 1948",
      title: "Final Duties, Dhaka Tour & Passing",
      summary:
        "Jinnah visited Dhaka, Quetta, and Ziarat despite failing health before passing away in Karachi on 11 September 1948.",
      peopleIds: ["jinnah", "liaquat", "fatima-jinnah"],
      photoIds: ["photo-dhaka-1948", "photo-quetta-1947", "photo-mourning-jakarta-1948"],
      targetHref: "/timeline#death-karachi-1948",
    },
  ];
