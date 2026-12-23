export interface ArchivalImage {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  date: string;
  caption: string;
  attribution: string;
  license: string;
  sourceUrl: string;
  aspectClass?: string;
}

export interface HistoricalMoment {
  id: string;
  anchorId?: string;
  index: string;
  period: string;
  location: string;
  category: string;
  title: string;
  summary: string;
  historicalContext: string;
  sourceNote: string;
  image: ArchivalImage;
}

export interface VerifiedStatistic {
  id: string;
  numericTarget: number;
  prefix?: string;
  suffix?: string;
  displayValue: string;
  subDate: string;
  label: string;
  detail: string;
  source: string;
}

export interface VerifiedQuote {
  id: string;
  excerpt: string;
  speechTitle: string;
  date: string;
  location: string;
  context: string;
  source: string;
  sourceUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
  route?: string;
}

export interface BiographyFact {
  label: string;
  value: string;
  detail?: string;
}

export interface BiographySource {
  title: string;
  authorOrInstitution: string;
  note?: string;
}

export interface BiographyQuote {
  text: string;
  attribution: string;
  date: string;
  source: string;
}

export interface BiographyMediaPlate {
  kind: "archival" | "placeholder";
  image?: ArchivalImage;
  placeholderTitle?: string;
  placeholderPeriod?: string;
  placeholderLocation?: string;
  placeholderNote?: string;
  requiredAsset?: string;
}

export type ChapterLayoutVariant =
  | "split-left"
  | "split-right"
  | "editorial-wide"
  | "dual-plate"
  | "monograph-dark";

export interface BiographyChapterData {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  period: string;
  location: string;
  surface: "ivory" | "emerald" | "forest";
  layout: ChapterLayoutVariant;
  lead: string;
  paragraphs: readonly string[];
  keyFacts: readonly BiographyFact[];
  quote?: BiographyQuote;
  primaryMedia: BiographyMediaPlate;
  secondaryMedia?: BiographyMediaPlate;
  movementLink?: {
    label: string;
    href: string;
  };
  sources: readonly BiographySource[];
}

export type TimelineCategory =
  | "Personal Life"
  | "Political Journey"
  | "Pakistan Movement";

export type TimelineEventEmphasis = "monumental" | "major" | "standard";

export interface TimelinePeriod {
  id: string;
  range: string;
  title: string;
  subtitle: string;
  surface: "ivory" | "emerald" | "forest";
}

export interface TimelineMilestone {
  id: string;
  year: string;
  yearNumeric: number;
  dateLabel: string;
  periodId: string;
  title: string;
  category: TimelineCategory;
  emphasis: TimelineEventEmphasis;
  location: string;
  summary: string;
  description: readonly string[];
  jinnahRole: string;
  significance: string;
  image?: ArchivalImage;
  archivalExcerpt?: {
    text: string;
    attribution: string;
    source: string;
  };
  sources: readonly {
    title: string;
    authorOrInstitution: string;
  }[];
  relatedEvents: readonly string[];
}

export interface FourteenPointItem {
  number: string;
  shortTitle: string;
  pillar: "Federalism" | "Representation" | "Safeguards" | "Provinces";
  originalText: string;
  explanation: string;
  historicalContext: string;
  source: string;
}

export interface NegotiationStage {
  id: string;
  year: string;
  dateLabel: string;
  title: string;
  subtitle: string;
  context: string;
  proposals: readonly string[];
  positions: {
    label: string;
    detail: string;
  }[];
  outcome: string;
  significance: string;
  image?: ArchivalImage;
  source: string;
}

export interface MovementPersonality {
  id: string;
  name: string;
  dates: string;
  role: string;
  contribution: string;
  biographyNote: string;
  keyEvents: readonly string[];
  image?: ArchivalImage;
  placeholderNote?: string;
  source: string;
  internalHref?: string;
}

export interface ArchivalDocumentItem {
  id: string;
  title: string;
  date: string;
  category: string;
  shortDescription: string;
  historicalContext: string;
  archiveSource: string;
  externalUrl: string;
  transcriptionExcerpt: string;
  attributionNote: string;
}

export type SpeechRecordType =
  | "Original Official Transcript"
  | "Published Official Transcript"
  | "Verified Address Excerpt";

export interface SpeechEntry {
  id: string;
  title: string;
  date: string;
  year: string;
  location: string;
  occasion: string;
  recordType: SpeechRecordType;
  historicalContext: string;
  summary: string;
  excerpt: string;
  transcriptParagraphs: readonly string[];
  transcriptAvailableNote: string;
  downloadPermitted: boolean;
  audioStatus: string;
  sourceTitle: string;
  sourceInstitution: string;
  sourceUrl: string;
  image?: ArchivalImage;
}

export interface PakistanSpeechMapEntry {
  id: string;
  title: string;
  date: string;
  location: string;
  category: "Speech" | "Address" | "Historical Event";
  historicalContext: string;
  summary: string;
  excerpt?: string;
  transcriptParagraphs?: readonly string[];
  transcriptAvailableNote?: string;
  audioStatus?: string;
  sourceTitle: string;
  sourceInstitution: string;
  sourceUrl: string;
  additionalSources?: readonly {
    title: string;
    institution: string;
    url: string;
  }[];
  image?: ArchivalImage;
}

export type QuoteCategory =
  | "Education"
  | "Unity"
  | "Democracy"
  | "Faith"
  | "National Identity"
  | "Leadership"
  | "Equality";

export interface CuratedQuotation {
  id: string;
  text: string;
  category: QuoteCategory;
  date: string;
  occasion: string;
  location: string;
  recordType: SpeechRecordType;
  sourceTitle: string;
  sourceUrl: string;
  featured?: boolean;
}

export interface ArchiveSourceEntry {
  id: string;
  title: string;
  institutionOrAuthor: string;
  category:
    | "Original Transcript"
    | "Official Compilation"
    | "Institutional Archive"
    | "Scholarly Reference"
    | "Photographic Credit";
  yearOrPeriod: string;
  note: string;
  url: string;
}

export type PhotographCategory =
  | "Portraits of Jinnah"
  | "Early Life"
  | "Political Career"
  | "All-India Muslim League"
  | "Pakistan Movement"
  | "Independence"
  | "Final Years"
  | "Historical Personalities";

export type VerificationStatus =
  | "Verified Photograph"
  | "Approximate Date"
  | "Later Reproduction"
  | "Archival Document";

export type PersonalityRoleGroup =
  | "Founding Leadership"
  | "Intellectual Pioneers"
  | "League & Regional Leaders"
  | "Family & Women's Movement";

export interface ExhibitionPhotograph {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  category: PhotographCategory;
  peopleIds: readonly string[];
  peopleLabel: string;
  eventIds: readonly string[];
  archiveName: string;
  photographer: string;
  license: string;
  verificationStatus: VerificationStatus;
  sourceUrl: string;
  layoutHint: "wide" | "tall" | "standard";
}

export interface ExhibitionPersonality {
  id: string;
  name: string;
  honorific?: string;
  dates: string;
  role: string;
  roleGroup: PersonalityRoleGroup;
  intro: string;
  contributions: string;
  relationshipToJinnah: string;
  relatedPeopleIds: readonly string[];
  eventIds: readonly string[];
  portraitPhotoId?: string;
  portraitPlaceholderNote?: string;
  sourceTitle: string;
  sourceUrl: string;
  internalHref?: string;
}

export interface HistoricalConnectionEvent {
  id: string;
  year: string;
  dateLabel: string;
  title: string;
  summary: string;
  peopleIds: readonly string[];
  photoIds: readonly string[];
  targetHref: string;
}
