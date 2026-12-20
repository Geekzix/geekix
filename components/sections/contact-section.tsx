import { PageContainer } from "@/components/layout/page-container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { contactContent, contactHref } from "@/content/site-content";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="tone-dark relative overflow-hidden bg-ink py-[var(--section-space)] text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-line-grid-light opacity-60 [mask-image:linear-gradient(to_right,transparent,black_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full border border-paper/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full border border-lime/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-24 top-1/2 hidden h-3 w-3 -translate-y-1/2 bg-lime lg:block"
      />

      <PageContainer className="relative">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <SectionLabel tone="dark">{contactContent.label}</SectionLabel>
              <h2
                id="contact-heading"
                className="mt-6 max-w-[12ch] text-[clamp(2.6rem,5.8vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.052em]"
              >
                {contactContent.headline}
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <p className="max-w-md text-base leading-relaxed text-paper/70 sm:text-[1.0625rem]">
                {contactContent.body}
              </p>
              <div className="mt-8">
                <ButtonLink href={contactHref} variant="lime">
                  {contactContent.cta}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </PageContainer>
    </section>
  );
}
