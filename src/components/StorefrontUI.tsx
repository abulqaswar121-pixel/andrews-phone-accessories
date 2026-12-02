import { useEffect, useState } from "react";
import { HandCoins, MessageCircle, Minus, Package, Plus, Store } from "lucide-react";
import { productCategories, type Product } from "@/data/products";

export const WHATSAPP_NUMBER = "254733425404";
export const WHATSAPP_DISPLAY = "0733425404";
export const STORE_ADDRESS = "Eldoret Town, Shop No. 48";
export const STORE_PHONE_INTL = "+254733425404";
export const GREETING =
  "Hello Andrews Phone Accessories! I saw your website and I'd like to order.";
export const ASK_MESSAGE =
  "Hello Andrews Phone Accessories! Could you help me find Shop No. 48 in Eldoret Town?";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Andrews Phone Accessories, Shop No. 48, Eldoret Town",
)}`;

export const DELIVERY_AREAS = [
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

export const MARQUEE_ITEMS = [
  "Genuine Quality",
  "Affordable Prices",
  "Quick Town Delivery",
  "Shop No. 48, Eldoret Town",
  "Order on WhatsApp",
  "Mon – Sat 8:00 AM – 8:00 PM",
  "Sun 10:00 AM – 6:00 PM",
];

export const BENEFITS = [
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

export const FAQS = [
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

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(amount: number) {
  return `Ksh ${amount.toLocaleString("en-KE")}`;
}

export function useScrollReveal(replayKey?: unknown) {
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

export interface OpenStatus {
  isOpen: boolean;
  label: string;
}

export function computeOpenStatus(date = new Date()): OpenStatus {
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

export function useOpenStatus() {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(computeOpenStatus());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export function ProductCard({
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
