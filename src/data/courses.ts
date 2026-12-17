import type { CoursePackage } from "@/types";

const baseOfficial = "https://bizskills.in/";

const priceDisclaimer =
  "One-time investment (per BizSkills package marketing). Confirm live price on official checkout before paying. Public /pricing/ URL returned 404 during BizGuide research.";

const profitDisclaimer =
  "Stated profit amounts from BizSkills package marketing. Confirm commission terms on official channels.";

export const packageInvestmentNote = "Just one time investment (per official package positioning).";

/** Display order: entry → featured → premium tiers */
export const coursePackages: CoursePackage[] = [
  {
    slug: "marketing-mastery",
    title: "Marketing Mastery",
    tierLabel: "Starter",
    tagline: "Affiliate, email, design & paid ads fundamentals",
    courses: [
      "Affiliate Marketing",
      "Email Marketing",
      "Canva Mastery",
      "Facebook Ads",
      "Google Ads",
    ],
    bundleBonuses: [],
    pricePkr: 3900,
    statedProfitPkr: 1950,
    featured: false,
    description:
      "Marketing Mastery is one of four publicly listed packages on the official BizSkills website. The curriculum emphasizes digital marketing channels including affiliate marketing, email marketing, design with Canva, and advertising on Meta and Google platforms.",
    learningOutcomes: [
      "Understand fundamentals of affiliate and email marketing workflows",
      "Create visual assets using Canva for campaigns",
      "Learn concepts related to Facebook (Meta) and Google advertising",
    ],
    targetAudience: [
      "Beginners exploring digital marketing",
      "Learners interested in promoting products online",
    ],
    prerequisites: [
      "Basic computer literacy and internet access",
      "No advanced marketing experience required (per platform marketing; independently unverified for difficulty level)",
    ],
    practicalApplications: [
      "Freelance social and ads support for small businesses",
      "Affiliate content creation on blogs or social channels",
      "Email list building for independent projects",
    ],
    careerOpportunities: [
      "Digital marketing assistant roles",
      "Freelance campaign setup on marketplaces (skills-based; not guaranteed placement)",
    ],
    pricingNote: priceDisclaimer,
    priceVerificationStatus: "partially-verified",
    officialUrl: baseOfficial,
    lastVerified: "2026-12-16",
    verificationStatus: "partially-verified",
  },
  {
    slug: "influence-mastery",
    title: "Influence Mastery",
    tierLabel: "Popular",
    featured: true,
    tagline: "Instagram, reels, video & communication mastery",
    courses: [
      "Instagram Mastermind",
      "Reels Mastery",
      "Video Editing",
      "Personality Development",
      "Public Speaking",
      "Spoken English",
    ],
    bundleBonuses: ["Free access to Marketing Mastery"],
    pricePkr: 8100,
    statedProfitPkr: 5500,
    description:
      "Influence Mastery focuses on social content, short-form video, editing, and communication skills as listed on the official homepage package section.",
    learningOutcomes: [
      "Plan and produce Instagram-oriented content",
      "Edit short-form video including Reels-style formats",
      "Develop communication and spoken English fundamentals",
    ],
    targetAudience: [
      "Aspiring content creators",
      "Learners building personal brand presence",
    ],
    prerequisites: ["Smartphone or computer capable of basic video editing"],
    practicalApplications: [
      "Social media management for local brands",
      "Video editing gigs on freelance platforms",
      "Public speaking or training content online",
    ],
    careerOpportunities: [
      "Creator economy roles",
      "Freelance video and social media services",
    ],
    pricingNote: priceDisclaimer,
    priceVerificationStatus: "partially-verified",
    officialUrl: baseOfficial,
    lastVerified: "2026-12-16",
    verificationStatus: "partially-verified",
  },
  {
    slug: "finance-mastery",
    title: "Finance Mastery",
    tierLabel: "Growth",
    tagline: "Markets, crypto literacy & money management",
    courses: ["Stock Market", "Crypto Currency", "Money Management"],
    bundleBonuses: [
      "Free access to Marketing Mastery",
      "Free access to Influence Mastery",
    ],
    pricePkr: 14500,
    statedProfitPkr: 10000,
    featured: false,
    description:
      "Finance Mastery covers stock market topics, cryptocurrency, and money management according to the official package listing.",
    learningOutcomes: [
      "Introductory exposure to stock market concepts",
      "Foundational cryptocurrency education",
      "Personal money management frameworks",
    ],
    targetAudience: [
      "Learners curious about financial markets",
      "Students seeking budgeting and money skills",
    ],
    prerequisites: [
      "General numeracy; financial education is not personalized investment advice",
    ],
    practicalApplications: [
      "Personal finance planning",
      "Educational content creation about finance (with compliance awareness)",
    ],
    careerOpportunities: [
      "Finance content support roles (not licensed advisory)",
    ],
    pricingNote: priceDisclaimer,
    priceVerificationStatus: "partially-verified",
    officialUrl: baseOfficial,
    lastVerified: "2026-12-16",
    verificationStatus: "partially-verified",
  },
  {
    slug: "office-mastery",
    title: "Office Mastery",
    tierLabel: "Complete",
    tagline: "Office suite, editing, freelancing & online business",
    courses: [
      "MS Word",
      "MS Excel",
      "MS Powerpoint",
      "Adobe Premier Pro",
      "Freelancing on Fiver",
      "Dropshipping Business",
      "WordPress Development",
    ],
    bundleBonuses: ["Free access to all other mastery bundles"],
    pricePkr: 24000,
    statedProfitPkr: 17000,
    featured: false,
    description:
      "Office Mastery bundles productivity software training with freelancing, dropshipping, and WordPress topics as published on the official site.",
    learningOutcomes: [
      "Use common Microsoft Office applications",
      "Learn video editing with Adobe Premiere Pro (spelling per official listing)",
      "Explore freelancing on Fiverr, dropshipping, and WordPress basics",
    ],
    targetAudience: ["Students and beginners entering remote work"],
    prerequisites: ["Computer with required software access (may involve additional cost)"],
    practicalApplications: [
      "Administrative and virtual assistant tasks",
      "Freelance gigs on Fiverr or similar platforms",
      "Basic WordPress site setup for clients",
    ],
    careerOpportunities: [
      "Virtual assistant",
      "Entry-level freelance services",
    ],
    pricingNote: priceDisclaimer,
    priceVerificationStatus: "partially-verified",
    officialUrl: baseOfficial,
    lastVerified: "2026-12-16",
    verificationStatus: "partially-verified",
  },
];

export const profitMarketingDisclaimer = profitDisclaimer;

export function getCourseBySlug(slug: string): CoursePackage | undefined {
  return coursePackages.find((c) => c.slug === slug);
}