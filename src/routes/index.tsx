import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Bike,
  CheckCircle2,
  Clock3,
  Eye,
  HandCoins,
  HelpCircle,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Navigation,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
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
  "Kimumu",
  "Elgon View",
  "Langas",
  "Huruma",
  "Soy",
  "Other area",
];

const MARQUEE_ITEMS = [
  "Original Quality",
  "Best Prices in Eldoret",
  "Same-Day Delivery",
  "Eldoret Town, Shop No. 48",
  "Order on WhatsApp: 0733425404",
  "Mon – Sat: 8:00 AM – 8:00 PM",
  "Sun: 10:00 AM – 6:00 PM",
];

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Original Quality",
    text: "Durable covers, certified fast chargers, and tested audio accessories built to last.",
  },
  {
    icon: HandCoins,
    title: "Best Prices in Eldoret",
    text: "Honest, transparent Ksh prices on every accessory with zero hidden charges.",
  },
  {
    icon: Bike,
    title: "Same-Day Delivery",
    text: "Fast delivery across Eldoret Town and nearby estates straight from Shop No. 48.",
  },
  {
    icon: MessageCircle,
    title: "Easy WhatsApp Ordering",
    text: "Build your order in seconds and send it directly to 0733425404 for quick confirmation.",
  },
];

const FAQS = [
  {
    question: "How do I place an order?",
    answer:
      "Tap “+ Add to Order” on the accessories you want, enter your name and delivery area in Eldoret, then tap “Send Order on WhatsApp”. We receive your neat order list immediately.",
  },
  {
    question: "How fast is delivery in Eldoret?",
    answer:
      "We offer same-day delivery across Eldoret Town and surrounding areas from Shop No. 48. Share your area in the cart drawer and we dispatch right away.",
  },
  {
    question: "Where is Andrews Phone Accessories located?",
    answer:
      "Visit us at Eldoret Town, Shop No. 48. We are open Monday – Saturday: 8:00 AM – 8:00 PM and Sunday: 10:00 AM – 6:00 PM.",
  },
  {
    question: "Can I confirm stock for my exact phone model?",
    answer:
      "Yes! Message us on WhatsApp at 0733425404 with your phone model and we will confirm available covers, screen protectors, or chargers before delivery.",
  },
  {
    question: "Can I pick up my order in person at Shop No. 48?",
    answer:
      "Of course. Send your order on WhatsApp and let us know you are passing by Shop No. 48 — we will set your items aside for fast pickup.",
  },
];

