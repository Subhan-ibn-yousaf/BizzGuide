import type { SourceCitation } from "@/types";
import { LAST_VERIFIED_DEFAULT } from "@/lib/utils";

export const officialSources: SourceCitation[] = [
  {
    name: "BizSkills Homepage",
    url: "https://bizskills.in/",
    claim: "BizSkills 4.0 offers four mastery packages and earn-while-you-learn positioning.",
    evidenceSummary:
      "Homepage lists Marketing, Influence, Finance, and Office Mastery curricula, live trainings, community, and founder Sumit Rathaur.",
    verificationStatus: "verified",
    dateChecked: LAST_VERIFIED_DEFAULT,
    sourceType: "official",
  },
  {
    name: "BizSkills About Us",
    url: "https://bizskills.in/about-us/",
    claim: "Platform operating since Feb 1, 2023 as an ed-tech company.",
    evidenceSummary: "About page states ed-tech positioning and start date Feb 1, 2023.",
    verificationStatus: "verified",
    dateChecked: LAST_VERIFIED_DEFAULT,
    sourceType: "official",
  },
  {
    name: "BizSkills Refund Policy",
    url: "https://bizskills.in/refund-policy/",
    claim: "Refund window of 2 hours with fee deductions; course must be unseen.",
    evidenceSummary:
      "Published refund policy describes 2-hour window, 2% payment gateway + 5% processing fee deductions, and email format for requests.",
    verificationStatus: "verified",
    dateChecked: LAST_VERIFIED_DEFAULT,
    sourceType: "official-policy",
  },
  {
    name: "BizSkills Privacy Policy",
    url: "https://bizskills.in/privacy-policy/",
    claim: "Affiliate account rules including single account and name change restrictions.",
    evidenceSummary:
      "Privacy policy page includes an Affiliate Account Policy section with account restrictions.",
    verificationStatus: "verified",
    dateChecked: LAST_VERIFIED_DEFAULT,
    sourceType: "official-policy",
  },
  {
    name: "BizSkills Contact",
    url: "https://bizskills.in/contact-us/",
    claim: "Official contact email and phone published.",
    evidenceSummary:
      "Lists bizskillsofficial@gmail.com, (+91) 81126 17278, and Konch, Jalaun, UP address.",
    verificationStatus: "verified",
    dateChecked: LAST_VERIFIED_DEFAULT,
    sourceType: "official",
  },
  {
    name: "BizSkills Pricing URL",
    url: "https://bizskills.in/pricing/",
    claim: "Public package pricing page.",
    evidenceSummary: "URL returned 404 during BizGuide research check.",
    verificationStatus: "not-publicly-available",
    dateChecked: LAST_VERIFIED_DEFAULT,
    sourceType: "official",
  },
];