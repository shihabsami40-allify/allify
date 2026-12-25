# ALLIFY project checkpoint — 2026-12-25

Updated: 2026-12-25 (Asia/Dhaka)

## Repository and PR state — live verified
- Repository: shihabsami40-allify/allify.
- Default branch head: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
- Candidate branch: `fix/store-banner-full-visibility-2026-12-02`.
- Previous checkpoint: `45f823c7e9df77c7f04ea06dc0f8f9914a95236b`.
- New QA-matrix commit: `8e2539be8d873dc5972df43cb51fdeef68bb7c01`.
- PR #3: closed and merged; live GitHub API reports merged=true (merged 2026-11-24).
- PR #126: open, draft, unmerged, mergeable=true; current head is `8e2539be8d873dc5972df43cb51fdeef68bb7c01`; 48 commits, 29 changed files.
- PR #123: open, draft, unmerged, mergeable=true; head `972b29149f2cfc0b1d78e0b575df1ad851a390ab`; base is older main `3374d250...`. Full diff reconciliation remains required. Do not merge automatically.

## Exact-head verification
- Previous checkpoint `45f823c7...`: GitHub Actions pull_request run `51490515167` completed SUCCESS.
- Previous checkpoint combined status: Vercel SUCCESS.
- Previous checkpoint Vercel deployment `dpl_9yfhqFbxJbCQDcEYXHdPeSA8Br3R`: READY, exact source SHA `45f823c7...`.
- QA matrix commit `8e2539be...`: no GitHub Actions workflow run returned yet for push or pull_request at time of checkpoint.
- Combined status for `8e2539be...`: Vercel pending.
- Vercel deployment `dpl_DM9g71Wh2FKeHaVsWJMTYgpK3EAQ`: BUILDING; Preview URL https://allify-chattogram-bfw2nk2bk-allify.vercel.app. Not yet READY.

## Work completed this run
- Added `docs/ALLIFY_CHECKOUT_ORDER_QA_MATRIX_2026-12-25.md`.
- The matrix defines isolated-environment buyer checkout, idempotency, mixed-vendor separation, stale-price and stock validation, cancellation/stock restoration, seller/admin authorization, accessibility, responsive checks, and explicit release gates.
- The document explicitly states that it is a test plan, not evidence of executed/passing tests.
- No Production data or customer/vendor accounts were used.

## Remaining priorities
1. Execute the QA matrix in an isolated non-Production environment with disposable test accounts and products.
2. Verify server-side order creation independently validates current product ownership, price, stock, and idempotency.
3. Verify cancellation restores inventory exactly once.
4. Seller product/profile/media and Admin authorization E2E.
5. Mobile/desktop accessibility and responsive browser QA.
6. Reconcile PR #123's catalog cache/pagination changes against current main without changing its base or merging automatically.
7. Diagnose Cloudflare only from exact build logs and exact-head checks.

## Source-of-truth and Production blockers
- Configured Production Supabase ref is exactly `htsvvotamlxlkncksssq`; owner-authorized read-only access is unavailable.
- Do not substitute `onqadpqdontbdvecnvby` or `ltwobqpgxmkeylmpkogq`; neither is configured Production.
- No verified restorable full Production database backup, separate Storage-object export, or successful restore rehearsal is established.
- Lovable-published source materially differs from the GitHub candidate; do not overwrite or reconcile by assumption. Prior verified snapshot was `24740138edea698f794c036b3b126c274fed3d6c`, with workspace out of credits; current live status not re-verified in this run.
- Cloudflare detailed dashboard build logs require owner-authorized log export or connector access before diagnosis.

## Safety
- Repository-only documentation change and read-only checks.
- No Production database/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, or external customer/vendor contact.
- No credentials or secrets recorded.
