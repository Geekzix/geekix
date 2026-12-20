import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";

type DivisionCardProps = {
  label: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
  tone: "light" | "dark";
  visual: ReactNode;
};

export function DivisionCard({
  label,
  title,
  description,
  cta,
  tone,
  visual,
}: DivisionCardProps) {
  const isDark = tone === "dark";

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 ${
        isDark
          ? "tone-dark border-ink bg-ink text-paper"
          : "border-line bg-pure text-ink"
      }`}
    >
      <div
        className={`relative aspect-[16/10] overflow-hidden border-b ${
          isDark ? "border-paper/10" : "border-line"
        }`}
      >
        {visual}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-10">
        <p
          className={`font-mono text-[0.6875rem] font-medium uppercase leading-none tracking-[0.18em] ${
            isDark ? "text-paper/60" : "text-graphite"
          }`}
        >
          {label}
        </p>
        <h3 className="mt-4 max-w-[18ch] text-[clamp(1.6rem,2.5vw,2.35rem)] font-medium leading-[1.04] tracking-[-0.04em]">
          {title}
        </h3>
        <p
          className={`mt-4 max-w-md text-[0.9875rem] leading-relaxed ${
            isDark ? "text-paper/70" : "text-graphite"
          }`}
        >
          {description}
        </p>
        <div
          className={`mt-auto flex items-center pt-8 ${
            isDark ? "text-paper/70" : "text-graphite"
          }`}
        >
          <ButtonLink
            href={cta.href}
            variant={isDark ? "lime" : "outline"}
            className="mt-0"
          >
            {cta.label}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

export function LifeDivisionVisual() {
  return (
    <svg
      viewBox="0 0 600 375"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="life-division-dots"
          width="15"
          height="15"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#111111" fillOpacity="0.16" />
        </pattern>
        <radialGradient id="life-division-fade" cx="42%" cy="52%" r="62%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#000000" />
        </radialGradient>
        <mask id="life-division-mask">
          <rect width="600" height="375" fill="url(#life-division-fade)" />
        </mask>
      </defs>

      <rect width="600" height="375" fill="#edece4" />
      <rect
        width="600"
        height="375"
        fill="url(#life-division-dots)"
        mask="url(#life-division-mask)"
      />

      <circle
        cx="486"
        cy="112"
        r="170"
        fill="none"
        stroke="#111111"
        strokeOpacity="0.1"
      />
      <circle cx="486" cy="112" r="118" fill="#c8f169" />
      <circle
        cx="486"
        cy="112"
        r="118"
        fill="none"
        stroke="#111111"
        strokeOpacity="0.1"
      />
      <path
        d="M392 60c44-22 108-8 128 36"
        fill="none"
        stroke="#111111"
        strokeOpacity="0.32"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="2 7"
      />

      <g className="drift-slow">
        <circle
          cx="230"
          cy="194"
          r="106"
          fill="none"
          stroke="#111111"
          strokeOpacity="0.13"
        />
        <circle
          cx="230"
          cy="194"
          r="78"
          fill="none"
          stroke="#111111"
          strokeOpacity="0.3"
          strokeDasharray="2 8"
          strokeLinecap="round"
        />
      </g>
      <circle cx="230" cy="194" r="50" fill="#f5f5f2" />
      <circle
        cx="230"
        cy="194"
        r="50"
        fill="none"
        stroke="#111111"
        strokeOpacity="0.28"
      />
      <circle cx="230" cy="194" r="7" fill="#111111" />

      <path
        d="M0 306c92-44 174-8 250 12 94 24 166-38 350-28"
        fill="none"
        stroke="#111111"
        strokeOpacity="0.18"
        strokeWidth="1.25"
      />

      <g fill="#111111">
        <circle cx="92" cy="106" r="3" />
        <circle cx="122" cy="76" r="2" />
        <circle cx="366" cy="288" r="2.5" />
        <circle cx="402" cy="312" r="1.8" />
        <circle cx="530" cy="292" r="2.2" />
      </g>

      <g stroke="#111111" strokeOpacity="0.28" strokeWidth="1">
        <path d="M24 40h16" />
        <path d="M24 40v16" />
        <path d="M576 40h-16" />
        <path d="M576 40v16" />
      </g>
    </svg>
  );
}

export function BusinessDivisionVisual() {
  return (
    <svg
      viewBox="0 0 600 375"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="business-division-grid"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M24 0H0V24"
            fill="none"
            stroke="#f5f5f2"
            strokeOpacity="0.07"
          />
        </pattern>
      </defs>

      <rect width="600" height="375" fill="#161616" />
      <rect width="600" height="375" fill="url(#business-division-grid)" />

      <g stroke="#f5f5f2" strokeOpacity="0.28" strokeWidth="1" fill="none">
        <path d="M48 80v218" />
        <path d="M48 108h24" />
        <path d="M48 186h24" />
        <path d="M48 280h24" />
        <path d="M168 128v58h96" />
        <path d="M336 128v58h96" />
        <path d="M504 128v58h-72" />
        <path d="M264 256v36h72" />
        <path d="M432 256v36h-96" />
        <path d="M300 186v70" />
      </g>

      <g fill="#1d1d1c" stroke="#f5f5f2" strokeOpacity="0.42" strokeWidth="1">
        <rect x="96" y="84" width="144" height="82" rx="4" />
        <rect x="264" y="84" width="144" height="82" rx="4" />
        <rect x="432" y="84" width="144" height="82" rx="4" />
        <rect x="228" y="216" width="144" height="82" rx="4" />
        <rect x="432" y="216" width="144" height="82" rx="4" />
      </g>

      <rect x="96" y="84" width="6" height="82" rx="2" fill="#c8f169" />
      <rect
        x="264"
        y="84"
        width="6"
        height="82"
        rx="2"
        fill="#f5f5f2"
        fillOpacity="0.5"
      />

      <g fill="#f5f5f2" fillOpacity="0.7">
        <rect x="118" y="104" width="62" height="5" rx="2.5" />
        <rect x="118" y="120" width="88" height="4" rx="2" fillOpacity="0.3" />
        <rect x="118" y="132" width="52" height="4" rx="2" fillOpacity="0.3" />
        <rect x="286" y="104" width="52" height="5" rx="2.5" />
        <rect x="286" y="120" width="78" height="4" rx="2" fillOpacity="0.3" />
        <rect x="454" y="104" width="58" height="5" rx="2.5" />
        <rect x="454" y="120" width="72" height="4" rx="2" fillOpacity="0.3" />
        <rect x="250" y="236" width="62" height="5" rx="2.5" />
        <rect x="250" y="252" width="88" height="4" rx="2" fillOpacity="0.3" />
        <rect x="454" y="236" width="54" height="5" rx="2.5" />
        <rect x="454" y="252" width="84" height="4" rx="2" fillOpacity="0.3" />
      </g>

      <g fill="#c8f169">
        <rect x="165" y="124" width="7" height="7" />
        <rect x="333" y="124" width="7" height="7" />
        <rect x="501" y="124" width="7" height="7" />
        <rect x="297" y="183" width="7" height="7" />
        <rect x="429" y="253" width="7" height="7" />
      </g>
      <circle cx="456" cy="84" r="5" fill="#c8f169" className="soft-pulse" />

      <g stroke="#f5f5f2" strokeOpacity="0.26" strokeWidth="1">
        <path d="M24 40h14" />
        <path d="M24 40v14" />
        <path d="M576 40h-14" />
        <path d="M576 40v14" />
      </g>
    </svg>
  );
}
