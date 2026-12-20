export function HeroGraphic() {
  return (
    <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-line bg-pure">
      <div className="relative aspect-[13/9] w-full overflow-hidden">
        <svg
          viewBox="0 0 520 360"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Abstract diagram: Geekix Life as a warm organic field of dots and circles on the left, connected by a flowing signal line to Geekix Business as a structured grid of linked modules on the right."
        >
          <defs>
            <pattern
              id="hero-dots"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.1" fill="#111111" fillOpacity="0.22" />
            </pattern>
            <radialGradient id="hero-dots-fade" cx="54%" cy="53%" r="58%">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.62" stopColor="#ffffff" stopOpacity="0.92" />
              <stop offset="1" stopColor="#000000" />
            </radialGradient>
            <mask id="hero-dots-mask">
              <rect
                x="0"
                y="0"
                width="260"
                height="360"
                fill="url(#hero-dots-fade)"
              />
            </mask>
            <pattern
              id="hero-grid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M20 0H0V20"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.07"
              />
            </pattern>
            <linearGradient id="hero-bridge" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#111111" stopOpacity="0.5" />
              <stop offset="0.5" stopColor="#111111" stopOpacity="0.6" />
              <stop offset="0.5001" stopColor="#c8f169" />
              <stop offset="1" stopColor="#c8f169" stopOpacity="0.9" />
            </linearGradient>
            <clipPath id="hero-left-clip">
              <rect x="0" y="0" width="260" height="360" />
            </clipPath>
            <clipPath id="hero-right-clip">
              <rect x="260" y="0" width="260" height="360" />
            </clipPath>
          </defs>

          {/* Life side */}
          <g clipPath="url(#hero-left-clip)">
            <rect x="0" y="0" width="260" height="360" fill="#edece4" />
            <rect
              x="0"
              y="0"
              width="260"
              height="360"
              fill="url(#hero-dots)"
              mask="url(#hero-dots-mask)"
            />
            <circle
              cx="140"
              cy="190"
              r="94"
              fill="none"
              stroke="#111111"
              strokeOpacity="0.14"
            />
            <g className="hero-orbit">
              <circle
                cx="140"
                cy="190"
                r="82"
                fill="none"
                stroke="#111111"
                strokeOpacity="0.28"
                strokeDasharray="2 9"
                strokeLinecap="round"
              />
              <circle cx="140" cy="108" r="3.2" fill="#111111" />
              <circle cx="214" cy="232" r="2.2" fill="#111111" />
            </g>
            <circle cx="140" cy="190" r="64" fill="#c8f169" />
            <circle
              cx="140"
              cy="190"
              r="64"
              fill="none"
              stroke="#111111"
              strokeOpacity="0.1"
            />
            <circle
              cx="116"
              cy="166"
              r="23"
              fill="#f5f5f2"
              fillOpacity="0.86"
            />
            <circle
              cx="140"
              cy="190"
              r="39"
              fill="none"
              stroke="#111111"
              strokeOpacity="0.34"
              strokeDasharray="1 6"
              strokeLinecap="round"
            />
            <circle cx="140" cy="190" r="5" fill="#111111" />
            <g fill="#111111">
              <circle cx="48" cy="128" r="2.6" />
              <circle cx="70" cy="94" r="1.8" />
              <circle cx="226" cy="118" r="2.2" />
              <circle cx="214" cy="92" r="1.5" />
              <circle cx="58" cy="260" r="1.8" />
              <circle cx="84" cy="278" r="2.4" />
            </g>
          </g>

          {/* Business side */}
          <g clipPath="url(#hero-right-clip)">
            <rect x="260" y="0" width="260" height="360" fill="#151515" />
            <rect
              x="260"
              y="0"
              width="260"
              height="360"
              fill="url(#hero-grid)"
            />
            <g
              fill="none"
              stroke="#f5f5f2"
              strokeOpacity="0.32"
              strokeWidth="1"
            >
              <path d="M339 134V160" />
              <path d="M438 134V160" />
              <path d="M390 202V216" />
              <path d="M342 216V232" />
              <path d="M438 216V232" />
              <path d="M342 216H438" />
            </g>
            <g
              fill="#1d1d1c"
              stroke="#f5f5f2"
              strokeOpacity="0.5"
              strokeWidth="1"
            >
              <rect x="295" y="92" width="88" height="42" rx="3" />
              <rect x="400" y="92" width="76" height="42" rx="3" />
              <rect x="330" y="160" width="120" height="42" rx="3" />
              <rect x="300" y="232" width="84" height="42" rx="3" />
              <rect x="400" y="232" width="76" height="42" rx="3" />
            </g>
            <rect x="330" y="160" width="5" height="42" rx="2" fill="#c8f169" />
            <g fill="#f5f5f2" fillOpacity="0.72">
              <rect x="307" y="104" width="34" height="4" rx="2" />
              <rect
                x="307"
                y="116"
                width="54"
                height="4"
                rx="2"
                fillOpacity="0.35"
              />
              <rect x="412" y="104" width="30" height="4" rx="2" />
              <rect
                x="412"
                y="116"
                width="44"
                height="4"
                rx="2"
                fillOpacity="0.35"
              />
              <rect x="346" y="172" width="44" height="4" rx="2" />
              <rect
                x="346"
                y="184"
                width="72"
                height="4"
                rx="2"
                fillOpacity="0.35"
              />
              <rect x="312" y="244" width="30" height="4" rx="2" />
              <rect
                x="312"
                y="256"
                width="48"
                height="4"
                rx="2"
                fillOpacity="0.35"
              />
              <rect x="412" y="244" width="28" height="4" rx="2" />
              <rect
                x="412"
                y="256"
                width="44"
                height="4"
                rx="2"
                fillOpacity="0.35"
              />
            </g>
            <g fill="#c8f169">
              <rect x="336" y="213" width="6" height="6" />
              <rect x="435" y="213" width="6" height="6" />
            </g>
            <circle
              cx="438"
              cy="92"
              r="6"
              fill="#c8f169"
              className="hero-breathe"
            />
          </g>

          {/* Connector between the two systems */}
          <path
            d="M140 250 C 140 318, 365 318, 365 252"
            fill="none"
            stroke="url(#hero-bridge)"
            strokeWidth="1.5"
            strokeDasharray="4 8"
            strokeLinecap="round"
            className="hero-flow"
          />
          <circle
            cx="252"
            cy="301"
            r="6"
            fill="none"
            stroke="#c8f169"
            strokeWidth="1"
            className="hero-pulse-ring"
          />
          <circle cx="252" cy="301" r="5" fill="#c8f169" />
          <circle cx="252" cy="301" r="2" fill="#111111" />
        </svg>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.14em] sm:px-5 sm:pt-5">
          <span className="flex items-center gap-2 text-ink">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-lime ring-1 ring-ink/30"
            />
            01 / Life
          </span>
          <span className="flex items-center gap-2 text-paper">
            02 / Business
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-lime" />
          </span>
        </div>
      </div>

      <figcaption className="flex items-center justify-between gap-4 border-t border-line bg-pure px-4 py-3 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.14em] text-graphite sm:px-5">
        <span>Connected by intent</span>
        <span aria-hidden="true" className="text-ink">
          01 — 02
        </span>
      </figcaption>
    </figure>
  );
}
