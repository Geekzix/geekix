import { PageContainer } from "@/components/layout/page-container";
import { BusinessStage } from "@/components/ui/business-stage";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { businessContent } from "@/content/site-content";

export function BusinessSection() {
  return (
    <section
      id="business"
      aria-labelledby="business-heading"
      className="tone-dark relative overflow-hidden border-b border-paper/10 bg-ink py-[var(--section-space)] text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-line-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
      />

      <PageContainer className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="order-2 lg:order-1 lg:col-span-7">
            <BusinessStage />
          </Reveal>

          <Reveal delay={100} className="order-1 lg:order-2 lg:col-span-5">
            <SectionLabel tone="dark">{businessContent.label}</SectionLabel>
            <h2
              id="business-heading"
              className="mt-6 max-w-[13ch] text-[clamp(2.15rem,4vw,3.6rem)] font-medium leading-[1.01] tracking-[-0.045em]"
            >
              {businessContent.headline}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/70 sm:text-[1.0625rem]">
              {businessContent.body}
            </p>

            <ul
              aria-label="Geekix Business capabilities"
              className="mt-8 flex flex-wrap gap-2"
            >
              {businessContent.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/[0.04] px-3.5 py-2 text-xs font-medium leading-none tracking-[-0.005em] text-paper/85"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-lime" />
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <ButtonLink href={businessContent.cta.href} variant="lime">
                {businessContent.cta.label}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </PageContainer>
    </section>
  );
}