const MENU_LINKS = [
  { href: "#products", label: "All Products", icon: ShoppingBag },
  { href: "#why-us", label: "Why Choose Us", icon: Sparkles },
  { href: "#visit", label: "Shop Location", icon: MapPin },
  { href: "#faq", label: "Delivery & FAQs", icon: HelpCircle },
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
  image: "/images/og-preview.jpg",
  telephone: STORE_PHONE_INTL,
  priceRange: "Ksh 300 - Ksh 2,500",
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
    meta: [{ title: "Andrews Phone Accessories | Eldoret Town, Shop No. 48" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
      {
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
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [replayKey]);
}

/* -------------------------------- Open status -------------------------------- */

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
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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
    if (!cartOpen && !menuOpen && !selectedProduct) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false);
        setMenuOpen(false);
        setSelectedProduct(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [cartOpen, menuOpen, selectedProduct]);

  function changeQuantity(id: ProductId, change: number) {
    setQuantities((current) => {
      const next = { ...current };
      const quantity = (current[id] ?? 0) + change;
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }

  function handleAddToOrder(id: ProductId) {
    changeQuantity(id, 1);
    setCartOpen(true);
  }

  return (
    <>
      <div className="scroll-progress" ref={barRef} aria-hidden="true" />

      <header className="site-header" ref={headerRef}>
        <div className="site-container header-inner">
          <div className="header-left">
            <button
              type="button"
              className="hamburger-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu aria-hidden="true" />
            </button>
            <a className="brand-lockup" href="#top" aria-label="Andrews Phone Accessories home">
              <img src="/logo.png" alt="Andrews Phone Accessories logo" />
              <span className="brand-lockup__name">Andrews Phone Accessories</span>
            </a>
          </div>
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
                <span className="header-order__label">WhatsApp</span>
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
                  <ShieldCheck aria-hidden="true" /> Original Quality
                </li>
                <li>
                  <Tag aria-hidden="true" /> Best Prices in Eldoret
                </li>
                <li>
                  <Bike aria-hidden="true" /> Same-Day Delivery
                </li>
              </ul>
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
              <span className="eyebrow">Our Catalog</span>
              <h2 className="section-title section-title--gold" id="products-title">
                Shop by category
              </h2>
              <p className="section-caption">
                Tap “+ Add to Order” on any item, then send your list straight to WhatsApp.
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
                  onSelect={() => setSelectedProduct(product)}
                  onAddFirst={() => handleAddToOrder(product.id)}
                  onAdd={() => changeQuantity(product.id, 1)}
                  onRemove={() => changeQuantity(product.id, -1)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section-band section-pad" id="why-us" aria-labelledby="why-title">
          <div className="site-container">
            <div className="section-head reveal">
              <span className="eyebrow">Why Andrews</span>
              <h2 className="section-title" id="why-title">
                Why choose us
              </h2>
              <p className="section-caption">
                Original phone accessories, honest Eldoret prices, and fast town delivery.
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
              <span className="eyebrow">Visit Us</span>
              <h2 className="section-title section-title--gold" id="visit-title">
                Shop No. 48, Eldoret Town
              </h2>
              <p className="section-caption">
                Walk in for quick fitting and testing, or order via WhatsApp on 0733425404.
              </p>
            </div>

            <div className="visit-layout reveal">
              <div className="visit-card">
                <div className="visit-row">
                  <span className="visit-row__icon">
                    <MapPin aria-hidden="true" />
                  </span>
                  <div>
                    <h3>Shop Location</h3>
                    <p>{STORE_ADDRESS}</p>
                  </div>
                </div>
                <div className="visit-row">
                  <span className="visit-row__icon">
                    <Clock3 aria-hidden="true" />
                  </span>
                  <div>
                    <h3>Opening Hours</h3>
                    <p>
                      Monday – Saturday: 8:00 AM – 8:00 PM
                      <br />
                      Sunday: 10:00 AM – 6:00 PM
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
                      {openStatus?.label ?? "Open Today · Eldoret Town"}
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
              <span className="eyebrow">Delivery &amp; Ordering</span>
              <h2 className="section-title" id="faq-title">
                Quick FAQ
              </h2>
              <p className="section-caption">
                Common questions about ordering on WhatsApp and delivery in Eldoret.
              </p>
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
            <a className="brand-lockup brand-lockup--footer" href="#top">
              <img src="/logo.png" alt="Andrews Phone Accessories logo" />
              <span className="brand-lockup__name">Andrews Phone Accessories</span>
            </a>
            <p>Quality covers, fast chargers, power banks, and sound accessories in Eldoret.</p>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            <h3>Sections</h3>
            <a href="#products">Products</a>
            <a href="#why-us">Why Choose Us</a>
            <a href="#visit">Shop Location</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="footer__contact">
            <h3>Contact &amp; Hours</h3>
            <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> WhatsApp: {WHATSAPP_DISPLAY}
            </a>
            <a href={`tel:${STORE_PHONE_INTL}`}>Call: {WHATSAPP_DISPLAY}</a>
            <span>{STORE_ADDRESS}</span>
            <span>Monday – Saturday: 8:00 AM – 8:00 PM</span>
            <span>Sunday: 10:00 AM – 6:00 PM</span>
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
          Chat on WhatsApp
        </span>
        <WhatsAppIcon />
      </a>

      {/* Slide-out Navigation Menu */}
      {menuOpen && (
        <div
          className="nav-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setMenuOpen(false);
          }}
        >
          <aside
            id="mobile-nav-drawer"
            className="nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Store navigation"
          >
            <header className="nav-drawer__head">
              <a
                className="brand-lockup brand-lockup--footer"
                href="#top"
                onClick={() => setMenuOpen(false)}
              >
                <img src="/logo.png" alt="Andrews Phone Accessories logo" />
                <span className="brand-lockup__name">Andrews Phone Accessories</span>
              </a>
              <button
                type="button"
                className="icon-button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X aria-hidden="true" />
              </button>
            </header>

            <div className="nav-drawer__body">
              <p className="nav-drawer__label">Navigate</p>
              <nav className="nav-drawer__links" aria-label="Section links">
                {MENU_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="nav-drawer__link"
                    onClick={() => setMenuOpen(false)}
                  >
                    <item.icon aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>

              <div className="nav-drawer__cta">
                <Button asChild className="btn btn-whatsapp nav-drawer__btn">
                  <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon /> Order on WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            <footer className="nav-drawer__foot">
              <Store aria-hidden="true" />
              <div>
                <strong>{STORE_ADDRESS}</strong>
                <span>Mon–Sat 8 AM – 8 PM · Sun 10 AM – 6 PM</span>
              </div>
            </footer>
          </aside>
        </div>
      )}

      {/* Product Details Pop-Up Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          quantity={quantities[selectedProduct.id] ?? 0}
          onClose={() => setSelectedProduct(null)}
          onAddFirst={() => {
            setSelectedProduct(null);
            handleAddToOrder(selectedProduct.id);
          }}
          onAdd={() => changeQuantity(selectedProduct.id, 1)}
          onRemove={() => changeQuantity(selectedProduct.id, -1)}
          onOpenCart={() => {
            setSelectedProduct(null);
            setCartOpen(true);
          }}
        />
      )}

      {/* Slide-out WhatsApp Order Cart */}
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
                  <span>Customer Name</span>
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
                  <span>Delivery Area in Eldoret</span>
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
                    placeholder="e.g. Town Centre, Pipe Line, Kimumu"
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
                  Opens WhatsApp chat with {WHATSAPP_DISPLAY} with your order ready to send.
                </p>
              </div>
            ) : (
              <div className="cart-panel__body cart-empty">
                <p>Your order is empty.</p>
                <p className="cart-empty__hint">
                  Tap “+ Add to Order” on covers, chargers, power banks or audio gear to get
                  started.
                </p>
                <Button asChild className="btn btn-royal">
                  <a href="#products" onClick={() => setCartOpen(false)}>
                    Browse Products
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
  onSelect,
  onAddFirst,
  onAdd,
  onRemove,
}: {
  product: Product;
  quantity: number;
  onSelect: () => void;
  onAddFirst: () => void;
  onAdd: () => void;
  onRemove: () => void;
}) {
  const categoryLabel =
    productCategories.find((category) => category.id === product.category)?.label ?? "";

  return (
    <article className="product-card">
      <button
        type="button"
        className="product-card__trigger"
        onClick={onSelect}
        aria-label={`View details for ${product.name}`}
      >
        <div className="product-card__media">
          <img src={product.image} alt={product.name} loading="lazy" />
          <span className="product-card__tag">{categoryLabel}</span>
          <span className="product-card__peek" aria-hidden="true">
            <Eye /> Details
          </span>
        </div>
        <div className="product-card__info">
          <span className="product-card__spec">{product.specTag}</span>
          <h3 className="product-card__name">{product.name}</h3>
          <p className="product-card__blurb">{product.blurb}</p>
          <p className="product-card__price">{formatPrice(product.price)}</p>
        </div>
      </button>

      <div className="product-card__footer">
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
          <button type="button" className="btn btn-royal product-card__add" onClick={onAddFirst}>
            <Plus aria-hidden="true" /> Add to Order
          </button>
        )}
      </div>
    </article>
  );
}

