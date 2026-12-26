# ALLIFY project checkpoint — 2026-11-29

Updated: 2026-11-29 (Bangladesh time)

## Live repository baseline

- Repository: https://github.com/shihabsami40-allify/allify
- Default branch: `main`.
- Latest verified main head at this run: `deb85b3a0b1535833ee25596b8a78cc1804e354c` — `fix: restore compact original purple homepage hero`.
- Main branch protection is disabled: GitHub branch metadata reports `protected: false`. No protection/ruleset setting was changed.
- PR #3 is **MERGED** according to live GitHub metadata (merge commit `ca62b4efc4bcd6552ea35c7c04494f9384db7e9c`). Its historical PR body still contains stale text saying it is open; live metadata is authoritative.
- PR #81 is **MERGED** (password-reset feedback privacy).
- PRs #103, #104, #105 and #106 are **MERGED**; they cover the mobile three-column product grid and final purple/gold branding across the homepage, shared pages and dedicated category route.
- New PR #109 is **OPEN and mergeable**, based on current main after synchronizing the branch with the latest homepage commit.
- Older open PRs include #48, #54, #55, #56, #6, #76 and #77. Do not merge these automatically. PR #48 is the stale cart-order idempotency candidate superseded by the fresh main-based PR #109; PR #77 duplicates the password-reset feature already merged through PR #81.

## Current run improvement — checkout idempotency

### Verified issue

The current GitHub main checkout handler in `src/routes/$page.tsx` calls the authenticated `supabase.rpc("place_order", ...)` with a client-generated `p_request_id`. Before this run, the client request fingerprint was built directly from `cart.map(...)`, so merely reordering the same cart lines produced a different fingerprint and could create a new idempotency request ID on retry.

### Implemented fix

Branch: `fix/checkout-idempotency-order-independent-2026-11-29`

- Added `src/lib/checkout-fingerprint.ts` with a deterministic checkout fingerprint helper.
- The helper sorts a copied list of `product_id` and `quantity` pairs; it does not mutate the cart or change the actual RPC payload order.
- Buyer identity, recipient, phone, delivery area, address, note and saved-address preference remain part of the fingerprint.
- Updated `src/routes/$page.tsx` to use the helper.
- Added `src/test/checkout-fingerprint.test.ts` for cart reordering, product/quantity changes, all checkout identity fields and input immutability.
- Added the helper and test to the focused ESLint command in `package.json`.

The first CI attempt on the initial code commit found two Prettier formatting issues in the new test. Both were corrected. The branch was then synchronized with current main using a non-destructive two-parent merge commit; no main files were overwritten.

## Exact PR and verification evidence

- PR: https://github.com/shihabsami40-allify/allify/pull/109
- Code commit: `f579a63e7ace852e3518a3dcb41d9fa8969454f5`.
- Latest branch head after syncing current main: `596011c42c765bdce689bf27caccb5f46833a88d`.
- Final GitHub Actions run: https://github.com/shihabsami40-allify/allify/actions/runs/46216349275 — **SUCCESS**.
  - Dependency installation: passed.
  - ESLint: passed.
  - Application build: passed.
  - Vitest: **9 test files, 116 tests passed**.
- Initial formatting-only failure: https://github.com/shihabsami40-allify/allify/actions/runs/46216218006 — corrected before the final successful run.
- Exact-head Vercel Preview: https://allify-chattogram-96of0hcvi-allify.vercel.app
- Preview deployment: `dpl_5TxRjFg1TTcS9kDXVqoTY3wHQpiC` — **READY** for head `596011c42c765bdce689bf27caccb5f46833a88d`.
- Vercel Preview Comments check: SUCCESS.
- PR #109 remains unmerged. No merge was performed.

## Main and deployment status observed

- Main head: `deb85b3a0b1535833ee25596b8a78cc1804e354c`.
- Current Vercel Production deployment observed READY: `dpl_CWt5qhV5yNMqATGSfhrYvTKJ3rcu`, built from main commit `deb85b3a0b1535833ee25596b8a78cc1804e354c`.
- Existing Production aliases were read only; this run did not change aliases or deploy to Production.
- Main GitHub Actions `build` and `deploy` checks were successful. The Cloudflare `allifychattogram` build check was still in progress when recorded; do not infer a completed Cloudflare deployment from Vercel status.

## Lovable / GitHub source-of-truth reconciliation

Lovable project:
- Project ID: `123f5b35-4f29-4afa-8018-2e20465d2648`.
- Published snapshot: `24740138edea698f794c036b3b126c274fed3d6c`.
- Last edited: 2026-11-20.
- Current agent status: `needs_attention / out_of_credits`.

Read-only inspection of Lovable `src/components/marketplace/checkout-view.tsx` and `cart-view.tsx` confirms that its published checkout is demo-only: it uses `demoCheckoutAllowed`, creates a `DEMO-` order through `addDemoOrder`, clears the local cart and stores the order in the browser. It does not call the real `place_order` RPC.

GitHub main is materially different: its buyer checkout uses Supabase Auth and `place_order` with a request ID. Do not overwrite either source automatically. No Lovable edit or publish was attempted.

## Supabase Production access and release gates

- Configured Production Supabase reference remains exactly `htsvvotamlxlkncksssq`.
- Read-only `get_project` for that exact reference returned permission denied.
- The connected Supabase project list contains only `onqadpqdontbdvecnvby` (Allify) and `ltwobqpgxmkeylmpkogq` (allify-test). Neither is the configured Production project; neither was substituted.
- No verified restorable full Production database backup, separate Storage-object export or restore rehearsal is available.
- Production schema/RLS/grant preflight, live email/redirect verification and signed-in Buyer/Seller/Admin E2E against the configured Production project remain blocked.
- No Production database write, migration, Storage mutation, Production deployment/alias change, PR merge, billing change, credential/secret creation or publication, or external customer/vendor contact was performed.
- No credentials or secrets are recorded here.

## Remaining work and next safe priorities

1. Continue checkout/order lifecycle regression coverage (duplicate retries, mixed-vendor cart, cancellation and stock restoration) on an authorized isolated test environment.
2. Complete signed-in Buyer, Seller and Admin E2E, including seller product/image upload and admin approval/removal authorization.
3. Complete accessibility and keyboard/screen-reader QA for the current mobile category, product and checkout flows.
4. Review open legacy PRs against current main and close/retarget only when explicitly safe; do not merge stale branches automatically.
5. Reconcile Lovable and GitHub deliberately only after owner-approved source-of-truth choice and restored Lovable editing access.
6. Obtain owner-authorized read-only access to the exact configured Production Supabase project, then verify full database and Storage backups plus restore evidence before any Production action.
7. Review enabling main branch protection with required successful CI and review; current main is unprotected.

## Safety

Continue repository-only work while Production access/backup gates remain uncleared. Never treat a Vercel Preview as Production, never substitute another Supabase project, and never apply SQL/migrations or change Production aliases under this checkpoint.
