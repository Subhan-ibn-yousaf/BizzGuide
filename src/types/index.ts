export type VerificationStatus =
  | "verified"
  | "partially-verified"
  | "unverified"
  | "not-publicly-available"
  | "requires-investigation";

export type SourceType =
  | "official"
  | "official-policy"
  | "government"
  | "independent"
  | "third-party-review"
  | "testimonial";

export interface SourceCitation {
  name: string;
  url: string;
  claim: string;
  evidenceSummary: string;
  verificationStatus: VerificationStatus;
  dateChecked: string;
  sourceType: SourceType;
}

export interface CoursePackage {
  slug: string;
  title: string;
  tagline: string;
  courses: string[];
  description: string;
  learningOutcomes: string[];
  targetAudience: string[];
  prerequisites: string[];
  practicalApplications: string[];
  careerOpportunities: string[];
  pricingNote: string;
  pricePkr?: number;
  statedProfitPkr?: number;
  tierLabel?: string;
  featured?: boolean;
  bundleBonuses?: string[];
  priceVerificationStatus?: VerificationStatus;
  officialUrl: string;
  lastVerified: string;
  verificationStatus: VerificationStatus;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
  sources?: { label: string; url: string }[];
}

export type FaqCategory =
  | "General"
  | "Joining"
  | "Courses"
  | "Earning"
  | "Safety";

export interface DocumentEntry {
  id: string;
  title: string;
  documentType: string;
  issuingOrganization: string;
  originalSourceUrl: string;
  publicationDate: string;
  lastChecked: string;
  verificationStatus: VerificationStatus;
  downloadable: boolean;
  notes?: string;
}

export interface ResearchCategory {
  id: string;
  title: string;
  description: string;
  status: VerificationStatus;
  summary: string;
  sources: SourceCitation[];
}