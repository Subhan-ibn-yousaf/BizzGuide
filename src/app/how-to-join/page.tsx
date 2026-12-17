import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JoinTimeline } from "@/components/home/join-timeline";

export const metadata = pageMetadata(
  "How to Join BizSkills",
  "Step-by-step enrollment guide using only verified official channels.",
  "/how-to-join"
);

const steps = [
  "Visit https://bizskills.in/",
  "Explore available courses and packages.",
  "Review package details and pricing on official pages.",
  "Read terms, refund conditions, and payment policies.",
  "Contact official support if anything is unclear.",
  "Complete enrollment only through verified official channels.",
  "Save payment receipts and enrollment confirmation.",
  "Access learning materials following platform instructions.",
];

const mistakes = [
  "Paying through unverified social media DMs",
  "Skipping the 2-hour refund policy review",
  "Assuming testimonial income is typical",
  "Creating multiple affiliate accounts (against published rules)",
];

export default function HowToJoinPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader
        title="How to join BizSkills"
        description="A cautious, beginner-friendly path. BizGuide does not process enrollments."
      />

      <JoinTimeline />

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Enrollment checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-3 pl-5 text-sm text-text/80">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Important precautions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-text/80">
            <p>Use only bizskills.in and verified contact: bizskillsofficial@gmail.com, (+91) 81126 17278.</p>
            <p>Pricing was not on a public /pricing/ page during our check—confirm fees before checkout.</p>
            <h4 className="font-semibold text-primary">Common mistakes</h4>
            <ul className="list-disc space-y-2 pl-5">
              {mistakes.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}