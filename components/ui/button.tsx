import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "ink" | "outline" | "lime" | "outlineLight";

type ButtonLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "className"
> & {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  showArrow?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  ink: "bg-ink text-paper hover:bg-[#2b2b29]",
  outline:
    "border border-ink/15 bg-transparent text-ink hover:border-ink/35 hover:bg-pure",
  lime: "bg-lime text-ink hover:bg-lime-strong",
  outlineLight:
    "border border-paper/25 bg-transparent text-paper hover:border-paper/60 hover:bg-paper/5",
};

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`h-4 w-4 ${className ?? ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3.5 12.5 12.5 3.5M5.5 3.5h7v7" />
    </svg>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "ink",
  className = "",
  showArrow = true,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-[0.9375rem] font-medium leading-none tracking-[-0.01em] transition-[background-color,border-color,color,transform] duration-200 active:translate-y-px ${variantClasses[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {showArrow ? (
        <ArrowIcon className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      ) : null}
    </a>
  );
}
