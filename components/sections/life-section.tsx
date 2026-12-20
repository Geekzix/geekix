import { PageContainer } from "@/components/layout/page-container";
import { ButtonLink } from "@/components/ui/button";
import { LifeStage } from "@/components/ui/life-stage";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { lifeContent } from "@/content/site-content";

export function LifeSection() {
  return (
    <section
      id="life"
      aria-labelledby="life-heading"
      className="border-b border-line bg-pure py-[var(--section-space)]"
    >
      <PageContainer>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <SectionLabel>{lifeContent.label}</SectionLabel>
            <h2
              id="life-heading"
              className="mt-6 max-w-[13ch] text-[clamp(2.15rem,4vw,3.6rem)] font-medium leading-[1.01] tracking-[-0.045em]"
            >
              {lifeContent.headline}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-graphite sm:text-[1.0625rem]">
              {lifeContent.body}
            </p>

            <ul
              aria-label="Geekix Life principles"
              className="mt-8 flex flex-wrap gap-2"
            >
              {lifeContent.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-xs font-medium leading-none tracking-[-0.005em] text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-lime ring-1 ring-ink/20"
                  />
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <ButtonLink href={lifeContent.cta.href} variant="ink">
                {lifeContent.cta.label}
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <LifeStage />
          </Reveal>
        </div>
      </PageContainer>
    </section>
  );
}
