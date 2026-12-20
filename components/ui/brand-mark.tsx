type BrandMarkProps = {
  className?: string;
};

/**
 * Original Geekix modular mark: a broken 3x3 lattice with a signal block,
 * forming an abstract G.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="8" fill="var(--lime)" />
      <g fill="var(--ink)">
        <rect x="5" y="5" width="6" height="6" rx="1.25" />
        <rect x="13" y="5" width="6" height="6" rx="1.25" />
        <rect x="5" y="13" width="6" height="6" rx="1.25" />
        <rect x="5" y="21" width="6" height="6" rx="1.25" />
        <rect x="13" y="21" width="6" height="6" rx="1.25" />
        <rect x="21" y="21" width="6" height="6" rx="1.25" />
      </g>
      <rect x="21" y="13" width="6" height="6" rx="1.25" fill="var(--ink)" />
      <rect x="14" y="14" width="4" height="4" fill="var(--paper)" />
    </svg>
  );
}

export function BrandWordmark({ className }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <BrandMark className="h-8 w-8 shrink-0" />
      <span className="text-[1.25rem] font-semibold leading-none tracking-[-0.045em]">
        Geekix
      </span>
    </span>
  );
}