function ProductDetailModal({
  product,
  quantity,
  onClose,
  onAddFirst,
  onAdd,
  onRemove,
  onOpenCart,
}: {
  product: Product;
  quantity: number;
  onClose: () => void;
  onAddFirst: () => void;
  onAdd: () => void;
  onRemove: () => void;
  onOpenCart: () => void;
}) {
  const categoryLabel =
    productCategories.find((category) => category.id === product.category)?.label ?? "";
  const directOrderMessage = `Hello Andrews Phone Accessories! I'd like to order ${product.name} (${formatPrice(
    product.price,
  )}). Is it available?`;

  return (
    <div
      className="product-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <button
          type="button"
          className="icon-button product-modal__close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X aria-hidden="true" />
        </button>

        <div className="product-modal__media">
          <img src={product.image} alt={product.name} />
          <span className="product-card__tag">{categoryLabel}</span>
        </div>

        <div className="product-modal__body">
          <div className="product-modal__meta">
            <span className="product-card__spec">{product.specTag}</span>
            <span className="product-modal__price">{formatPrice(product.price)}</span>
          </div>

          <h2 className="product-modal__title" id="product-modal-title">
            {product.name}
          </h2>
          <p className="product-modal__desc">{product.description}</p>

          <ul className="product-modal__highlights">
            {product.highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="product-modal__store-note">
            Available at <strong>{STORE_ADDRESS}</strong> · Same-day Eldoret delivery
          </p>

          <div className="product-modal__actions">
            {quantity > 0 ? (
              <div className="product-modal__qty-row">
                <div className="qty-control" aria-label={`${product.name} quantity`}>
                  <button
                    type="button"
                    aria-label={`Remove one ${product.name}`}
                    onClick={onRemove}
                  >
                    <Minus aria-hidden="true" />
                  </button>
                  <span className="qty-control__value" aria-live="polite">
                    {quantity}
                  </span>
                  <button type="button" aria-label={`Add one ${product.name}`} onClick={onAdd}>
                    <Plus aria-hidden="true" />
                  </button>
                </div>
                <button type="button" className="btn btn-royal" onClick={onOpenCart}>
                  <ShoppingBag aria-hidden="true" /> View Order ({quantity})
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-royal product-modal__btn"
                onClick={onAddFirst}
              >
                <Plus aria-hidden="true" /> Add to Order — {formatPrice(product.price)}
              </button>
            )}

            <a
              className="btn btn-whatsapp product-modal__btn"
              href={whatsappLink(directOrderMessage)}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon /> Order Directly on WhatsApp
            </a>
          </div>
        </div>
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
