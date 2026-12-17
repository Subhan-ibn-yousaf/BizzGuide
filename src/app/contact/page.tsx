import { pageMetadata } from "@/lib/metadata";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export const metadata = pageMetadata(
  "Contact",
  "Contact BizGuide (demo form) and verified BizSkills official channels.",
  "/contact"
);

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader
        title="Contact"
        description="Questions about BizGuide research—or redirect to official BizSkills support."
      />
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Message BizGuide</CardTitle>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Official BizSkills contact (verified)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-text/80">
            <p>
              Email:{" "}
              <a href="mailto:bizskillsofficial@gmail.com" className="font-semibold text-secondary">
                bizskillsofficial@gmail.com
              </a>
            </p>
            <p>Phone: (+91) 81126 17278</p>
            <p>Address: Konch, Jalaun, Uttar Pradesh, India - 285205</p>
            <Link
              href="https://bizskills.in/contact-us/"
              target="_blank"
              className="inline-block font-semibold text-secondary underline"
            >
              Official contact page
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}