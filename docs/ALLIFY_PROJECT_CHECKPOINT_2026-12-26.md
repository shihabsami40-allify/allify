# ALLIFY project checkpoint — 2026-12-26

Updated: 2026-12-26 (Asia/Dhaka)

## Live repository state
- Repository: shihabsami40-allify/allify (public).
- Default branch: `main`; current main SHA: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
- Candidate branch: `fix/store-banner-full-visibility-2026-12-02`.
- Candidate head (PR #126): `ef3add9858dc9281b08e453b79e387ac045acd8d`.
- Repository pushed_at: 2026-12-25T02:21:24Z.
- PR #3: closed and merged; live API merged=true, merged 2026-11-24. Do not rely on stale PR-body prose that says open.
- PR #126: open, draft, unmerged, mergeable=true; head `ef3add9858dc9281b08e453b79e387ac045acd8d`.
- PR #123: open, draft, unmerged, mergeable=true; head `972b29149f2cfc0b1d78e0b575df1ad851a390ab`; base SHA `3374d2504ab55c88f132481ca214ff71708c5f16` is behind current main `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`. Reconcile before any merge; do not merge automatically.

## Exact-head CI and Preview
- Candidate head `ef3add9858dc9281b08e453b79e387ac045acd8d`: GitHub Actions run `51708642992`, completed SUCCESS on 2026-12-25T02:21:29Z.
- QA matrix commit `8e2539be8d873dc5972df43cb51fdeef68bb7c01`: GitHub Actions run `51708607535`, completed SUCCESS.
- Exact-head Vercel Preview deployment `dpl_B5Jdiv91tYd6PcN1yG7dzVg3uMEU`: READY; source SHA exactly `ef3add9858dc9281b08e453b79e387ac045acd8d`.
- Preview URL: https://allify-chattogram-awbjvdul3-allify.vercel.app
- Vercel Preview is not Production and does not establish Cloudflare readiness.

## QA matrix status — important distinction
- `docs/ALLIFY_CHECKOUT_ORDER_QA_MATRIX_2026-12-25.md` exists and defines Buyer Checkout, Order Lifecycle, Seller/Admin authorization, accessibility and responsive scenarios.
- The matrix is a test plan only. No cases are claimed PASS or executed in this checkpoint.
- Executing the matrix requires an isolated non-Production environment with disposable test accounts/products and an authorized test login. The configured Production Supabase project must not be used.
- Release gate remains closed until critical stale-price/stock, idempotency, mixed-vendor, cancellation/stock restoration and authorization cases have actual evidence.

## Remaining engineering priorities
1. Run QA matrix in an isolated non-Production environment; record commit, environment identifier, browser/device and PASS/FAIL/BLOCKED per case, without secrets or customer data.
2. Inspect order creation implementation for server-side current price, product ownership, stock and idempotency enforcement; add targeted tests where the existing implementation supports deterministic isolated tests.
3. Verify cancellation restores stock exactly once.
4. Verify Seller product ownership and Admin authorization.
5. Reconcile PR #123 catalog caching/pagination changes against current main without changing PR base or merging.
6. Perform mobile/desktop accessibility and responsive QA.
7. Diagnose Cloudflare only with exact build logs; older failures are not evidence of current-head failure.

## Production/source-of-truth blockers
- Configured Production Supabase ref is exactly `htsvvotamlxlkncksssq`; owner-authorized read-only access is unavailable.
- Do not substitute `onqadpqdontbdvecnvby` or `ltwobqpgxmkeylmpkogq`; neither is configured Production.
- No verified restorable full Production database backup, separate Storage-object export, or successful restore rehearsal is established.
- Lovable-published source materially differs from GitHub candidate; no source overwrite/reconciliation by assumption.
- Cloudflare detailed dashboard build logs require owner-authorized log export or connector access.

## Safety
- This checkpoint records read-only GitHub/Vercel verification and repository documentation only.
- No Production database/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, or external customer/vendor contact.
- No credentials or secrets recorded.
