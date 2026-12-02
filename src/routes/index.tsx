import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Bike,
  Clock3,
  HandCoins,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tag,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  buildOrderMessage,
  getOrderTotal,
  productCategories,
  products,
  type OrderQuantities,
  type Product,
  type ProductCategoryId,
  type ProductId,
} from "@/data/products";

const WHATSAPP_NUMBER = "254733425404";
const WHATSAPP_DISPLAY = "0733425404";
const STORE_ADDRESS = "Eldoret Town, Shop No. 48";
const STORE_PHONE_INTL = "+254733425404";
const GREETING = "Hello Andrews Phone Accessories! I saw your website and I'd like to order.";
const ASK_MESSAGE =
  "Hello Andrews Phone Accessories! Could you help me find Shop No. 48 in Eldoret Town?";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Andrews Phone Accessories, Shop No. 48, Eldoret Town",
)}`;
const DELIVERY_AREAS = [
  "Town Centre",
  "Pipe Line",
  "Kipkelion",
  "Ushurwa",
  "Soy",
  "Kimumu",
  "Waibu",
  "Chepkwony",
  "Elgon View",
  "Other area",
];

const MARQUEE_ITEMS = [
  "Genuine Quality",
  "Affordable Prices",
  "Quick Town Delivery",
  "Shop No. 48, Eldoret Town",
  "Order on WhatsApp",
  "Mon – Sat 8:00 AM – 8:00 PM",
  "Sun 10:00 AM – 6:00 PM",
];

const BENEFITS = [
  {
    icon: Package,
    title: "Wide range of accessories",
    text: "Covers, protectors, chargers, cables, audio, power banks and holders — all under one roof.",
  },
  {
    icon: HandCoins,
    title: "Fair, honest prices",
    text: "Every price is clear and in Ksh from day one. No surprises at the counter.",
  },
  {
    icon: MessageCircle,
    title: "Easy WhatsApp ordering",
    text: "Build your order here and send it in one tidy message. We confirm fast.",
  },
  {
    icon: Store,
    title: "A friendly local shop",
    text: "Real people at Shop No. 48 who know every device and love a good match.",
  },
];

const FAQS = [
  {
    question: "How do I place an order?",
    answer:
      "Add what you need to your order, pop in your name and delivery area, then tap “Send Order on WhatsApp”. We receive a tidy list of your items and confirm right away.",
  },
  {
    question: "Do you deliver within Eldoret?",
    answer:
      "Yes — quick town delivery from Shop No. 48. Tell us your area in the order and we'll bring your accessories over.",
  },
  {
    question: "Where is the shop?",
    answer:
      "Eldoret Town, Shop No. 48. We're open Monday to Saturday, 8:00 AM – 8:00 PM, and Sunday, 10:00 AM – 6:00 PM.",
  },
  {
    question: "Can I check availability before ordering?",
    answer:
      "Of course. Message us on WhatsApp at 0733425404 and we'll confirm stock and answer any questions before you buy.",
  },
  {
    question: "I'm not sure what I need — can you help?",
    answer:
      "Send us your phone model and how you use it day to day, and we'll suggest the right cover, charger or audio gear for your budget.",
  },
];

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function formatPrice(amount: number) {
  return `Ksh ${amount.toLocaleString("en-KE")}`;
}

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

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Andrews Phone Accessories | Eldoret" },
      {
        name: "description",
        content:
          "Quality phone covers, fast chargers, power banks, earphones and speakers in Eldoret, Kenya. Shop No. 48, Eldoret Town — order easily on WhatsApp.",
      },
      { name: "theme-color", content: "#05070f" },
      { property: "og:title", content: "Andrews Phone Accessories | Eldoret" },
      {
        property: "og:description",
        content:
          "Durable covers, fast chargers, power banks and sound accessories at Shop No. 48, Eldoret Town. Order on WhatsApp.",
      },
      { property: "og:image", content: "/images/hero-bg.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
      {
        // Lets CSS hide reveal-on-scroll content only when JavaScript can show it again.
        children: "document.documentElement.classList.add('js');",
      },
    ],
  }),
});

/* ------------------------------- Scroll effects ------------------------------- */

function useScrollEffects() {
  const barRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0;
      if (barRef.current) barRef.current.style.width = `${progress}%`;
      headerRef.current?.classList.toggle("is-scrolled", doc.scrollTop > 8);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return { barRef, headerRef };
}

function useScrollReveal(replayKey: unknown) {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
    if (nodes.length === 0) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [replayKey]);
}

/* -------------------------------- Open status -------------------------------- */

// Minutes from midnight, Eldoret (Africa/Nairobi) local time. Sunday first.
const OPENING_HOURS: [number, number][] = [
  [10 * 60, 18 * 60], // Sunday
  [8 * 60, 20 * 60],
  [8 * 60, 20 * 60],
  [8 * 60, 20 * 60],
  [8 * 60, 20 * 60],
  [8 * 60, 20 * 60],
  [8 * 60, 20 * 60],
];
const DEFAULT_HOURS: [number, number] = [8 * 60, 20 * 60];

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function formatClock(totalMinutes: number) {
  const hours24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const suffix = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

interface OpenStatus {
  isOpen: boolean;
  label: string;
}

function computeOpenStatus(date = new Date()): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const read = (type: string) => parts.find((part) => part.type === type)?.value ?? "";

  const weekday = WEEKDAY_INDEX[read("weekday")] ?? date.getDay();
  const minutes = Number(read("hour")) * 60 + Number(read("minute"));
  const [opens, closes] = OPENING_HOURS[weekday] ?? DEFAULT_HOURS;

  if (minutes >= opens && minutes < closes) {
    return { isOpen: true, label: `Open Today · until ${formatClock(closes)}` };
  }
  if (minutes < opens) {
    return {
      isOpen: false,
      label: `Closed Today · opens ${formatClock(opens)}`,
    };
  }
  const nextDay = (weekday + 1) % 7;
  const nextOpens = (OPENING_HOURS[nextDay] ?? DEFAULT_HOURS)[0];
  return {
    isOpen: false,
    label: `Closed Today · opens ${formatClock(nextOpens)} ${DAY_NAMES[nextDay]}`,
  };
}

function useOpenStatus() {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(computeOpenStatus());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}

/* ----------------------------------- Icons -------------------------------------- */

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/* ------------------------------------ Page -------------------------------------- */

function Index() {
  const [quantities, setQuantities] = useState<OrderQuantities>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [customer, setCustomer] = useState({ name: "", area: "" });
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId | "all">("all");

  const openStatus = useOpenStatus();
  const { barRef, headerRef } = useScrollEffects();
  useScrollReveal(activeCategory);

  const categoryCounts = useMemo(() => {
    const counts = new Map<ProductCategoryId, number>();
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const cartItems = products.filter((product) => (quantities[product.id] ?? 0) > 0);
  const cartCount = cartItems.reduce((sum, product) => sum + (quantities[product.id] ?? 0), 0);
  const total = getOrderTotal(quantities);
  const visibleProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) => product.category === activeCategory);
  const orderMessage = buildOrderMessage(quantities, customer);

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

  return (
    <>
      <div className="scroll-progress" ref={barRef} aria-hidden="true" />

      <header className="site-header" ref={headerRef}>
        <div className="site-container header-inner">
          <a className="brand-lockup" href="#top" aria-label="Andrews Phone Accessories home">
            <img src="/logo.png" alt="Andrews Phone Accessories logo" />
            <span className="brand-lockup__name">Andrews Phone Accessories</span>
          </a>
          <div className="header-actions">
            <button
              type="button"
              className="cart-button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open your order, ${cartCount} ${cartCount === 1 ? "item" : "items"} selected`}
            >
              <ShoppingBag aria-hidden="true" />
              {cartCount > 0 && (
                <span className="cart-button__count" aria-hidden="true">
                  {cartCount}
                </span>
              )}
            </button>
            <Button asChild className="btn btn-whatsapp header-order">
              <a
                href={whatsappLink(GREETING)}
                target="_blank"
                rel="noreferrer"
                aria-label="Order on WhatsApp"
              >
                <WhatsAppIcon />
                <span className="header-order__label">Order on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main>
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
                Find durable covers, fast chargers, power banks, and sound accessories at Shop No.
                48, Eldoret Town. Order easily on WhatsApp.
              </p>
              <div className="hero__actions">
                <Button asChild className="btn btn-royal">
                  <a href="#products">Browse Products</a>
                </Button>
                <Button asChild className="btn btn-whatsapp">
                  <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon /> Chat on WhatsApp
                  </a>
                </Button>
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
                  src="/images/products/power-banks.jpg"
                  alt="Black power bank with LED charge display on a dark surface"
                />
              </figure>
              <div className="hero-shot__row">
                <figure className="hero-shot">
                  <img
                    src="/images/products/earphones-thumb.jpg"
                    alt="Wireless earbuds in an open charging case"
                    loading="lazy"
                  />
                </figure>
                <figure className="hero-shot">
                  <img
                    src="/images/products/bluetooth-speakers-thumb.jpg"
                    alt="Portable Bluetooth speaker on a rock"
                    loading="lazy"
                  />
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

        <section
          className="section-band section-pad"
          id="products"
          aria-labelledby="products-title"
        >
          <div className="site-container">
            <div className="section-head reveal">
              <span className="eyebrow">The collection</span>
              <h2 className="section-title section-title--gold" id="products-title">
                Shop by category
              </h2>
              <p className="section-caption">
                Add what you need to your order, then send it to us on WhatsApp.
              </p>
            </div>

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
          </div>
        </section>

        <section className="section-band section-pad" id="why" aria-labelledby="why-title">
          <div className="site-container">
            <div className="section-head reveal">
              <span className="eyebrow">Why Andrews</span>
              <h2 className="section-title" id="why-title">
                Why shop with us
              </h2>
              <p className="section-caption">
                A local shop run like the good ones — honest, quick and close.
              </p>
            </div>
            <div className="benefit-grid">
              {BENEFITS.map((benefit, index) => (
                <article
                  className="benefit-card reveal"
                  style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                  key={benefit.title}
                >
                  <span className="benefit-card__icon">
                    <benefit.icon aria-hidden="true" />
                  </span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band section-pad" id="visit" aria-labelledby="visit-title">
          <div className="site-container">
            <div className="section-head reveal">
              <span className="eyebrow">Come say hello</span>
              <h2 className="section-title section-title--gold" id="visit-title">
                Visit us in Eldoret
              </h2>
              <p className="section-caption">
                Walk into Shop No. 48 or message us — we answer fast.
              </p>
            </div>

            <div className="visit-layout reveal">
              <div className="visit-card">
                <div className="visit-row">
                  <span className="visit-row__icon">
                    <MapPin aria-hidden="true" />
                  </span>
                  <div>
                    <h3>Address</h3>
                    <p>{STORE_ADDRESS}</p>
                  </div>
                </div>
                <div className="visit-row">
                  <span className="visit-row__icon">
                    <Clock3 aria-hidden="true" />
                  </span>
                  <div>
                    <h3>Opening hours</h3>
                    <p>
                      Mon – Sat: 8:00 AM – 8:00 PM
                      <br />
                      Sun: 10:00 AM – 6:00 PM
                    </p>
                    <span
                      className={`open-badge${
                        openStatus === null
                          ? ""
                          : openStatus.isOpen
                            ? " open-badge--open"
                            : " open-badge--closed"
                      }`}
                    >
                      {openStatus?.label ?? "Mon – Sat 8:00 AM – 8:00 PM · Sun 10:00 AM – 6:00 PM"}
                    </span>
                  </div>
                </div>
                <div className="visit-actions">
                  <Button asChild className="btn btn-gold-outline">
                    <a href={MAPS_URL} target="_blank" rel="noreferrer">
                      <Navigation aria-hidden="true" /> Get Directions
                    </a>
                  </Button>
                  <Button asChild className="btn btn-whatsapp">
                    <a href={whatsappLink(ASK_MESSAGE)} target="_blank" rel="noreferrer">
                      <WhatsAppIcon /> Ask on WhatsApp
                    </a>
                  </Button>
                </div>
              </div>

              <div
                className="map-graphic"
                role="img"
                aria-label="Stylised map showing Shop No. 48 in Eldoret Town"
              >
                <span className="map-label map-label--top">ELDORET TOWN</span>
                <span className="map-label map-label--bottom">SHOP 48</span>
                <svg viewBox="0 0 640 360" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    className="map-road"
                    d="M-30 260 C120 245 170 140 300 150 S480 240 680 78"
                  />
                  <path
                    className="map-road map-road--edge"
                    d="M-30 260 C120 245 170 140 300 150 S480 240 680 78"
                  />
                  <path
                    className="map-road"
                    d="M145 -30 C180 90 215 145 305 150 S390 265 420 390"
                  />
                  <path
                    className="map-road map-road--edge"
                    d="M145 -30 C180 90 215 145 305 150 S390 265 420 390"
                  />
                  <path className="map-road" d="M-20 80 C155 125 280 60 410 80 S570 150 670 195" />
                  <path
                    className="map-road map-road--edge"
                    d="M-20 80 C155 125 280 60 410 80 S570 150 670 195"
                  />
                </svg>
                <div className="map-place">
                  <MapPin aria-hidden="true" />
                  <strong>SHOP NO. 48</strong>
                  <span>ELDORET TOWN</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-band section-pad" id="faq" aria-labelledby="faq-title">
          <div className="site-container">
            <div className="section-head reveal">
              <span className="eyebrow">Good to know</span>
              <h2 className="section-title" id="faq-title">
                Questions, answered
              </h2>
              <p className="section-caption">Everything customers ask before their first order.</p>
            </div>
            <div className="faq-list reveal">
              {FAQS.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>
                    {faq.question}
                    <span className="faq-item__icon" aria-hidden="true">
                      <Plus />
                    </span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="site-container footer__inner">
          <div className="footer__brand">
            <a className="brand-lockup" href="#top">
              <img src="/logo.png" alt="" />
              <span className="brand-lockup__name">Andrews Phone Accessories</span>
            </a>
            <p>Your neighbourhood phone accessories shop in Eldoret.</p>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            <h3>Explore</h3>
            <a href="#products">Products</a>
            <a href="#why">Why us</a>
            <a href="#visit">Visit us</a>
            <a href="#faq">FAQs</a>
          </nav>
          <div className="footer__contact">
            <h3>Contact</h3>
            <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> {WHATSAPP_DISPLAY}
            </a>
            <a href={`tel:${STORE_PHONE_INTL}`}>Call: {WHATSAPP_DISPLAY}</a>
            <span>{STORE_ADDRESS}</span>
            <span>Mon – Sat 8:00 AM – 8:00 PM · Sun 10:00 AM – 6:00 PM</span>
          </div>
          <p className="footer__credit">Website by Najeeb Digital Hub</p>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappLink(GREETING)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Andrews Phone Accessories on WhatsApp"
        title="Chat on WhatsApp"
      >
        <span className="whatsapp-float__label" aria-hidden="true">
          Chat with us
        </span>
        <WhatsAppIcon />
      </a>

      {cartOpen && (
        <div
          className="cart-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCartOpen(false);
          }}
        >
          <aside
            className="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <header className="cart-panel__head">
              <div>
                <span className="eyebrow">Your selection</span>
                <h2 className="section-title section-title--gold" id="cart-title">
                  Your Order
                </h2>
              </div>
              <div className="cart-panel__head-actions">
                {cartItems.length > 0 && (
                  <button type="button" className="cart-clear" onClick={() => setQuantities({})}>
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close order"
                >
                  <X aria-hidden="true" />
                </button>
              </div>
            </header>

            {cartItems.length > 0 ? (
              <div className="cart-panel__body">
                <ul className="cart-list">
                  {cartItems.map((product) => (
                    <CartRow
                      key={product.id}
                      product={product}
                      quantity={quantities[product.id] ?? 0}
                      onChange={(change) => changeQuantity(product.id, change)}
                    />
                  ))}
                </ul>
                <div className="cart-total">
                  <span>Total</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
                <label className="cart-field">
                  <span>Customer name</span>
                  <input
                    type="text"
                    value={customer.name}
                    onChange={(event) =>
                      setCustomer((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="e.g. Andrew Kiptoo"
                    autoComplete="name"
                  />
                </label>
                <label className="cart-field">
                  <span>Delivery area in Eldoret</span>
                  <input
                    type="text"
                    list="eldoret-areas"
                    value={customer.area}
                    onChange={(event) =>
                      setCustomer((current) => ({
                        ...current,
                        area: event.target.value,
                      }))
                    }
                    placeholder="e.g. Pipe Line, Soy, Ushurwa"
                  />
                  <datalist id="eldoret-areas">
                    {DELIVERY_AREAS.map((area) => (
                      <option key={area} value={area} />
                    ))}
                  </datalist>
                </label>
                <Button asChild className="btn btn-whatsapp cart-send">
                  <a href={whatsappLink(orderMessage)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon /> Send Order on WhatsApp
                  </a>
                </Button>
                <p className="cart-note">
                  WhatsApp opens with your order pre-filled — just press send.
                </p>
              </div>
            ) : (
              <div className="cart-panel__body cart-empty">
                <p>Your order is empty.</p>
                <p className="cart-empty__hint">
                  Add covers, chargers, audio gear and more — then send it all in one WhatsApp
                  message.
                </p>
                <Button asChild className="btn btn-royal">
                  <a href="#products" onClick={() => setCartOpen(false)}>
                    Browse products
                  </a>
                </Button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}

function ProductCard({
  product,
  quantity,
  onAdd,
  onRemove,
}: {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}) {
  const categoryLabel =
    productCategories.find((category) => category.id === product.category)?.label ?? "";

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-card__tag">{categoryLabel}</span>
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__blurb">{product.blurb}</p>
        <p className="product-card__price">{formatPrice(product.price)}</p>
        {quantity > 0 ? (
          <div className="qty-control" aria-label={`${product.name} quantity`}>
            <button type="button" aria-label={`Remove one ${product.name}`} onClick={onRemove}>
              <Minus aria-hidden="true" />
            </button>
            <span className="qty-control__value" aria-live="polite">
              {quantity}
            </span>
            <button type="button" aria-label={`Add one ${product.name}`} onClick={onAdd}>
              <Plus aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn-royal product-card__add" onClick={onAdd}>
            <Plus aria-hidden="true" /> Add to Order
          </button>
        )}
      </div>
    </article>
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
    <li className="cart-item">
      <img className="cart-item__thumb" src={product.thumb} alt="" />
      <div className="cart-item__info">
        <p className="cart-item__name">{product.name}</p>
        <p className="cart-item__unit">{formatPrice(product.price)} each</p>
        <div className="qty-control qty-control--sm">
          <button
            type="button"
            aria-label={`Remove one ${product.name}`}
            onClick={() => onChange(-1)}
          >
            <Minus aria-hidden="true" />
          </button>
          <span className="qty-control__value" aria-live="polite">
            {quantity}
          </span>
          <button type="button" aria-label={`Add one ${product.name}`} onClick={() => onChange(1)}>
            <Plus aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="cart-item__total">{formatPrice(product.price * quantity)}</p>
    </li>
  );
}
