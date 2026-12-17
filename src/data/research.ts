import type { ResearchCategory } from "@/types";
import { officialSources } from "./sources";

const contact = officialSources.find((s) => s.url.includes("contact"))!;
const refund = officialSources.find((s) => s.url.includes("refund"))!;
const privacy = officialSources.find((s) => s.url.includes("privacy"))!;
const homepage = officialSources.find((s) => s.url === "https://bizskills.in/")!;
const about = officialSources.find((s) => s.url.includes("about"))!;
const pricing = officialSources.find((s) => s.url.includes("pricing"))!;

export const researchCategories: ResearchCategory[] = [
  {
    id: "identity",
    title: "Company identity",
    description: "Who operates BizSkills and what they publicly claim to be.",
    status: "partially-verified",
    summary:
      "BizSkills presents itself as an ed-tech platform (BizSkills 4.0) with a published address in Konch, Jalaun, Uttar Pradesh, India. Legal entity registration documents were not located in this review.",
    sources: [homepage, about, contact],
  },
  {
    id: "registration",
    title: "Business registration",
    description: "Corporate or business registration evidence.",
    status: "not-publicly-available",
    summary:
      "No government registration certificate or company number was found on the official website during this check.",
    sources: [about],
  },
  {
    id: "founder",
    title: "Founder and team transparency",
    description: "Public information about leadership.",
    status: "partially-verified",
    summary:
      "Homepage lists Sumit Rathaur as Founder & CEO. Additional team credentials beyond marketing copy were not independently verified.",
    sources: [homepage],
  },
  {
    id: "course-quality",
    title: "Course quality",
    description: "Curriculum depth and delivery model.",
    status: "partially-verified",
    summary:
      "Official site describes live trainings, online courses, and community. Detailed module syllabi and instructor qualifications are not fully documented publicly.",
    sources: [homepage, about],
  },
  {
    id: "pricing",
    title: "Pricing transparency",
    description: "Public price lists and fee disclosures.",
    status: "not-publicly-available",
    summary:
      "Dedicated pricing URL returned 404. Package fees should be confirmed at enrollment through official channels.",
    sources: [pricing, homepage],
  },
  {
    id: "refund",
    title: "Refund policy",
    description: "Published refund rules and timelines.",
    status: "verified",
    summary:
      "Refund policy states a 2-hour window, unseen course requirement, and fee deductions (2% gateway + 5% processing).",
    sources: [refund],
  },
  {
    id: "payment-security",
    title: "Payment security",
    description: "How payments are processed.",
    status: "unverified",
    summary:
      "Official payment processor details and PCI documentation were not located in reviewed public pages.",
    sources: [homepage],
  },
  {
    id: "affiliate",
    title: "Affiliate commission structure",
    description: "Documented referral or affiliate economics.",
    status: "partially-verified",
    summary:
      "Marketing and student testimonials reference an affiliate program. Privacy policy includes affiliate account rules. Commission rates and payout schedules are not fully published in reviewed documents.",
    sources: [privacy, homepage],
  },
  {
    id: "withdrawal",
    title: "Withdrawal conditions",
    description: "Rules for withdrawing earned commissions.",
    status: "unverified",
    summary:
      "Withdrawal thresholds, timelines, and methods were not found in publicly accessible policy pages during this review.",
    sources: [privacy],
  },
  {
    id: "experiences",
    title: "Student experiences",
    description: "Published testimonials vs independent reviews.",
    status: "partially-verified",
    summary:
      "Official homepage hosts named testimonials describing affiliate income and skill gains. These are marketing claims from individuals, not independently audited outcomes.",
    sources: [homepage],
  },
  {
    id: "reviews",
    title: "Independent reviews",
    description: "Third-party credible reviews.",
    status: "requires-investigation",
    summary:
      "BizGuide has not completed a structured audit of independent review platforms. Readers should seek multiple sources.",
    sources: [],
  },
  {
    id: "income-claims",
    title: "Income claims",
    description: "Earn-while-you-learn and high-income skill messaging.",
    status: "partially-verified",
    summary:
      "Official messaging promotes earning while learning and affiliate opportunities. No guaranteed income figures are documented in policies reviewed; testimonials describe individual results.",
    sources: [homepage, privacy],
  },
  {
    id: "support",
    title: "Customer support",
    description: "Published contact channels.",
    status: "verified",
    summary:
      "Email and phone contact details are published on contact and footer sections.",
    sources: [contact],
  },
];

export const redFlags = [
  "Guaranteed income promises",
  "Pressure to purchase immediately",
  "Hidden recurring payments",
  "Unclear refund terms",
  "Income dependent primarily on recruiting new members",
  "No verifiable company details",
  "Requests for payment through personal accounts",
  "No clear explanation of commission withdrawals",
];

export const questionsBeforeJoining = [
  "What is the exact package price today, including taxes and recurring fees?",
  "What is the full module list and are live sessions recorded?",
  "What happens if I need a refund after the stated window?",
  "How are affiliate commissions calculated, tracked, and paid out?",
  "What proof of purchase and enrollment will I receive?",
  "Is there a separate legal entity name on invoices?",
  "Can I earn using skills alone without referrals?",
];