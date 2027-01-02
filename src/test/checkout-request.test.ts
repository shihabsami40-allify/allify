import { describe, expect, it, vi } from "vitest";

import { clearCheckoutRequestId, getCheckoutRequestId } from "@/lib/checkout-request";

function createStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
  };
}

describe("checkout request id persistence", () => {
  it("reuses the same id for an identical checkout after a reload", async () => {
    const storage = createStorage();
    const first = await getCheckoutRequestId(
      storage,
      "same-checkout",
      () => "request-1",
      async (value) => value,
    );
    const afterReload = await getCheckoutRequestId(
      storage,
      "same-checkout",
      () => "request-2",
      async (value) => value,
    );
    expect(first).toBe("request-1");
    expect(afterReload).toBe(first);
  });

  it("creates a new id when the checkout fingerprint changes", async () => {
    const storage = createStorage();
    await getCheckoutRequestId(storage, "checkout-a", () => "request-a", async (value) => value);
    const changed = await getCheckoutRequestId(storage, "checkout-b", () => "request-b", async (value) => value);
    expect(changed).toBe("request-b");
  });

  it("does not clear a newer checkout request when an older request completes", async () => {
    const storage = createStorage();
    await getCheckoutRequestId(storage, "checkout-a", () => "request-a", async (value) => value);
    await getCheckoutRequestId(storage, "checkout-b", () => "request-b", async (value) => value);
    clearCheckoutRequestId(storage, "request-a");
    const current = await getCheckoutRequestId(storage, "checkout-b", () => "unexpected", async (value) => value);
    expect(current).toBe("request-b");
  });

  it("clears the matching request after successful order creation", async () => {
    const storage = createStorage();
    await getCheckoutRequestId(storage, "checkout-a", () => "request-a", async (value) => value);
    clearCheckoutRequestId(storage, "request-a");
    const next = await getCheckoutRequestId(storage, "checkout-a", () => "request-b", async (value) => value);
    expect(next).toBe("request-b");
  });

  it("falls back to an in-memory id when session storage cannot be read or written", async () => {
    const storage = {
      getItem: () => { throw new Error("storage unavailable"); },
      setItem: () => { throw new Error("storage unavailable"); },
      removeItem: () => { throw new Error("storage unavailable"); },
    };
    await expect(getCheckoutRequestId(storage, "checkout-a", () => "fallback-id", async (value) => value))
      .resolves.toBe("fallback-id");
  });

  it("replaces malformed stored data instead of trusting it", async () => {
    const storage = createStorage();
    storage.setItem("allify-checkout-request-v1", "{");
    const id = await getCheckoutRequestId(storage, "checkout-a", () => "fresh-id", async (value) => value);
    expect(id).toBe("fresh-id");
  });

  it("keeps checkout persistence disabled when Web Crypto hashing is unavailable", async () => {
    const storage = createStorage();
    const id = await getCheckoutRequestId(storage, "checkout-a", () => "memory-only-id", async () => null);
    expect(id).toBe("memory-only-id");
    expect(storage.getItem("allify-checkout-request-v1")).toBeNull();
  });

  it("generates an id when the browser has no Web Crypto API", async () => {
    vi.stubGlobal("crypto", undefined);
    try {
      const id = await getCheckoutRequestId(createStorage(), "checkout-a", undefined, async () => null);
      expect(id).toMatch(/^checkout-[a-z0-9]+-[a-z0-9]+$/);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
