import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bike,
  Clock3,
  Download,
  HelpCircle,
  MapPin,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  GREETING,
  MARQUEE_ITEMS,
  ProductCard,
  STORE_ADDRESS,
  STORE_PHONE_INTL,
  WhatsAppIcon,
  useOpenStatus,
  useScrollReveal,
  whatsappLink,
} from "@/components/StorefrontUI";
import { productCategories, products } from "@/data/products";
import { useStorefront } from "@/lib/store";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Andrews Phone Accessories",
  telephone: STORE_PHONE_INTL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 48, Eldoret Town",
    addressLocality: "Eldoret",
    addressRegion: "Uasin Gishu",
    addressCountry: "KE",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
        "https://schema.org/Saturday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "https://schema.org/Sunday",
      opens: "10:00",
      closes: "18:00",
    },
  ],
};

const FEATURED_IDS = new Set(["phone-covers", "fast-chargers", "earphones", "power-banks"]);

export const Route = createFileRoute("/")({
  component: IndexPage,
  head: () => ({
    meta: [{ title: "Andrews Phone Accessories | Eldoret" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
    ],
  }),
});

function IndexPage() {
  const { quantities, changeQuantity, isInstalled, triggerInstall } = useStorefront();
  const openStatus = useOpenStatus();
  useScrollReveal("home");

  const featuredProducts = products.filter((p) => FEATURED_IDS.has(p.id));

  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero__bg" aria-hidden="true">
          <img src="/images/hero-bg.jpg" alt="" fetchPriority="high" />
        </div>
        <div className="site-container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow">Eldoret Town · Shop No. 48</span>
            <h1 className="hero__title" id="hero-title">
              Quality Phone Accessories in Eldoret
            </h1>
            <p className="hero__subtitle">
              Find durable covers, fast chargers, power banks, and sound accessories at Shop No. 48,
              Eldoret Town. Order easily on WhatsApp.
            </p>
            <div className="hero__actions">
              <Button asChild className="btn btn-royal">
                <Link to="/products">Browse Products</Link>
              </Button>
              <Button asChild className="btn btn-whatsapp">
                <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
              </Button>
              <button type="button" className="btn btn-gold-outline" onClick={triggerInstall}>
                <Download aria-hidden="true" />
                {isInstalled ? "App Installed" : "Download as App"}
              </button>
            </div>
            <ul className="trust-row">
              <li>
                <ShieldCheck aria-hidden="true" /> Genuine Quality
              </li>
              <li>
                <Tag aria-hidden="true" /> Affordable Prices
              </li>
              <li>
                <Bike aria-hidden="true" /> Quick Town Delivery
              </li>
            </ul>
          </div>

          <div className="hero__visual">
            <figure className="hero-shot hero-shot--main">
              <img
                src="/images/hero/hero-flagship.jpg"
                alt="Midnight blue smartphone with wireless earbuds under warm golden studio lighting"
              />
              <figcaption className="hero-shot__cap">
                <span className="hero-shot__pill">Flagship Essentials</span>
              </figcaption>
            </figure>
            <div className="hero-shot__row">
              <figure className="hero-shot">
                <img
                  src="/images/hero/luxury-case.jpg"
                  alt="Premium leather smartphone case paired with white wireless earbuds"
                  loading="lazy"
                />
                <figcaption className="hero-shot__cap">
                  <span className="hero-shot__pill">Luxury Covers</span>
                </figcaption>
              </figure>
              <figure className="hero-shot">
                <img
                  src="/images/hero/studio-headphones.jpg"
                  alt="Matte black wireless studio headphones on a dark surface"
                  loading="lazy"
                />
                <figcaption className="hero-shot__cap">
                  <span className="hero-shot__pill">Studio Sound</span>
                </figcaption>
              </figure>
            </div>
            <div className="hero-seal" aria-hidden="true">
              <img src="/logo.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      <div className="trust-marquee" aria-label="Store highlights">
        <div className="trust-marquee__track">
          {[0, 1].map((copy) => (
            <div
              className="trust-marquee__group"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {MARQUEE_ITEMS.map((item) => (
                <span className="trust-marquee__item" key={item}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section-band section-pad" id="featured" aria-labelledby="featured-title">
        <div className="site-container">
          <div className="section-head section-head--row reveal">
            <div>
              <span className="eyebrow">Top picks</span>
              <h2 className="section-title section-title--gold" id="featured-title">
                Popular at Shop No. 48
              </h2>
              <p className="section-caption">
                Tap any item to add it straight to your WhatsApp order, or explore all categories.
              </p>
            </div>
            <Button asChild className="btn btn-gold-outline">
              <Link to="/products">
                View All Products <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="tabs" aria-label="Browse by category">
            {productCategories.map((category) => (
              <Link
                key={category.id}
                to="/products"
                search={category.id === "all" ? {} : { category: category.id }}
                className="tab"
              >
                {category.label}
              </Link>
            ))}
          </div>

          <div className="product-grid reveal">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={quantities[product.id] ?? 0}
                onAdd={() => changeQuantity(product.id, 1)}
                onRemove={() => changeQuantity(product.id, -1)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-pad" aria-labelledby="explore-title">
        <div className="site-container">
          <div className="section-head reveal">
            <span className="eyebrow">Explore the shop</span>
            <h2 className="section-title" id="explore-title">
              Everything you need to know
            </h2>
            <p className="section-caption">
              Jump into dedicated pages for our story, Eldoret Town shop hours, and ordering FAQs.
            </p>
          </div>

          <div className="hub-grid reveal">
            <Link to="/why-us" className="hub-card">
              <span className="hub-card__icon">
                <Sparkles aria-hidden="true" />
              </span>
              <h3>Why shop with us</h3>
              <p>Clear Ksh pricing, genuine stock, and local advice at Shop No. 48.</p>
              <span className="hub-card__cta">
                Read more <ArrowRight aria-hidden="true" />
              </span>
            </Link>

            <Link to="/visit" className="hub-card">
              <span className="hub-card__icon">
                <MapPin aria-hidden="true" />
              </span>
              <h3>Visit {STORE_ADDRESS}</h3>
              <p>Directions, Eldoret delivery areas, and live opening status.</p>
              <span
                className={`open-badge hub-card__badge${
                  openStatus === null
                    ? ""
                    : openStatus.isOpen
                      ? " open-badge--open"
                      : " open-badge--closed"
                }`}
              >
                <Clock3 aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
                {openStatus?.label ?? "Mon – Sat 8 AM – 8 PM"}
              </span>
            </Link>

            <Link to="/faq" className="hub-card">
              <span className="hub-card__icon">
                <HelpCircle aria-hidden="true" />
              </span>
              <h3>Questions &amp; Delivery</h3>
              <p>How WhatsApp ordering works, delivery areas, and compatibility checks.</p>
              <span className="hub-card__cta">
                View FAQs <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
