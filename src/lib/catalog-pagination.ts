export const PUBLIC_CATALOG_PAGE_SIZE = 24;

/**
 * Supabase range() uses an inclusive end index. Fetch one extra row to
 * determine whether another page exists, but render only the page size.
 */
export function getPublicCatalogRange(offset: number) {
  const from = Math.max(0, Math.floor(offset));
  return { from, to: from + PUBLIC_CATALOG_PAGE_SIZE };
}

export function splitPublicCatalogPage<T>(rows: readonly T[]) {
  return {
    items: rows.slice(0, PUBLIC_CATALOG_PAGE_SIZE),
    hasMore: rows.length > PUBLIC_CATALOG_PAGE_SIZE,
  };
}
