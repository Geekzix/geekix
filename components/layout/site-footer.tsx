import { PageContainer } from "@/components/layout/page-container";
import { BrandWordmark } from "@/components/ui/brand-mark";
import { ArrowIcon } from "@/components/ui/button";
import {
  contactEmail,
  footerNavigation,
  siteConfig,
  socialLinks,
} from "@/content/site-content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="tone-dark border-t border-paper/10 bg-ink text-paper">
      <PageContainer className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="#top"
              aria-label="Geekix — back to top"
              className="inline-flex min-h-11 items-center rounded-sm"
            >
              <BrandWordmark />
            </a>
            <p className="mt-6 max-w-sm text-[clamp(1.35rem,2vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.035em] text-paper">
              {siteConfig.brandStatement}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/60">
              {siteConfig.supportingStatement}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <nav aria-label="Explore">
              <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.18em] text-paper/60">
                Explore
              </p>
              <ul className="mt-4 space-y-1">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Divisions">
              <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.18em] text-paper/60">
                Divisions
              </p>
              <ul className="mt-4 space-y-1">
                <li>
                  <a
                    href="#life"
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-lime"
                    />
                    Geekix Life
                  </a>
                </li>
                <li>
                  <a
                    href="#business"
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-paper/60"
                    />
                    Geekix Business
                  </a>
                </li>
              </ul>
            </nav>

            <nav
              aria-label="Contact and social"
              className="col-span-2 sm:col-span-1"
            >
              <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.18em] text-paper/60">
                Contact
              </p>
              <ul className="mt-4 space-y-1">
                <li>
                  <a
                    href="#contact"
                    className="group inline-flex min-h-11 items-center gap-2 text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                  >
                    Start a conversation
                    <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
                {contactEmail ? (
                  <li>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="inline-flex min-h-11 items-center break-all text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                    >
                      {contactEmail}
                    </a>
                  </li>
                ) : null}
                {socialLinks.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/10 pt-6 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.copyright}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2 text-paper/60">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-lime" />
            {siteConfig.signature}
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
