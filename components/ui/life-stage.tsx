export function LifeStage() {
  return (
    <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-line bg-stage-warm">
      <div className="relative aspect-[5/4] w-full overflow-hidden sm:aspect-[16/11]">
        <svg
          viewBox="0 0 640 440"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <pattern
              id="life-stage-dots"
              width="16"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1" fill="#111111" fillOpacity="0.18" />
            </pattern>
            <radialGradient id="life-stage-fade" cx="50%" cy="48%" r="65%">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.7" stopColor="#ffffff" stopOpacity="0.8" />
              <stop offset="1" stopColor="#000000" />
            </radialGradient>
            <mask id="life-stage-mask">
              <rect width="640" height="440" fill="url(#life-stage-fade)" />
            </mask>
          </defs>

          <rect width="640" height="440" fill="#edece4" />
          <rect
            width="640"
            height="440"
            fill="url(#life-stage-dots)"
            mask="url(#life-stage-mask)"
          />

          <circle
            cx="498"
            cy="148"
            r="196"
            fill="none"
            stroke="#111111"
            strokeOpacity="0.1"
          />
          <circle cx="498" cy="148" r="128" fill="#c8f169" />
          <circle
            cx="498"
            cy="148"
            r="128"
            fill="none"
            stroke="#111111"
            strokeOpacity="0.1"
          />
          <circle
            cx="498"
            cy="148"
            r="92"
            fill="none"
            stroke="#111111"
            strokeOpacity="0.32"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />

          <g className="drift-slow">
            <circle
              cx="170"
              cy="188"
              r="108"
              fill="none"
              stroke="#111111"
              strokeOpacity="0.14"
            />
            <circle
              cx="170"
              cy="188"
              r="76"
              fill="none"
              stroke="#111111"
              strokeOpacity="0.3"
              strokeDasharray="2 8"
              strokeLinecap="round"
            />
          </g>
          <circle cx="170" cy="188" r="48" fill="#f5f5f2" />
          <circle
            cx="170"
            cy="188"
            r="48"
            fill="none"
            stroke="#111111"
            strokeOpacity="0.24"
          />
          <circle cx="170" cy="188" r="6" fill="#111111" />

          <path
            d="M0 340c130-58 220-10 322 16 104 26 192-40 318-28"
            fill="none"
            stroke="#111111"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />

          <g fill="#111111">
            <circle cx="66" cy="102" r="2.5" />
            <circle cx="94" cy="74" r="1.8" />
            <circle cx="366" cy="330" r="2.2" />
            <circle cx="420" cy="360" r="1.6" />
            <circle cx="548" cy="356" r="2" />
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-5 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.15em] text-ink sm:px-7 sm:pt-6">
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-lime ring-1 ring-ink/30"
            />
            Geekix Life
          </span>
          <span>Concept study</span>
        </div>

        <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
          <div className="max-w-[21rem] rounded-2xl border border-ink/10 bg-pure/95 p-5 shadow-[0_1px_0_rgba(17,17,17,0.04)] sm:p-6">
            <div className="flex items-center justify-between gap-4 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.14em] text-graphite">
              <span>Everyday / 01</span>
              <span aria-hidden="true" className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-lime ring-1 ring-ink/20" />
                <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
                <span className="h-1.5 w-1.5 rounded-full bg-ink/15" />
              </span>
            </div>
            <p className="mt-5 text-[clamp(1.2rem,2.1vw,1.65rem)] font-medium leading-[1.12] tracking-[-0.035em] text-ink">
              Everyday technology, shaped around people.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line pt-4 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-graphite">
              <span>Learning</span>
              <span aria-hidden="true" className="text-line">
                /
              </span>
              <span>Wellbeing</span>
              <span aria-hidden="true" className="text-line">
                /
              </span>
              <span>Daily life</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="flex items-center justify-between gap-4 border-t border-ink/10 bg-pure px-5 py-3 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.14em] text-graphite sm:px-6">
        <span>Human-first systems</span>
        <span aria-hidden="true" className="text-ink">
          GX / L
        </span>
      </figcaption>
    </figure>
  );
}
