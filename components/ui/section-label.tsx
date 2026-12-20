import type { ReactNode } from "react";

type SectionLabelProps = {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

export function SectionLabel({
  children,
  className = "",
  tone = "light",
}: SectionLabelProps) {
  const toneClass = tone === "dark" ? "text-paper/70" : "text-graphite";

  return (
    <p
      className={`flex items-center gap-3 font-mono text-[0.6875rem] font-medium uppercase leading-none tracking-[0.18em] ${toneClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 shrink-0 bg-lime ring-1 ring-current"
      />
      <span>{children}</span>
    </p>
  );
}
