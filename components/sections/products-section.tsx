import { PageContainer } from "@/components/layout/page-container";
import { ProductCard } from "@/components/ui/product-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { products, productsContent } from "@/content/site-content";

export function ProductsSection() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-b border-line bg-pure py-[var(--section-space)]"
    >
      <PageContainer>
        <Reveal>
          <SectionLabel>{productsContent.label}</SectionLabel>
          <h2
            id="products-heading"
            className="mt-6 text-[clamp(2.25rem,4.8vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.045em]"
          >
            {productsContent.headline}
          </h2>
        </Reveal>

        {products.length > 0 ? (
          <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.name} delay={index * 70} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={80}>
            <div className="relative mt-10 overflow-hidden rounded-[var(--radius-lg)] border border-line bg-paper p-6 sm:mt-14 sm:p-10 lg:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-dot-grid opacity-25 [mask-image:linear-gradient(to_right,transparent,black)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-ink/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-12 h-40 w-40 rounded-full border border-lime"
              />

              <div className="relative grid gap-8 md:grid-cols-12 md:items-end">
                <div className="md:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3 py-1.5 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.14em] text-ink">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-lime ring-1 ring-ink/20"
                    />
                    {productsContent.emptyStateStatus}
                  </span>
                  <p className="mt-6 max-w-xl text-[clamp(1.7rem,3vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                    {productsContent.emptyStateTitle}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="max-w-md text-base leading-relaxed text-graphite">
                    {productsContent.emptyStateBody}
                  </p>
                  <p className="mt-6 flex items-center gap-3 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.16em] text-graphite">
                    <span aria-hidden="true" className="h-px w-8 bg-ink/25" />
                    Geekix Life · Geekix Business
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </PageContainer>
    </section>
  );
}
