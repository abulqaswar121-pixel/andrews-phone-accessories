import { describe, expect, it } from "vitest";

import { buildOrderMessage, getOrderTotal, products } from "@/data/products";

describe("store products", () => {
  it.each([
    ["Phone Covers", 500],
    ["Screen Protectors", 300],
    ["Fast Chargers", 800],
    ["USB Cables", 400],
    ["Earphones / AirPods", 1500],
    ["Power Banks", 2500],
    ["Phone Holders", 600],
    ["Bluetooth Speakers", 2000],
  ])("lists %s at Ksh %i", (name, price) => {
    expect(products.find((product) => product.name === name)?.price).toBe(price);
  });

  it("calculates the cart total and includes quantities and customer details in the WhatsApp order", () => {
    const quantities = { "phone-covers": 2, "screen-protectors": 1, earphones: 1 };

    expect(getOrderTotal(quantities)).toBe(2800);
    expect(buildOrderMessage(quantities)).toContain("Phone Covers × 2 — Ksh 1,000");
    expect(buildOrderMessage(quantities)).toContain("Total: KES 2,800");
    expect(buildOrderMessage(quantities)).toContain("Customer name:\nDelivery area:");
  });
});