import { PageContainer } from "@/components/layout/page-container";
import { ButtonLink } from "@/components/ui/button";
import { HeroGraphic } from "@/components/ui/hero-graphic";
import { SectionLabel } from "@/components/ui/section-label";
import { heroContent } from "@/content/site-content";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-line-grid opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_72%)]"
      />

      <PageContainer className="relative pb-16 pt-10 sm:pt-14 md:pb-20 md:pt-16 lg:pb-20 lg:pt-14">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
          <SectionLabel>{heroContent.eyebrow}</SectionLabel>
          <p className="hidden font-mono text-[0.6875rem] font-medium uppercase leading-none tracking-[0.16em] text-graphite sm:block">
            {heroContent.meta}
          </p>
        </div>

        <h1
          id="hero-heading"
          className="mt-8 text-[clamp(2.7rem,6.8vw,5.75rem)] font-medium leading-[1] tracking-[-0.058em] text-ink sm:mt-10 md:leading-[0.93]"
        >
          <span className="block pb-1.5">
            Technology for{" "}
            <span className="[box-decoration-break:clone] [box-shadow:inset_0_-0.12em_0_var(--lime)]">
              everyone.
            </span>
          </span>{" "}
          <span className="block">
            {heroContent.headline.secondLead} <br className="hidden md:block" />
            <span className="md:whitespace-nowrap">
              {heroContent.headline.secondTail}
            </span>
          </span>
        </h1>

        <div className="mt-10 grid items-start gap-10 md:mt-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="max-w-md text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-[1.55] tracking-[-0.01em] text-graphite">
              {heroContent.supporting}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href={heroContent.primaryCta.href} variant="ink">
                {heroContent.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={heroContent.secondaryCta.href}
                variant="outline"
              >
                {heroContent.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <HeroGraphic />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
