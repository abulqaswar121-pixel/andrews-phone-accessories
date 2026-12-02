/**
 * Store catalog — the single source of truth for products, prices and photos.
 * Update names, prices, blurbs or swap the photo paths here and the whole
 * site (cards, cart, WhatsApp order message) updates with it.
 *
 * Photos live in `public/images/products/` (card size + small thumb size).
 */

export type ProductCategoryId = "covers-protection" | "chargers-cables" | "audio" | "power-holders";

export interface ProductCategory {
  id: ProductCategoryId | "all";
  label: string;
}

export const productCategories: ProductCategory[] = [
  { id: "all", label: "All" },
  { id: "covers-protection", label: "Covers & Protection" },
  { id: "chargers-cables", label: "Chargers & Cables" },
  { id: "audio", label: "Audio" },
  { id: "power-holders", label: "Power Banks & Holders" },
];

export interface Product {
  id: string;
  name: string;
  /** Price in Kenyan Shillings. */
  price: number;
  category: ProductCategoryId;
  /** Card photo, served from `public/`. */
  image: string;
  /** Small photo used inside the order cart. */
  thumb: string;
  blurb: string;
}

export const products: Product[] = [
  {
    id: "phone-covers",
    name: "Phone Covers",
    price: 500,
    category: "covers-protection",
    image: "/images/products/covers.jpg",
    thumb: "/images/products/covers-thumb.jpg",
    blurb: "Slim, shockproof fits for every model",
  },
  {
    id: "screen-protectors",
    name: "Screen Protectors",
    price: 300,
    category: "covers-protection",
    image: "/images/products/screen-protectors.jpg",
    thumb: "/images/products/screen-protectors-thumb.jpg",
    blurb: "Tempered glass, bubble-free finish",
  },
  {
    id: "fast-chargers",
    name: "Fast Chargers",
    price: 800,
    category: "chargers-cables",
    image: "/images/products/fast-chargers.jpg",
    thumb: "/images/products/fast-chargers-thumb.jpg",
    blurb: "Dual-port turbo wall adapters",
  },
  {
    id: "usb-cables",
    name: "USB Cables",
    price: 400,
    category: "chargers-cables",
    image: "/images/products/usb-cables.jpg",
    thumb: "/images/products/usb-cables-thumb.jpg",
    blurb: "Durable fast-charge & sync cords",
  },
  {
    id: "earphones",
    name: "Earphones / AirPods",
    price: 1500,
    category: "audio",
    image: "/images/products/earphones.jpg",
    thumb: "/images/products/earphones-thumb.jpg",
    blurb: "Crisp sound with wireless freedom",
  },
  {
    id: "power-banks",
    name: "Power Banks",
    price: 2500,
    category: "power-holders",
    image: "/images/products/power-banks.jpg",
    thumb: "/images/products/power-banks-thumb.jpg",
    blurb: "Big backup power for all-day use",
  },
  {
    id: "phone-holders",
    name: "Phone Holders",
    price: 600,
    category: "power-holders",
    image: "/images/products/phone-holders.jpg",
    thumb: "/images/products/phone-holders-thumb.jpg",
    blurb: "Steady grips for desk and car",
  },
  {
    id: "bluetooth-speakers",
    name: "Bluetooth Speakers",
    price: 2000,
    category: "audio",
    image: "/images/products/bluetooth-speakers.jpg",
    thumb: "/images/products/bluetooth-speakers-thumb.jpg",
    blurb: "Deep bass, portable sound",
  },
];

export type ProductId = Product["id"];
export type OrderQuantities = Partial<Record<ProductId, number>>;

export function getOrderTotal(quantities: OrderQuantities): number {
  return products.reduce(
    (total, product) => total + product.price * (quantities[product.id] ?? 0),
    0,
  );
}

export interface OrderCustomer {
  name: string;
  area: string;
}

/** Builds the clean pre-filled WhatsApp message sent with the order. */
export function buildOrderMessage(quantities: OrderQuantities, customer: OrderCustomer): string {
  const itemLines = products.flatMap((product) => {
    const quantity = quantities[product.id] ?? 0;
    return quantity > 0
      ? [
          `• ${product.name} × ${quantity} — Ksh ${(quantity * product.price).toLocaleString(
            "en-KE",
          )}`,
        ]
      : [];
  });
  const total = getOrderTotal(quantities).toLocaleString("en-KE");
  const name = customer.name.trim() || "—";
  const area = customer.area.trim() || "—";

  return [
    "Hello Andrews Phone Accessories! I'd like to place an order:",
    "",
    ...itemLines,
    "",
    `Total: Ksh ${total}`,
    "",
    `Customer name: ${name}`,
    `Delivery area (Eldoret): ${area}`,
    "",
    "Thank you!",
  ].join("\n");
}
