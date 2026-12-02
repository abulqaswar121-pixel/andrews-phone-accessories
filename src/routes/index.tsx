import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Clock3,
  Headphones,
  MapPin,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  X,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/andrews-phone-accessories-logo.jpg.asset.json";
import {
  buildOrderMessage,
  getOrderTotal,
  products,
  type OrderQuantities,
  type Product,
  type ProductId,
} from "@/data/products";

const whatsappNumber = "254733425404";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function formatPrice(amount: number) {
  return `Ksh ${amount.toLocaleString("en-KE")}`;
}

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Andrews Phone Accessories",
  telephone: "+254733425404",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 48, Eldoret Town",
    addressLocality: "Eldoret",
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

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Andrews Phone Accessories | Eldoret" },
      {
        name: "description",
        content:
          "Shop phone accessories in Eldoret, Kenya. Browse covers, chargers, cables, earphones and more, then order on WhatsApp.",
      },
      { property: "og:title", content: "Andrews Phone Accessories | Eldoret" },
      {
        property: "og:description",
        content: "Phone accessories in Eldoret, with easy ordering on WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
    ],
  }),
});

function Index() {
  const [quantities, setQuantities] = useState<OrderQuantities>({});
  const [cartOpen, setCartOpen] = useState(false);
  const cartItems = products.filter((product) => (quantities[product.id] ?? 0) > 0);
  const cartCount = Object.values(quantities).reduce((sum, amount) => sum + (amount ?? 0), 0);
  const total = getOrderTotal(quantities);

  useEffect(() => {
    if (!cartOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [cartOpen]);

  function changeQuantity(id: ProductId, change: number) {
    setQuantities((current) => {
      const next = { ...current };
      const quantity = (current[id] ?? 0) + change;
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }

  const orderMessage = buildOrderMessage(quantities);

  return (
    <>
      <header className="site-header">
        <div className="site-container header-inner">
          <a className="brand-lockup" href="#top" aria-label="Andrews Phone Accessories home">
            <img src={logoAsset.url} alt="" />
            <span className="brand-lockup__name">Andrews Phone Accessories</span>
          </a>
          <Button asChild className="header-order">
            <a
              href={whatsappLink("Hello Andrews Phone Accessories, I'd like to place an order.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </Button>
        </div>
      </header>

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="site-container hero__inner">
            <div className="hero__copy">
              <span className="eyebrow">Eldoret, Kenya</span>
              <h1 className="hero__title" id="hero-title">
                Premium Phone Accessories in Eldoret
              </h1>
              <p className="hero__subtitle">
                Find your everyday tech essentials at a friendly local shop. Pick your favourites and
                order with a quick WhatsApp message.
              </p>
              <div className="hero__actions">
                <Button asChild className="button-blue">
                  <a href="#products">Shop Now</a>
                </Button>
                <Button asChild variant="outline" className="button-outline">
                  <a
                    href={whatsappLink("Hello Andrews Phone Accessories, I'd like to place an order.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle aria-hidden="true" /> Order on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
            <div className="hero__visual" aria-label="Andrews Phone Accessories logo">
              <div className="hero__seal">
                <img src={logoAsset.url} alt="Andrews Phone Accessories logo" />
              </div>
            </div>
          </div>
        </section>

        <section className="section-band section-pad" id="products" aria-labelledby="products-title">
          <div className="site-container">
            <div className="section-head">
              <span className="eyebrow">The collection</span>
              <h2 className="section-title section-title--gold" id="products-title">
                Products
              </h2>
              <p className="section-caption">Choose what you need and add it to your order.</p>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() => changeQuantity(product.id, 1)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section-band section-pad" id="why-us" aria-labelledby="why-title">
          <div className="site-container">
            <div className="section-head">
              <span className="eyebrow">A local shop, made easy</span>
              <h2 className="section-title" id="why-title">
                Why choose us
              </h2>
            </div>
            <div className="benefit-grid">
              <Benefit icon={<Sparkles aria-hidden="true" />} title="A wide range of accessories" />
              <Benefit icon={<Zap aria-hidden="true" />} title="Fair prices" />
              <Benefit icon={<MessageCircle aria-hidden="true" />} title="Easy WhatsApp ordering" />
              <Benefit icon={<Store aria-hidden="true" />} title="A friendly local shop" />
            </div>
          </div>
        </section>

        <section className="section-band section-pad" id="visit" aria-labelledby="visit-title">
          <div className="site-container">
            <div className="section-head">
              <span className="eyebrow">Come say hello</span>
              <h2 className="section-title section-title--gold" id="visit-title">
                Visit us
              </h2>
            </div>
            <div className="visit-layout">
              <div className="visit-details">
                <VisitDetail icon={<MapPin aria-hidden="true" />} title="Find us">
                  Eldoret Town, Shop No. 48
                </VisitDetail>
                <VisitDetail icon={<Clock3 aria-hidden="true" />} title="Opening hours">
                  Mon to Sat: 8am to 8pm
                  <br />
                  Sun: 10am to 6pm
                </VisitDetail>
              </div>
              <div className="map-graphic" role="img" aria-label="Map-style graphic showing Shop No. 48 in Eldoret Town">
                <span className="map-label map-label--top">ELDORET TOWN</span>
                <span className="map-label map-label--bottom">SHOP 48</span>
                <svg viewBox="0 0 640 360" preserveAspectRatio="none" aria-hidden="true">
                  <path className="map-road" d="M-30 260 C120 245 170 140 300 150 S480 240 680 78" />
                  <path className="map-road map-road--edge" d="M-30 260 C120 245 170 140 300 150 S480 240 680 78" />
                  <path className="map-road" d="M145 -30 C180 90 215 145 305 150 S390 265 420 390" />
                  <path className="map-road map-road--edge" d="M145 -30 C180 90 215 145 305 150 S390 265 420 390" />
                  <path className="map-road" d="M-20 80 C155 125 280 60 410 80 S570 150 670 195" />
                  <path className="map-road map-road--edge" d="M-20 80 C155 125 280 60 410 80 S570 150 670 195" />
                </svg>
                <div className="map-place">
                  <MapPin aria-hidden="true" />
                  <strong>SHOP NO. 48</strong>
                  <span>ELDORET TOWN</span>
                </div>
              </div>
            </div>
            <div className="visit-callout">
              <p>Need help finding something? Send us a message on WhatsApp.</p>
              <Button asChild className="button-blue visit-chat">
                <a
                  href={whatsappLink("Hello Andrews Phone Accessories, could you help me find Shop No. 48 in Eldoret Town?")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden="true" /> Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="site-container footer__inner">
          <a className="brand-lockup" href="#top" aria-label="Andrews Phone Accessories home">
            <img src={logoAsset.url} alt="" />
            <span className="brand-lockup__name">Andrews Phone Accessories</span>
          </a>
          <div className="footer__contact">
            <span>WhatsApp</span>
            <a href="tel:+254733425404">0733425404</a>
          </div>
          <p className="footer__credit">Website by Najeeb Digital Hub</p>
        </div>
      </footer>

      <Button asChild variant="outline" size="icon" className="whatsapp-float">
        <a
          href={whatsappLink("Hello Andrews Phone Accessories, I'd like to ask about your accessories.")}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Andrews Phone Accessories on WhatsApp"
          title="Chat on WhatsApp"
        >
          <MessageCircle aria-hidden="true" />
        </a>
      </Button>

      <Button
        type="button"
        variant="outline"
        className="cart-trigger"
        onClick={() => setCartOpen(true)}
        aria-label={`Open order, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
      >
        <ShoppingBag aria-hidden="true" />
        <span>My order</span>
        <span className="cart-trigger__count">{cartCount}</span>
      </Button>

      {cartOpen ? (
        <div
          className="cart-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCartOpen(false);
          }}
        >
          <section className="cart-sheet" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="cart-sheet__inner">
              <div className="cart-sheet__head">
                <div>
                  <span className="eyebrow">Your selection</span>
                  <h2 className="section-title section-title--gold" id="cart-title">
                    Your order
                  </h2>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="icon-button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close order"
                >
                  <X aria-hidden="true" />
                </Button>
              </div>
              {cartItems.length > 0 ? (
                <>
                  <div className="cart-sheet__items">
                    {cartItems.map((product) => (
                      <CartRow
                        key={product.id}
                        product={product}
                        quantity={quantities[product.id] ?? 0}
                        onChange={(change) => changeQuantity(product.id, change)}
                      />
                    ))}
                  </div>
                  <div className="cart-total">
                    <span>Running total</span>
                    <strong>KES {total.toLocaleString("en-KE")}</strong>
                  </div>
                  <Button asChild className="button-blue cart-send">
                    <a href={whatsappLink(orderMessage)} target="_blank" rel="noreferrer">
                      <MessageCircle aria-hidden="true" /> Send order on WhatsApp
                    </a>
                  </Button>
                </>
              ) : (
                <div className="cart-empty">
                  <p>Your order is empty.</p>
                  <Button asChild className="button-blue">
                    <a href="#products" onClick={() => setCartOpen(false)}>
                      Browse products
                    </a>
                  </Button>
                </div>
              )}
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <article className="product-card">
      <div className="product-art-wrap">
        <ProductArt type={product.art} />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__price">
          {formatPrice(product.price)} <span>KES</span>
        </div>
        <Button type="button" className="button-blue product-card__add" onClick={onAdd}>
          <Plus aria-hidden="true" /> Add to order
        </Button>
      </div>
    </article>
  );
}

function ProductArt({ type }: { type: Product["art"] }) {
  const line = "product-art__line";
  const blue = "product-art__line product-art__line--blue";
  const fill = "product-art__fill";

  switch (type) {
    case "case":
      return (
        <svg className="product-art" viewBox="0 0 140 140" aria-hidden="true">
          <rect className={fill} x="43" y="14" width="54" height="112" rx="12" />
          <rect className={blue} x="50" y="22" width="40" height="96" rx="8" />
          <circle className="product-art__dot" cx="60" cy="34" r="3" />
          <circle className="product-art__dot" cx="70" cy="34" r="3" />
          <path className={line} d="M58 84c7-9 17-9 24 0M58 96c7-9 17-9 24 0" />
        </svg>
      );
    case "glass":
      return (
        <svg className="product-art" viewBox="0 0 140 140" aria-hidden="true">
          <rect className={blue} x="37" y="15" width="59" height="108" rx="11" transform="rotate(-8 37 15)" />
          <rect className={fill} x="48" y="22" width="54" height="107" rx="10" />
          <path className={line} d="M59 37h30M59 106h31" />
          <path className={blue} d="m94 22 8 8" />
        </svg>
      );
    case "charger":
      return (
        <svg className="product-art" viewBox="0 0 140 140" aria-hidden="true">
          <rect className={fill} x="37" y="39" width="65" height="67" rx="15" />
          <path className={line} d="M57 39V20m25 19V20" />
          <path className={blue} d="M56 106v9m27-9v9" />
          <rect className={line} x="60" y="57" width="20" height="7" rx="3.5" />
          <path className={line} d="M69 77v14" />
        </svg>
      );
    case "cable":
      return (
        <svg className="product-art" viewBox="0 0 140 140" aria-hidden="true">
          <path className={line} d="M48 33v12c0 12 11 12 22 12s22 0 22 13v13c0 11-11 13-22 13s-22 2-22 13v9" />
          <path className={blue} d="M48 33v-9m0 96v-9m44-20v9" />
          <rect className={fill} x="40" y="14" width="16" height="17" rx="4" />
          <rect className={fill} x="40" y="110" width="16" height="18" rx="4" />
          <rect className={fill} x="84" y="78" width="16" height="18" rx="4" />
          <path className={line} d="M45 19h6m-6 96h6m38-32h6" />
        </svg>
      );
    case "earbuds":
      return (
        <svg className="product-art" viewBox="0 0 140 140" aria-hidden="true">
          <rect className={fill} x="39" y="75" width="62" height="43" rx="16" />
          <path className={blue} d="M42 89h56" />
          <path className={line} d="M52 31a12 12 0 0 1 24 0v15a12 12 0 0 1-24 0V31Zm37 0a12 12 0 0 1 24 0v15a12 12 0 0 1-24 0V31Z" />
          <path className={line} d="M64 46v13m37-13v13" />
          <circle className="product-art__dot" cx="70" cy="100" r="3" />
        </svg>
      );
    case "powerbank":
      return (
        <svg className="product-art" viewBox="0 0 140 140" aria-hidden="true">
          <rect className={fill} x="31" y="44" width="78" height="53" rx="13" />
          <path className={line} d="M50 58h40v25H50z" />
          <path className={blue} d="M57 70h10m7 0h9" />
          <circle className="product-art__dot" cx="98" cy="70" r="2.5" />
          <path className={line} d="M60 44V35h20v9" />
        </svg>
      );
    case "holder":
      return (
        <svg className="product-art" viewBox="0 0 140 140" aria-hidden="true">
          <rect className={fill} x="46" y="17" width="48" height="82" rx="9" />
          <path className={blue} d="M56 27h28v60H56z" />
          <path className={line} d="M69 99v13m0 0-22 12m22-12 22 12M45 126h49" />
          <path className={line} d="M42 92h15m27 0h15" />
        </svg>
      );
    case "speaker":
      return (
        <svg className="product-art" viewBox="0 0 140 140" aria-hidden="true">
          <rect className={fill} x="23" y="43" width="94" height="59" rx="17" />
          <circle className={line} cx="52" cy="72" r="18" />
          <circle className={line} cx="52" cy="72" r="8" />
          <circle className={line} cx="91" cy="72" r="12" />
          <path className={blue} d="M79 51h24m-24 42h24" />
          <path className={line} d="M45 43V33a25 25 0 0 1 50 0v10" />
          <circle className="product-art__dot" cx="91" cy="72" r="3" />
        </svg>
      );
  }
}

function Benefit({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <article className="benefit-item">
      <span className="benefit-item__icon">{icon}</span>
      <h3>{title}</h3>
    </article>
  );
}

function VisitDetail({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="visit-detail">
      <span className="visit-detail__icon">{icon}</span>
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}

function CartRow({
  product,
  quantity,
  onChange,
}: {
  product: Product;
  quantity: number;
  onChange: (change: number) => void;
}) {
  return (
    <div className="cart-row">
      <div>
        <p className="cart-row__name">{product.name}</p>
        <p className="cart-row__price">
          {formatPrice(product.price)} each · {formatPrice(product.price * quantity)}
        </p>
      </div>
      <div className="quantity-control" aria-label={`${product.name} quantity`}>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`Remove one ${product.name}`}
          onClick={() => onChange(-1)}
        >
          <Minus aria-hidden="true" />
        </Button>
        <span className="quantity-control__value" aria-live="polite">
          {quantity}
        </span>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`Add one ${product.name}`}
          onClick={() => onChange(1)}
        >
          <Plus aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
