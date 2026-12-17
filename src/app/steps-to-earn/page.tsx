import { pageMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/home/section-heading";
import { SectionShell } from "@/components/home/section-shell";
import { StepsToEarnGrid } from "@/components/earning/steps-to-earn-grid";

export const metadata = pageMetadata(
  "Steps to Earn",
  "Four ways to earn with BizSkills skills: learn, teach, jobs, and affiliate marketing.",
  "/steps-to-earn"
);

export default function StepsToEarnPage() {
  return (
    <SectionShell className="pt-12">
      <SectionHeading
        eyebrow="Earning path"
        title="Steps to earn with BizSkills"
        description="Chaar clear phases — seekhna, sikhana, job skills, aur affiliate. Neeche har step ka short overview hai; affiliate par extra detail."
        align="center"
        className="mx-auto max-w-3xl text-center"
      />
      <StepsToEarnGrid />
    </SectionShell>
  );
}