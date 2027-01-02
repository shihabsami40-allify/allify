# ALLIFY Project Checkpoint — 2026-12-02

Updated: 2026-12-02 (Bangladesh time)

## Verified repository baseline

- Repository: https://github.com/shihabsami40-allify/allify
- Default branch: `main`.
- Verified main head: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8` — `Fix full-cover banners in store directory cards (#125)`.
- PR #3 is **MERGED** according to live GitHub metadata. Its historical PR body contains stale status text; live metadata is authoritative.
- PR #125 is **MERGED** and is the current main head.
- Main branch metadata reports `protected: false`; no branch-protection setting was changed.
- Main exact-head checks on `4dc4860b4dfbee79d90e2d039f0d83f20705acd8` are successful:
  - GitHub Actions build [46577888294](https://github.com/shihabsami40-allify/allify/actions/runs/46577888294) — SUCCESS.
  - GitHub Actions deploy workflow [46577888228](https://github.com/shihabsami40-allify/allify/actions/runs/46577888228) — SUCCESS.
  - Cloudflare Workers Builds: `allify` [142405612323](https://github.com/shihabsami40-allify/allify/runs/142405612323) — SUCCESS.
  - Cloudflare Workers Builds: `allifychattogram` [142405190681](https://github.com/shihabsami40-allify/allify/runs/142405190681) — SUCCESS.
- Current Vercel Production deployment is READY:
  - Deployment: `dpl_j442GeWeGEdvawFvwpsdjHQzyVVE`.
  - Source: main commit `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
  - Production domain: https://allify-chattogram.vercel.app
  - No Production alias or deployment was changed in this run.

## Current run improvement — complete seller banners at every aspect ratio

Branch: `fix/store-banner-full-visibility-2026-12-02`

- Added shared `src/components/StoreBannerDisplay.tsx` and reused it in:
  - store directory cards;
  - public seller storefront header;
  - seller dashboard banner preview.
- Uses `object-contain` so portrait, square, and extra-wide uploads remain fully visible rather than being cropped.
- Keeps compact, bounded responsive heights. Unused space is filled with the ALLIFY purple/gold gradient, so portrait images do not expand the directory cards.
- Uses one foreground image per surface (no second blurred image request), lazy-loads directory-card images, and supplies a themed fallback when a banner is absent.
- Updated the seller-facing preview explanation to match the actual presentation.
- Added `src/test/store-banner-display.test.tsx` with four tests for full-image fit, responsive frame sizing, lazy/eager loading, and missing-banner fallback.
- Added the component and test to the focused ESLint command.

## Exact code-head verification

- Initial implementation commit: `4d77207e4c8a961bb2c1380e41350973555f057f`.
- Formatting correction commits: `8a35543aba3902f8b6bbda8120d6d4729293b8e6` and `d9748550cb73e337b17507ebcdbbbfd3258b2e57`.
- Latest code head: `d9748550cb73e337b17507ebcdbbbfd3258b2e57`.
- PR #126: https://github.com/shihabsami40-allify/allify/pull/126 — **OPEN, DRAFT, unmerged, mergeable**.
- Branch comparison against current main: **3 commits ahead, 0 behind**.
- GitHub Actions [46793194976](https://github.com/shihabsami40-allify/allify/actions/runs/46793194976) — **SUCCESS**:
  - dependency installation passed;
  - ESLint passed;
  - application build passed;
  - Vitest: **9 test files, 110 tests passed**, including four new banner tests.
- Exact-head Vercel Preview deployment [dpl_2CUTjxTFMzbrCgSTBGbMkcGmXyXC](https://vercel.com/allify/allify-chattogram/2CUTjxTFMzbrCgSTBGbMkcGmXyXC) — **READY**:
  - Preview URL: https://allify-chattogram-pndcw2oe4-allify.vercel.app
  - source branch: `fix/store-banner-full-visibility-2026-12-02`
  - source commit: `d9748550cb73e337b17507ebcdbbbfd3258b2e57`.
- Vercel Preview Comments check is SUCCESS.
- The first two CI attempts exposed Prettier formatting issues in the new test. Both were corrected before the final successful run.
- Interactive visual inspection using actual portrait, square and wide seller uploads on mobile/desktop remains outstanding; READY confirms deployment, not visual QA.

## Open PR and branch reconciliation

- PR #3: **MERGED**.
- PR #125: **MERGED**.
- PR #126: **OPEN, DRAFT, mergeable**; current banner-display candidate.
- PR #123: **OPEN, DRAFT**; branch is diverged from current main (**18 ahead, 9 behind**). Do not merge automatically; reconcile catalog-performance changes onto current main after reviewing the diff.
- PR #124: **OPEN, DRAFT**; branch is diverged (**2 ahead, 9 behind**) and predates the latest store-card changes. Do not merge automatically.
- PR #122: **OPEN**; branch is diverged (**5 ahead, 9 behind**). Review/reconcile rather than merge its stale branch.
- Older checkout/order branches remain subject to fresh diff review; no PR was merged in this run.

## Source-of-truth and Production blockers

### Lovable published source
- Project: `Allify Chattogram`, ID `123f5b35-4f29-4afa-8018-2e20465d2648`.
- Latest published snapshot: `24740138edea698f794c036b3b126c274fed3d6c`, last edited 2026-11-20.
- Current project state: `needs_attention / out_of_credits`.
- The published checkout remains demo-only; GitHub main uses the authenticated Supabase `place_order` RPC.
- Do not overwrite either source or publish until the source-of-truth decision and authorized editing access are resolved.

### Configured Production Supabase
- Exact configured Production reference: `htsvvotamlxlkncksssq`.
- Both the Supabase project lookup and the alternate Supabase project-list route confirm that this exact project is not accessible to the current connector identity (permission denied).
- Accessible projects are `onqadpqdontbdvecnvby` (Allify, ACTIVE_HEALTHY) and `ltwobqpgxmkeylmpkogq` (allify-test, INACTIVE). Neither is the configured Production project; do not substitute either.
- No verified full Production database backup, separate Storage-object export, or restore rehearsal is available.
- Production schema/RLS/grant preflight, live email/redirect verification, and signed-in Buyer/Seller/Admin E2E against the exact Production project remain blocked.

## Remaining work and next safe priorities

1. Visually inspect the shared banner treatment with real portrait, square and wide seller uploads on mobile and desktop; verify store name/logo/card-height layout remains clear.
2. Continue public catalog pagination/cache QA, fast category switching, no-result searches, and Lighthouse/mobile/network measurements.
3. Expand isolated Buyer E2E coverage: mixed-vendor checkout, duplicate retries, cancellation and stock restoration.
4. Expand Seller QA: product creation/editing, category assignment, image upload and store profile/banner update.
5. Expand Admin QA: seller approval, suspension/removal and order authorization.
6. Review RLS and Storage policies only on an explicitly identified, authorized isolated test project.
7. Reconcile stale PRs against current main; do not merge automatically.
8. Obtain owner-authorized read-only access to the exact configured Production Supabase project, then verify a restorable full database backup and separate Storage-object export with restore evidence before any Production action.
9. Reconcile Lovable and GitHub only after a deliberate source-of-truth decision and restored Lovable editing access.
10. Consider enabling main branch protection with required CI checks and review; no repository settings were changed.

## Safety

- No Production database/Storage writes, migrations, security changes, backup/restore operations, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, or external customer/vendor contact were performed.
- No credentials or secrets are recorded.
- Repository-only work can continue without owner action.
- Before Production-specific verification or release, the owner must authorize read-only access to the exact configured Production Supabase project and verify restorable database and Storage backups.
