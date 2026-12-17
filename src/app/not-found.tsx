import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24">
      <PageHeader
        eyebrow="404"
        title="Page not found"
        description="This route is not part of BizGuide. Return home to continue your research."
      />
      <div className="mt-8 text-center">
        <Button asChild>
          <Link href="/">Back to homepage</Link>
        </Button>
      </div>
    </div>
  );
}