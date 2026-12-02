/**
 * Store catalog — the single source of truth for products, prices and photos.
 * Update names, prices, spec tags, descriptions or swap the photo paths here
 * and the whole site (cards, quick-view pop-up, cart, WhatsApp order message) updates with it.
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
  /** Short key spec tag shown on each card. */
  specTag: string;
  blurb: string;
  /** Full description shown inside the product quick-view pop-up. */
  description: string;
  /** Key feature bullets shown in the product quick-view pop-up. */
  highlights: string[];
}

export const products: Product[] = [
  {
    id: "phone-covers",
    name: "Phone Covers",
    price: 500,
    category: "covers-protection",
    image: "/images/products/covers.jpg",
    thumb: "/images/products/covers-thumb.jpg",
    specTag: "Shockproof Slim Fit",
    blurb: "Raised camera bezel & drop protection",
    description:
      "Stylish, shock-absorbing phone cases crafted to guard corners, screen edges, and camera lenses from everyday drops without adding bulk. Stocked at Shop No. 48 for popular Samsung, iPhone, Tecno, Infinix, Xiaomi, and Oppo models.",
    highlights: [
      "Raised camera & screen bezel protection",
      "Non-slip grip with precise port cutouts",
      "Available for iPhone, Samsung, Tecno & Infinix",
    ],
  },
  {
    id: "screen-protectors",
    name: "Screen Protectors",
    price: 300,
    category: "covers-protection",
    image: "/images/products/screen-protectors.jpg",
    thumb: "/images/products/screen-protectors-thumb.jpg",
    specTag: "9H Tempered Glass",
    blurb: "Scratch-resistant, bubble-free clarity",
    description:
      "Ultra-clear 9H tempered glass that shields your display against keys, coins, and accidental knocks while keeping full touch responsiveness. Visit Shop No. 48 for free precision fitting, or order delivered to your door in Eldoret.",
    highlights: [
      "9H hardness against scratches & impact",
      "Oleophobic coating resists smudges",
      "Complimentary bubble-free fitting at Shop No. 48",
    ],
  },
  {
    id: "fast-chargers",
    name: "Fast Chargers",
    price: 800,
    category: "chargers-cables",
    image: "/images/products/fast-chargers.jpg",
    thumb: "/images/products/fast-chargers-thumb.jpg",
    specTag: "Dual Port Fast Charge",
    blurb: "Safe, rapid wall charging for daily use",
    description:
      "High-efficiency fast wall adapters built with surge, overheat, and short-circuit protection so your battery charges quickly and safely. Tested in-store at Andrews Phone Accessories before pickup or Eldoret same-day delivery.",
    highlights: [
      "Dual-port convenience for two devices at once",
      "Smart IC chip protects battery health",
      "UK 3-pin plug ready for Kenyan wall sockets",
    ],
  },
  {
    id: "usb-cables",
    name: "USB Cables",
    price: 400,
    category: "chargers-cables",
    image: "/images/products/usb-cables.jpg",
    thumb: "/images/products/usb-cables-thumb.jpg",
    specTag: "Fast Charge & Sync",
    blurb: "Reinforced Type-C, Lightning & Micro-USB",
    description:
      "Heavy-duty charging and data sync cables reinforced at the connector joints to prevent fraying. Whether you need USB-C, iPhone Lightning, or Micro-USB, message us your phone model and we'll send the exact fit.",
    highlights: [
      "Reinforced anti-bend strain-relief ends",
      "Supports rapid charging & stable data transfer",
      "Available in USB-C, Lightning & Micro-USB",
    ],
  },
  {
    id: "earphones",
    name: "Earphones / AirPods",
    price: 1500,
    category: "audio",
    image: "/images/products/earphones.jpg",
    thumb: "/images/products/earphones-thumb.jpg",
    specTag: "Crisp Sound",
    blurb: "Clear calls & wireless charging case",
    description:
      "Sleek wireless earbuds delivering balanced bass, crisp vocals, and clear hands-free calls in a pocket-sized charging case. Pairs effortlessly with both Android and iPhone devices for commuting, study, or workouts.",
    highlights: [
      "True wireless stereo with touch controls",
      "Portable charging case for extra hours of play",
      "Instant Bluetooth pairing with Android & iOS",
    ],
  },
  {
    id: "power-banks",
    name: "Power Banks",
    price: 2500,
    category: "power-holders",
    image: "/images/products/power-banks.jpg",
    thumb: "/images/products/power-banks-thumb.jpg",
    specTag: "High-Capacity Backup",
    blurb: "Reliable multi-charge power on the go",
    description:
      "Dependable high-capacity portable power banks featuring a digital charge display and dual outputs so your phone never dies during travel or power outages. Built for multiple full phone charges on a single pack.",
    highlights: [
      "LED battery percentage indicator",
      "Dual USB output for charging two phones",
      "Compact, travel-ready matte finish",
    ],
  },
  {
    id: "phone-holders",
    name: "Phone Holders",
    price: 600,
    category: "power-holders",
    image: "/images/products/phone-holders.jpg",
    thumb: "/images/products/phone-holders-thumb.jpg",
    specTag: "360° Steady Grip",
    blurb: "Stable mount for car dash or desk",
    description:
      "Adjustable 360-degree phone stands and car dashboard mounts engineered with padded silicone clamps to hold any smartphone steadily without scratching. Ideal for GPS navigation, video calls, and desk setups.",
    highlights: [
      "360° swivel ball-joint for portrait or landscape",
      "Anti-slip silicone pads protect your device",
      "Fits all standard & pro-max phone sizes",
    ],
  },
  {
    id: "bluetooth-speakers",
    name: "Bluetooth Speakers",
    price: 2000,
    category: "audio",
    image: "/images/products/bluetooth-speakers.jpg",
    thumb: "/images/products/bluetooth-speakers-thumb.jpg",
    specTag: "Deep Portable Bass",
    blurb: "Loud, rich wireless sound anywhere",
    description:
      "Punchy portable wireless speakers designed for rich room-filling audio, deep bass, and long battery endurance. Great for home listening, outdoor hangouts around Eldoret, or road trips.",
    highlights: [
      "Loud, clear sound with deep bass punch",
      "Wireless Bluetooth + USB / AUX playback",
      "Tested on-site at Shop No. 48 before delivery",
    ],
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
