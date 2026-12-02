import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  GREETING,
  ProductCard,
  WhatsAppIcon,
  useScrollReveal,
  whatsappLink,
} from "@/components/StorefrontUI";
import { productCategories, products, type ProductCategoryId } from "@/data/products";
import { useStorefront } from "@/lib/store";

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): { category?: ProductCategoryId | "all" } => {
    const raw = typeof search["category"] === "string" ? search["category"] : undefined;
    const valid = productCategories.some((c) => c.id === raw);
    return valid ? { category: raw as ProductCategoryId | "all" } : {};
  },
  component: ProductsPage,
  head: () => ({
    meta: [{ title: "Products | Andrews Phone Accessories Eldoret" }],
  }),
});

function ProductsPage() {
  const { category: initialCategory } = Route.useSearch();
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId | "all">(
    initialCategory ?? "all",
  );
  const { quantities, changeQuantity } = useStorefront();

  useScrollReveal(activeCategory);

  const categoryCounts = useMemo(() => {
    const counts = new Map<ProductCategoryId, number>();
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const visibleProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <>
      <section className="page-hero">
        <div className="site-container">
          <span className="eyebrow">The collection</span>
          <h1 className="page-hero__title">Shop by category</h1>
          <p className="page-hero__lead">
            Add what you need to your order, then send it to Shop No. 48 on WhatsApp in one tap.
          </p>
        </div>
      </section>

      <section className="section-band section-pad" aria-labelledby="catalog-title">
        <div className="site-container">
          <h2 className="sr-only" id="catalog-title">
            All Accessories
          </h2>

          <div className="tabs" role="tablist" aria-label="Product categories">
            {productCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                className={`tab${activeCategory === category.id ? " tab--active" : ""}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
                {category.id !== "all" && (
                  <span className="tab__count">
                    {categoryCounts.get(category.id as ProductCategoryId) ?? 0}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="product-grid reveal">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={quantities[product.id] ?? 0}
                onAdd={() => changeQuantity(product.id, 1)}
                onRemove={() => changeQuantity(product.id, -1)}
              />
            ))}
          </div>

          <div className="cta-banner reveal">
            <div>
              <h3>Need a specific phone model?</h3>
              <p>
                Send us your device name on WhatsApp and we'll check matching stock at Shop No. 48.
              </p>
            </div>
            <Button asChild className="btn btn-whatsapp">
              <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> Ask on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
