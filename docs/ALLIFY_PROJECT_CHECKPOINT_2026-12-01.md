# ALLIFY project checkpoint — 2026-12-01

Updated: 2026-12-01 (Bangladesh time)

## Verified repository baseline

- Repository: https://github.com/shihabsami40-allify/allify
- Default branch: `main`.
- Verified main head: `3374d2504ab55c88f132481ca214ff71708c5f16` — `Fix seller product spacing and keep save actions visible (#121)`.
- PR #3 is **MERGED** according to live GitHub metadata (merge commit `ca62b4efc4bcd6552ea35c7c04494f9384db7e9c`). Its historical PR body contains stale status text; live metadata is authoritative.
- PR #121 is merged and is the current main head.
- PR #122 remains **OPEN, unmerged**, based on the current main head; GitHub currently reports it mergeable.
- PR #123 remains **OPEN, DRAFT, unmerged**. Its base is current main. The branch comparison reports 17 commits ahead and 0 behind; the PR metadata currently reports `mergeable=false`, so do not mark it ready or merge automatically. Keep it in draft until review and exact-head checks are complete.
- PR #109 remains open but is stale/diverged: 3 commits ahead and 12 behind current main. Its merge base is `deb85b3a0b1535833ee25596b8a78cc1804e354c`. Do not merge it or assume its checkout changes are already on main.
- Main branch protection was last verified as disabled in the 2026-11-30 checkpoint. No branch-protection or ruleset settings were changed in this run.

## Current run improvements — public catalog performance and pagination

Work continued on PR #123 branch:

`perf/allify-site-audit-2026-11-30`

Changes added in this run:

1. Added `src/test/catalog-cache.test.ts` with four cases:
   - simultaneous requests with the same key are deduplicated;
   - successful results are reused until TTL expiry;
   - rejected requests are not cached and can be retried;
   - different cache keys remain isolated.
2. Added `src/lib/catalog-pagination.ts`:
   - defines a consistent 24-product page size;
   - treats Supabase range end indexes as inclusive;
   - fetches one look-ahead row to determine whether another page exists;
   - returns only the 24 visible rows and a `hasMore` flag.
3. Added `src/test/catalog-pagination.test.ts` with four cases, including a 49-product / three-page sequence proving that every product is displayed exactly once without an empty extra page.
4. Updated `src/routes/$page.tsx` to use the shared page helper for initial and subsequent market/search pages. This removes the previous inconsistency where the first page showed 24 products but a later page could append 25.
5. Updated the focused ESLint command to include both catalog helpers and their tests. The existing dependency versions were restored exactly to the main baseline; only the lint file list differs in the final package manifest.

The branch also retains the earlier PR #123 performance work:
- public catalog requests no longer wait for auth-session resolution before catalog rows can render;
- category metadata and selected-category product requests use a 60-second in-memory cache with in-flight request deduplication;
- category browsing avoids an unused initial product batch;
- market/search use bounded range pagination with a stable product-ID tie-breaker.

## Exact-head verification

