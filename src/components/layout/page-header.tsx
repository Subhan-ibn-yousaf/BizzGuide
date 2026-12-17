import { SectionHeading } from "@/components/home/section-heading";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <header className={cn(className)}>
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
        align={className?.includes("text-left") ? "left" : "center"}
      />
    </header>
  );
}