import { PageContainer } from "@/components/layout/page-container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { philosophyContent } from "@/content/site-content";

function PrincipleGlyph({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="16" cy="16" r="11" strokeOpacity="0.3" />
        <circle cx="16" cy="16" r="6" strokeOpacity="0.55" />
        <circle cx="16" cy="16" r="2" fill="var(--lime)" stroke="none" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="5" y="19" width="8" height="7" strokeOpacity="0.45" />
        <rect x="15" y="19" width="8" height="7" strokeOpacity="0.45" />
        <rect x="10" y="11" width="8" height="7" strokeOpacity="0.7" />
        <rect
          x="20"
          y="5"
          width="7"
          height="6"
          fill="var(--lime)"
          stroke="none"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M26 16a10 10 0 1 1-3.2-7.3"
        strokeOpacity="0.55"
        strokeLinecap="square"
      />
      <path d="M26 5v5h-5" strokeOpacity="0.55" strokeLinecap="square" />
      <circle cx="16" cy="16" r="2.25" fill="var(--lime)" stroke="none" />
    </svg>
  );
}

export function PhilosophySection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line bg-paper py-[var(--section-space)]"
    >
      <PageContainer>
        <Reveal>
          <SectionLabel>{philosophyContent.label}</SectionLabel>
          <h2
            id="about-heading"
            className="mt-6 text-[clamp(2.1rem,4.5vw,4.25rem)] font-medium leading-[0.99] tracking-[-0.045em]"
          >
            {philosophyContent.headlineLines.map((line, index) => (
              <span
                key={line}
                className={`block ${
                  index === 1 ? "text-graphite" : "text-ink"
                }`}
              >
                {index > 0 ? " " : null}
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        <div className="mt-12 grid border-t border-ink/15 md:mt-16 md:grid-cols-3">
          {philosophyContent.principles.map((principle, index) => (
            <Reveal
              key={principle.number}
              delay={index * 90}
              className={`border-b border-ink/15 py-8 last:border-b-0 md:border-b-0 md:py-10 ${
                index > 0 ? "md:border-l md:pl-7 lg:pl-9" : ""
              } ${index < 2 ? "md:pr-7 lg:pr-9" : ""}`}
            >
              <article className="group">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-medium tracking-[0.16em] text-graphite">
                    {principle.number}
                  </span>
                  <PrincipleGlyph index={index} />
                </div>

                <h3 className="mt-10 text-[clamp(1.4rem,2vw,1.8rem)] font-medium leading-tight tracking-[-0.035em]">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-xs text-[0.9875rem] leading-relaxed text-graphite">
                  {principle.description}
                </p>

                <div
                  aria-hidden="true"
                  className="mt-8 h-px w-full overflow-hidden bg-ink/10"
                >
                  <div className="h-px w-0 bg-ink transition-[width] duration-500 ease-out group-hover:w-full" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
