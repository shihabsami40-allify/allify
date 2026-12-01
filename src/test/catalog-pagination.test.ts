import { describe, expect, it } from "vitest";

import {
  getPublicCatalogRange,
  PUBLIC_CATALOG_PAGE_SIZE,
  splitPublicCatalogPage,
} from "@/lib/catalog-pagination";

describe("public catalog pagination", () => {
  it("renders no more than one page and detects the look-ahead row", () => {
    const rows = Array.from({ length: PUBLIC_CATALOG_PAGE_SIZE + 1 }, (_, index) => index);
    const page = splitPublicCatalogPage(rows);

    expect(page.items).toEqual(rows.slice(0, PUBLIC_CATALOG_PAGE_SIZE));
    expect(page.items).toHaveLength(PUBLIC_CATALOG_PAGE_SIZE);
    expect(page.hasMore).toBe(true);
  });

  it("does not offer another page when the query returns at most one page", () => {
    const rows = Array.from({ length: PUBLIC_CATALOG_PAGE_SIZE }, (_, index) => index);

    expect(splitPublicCatalogPage(rows)).toEqual({ items: rows, hasMore: false });
    expect(splitPublicCatalogPage([])).toEqual({ items: [], hasMore: false });
  });

  it("uses inclusive ranges that load every product once across pages", () => {
    const products = Array.from({ length: 49 }, (_, index) => "product-" + index);
    const ranges = [0, 24, 48].map(getPublicCatalogRange);
    const pages = ranges.map(({ from, to }) =>
      splitPublicCatalogPage(products.slice(from, to + 1)),
    );

    expect(ranges).toEqual([
      { from: 0, to: 24 },
      { from: 24, to: 48 },
      { from: 48, to: 72 },
    ]);
    expect(pages.map((page) => page.hasMore)).toEqual([true, true, false]);
    expect(pages.flatMap((page) => page.items)).toEqual(products);
  });

  it("normalizes an invalid offset to a non-negative integer", () => {
    expect(getPublicCatalogRange(-3.8)).toEqual({ from: 0, to: 24 });
    expect(getPublicCatalogRange(24.9)).toEqual({ from: 24, to: 48 });
  });
});