- Latest code commit before this checkpoint document: `cf6c9862c5010f45a111ed85ba95a486e6c4156e` — `test: lint catalog pagination helper and regression tests`.
- PR #123: https://github.com/shihabsami40-allify/allify/pull/123
- GitHub Actions run [46558508327](https://github.com/shihabsami40-allify/allify/actions/runs/46558508327) — **SUCCESS**:
  - dependency installation passed;
  - ESLint passed;
  - application build passed;
  - Vitest: **10 test files, 114 tests passed**.
- Exact-head Vercel Preview deployment [dpl_4fu7kM1HGEbCx4ZHf7AuaWx6Secf](https://vercel.com/allify/allify-chattogram/4fu7kM1HGEbCx4ZHf7AuaWx6Secf) — **READY**:
  - Preview URL: https://allify-chattogram-jmzb6s223-allify.vercel.app
  - source branch: `perf/allify-site-audit-2026-11-30`
  - source commit: `cf6c9862c5010f45a111ed85ba95a486e6c4156e`.
- A previous intermediate Preview at commit `00600059e4816c02eca46eec3d42831ffa846b3e` failed dependency installation because an intermediate package manifest edit changed two Radix version ranges to unavailable versions. The package manifest was restored from the main baseline and the final Vercel build reports 561 installs checked with no changes; the exact latest Preview is READY. Do not treat that intermediate failure as the current head's result.
- Direct web-page access to the current Preview's `/market` and `/search?q=phone` paths was unavailable through the browser integration in this run. READY is verified, but interactive browser QA and Bangladesh mobile-network timing measurements remain outstanding.

## Main CI and Production deployment observations

- Main head `3374d2504ab55c88f132481ca214ff71708c5f16` has successful GitHub Actions build run [46225348662](https://github.com/shihabsami40-allify/allify/actions/runs/46225348662): dependency installation, ESLint, build and tests passed.
- Main Cloudflare workflow [46225348626](https://github.com/shihabsami40-allify/allify/actions/runs/46225348626) completed, but its `Deploy to Cloudflare Workers` step was **SKIPPED**. Do not claim that this run deployed to Cloudflare.
- Current Vercel Production deployment remains READY:
  - deployment: `dpl_9jfGAhSUsfmMcV2ngSqBELdFyHXP`;
  - domain: https://allify-chattogram.vercel.app;
  - source: main commit `3374d2504ab55c88f132481ca214ff71708c5f16`.
- The Production deployment/alias was not changed.

## Source-of-truth and Production blockers

### Lovable published source

- Project ID: `123f5b35-4f29-4afa-8018-2e20465d2648`.
- Current snapshot: `24740138edea698f794c036b3b126c274fed3d6c`, last edited 2026-11-20.
- Current project state: `needs_attention / out_of_credits`.
- The last verified published checkout remains demo-only and uses local demo-order behavior; GitHub main uses authenticated Supabase `place_order` RPC. Do not overwrite either source or publish without a deliberate source-of-truth decision.

### Configured Production Supabase

- Exact configured Production reference: `htsvvotamlxlkncksssq`.
- Read-only project lookup for this exact ref returned permission denied.
- The accessible projects are `onqadpqdontbdvecnvby` (Allify) and `ltwobqpgxmkeylmpkogq` (allify-test); neither may be substituted for the configured Production project.
- No verified full Production database backup, separate Storage-object export, or restore rehearsal is available.
- Production schema/RLS/grant preflight, live email/redirect verification, and signed-in Buyer/Seller/Admin E2E against the exact Production project remain blocked.
- No Production database or Storage writes, migrations, security changes, backup/restore operations, or project substitutions were performed.

## Remaining work and next safe priorities

1. Continue public catalog pagination/category-cache QA, including fast category switching, no-result searches, and exactly 24/25/48/49 product boundary scenarios.
2. Perform interactive browser QA for `/market`, `/search`, and category selection; capture Lighthouse mobile metrics and real Bangladesh network timings when browser tooling is available.
3. Continue isolated Buyer/Seller/Admin E2E coverage, including mixed-vendor checkout, duplicate retries, cancellation and stock restoration.
4. Expand Seller product creation, category assignment, image upload and store-management QA.
5. Expand Admin seller approval, suspension/removal and order-management authorization tests.
6. Review RLS, Storage policies and role-based access only on an explicitly identified isolated test environment; do not infer Production state from test projects.
7. Review stale PRs #109, #48, #56, #76 and #77 against current main; do not merge automatically.
8. Obtain owner-authorized read-only access to the exact configured Production Supabase project, then verify a full restorable database backup and separate Storage-object export with restore evidence before any Production action.
9. Reconcile Lovable and GitHub only after a deliberate source-of-truth decision and restored Lovable editing access.
10. Consider enabling main branch protection with required CI checks and review; main was last observed unprotected. No repository settings were changed.

## Safety

- No Production database write, migration, Storage mutation, Production deployment/alias change, PR merge, billing/paid-plan change, credential/secret creation or publication, or external customer/vendor contact was performed.
- No credentials or secrets are recorded in this checkpoint.
- Repository-only work can continue without owner action.
- Before Production-specific verification or release, the owner must authorize read-only access to the exact configured Production Supabase project and verify restorable database and Storage backups. Never send credentials in chat.
