import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { CoursePackage } from "@/types";
import { profitMarketingDisclaimer } from "@/data/courses";
import { formatPkr } from "@/lib/format";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CourseDetail({ course }: { course: CoursePackage }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Button asChild variant="ghost" size="sm" className="-ml-2 mb-4 gap-2 text-[var(--text-muted)] hover:text-white">
        <Link href="/#packages">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Wapas packages
        </Link>
      </Button>
      <PageHeader title={course.title} description={course.description} className="text-left md:text-left" />

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section title="Course list" items={course.courses} />
          {course.bundleBonuses && course.bundleBonuses.length > 0 && (
            <Section title="Bundle bonuses (as marketed)" items={course.bundleBonuses} />
          )}
          <Card>
            <CardHeader>
              <CardTitle>Learning outcomes</CardTitle>
            </CardHeader>
            <CardContent>
              <BulletList items={course.learningOutcomes} />
            </CardContent>
          </Card>
          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard title="Target audience" items={course.targetAudience} />
            <InfoCard title="Prerequisites" items={course.prerequisites} />
            <InfoCard title="Practical applications" items={course.practicalApplications} />
            <InfoCard title="Career opportunities" items={course.careerOpportunities} />
          </div>
          <p className="text-sm text-text/65">
            BizGuide does not promise employment or guaranteed earnings from any package.
          </p>
        </div>

        <aside className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[var(--text-muted)]">
              {course.pricePkr != null && (
                <p>
                  <span className="text-white/55">Package price </span>
                  <span className="text-2xl font-bold text-white">{formatPkr(course.pricePkr)}</span>
                  <span className="block text-xs">One-time investment (marketing)</span>
                </p>
              )}
              {course.statedProfitPkr != null && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-elevated p-3">
                  <p className="text-xs text-[var(--text-muted)]">
                    Profit in single lead{" "}
                    <span className="font-bold text-white">{formatPkr(course.statedProfitPkr)}</span>
                  </p>
                  <Badge variant="guaranteed" className="text-[10px]">
                    Guaranteed
                  </Badge>
                </div>
              )}
              <p className="text-xs">{profitMarketingDisclaimer}</p>
              <p>{course.pricingNote}</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <BulletList items={items} />
      </CardContent>
    </Card>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <BulletList items={items} />
      </CardContent>
    </Card>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm text-text/75">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="text-accent">•</span>
          {item}
        </li>
      ))}
    </ul>
  );
}