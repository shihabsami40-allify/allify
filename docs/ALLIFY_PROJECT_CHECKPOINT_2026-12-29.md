# ALLIFY project checkpoint — 2026-12-29

Updated: 2026-12-29 (Asia/Dhaka)

## Run-start verification
- Repository: `shihabsami40-allify/allify`; default branch: `main`.
- Latest default-branch commit search still returns `4dc4860b4dfbee79d90e2d039f0d83f20705acd8` (2026-12-01).
- Candidate branch: `fix/store-banner-full-visibility-2026-12-02`.
- Candidate PR #126: OPEN, DRAFT, unmerged, mergeable=true; live head is `7dd2d0e33810f81ae8b1aa7984918a7804a9b015`, 62 commits, 36 changed files.
- PR #3: CLOSED and MERGED (live metadata; PR description has stale contradictory prose).
- PR #123: OPEN, DRAFT, unmerged, mergeable=true; its recorded base/source verification is stale and needs reconciliation.
- Vercel exact-head deployment for prior checkpoint `80c7d6ee`: READY at https://allify-chattogram-1nd2qet5x-allify.vercel.app (deployment `dpl_9Agx1hbt17EzvhDiwrTfkFK1J2ck`).
- Prior exact-head GitHub Actions run for `80c7d6ee`: SUCCESS, run `52211681176` (pull_request event). No push-event run returned.

## Work completed in this run
- Reviewed checkout retry helper and its six tests.
- Identified an uncovered restricted-browser case: `crypto.subtle.digest` may be unavailable or throw, causing request-ID generation to reject before the in-memory fallback can run.
- Updated `src/lib/checkout-request.ts`: fingerprint hashing now returns null when Web Crypto is unavailable; in that case the helper avoids writing any checkout fingerprint to sessionStorage and returns a fresh ID for the caller's existing in-memory fallback.
- Added a regression test verifying no sessionStorage persistence occurs when hashing is unavailable.
- Commits:
  - helper hardening: `fa4c434aa6f4ef7efa1a26c95a48d68a8ab5b9f5`
  - regression test: `7dd2d0e33810f81ae8b1aa7984918a7804a9b015`

## Verification for this run
- Prior checkpoint head `80c7d6ee`: GitHub Actions run `52211681176` SUCCESS; Vercel deployment `dpl_9Agx1hbt17EzvhDiwrTfkFK1J2ck` READY.
- New code head `7dd2d0e3`: pull_request workflow lookup returned no run at lookup time; combined status showed Vercel pending.
- Exact-head Vercel deployment `dpl_5h7BYjqhHaqvztN7hNt2tdRNP1gQ` was QUEUED at lookup time; do not claim the new changes passed CI or Preview.
- New checkpoint commit will trigger a further deployment; exact-head checks remain required.

## Remaining work
- Execute CI for the latest candidate head and verify Vercel READY.
- Browser-level lost-response/reload/retry test with identical request payload; verify changed payload gets a new ID.
- Verify server-side idempotency remains authoritative under concurrent requests.
- Stale-price/stock race, mixed-vendor order separation, exactly-once cancellation stock restoration.
- Seller ownership and Admin authorization E2E.
- Mobile/desktop accessibility and visual QA.
- Reconcile PR #123 against current main before any readiness decision.

## Blockers and safety
- Configured Production Supabase ref is exactly `htsvvotamlxlkncksssq`; owner-authorized read-only lookup remains unavailable.
- Do not substitute any other Supabase project.
- No verified full Production database backup, separate Storage-object export, or restore rehearsal is available.
- Lovable published source materially differs from GitHub candidate; prior checkpoint records workspace out-of-credits. No source overwrite/reconciliation performed.
- No Production DB/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation/publication, or external customer/vendor contact.
- No credentials, secrets, tokens, or customer data recorded.
