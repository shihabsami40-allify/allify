export type CheckoutFingerprintItem = {
  product_id: string;
  quantity: number;
};

export type CheckoutFingerprintInput = {
  userId: string;
  items: readonly CheckoutFingerprintItem[];
  recipient: string;
  phone: string;
  area: string;
  address: string;
  note: string;
  saveAddress: boolean;
};

/**
 * Build a stable checkout retry fingerprint independent of cart display order.
 * The RPC payload may keep its UI order; only the identity used to reuse the
 * idempotency request ID is canonicalized here.
 */
export function createCheckoutRequestFingerprint(input: CheckoutFingerprintInput): string {
  const items = input.items
    .map(({ product_id, quantity }) => ({ product_id, quantity }))
    .sort((a, b) => {
      if (a.product_id < b.product_id) return -1;
      if (a.product_id > b.product_id) return 1;
      return a.quantity - b.quantity;
    });

  return JSON.stringify({
    user: input.userId,
    items,
    recipient: input.recipient,
    phone: input.phone,
    area: input.area,
    address: input.address,
    note: input.note,
    save: input.saveAddress,
  });
}
