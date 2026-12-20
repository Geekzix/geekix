import { ArrowIcon } from "@/components/ui/button";
import type { Product, ProductStatus } from "@/content/site-content";

const statusClasses: Record<ProductStatus, string> = {
  AVAILABLE: "border-ink bg-lime text-ink",
  "IN DEVELOPMENT": "border-line bg-pure text-ink",
  "COMING SOON": "border-line bg-paper text-graphite",
};

export function ProductCard({ product }: { product: Product }) {
  const isExternal = product.href?.startsWith("http");

  return (
    <article className="group flex flex-col rounded-[var(--radius-lg)] border border-line bg-pure p-6 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-ink/25 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[0.6875rem] font-medium uppercase leading-none tracking-[0.16em] text-graphite">
          {product.division}
        </span>
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.12em] ${statusClasses[product.status]}`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              product.status === "AVAILABLE" ? "bg-ink" : "bg-graphite/60"
            }`}
          />
          {product.status}
        </span>
      </div>

      <h3 className="mt-8 text-2xl font-medium leading-tight tracking-[-0.035em]">
        {product.name}
      </h3>
      <p className="mt-3 max-w-sm text-[0.9875rem] leading-relaxed text-graphite">
        {product.purpose}
      </p>

      {product.href ? (
        <div className="mt-8 pt-2">
          <a
            href={product.href}
            className="group/link inline-flex min-h-11 items-center gap-2 text-sm font-medium"
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            View product
            <ArrowIcon className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </a>
        </div>
      ) : null}
    </article>
  );
}
