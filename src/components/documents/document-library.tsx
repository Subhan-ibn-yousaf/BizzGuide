import Link from "next/link";
import { ExternalLink, FileWarning } from "lucide-react";
import type { DocumentEntry } from "@/types";
import { VerificationBadge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function DocumentLibrary({ documents }: { documents: DocumentEntry[] }) {
  return (
    <div className="grid gap-4">
      {documents.map((doc) => (
        <Card key={doc.id}>
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle>{doc.title}</CardTitle>
              <p className="text-sm text-text/60">
                {doc.documentType} · {doc.issuingOrganization || "—"}
              </p>
            </div>
            <VerificationBadge status={doc.verificationStatus} />
          </CardHeader>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-text/55">Last checked {doc.lastChecked}</p>
              {doc.notes && (
                <p className="mt-2 text-sm text-text/75">{doc.notes}</p>
              )}
              {!doc.originalSourceUrl && (
                <p className="mt-2 flex items-center gap-2 text-sm text-warning">
                  <FileWarning className="h-4 w-4" />
                  Not publicly located. Contact BizSkills for an official copy.
                </p>
              )}
            </div>
            <div className="flex gap-2">
              {doc.originalSourceUrl ? (
                <Button asChild variant="secondary" size="sm">
                  <Link href={doc.originalSourceUrl} target="_blank" rel="noopener noreferrer">
                    View original <ExternalLink className="h-3 w-3" />
                  </Link>
                </Button>
              ) : null}
              {doc.downloadable ? (
                <Button size="sm" variant="default">
                  Download
                </Button>
              ) : (
                <Button size="sm" variant="ghost" disabled title="No downloadable file available">
                  Download N/A
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}