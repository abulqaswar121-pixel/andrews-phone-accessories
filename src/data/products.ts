export const products = [
  { id: "phone-covers", name: "Phone Covers", price: 500, art: "case" },
  { id: "screen-protectors", name: "Screen Protectors", price: 300, art: "glass" },
  { id: "fast-chargers", name: "Fast Chargers", price: 800, art: "charger" },
  { id: "usb-cables", name: "USB Cables", price: 400, art: "cable" },
  { id: "earphones", name: "Earphones / AirPods", price: 1500, art: "earbuds" },
  { id: "power-banks", name: "Power Banks", price: 2500, art: "powerbank" },
  { id: "phone-holders", name: "Phone Holders", price: 600, art: "holder" },
  { id: "bluetooth-speakers", name: "Bluetooth Speakers", price: 2000, art: "speaker" },
] as const;

export type Product = (typeof products)[number];
export type ProductId = Product["id"];
export type OrderQuantities = Partial<Record<ProductId, number>>;

export function getOrderTotal(quantities: OrderQuantities) {
  return products.reduce((total, product) => total + product.price * (quantities[product.id] ?? 0), 0);
}

export function buildOrderMessage(quantities: OrderQuantities) {
  const itemLines = products.flatMap((product) => {
    const quantity = quantities[product.id] ?? 0;
    return quantity > 0
      ? [`• ${product.name} × ${quantity} — Ksh ${(quantity * product.price).toLocaleString("en-KE")}`]
      : [];
  });
  const total = getOrderTotal(quantities).toLocaleString("en-KE");

  return [
    "Hello Andrews Phone Accessories, I'd like to place an order:",
    "",
    ...itemLines,
    "",
    `Total: KES ${total}`,
    "",
    "Customer name:",
    "Delivery area:",
  ].join("\n");
}