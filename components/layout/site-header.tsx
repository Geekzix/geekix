"use client";

import { useEffect, useRef, useState } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { BrandWordmark } from "@/components/ui/brand-mark";
import { ArrowIcon, ButtonLink } from "@/components/ui/button";
import { headerNavigation, mobileNavigation } from "@/content/site-content";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;

    const main = document.getElementById("main");
    const footer = document.querySelector("footer");

    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const getFocusable = (): HTMLElement[] => {
      const items: HTMLElement[] = [];
      if (menuButtonRef.current) items.push(menuButtonRef.current);
      if (panel) {
        const panelItems = Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => element.offsetParent !== null);
        items.push(...panelItems);
      }
      return items;
    };

    const firstPanelLink = panel?.querySelector<HTMLElement>("a[href]");
    firstPanelLink?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        return;
      }

      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !items.includes(active as HTMLElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const closeForNavigation = () => {
    // Restore scrolling before the browser handles the anchor navigation.
    document.body.style.overflow = "";
    setOpen(false);
  };

  return (
    <>
      <header
        data-scrolled={scrolled ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-50 h-[var(--header-height)] border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-out ${
          scrolled
            ? "border-line bg-paper/85 backdrop-blur-md"
            : "border-transparent bg-paper/0"
        }`}
      >
        <PageContainer className="flex h-full items-center justify-between gap-4">
          <a
            href="#top"
            aria-label="Geekix — back to top"
            className="inline-flex min-h-11 shrink-0 items-center rounded-sm"
          >
            <BrandWordmark />
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            {headerNavigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm font-medium tracking-[-0.01em] text-ink/70 underline-offset-[7px] transition-colors duration-200 hover:text-ink hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden min-h-11 items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium leading-none tracking-[-0.01em] text-paper transition-colors duration-200 hover:bg-[#2b2b29] md:inline-flex"
            >
              Let&apos;s talk
              <ArrowIcon className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-pure/60 text-ink transition-colors duration-200 hover:border-ink/30 hover:bg-pure md:hidden"
            >
              <span aria-hidden="true" className="relative block h-4 w-5">
                <span
                  className={`absolute left-0 top-0.5 block h-px w-5 bg-current transition-transform duration-200 ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0.5 left-0 block h-px w-5 bg-current transition-transform duration-200 ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </PageContainer>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="menu-enter fixed inset-x-0 bottom-0 top-[var(--header-height)] z-40 overflow-y-auto bg-paper md:hidden"
        >
          <PageContainer className="flex min-h-full flex-col py-8">
            <nav aria-label="Mobile primary">
              <ul className="border-y border-line">
                {mobileNavigation.map((item, index) => (
                  <li
                    key={item.href}
                    className="menu-item-enter border-b border-line last:border-b-0"
                    style={{ animationDelay: `${60 + index * 45}ms` }}
                  >
                    <a
                      href={item.href}
                      onClick={closeForNavigation}
                      className="group flex min-h-16 items-center justify-between gap-4 py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          aria-hidden="true"
                          className="font-mono text-[0.625rem] tracking-[0.14em] text-graphite"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[1.9rem] font-medium leading-none tracking-[-0.04em]">
                          {item.label}
                        </span>
                      </span>
                      <ArrowIcon className="h-5 w-5 text-graphite transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto pt-10">
              <ButtonLink
                href="#contact"
                onClick={closeForNavigation}
                variant="ink"
                className="min-h-12 w-full justify-between px-6 py-3 text-base"
              >
                Let&apos;s talk
              </ButtonLink>
              <p className="mt-6 font-mono text-[0.6875rem] uppercase leading-relaxed tracking-[0.16em] text-graphite">
                Technology for everyone.
                <br />
                Solutions for every organization.
              </p>
            </div>
          </PageContainer>
        </div>
      ) : null}
    </>
  );
}
