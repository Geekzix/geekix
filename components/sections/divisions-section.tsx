import { PageContainer } from "@/components/layout/page-container";
import {
  BusinessDivisionVisual,
  DivisionCard,
  LifeDivisionVisual,
} from "@/components/ui/division-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { divisionsContent } from "@/content/site-content";

export function DivisionsSection() {
  const { life, business } = divisionsContent;

  return (
    <section
      id="divisions"
      aria-labelledby="divisions-heading"
      className="border-b border-line bg-paper py-[var(--section-space)]"
    >
      <PageContainer>
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-3 md:pt-2">
              <SectionLabel>{divisionsContent.label}</SectionLabel>
            </div>
            <h2
              id="divisions-heading"
              className="max-w-4xl text-[clamp(2.1rem,4.4vw,4rem)] font-medium leading-[0.99] tracking-[-0.045em] md:col-span-9"
            >
              {divisionsContent.headline}
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-5">
          <Reveal delay={60} className="h-full">
            <DivisionCard
              label={life.label}
              title={life.title}
              description={life.description}
              cta={life.cta}
              tone="light"
              visual={<LifeDivisionVisual />}
            />
          </Reveal>

          <Reveal delay={140} className="h-full">
            <DivisionCard
              label={business.label}
              title={business.title}
              description={business.description}
              cta={business.cta}
              tone="dark"
              visual={<BusinessDivisionVisual />}
            />
          </Reveal>
        </div>
      </PageContainer>
    </section>
  );
}
