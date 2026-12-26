import { describe, expect, it } from "vitest";

import {
  createCheckoutRequestFingerprint,
  type CheckoutFingerprintInput,
} from "@/lib/checkout-fingerprint";

const base: CheckoutFingerprintInput = {
  userId: "buyer-1",
  items: [
    { product_id: "product-b", quantity: 2 },
    { product_id: "product-a", quantity: 1 },
  ],
  recipient: "ক্রেতা",
  phone: "01700000000",
  area: "Chattogram",
  address: "পাঁচলাইশ, চট্টগ্রাম",
  note: "কল করে আসবেন",
  saveAddress: true,
};

describe("createCheckoutRequestFingerprint", () => {
  it("keeps the same fingerprint when the same cart is reordered", () => {
    const reversed = [...base.items].reverse();

    expect(createCheckoutRequestFingerprint({ ...base, items: reversed })).toBe(
      createCheckoutRequestFingerprint(base),
    );
  });

  it("does not mutate the caller's cart array", () => {
    const items = [...base.items];

    createCheckoutRequestFingerprint({ ...base, items });

    expect(items).toEqual(base.items);
  });

  it("changes when a product or its quantity changes", () => {
    expect(
      createCheckoutRequestFingerprint({
        ...base,
        items: [...base.items, { product_id: "product-c", quantity: 1 }],
      }),
    ).not.toBe(createCheckoutRequestFingerprint(base));

    expect(
      createCheckoutRequestFingerprint({
        ...base,
        items: base.items.map((item) =>
          item.product_id === "product-a" ? { ...item, quantity: 2 } : item,
        ),
      }),
    ).not.toBe(createCheckoutRequestFingerprint(base));
  });

  it.each([
    ["userId", { userId: "buyer-2" }],
    ["recipient", { recipient: "অন্য ক্রেতা" }],
    ["phone", { phone: "01800000000" }],
    ["area", { area: "Panchlaish" }],
    ["address", { address: "অন্য ঠিকানা, চট্টগ্রাম" }],
    ["note", { note: "অন্য নির্দেশনা" }],
    ["saveAddress", { saveAddress: false }],
  ] as Array<[string, Partial<CheckoutFingerprintInput>]>)(
    "changes when checkout field %s changes",
    (_field, changes) => {
      expect(createCheckoutRequestFingerprint({ ...base, ...changes })).not.toBe(
        createCheckoutRequestFingerprint(base),
      );
    },
  );
});
