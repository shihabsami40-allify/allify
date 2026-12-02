# ALLIFY Performance Audit — 2026-11-30

## Scope and safety
- Audited the current `main` branch and current Vercel Production deployment metadata.
- All proposed changes are isolated to this branch. Production code and database have not been changed.
- No schema, RLS, order, seller, checkout, or product data changes are included.

## Confirmed findings

### 1. Public catalog rendering waits for auth session lookup
File: `src/routes/$page.tsx`, `MarketplacePage` initial data-loading effect.

The effect starts `supabase.auth.getSession()`, category lookup, product lookup, and delivery-area lookup in one `Promise.all`. It only calls `setProducts` after every promise resolves. On public `market`, `search`, and `category` pages, product results therefore wait for the auth-session lookup even though the public product query does not depend on the session. This is an avoidable critical-path dependency.

Recommended safe fix: load and render public catalog data as soon as category/product/area requests resolve, then resolve the auth session separately for account-specific data.

### 2. Public catalog query has no result limit or pagination
File: `src/routes/$page.tsx`, `needsProducts` query.

The query selects active products with nested image and store relations, orders by sold_count, and has no `.limit()` or range pagination. As the catalog grows, response size, transfer time, client memory, and filtering/rendering work will grow with it.

Recommended fix: introduce server-backed pagination/infinite loading (for example 24–36 products per page) while preserving category/search semantics and ensuring users can reach every active product. Do not simply cap results without a load-more path.

### 3. Listing query fetches fields not needed by product cards
The shared catalog query selects `description`, `title_en`, image IDs and sort metadata, and multiple store fields. Some fields are needed for search or other views, but the listing path should be split from detail/store queries so listing pages only fetch the fields they actually render/search.

Recommended fix: use a lean catalog-card select; keep full detail data in product/store detail queries.

### 4. Category page repeats product fetch on selection
File: `src/routes/category.tsx`.

Selecting a subcategory triggers a new direct Supabase query and loads up to 100 products. This is functional but can repeat requests when users switch categories. Add query caching keyed by category and pagination rather than loading 100 rows on every selection.

### 5. Homepage query is already bounded and cached
File: `src/routes/index.tsx`.

Homepage popular products are limited to 12 and use React Query with a 60-second stale time and 5-minute garbage-collection time. This is a good existing pattern to reuse for public catalog pages. Product images use native lazy loading, which is appropriate below the fold; the first visible row should be prioritized separately if field measurements show image delay.

## Deployment / region note
The latest inspected Production deployment is READY and was built from `main`. Its deployment metadata reports region `iad1`. This alone does not prove that Vercel region is the cause of slow product loading: the public product queries use the Supabase client, and the browser-to-Supabase path must be measured independently. Do not change deployment region or database configuration based on this metadata alone.

## Priority order
1. Remove auth-session lookup from the public catalog rendering critical path.
2. Add real pagination/infinite loading to market/search/category; do not hide products.
3. Add a lean catalog-card query and cache category results.
4. Measure product-image transfer sizes and prioritize only above-the-fold images.
5. Capture Lighthouse/mobile and browser Network timings before/after; verify checkout, seller, admin, and category behavior.

## Verification still required
- Lighthouse mobile scores and LCP/INP/CLS for `/`, `/market`, `/category`, and product detail.
- Browser Network timings for Supabase REST and Storage image requests from Bangladesh.
- Real production image file sizes and formats.
- Database query plans/index usage for the catalog sort/filter paths.
- Regression tests for pagination, category filters, search, product detail, seller product management, and checkout.

## Current result
This commit records the audit only. Runtime behavior is unchanged until the isolated performance fix is reviewed and tested.
