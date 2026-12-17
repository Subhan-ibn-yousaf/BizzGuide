import { ExternalLink } from "lucide-react";
import type { SourceCitation } from "@/types";
import { VerificationBadge } from "@/components/ui/badge";
import Link from "next/link";

export function SourceCitationCard({ source }: { source: SourceCitation }) {
  return (
    <div className="rounded-2xl border border-primary/10 bg-surface/80 p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <VerificationBadge status={source.verificationStatus} />
        <span className="text-xs text-text/55">Checked {source.dateChecked}</span>
      </div>
      <h4 className="font-semibold text-primary">{source.name}</h4>
      <p className="mt-2 text-sm text-text/75">
        <span className="font-medium text-primary">Claim: </span>
        {source.claim}
      </p>
      <p className="mt-2 text-sm text-text/75">
        <span className="font-medium text-primary">Evidence: </span>
        {source.evidenceSummary}
      </p>
      <Link
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:underline"
      >
        View source <ExternalLink className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}