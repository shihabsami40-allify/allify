# ALLIFY project checkpoint — 2026-12-27

Updated: 2026-12-27 (Asia/Dhaka)

## Live source state at run start
- Repository: `shihabsami40-allify/allify`; default branch `main`.
- Main SHA: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
- Candidate branch: `fix/store-banner-full-visibility-2026-12-02`.
- Candidate SHA at run start: `8fd5f6aadbafd75155855e837a90d120927c03ac`.
- PR #3: closed and merged; live API confirms merged=true (2026-11-24). Its old body text saying open is stale.
- PR #126: open, draft, unmerged; head at run start `8fd5f6aadbafd75155855e837a90d120927c03ac`; mergeable=true at lookup.
- PR #123: open, draft, unmerged; head `972b29149f2cfc0b1d78e0b575df1ad851a390ab`; base SHA `3374d2504ab55c88f132481ca214ff71708c5f16` is behind current main `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`. Reconcile before review/merge; do not merge automatically.

## Exact-head verification at run start
- Candidate SHA `8fd5f6aadbafd75155855e837a90d120927c03ac`: GitHub Actions PR run `51883248902`, completed SUCCESS (2026-12-27 lookup).
- Exact-head Vercel Preview deployment `dpl_GcXub4w3Aa6Kn62VSVuBbA2UzLu4`: READY; source SHA exactly `8fd5f6aadbafd75155855e837a90d120927c03ac`.
- Preview URL: https://allify-chattogram-7xgmawsm5-allify.vercel.app
- This is Preview only; it does not establish Production or Cloudflare readiness.

## Work completed in this run
- Read-only inspected `drizzle/migrations/0021_idempotent_checkout_requests.sql` and `drizzle/migrations/0033_product_only_checkout_pricing.sql`.
- Added `docs/ALLIFY_CHECKOUT_RPC_SECURITY_REVIEW_2026-12-27.md` in commit `f79347ac9aefd8db151daffd87b63ba8bf472817`.
- Review records source-level behavior of the request-id overload, row locking/current DB price/stock checks, and the legacy overload's earlier EXECUTE revoke. It explicitly states that deployed ACLs/migration history and concurrency/rollback behavior still require isolated database verification.
- No SQL was executed and no database state was read or changed.

## QA and release status
- `docs/ALLIFY_CHECKOUT_ORDER_QA_MATRIX_2026-12-25.md` remains a plan, not executed evidence.
- No Buyer/Seller/Admin E2E cases are claimed PASS.
- Critical release gates remain: stale-price, stock race, idempotency/concurrency, mixed-vendor separation, cancellation exactly-once stock restoration, seller ownership and admin authorization.
- Next safe engineering task: add deterministic isolated tests for pure client/cart and order helpers where they can prove behavior without a live database; then inspect the RPC caller for request-ID persistence/retry semantics. Do not claim server-side behavior tested from unit tests.

## Source-of-truth and access blockers
- Configured Production Supabase ref is exactly `htsvvotamlxlkncksssq`; owner-authorized read-only access remains unavailable.
- Do not substitute refs `onqadpqdontbdvecnvby` or `ltwobqpgxmkeylmpkogq`.
- No verified restorable full Production database backup, separate Storage-object export, or restore rehearsal is established.
- Lovable-published source materially differs from the GitHub candidate; no overwrite or assumed reconciliation.
- Detailed Cloudflare dashboard build logs require owner-authorized log export or connector access.

## Safety
- Repository-only documentation and read-only source review.
- No Production DB/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, or external customer/vendor contact.
- No credentials, secrets, tokens, or customer data recorded.


## Post-commit verification — 2026-12-27
- Security review commit: `f79347ac9aefd8db151daffd87b63ba8bf472817`.
- Checkpoint commit: `0d9f5607b3954f6c81a966e59477c633a8ea76f3`; candidate branch now points to this SHA.
- PR #126 remains OPEN and DRAFT; latest live metadata after the two documentation commits reports mergeable=false. Do not merge; inspect/reconcile if mergeability remains false.
- No GitHub Actions run was returned for the exact new checkpoint SHA at verification time; combined commit status reports Vercel pending. Earlier parent SHA `8fd5f6aadbafd75155855e837a90d120927c03ac` had PR CI run `51883248902` SUCCESS.
- Exact checkpoint-head Preview deployment `dpl_5MLC1Zt4cGshBQwuc7MDhtYcug1D` is BUILDING at last poll, URL https://allify-chattogram-mz9wjdzc3-allify.vercel.app. Build logs show the correct commit cloned and dependency install completed; Vite client build had started. Do not claim READY until confirmed.
- Next run must recheck exact-head Actions and Vercel status, then continue with isolated deterministic tests or inspect checkout caller request-ID/retry handling.
