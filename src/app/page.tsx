import { HeroVideoPlaceholder } from "@/components/home/hero-video-placeholder";
import { HeroProfileStrip } from "@/components/home/hero-profile-strip";
import { HeroEntrance } from "@/components/home/hero-entrance";
import { FadeIn } from "@/components/home/motion";
import { OnePageSections } from "@/components/landing/one-page-sections";
import { siteContainer } from "@/lib/layout";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <section
        id="home"
        className={cn(
          "page-section relative snap-start overflow-hidden bg-background pb-10 pt-5 md:pb-14 md:pt-8",
          "min-h-[calc(100svh-var(--site-header-height))]",
          siteContainer
        )}
      >
        <FadeIn>
          <HeroProfileStrip />
        </FadeIn>

        <div className="mt-8 grid w-full items-start gap-8 md:mt-10 lg:grid-cols-5 lg:items-stretch lg:gap-8 xl:gap-10">
          <HeroEntrance />
          <FadeIn className="flex lg:col-span-2 lg:min-h-0 lg:pt-1">
            <HeroVideoPlaceholder />
          </FadeIn>
        </div>
      </section>

      <OnePageSections />
    </>
  );
}