import { afterEach, describe, expect, it, vi } from "vitest";

import { fetchCachedCatalog } from "@/lib/catalog-cache";

afterEach(() => {
  vi.useRealTimers();
});

describe("fetchCachedCatalog", () => {
  it("deduplicates simultaneous requests for the same key", async () => {
    let resolveLoad!: (value: { id: string }) => void;
    const load = vi.fn(
      () =>
        new Promise<{ id: string }>((resolve) => {
          resolveLoad = resolve;
        }),
    );

    const first = fetchCachedCatalog("catalog-cache:dedupe", load);
    const second = fetchCachedCatalog("catalog-cache:dedupe", load);

    expect(load).toHaveBeenCalledTimes(1);

    const result = { id: "product-1" };
    resolveLoad(result);

    await expect(Promise.all([first, second])).resolves.toEqual([result, result]);
  });

  it("reuses a cached value until its TTL expires", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-01T00:00:00.000Z"));

    const load = vi.fn(async () => ["category-1"]);
    const first = await fetchCachedCatalog("catalog-cache:ttl", load, 60_000);

    vi.setSystemTime(new Date("2026-12-01T00:00:59.999Z"));
    const cached = await fetchCachedCatalog("catalog-cache:ttl", load, 60_000);

    expect(cached).toBe(first);
    expect(load).toHaveBeenCalledTimes(1);

    vi.setSystemTime(new Date("2026-12-01T00:01:00.001Z"));
    await expect(fetchCachedCatalog("catalog-cache:ttl", load, 60_000)).resolves.toEqual([
      "category-1",
    ]);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("does not cache a rejected request and allows a later retry", async () => {
    let attempts = 0;
    const load = async () => {
      attempts += 1;
      if (attempts === 1) throw new Error("temporary network failure");
      return "recovered";
    };

    await expect(fetchCachedCatalog("catalog-cache:retry", load)).rejects.toThrow(
      "temporary network failure",
    );
    await expect(fetchCachedCatalog("catalog-cache:retry", load)).resolves.toBe("recovered");
    expect(attempts).toBe(2);
  });

  it("keeps values isolated by cache key", async () => {
    const first = await fetchCachedCatalog("catalog-cache:key-a", async () => "market");
    const second = await fetchCachedCatalog("catalog-cache:key-b", async () => "category");

    expect(first).toBe("market");
    expect(second).toBe("category");
  });
});
