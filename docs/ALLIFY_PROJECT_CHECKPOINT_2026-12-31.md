# ALLIFY engineering checkpoint — 2026-12-31

Updated: 2026-12-31

## Verified repository state
- Repository: `shihabsami40-allify/allify`; default branch: `main`.
- Main HEAD: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
- Candidate branch: `fix/store-banner-full-visibility-2026-12-02`.
- Candidate HEAD at run start: `c40802928035f47c140b54ff1fbd463faed21d73`.
- PR #3: CLOSED and MERGED (live GitHub API).
- PR #126: OPEN, DRAFT, unmerged; head `c40802928035f47c140b54ff1fbd463faed21d73`; base `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`; mergeable true at lookup.
- PR #123: OPEN, DRAFT, unmerged; head `972b29149f2cfc0b1d78e0b575df1ad851a390ab`; base `3374d2504ab55c88f132481ca214ff71708c5f16`, older than current main. Reconcile before readiness decision.

## Checkout helper review
- Reviewed `src/lib/checkout-request.ts` and `src/test/checkout-request.test.ts` at candidate HEAD.
- Current helper includes a crypto-aware request-ID factory and in-memory fallback; the tests cover absent Web Crypto and storage failure.
- Important provenance correction: the current branch history shows candidate HEAD `c4080292` directly parented by `086d93b4`. The previously cited code commit `c5798b04` is not present in this branch's reachable parent history and must not be treated as verified branch evidence.
- No new application-code modification was made in this run; this checkpoint records verified state and corrects provenance.

## CI and Preview evidence
- Exact-head GitHub Actions run for `c40802928035f47c140b54ff1fbd463faed21d73`: run `52666344874`, completed SUCCESS.
- Run URL: https://github.com/shihabsami40-allify/allify/actions/runs/52666344874
- Exact-head Vercel Preview: READY.
- Deployment: `dpl_4NsEPwYaCjpLa5kPTWeLZjBMPkLG`.
- Preview: https://allify-chattogram-a1fj8y5go-allify.vercel.app
- Inspector: https://vercel.com/allify/allify-chattogram/4NsEPwYaCjpLa5kPTWeLZjBMPkLG
- Production deployment and alias were not changed.

## Remaining work
1. Browser-level lost-response/reload/retry QA: same payload must reuse the key; changed payload must rotate it.
2. Test concurrent server-side idempotency, stale-price/stock races, mixed-vendor order separation, and exactly-once cancellation stock restoration.
3. Complete Seller ownership and Admin authorization E2E.
4. Complete mobile/desktop accessibility and visual QA.
5. Reconcile PR #123 against current main; investigate PR #126 mergeability changes before any readiness decision.

## Blockers and safety
- Configured Production Supabase ref is exactly `htsvvotamlxlkncksssq`; owner-authorized read-only access is unavailable. Do not substitute another project.
- No verified full Production database backup, separate Storage-object export, or restore rehearsal is available.
- Lovable published source differs from GitHub candidate; do not overwrite either source automatically.
- Production DB/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, and external customer/vendor contact remain prohibited.
- No credentials, secrets, tokens, or customer data recorded.
