import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { EarningCalculator } from "@/components/earning/earning-calculator";
import { EarningModelDiagram } from "@/components/earning/earning-model-diagram";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = pageMetadata(
  "Earning Model",
  "Freelancing, affiliate, and referral paths—what is documented vs hypothetical.",
  "/earning-model"
);

const methods = [
  {
    title: "A. Freelancing",
    documented: false,
    how: "Offer services (design, ads, editing, VA) on marketplaces using skills from courses.",
    skills: "Course topics per package—e.g., Canva, Meta/Google ads, video editing.",
    investment: "Time, portfolio samples, possible software subscriptions.",
    expenses: "Platform fees, tools, internet.",
    payments: "Client or marketplace payouts—not through BizSkills unless separately stated.",
    risks: "Competition, inconsistent demand, scope creep.",
  },
  {
    title: "B. Affiliate marketing",
    documented: true,
    how: "Promote offers via tracked links; earn commissions on conversions when program terms apply.",
    skills: "Affiliate marketing modules; compliance with disclosure rules.",
    investment: "Content creation time, ad spend if used.",
    expenses: "Ads, tools, taxes.",
    payments: "Per affiliate program rules—not fully published in sources reviewed.",
    risks: "Tracking disputes, chargebacks, policy violations.",
  },
  {
    title: "C. Referral programs",
    documented: true,
    how: "Refer new members; earn when they purchase if program allows.",
    skills: "Sales ethics, clear disclosure, understanding policies.",
    investment: "Time building trust; reputational capital.",
    expenses: "Marketing costs you choose to incur.",
    payments: "Commission payouts per unpublished details—confirm officially.",
    risks: "Income concentration in recruitment; regulatory scrutiny in some regions.",
  },
  {
    title: "D. Independent digital business",
    documented: false,
    how: "Package skills into agencies, local business services, or productized offers.",
    skills: "Combination of marketing, web, and operations modules.",
    investment: "Varies widely.",
    expenses: "Hosting, ads, contractors.",
    payments: "Direct from clients.",
    risks: "Business execution risk, cash flow.",
  },
];

export default function EarningModelPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader
        title="How earning may work"
        description="Separate what BizSkills documents from general career paths. Nothing here guarantees income."
      />

      <div className="mt-12">
        <h2 className="text-xl font-bold text-primary">Interactive model map</h2>
        <div className="mt-6">
          <EarningModelDiagram />
        </div>
      </div>

      <div className="mt-14 space-y-8">
        {methods.map((m) => (
          <Card key={m.title}>
            <CardHeader>
              <CardTitle className="flex flex-wrap items-center gap-3">
                {m.title}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold uppercase ${
                    m.documented ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {m.documented ? "Mentioned officially" : "General possibility"}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm text-text/80 md:grid-cols-2">
              <p><strong>How it works:</strong> {m.how}</p>
              <p><strong>Skills required:</strong> {m.skills}</p>
              <p><strong>Investment:</strong> {m.investment}</p>
              <p><strong>Expenses:</strong> {m.expenses}</p>
              <p><strong>Payments:</strong> {m.payments}</p>
              <p><strong>Risks:</strong> {m.risks}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-14">
        <EarningCalculator />
      </div>
    </div>
  );
}