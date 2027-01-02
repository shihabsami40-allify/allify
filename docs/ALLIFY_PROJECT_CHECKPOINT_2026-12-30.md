# ALLIFY engineering checkpoint — 2026-12-30

Updated: 2026-12-30

## Run-start live verification
- Repository: `shihabsami40-allify/allify`; default branch: `main`.
- Main head remains `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
- Candidate branch: `fix/store-banner-full-visibility-2026-12-02`.
- PR #3: CLOSED and MERGED according to live GitHub pull-request metadata. Its description contains stale contradictory text; trust the live metadata, not that stale prose.
- PR #126: OPEN, DRAFT, unmerged; head before this checkpoint was `086d93b46560a3e6920039b23aeb7fa76f06103a`; mergeable=false at latest lookup. Do not merge.
- PR #123: OPEN, DRAFT, unmerged; head `972b29149f2cfc0b1d78e0b575df1ad851a390ab`; base SHA `3374d2504ab55c88f132481ca214ff71708c5f16`, which is behind current main `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`. Reconcile before any readiness decision.

## Work completed in this run
- Reviewed the current checkout request helper and its regression tests.
- Found a remaining restricted-browser failure: when Web Crypto is entirely absent, the helper's default ID factory still called `crypto.randomUUID()`, so the previously added hash fallback could still reject before the in-memory path.
- Updated `src/lib/checkout-request.ts` with a default request-ID generator that uses `crypto.randomUUID()` when available and a timestamp/random idempotency identifier when unavailable. These IDs are idempotency identifiers, not authentication secrets.
- Added a regression test that stubs the global crypto API as unavailable and verifies that a request ID is still generated.
- Commits:
  - Code fix: `c5798b04cabcb757ee7130e105bcc277f53a6897`
  - Regression test: `086d93b46560a3e6920039b23aeb7fa76f06103a`

## CI and Preview evidence
- Previous candidate `31f5e6fe9daec424d0706c24860836f407bd02f1`: GitHub Actions pull_request run `52435569462`, completed SUCCESS.
- Exact-head Vercel Preview for `31f5e6fe`: READY, deployment `dpl_AEQxmdEZQUwWn7FRA8qUqsqQp2Fj`, URL https://allify-chattogram-dc99mote8-allify.vercel.app.
- Latest code/test head `086d93b4`: GitHub Actions pull_request and push lookups returned no workflow run and combined status returned no statuses at lookup time. Do not claim latest tests passed.
- Vercel deployment for code commit `c5798b04`: BUILDING, deployment `dpl_BSZHg3EtyogiqyuHx6LR3gfTn9Rk`.
- Vercel deployment for test commit `086d93b4`: QUEUED, deployment `dpl_G6963VFsx8VSGrUvWfCt8BdWa2j2`.
- Older Preview for `31f5e6fe` is a separate earlier candidate; it does not validate the new changes.

## Remaining work
1. Recheck CI for the latest candidate and verify the exact-head Preview reaches READY.
2. Execute browser-level lost-response/reload/retry QA and verify same-payload key reuse and changed-payload key rotation.
3. Test concurrent server-side idempotency, stale-price/stock races, mixed-vendor order separation, and exactly-once cancellation stock restoration.
4. Complete Seller ownership and Admin authorization E2E.
5. Complete mobile/desktop accessibility and visual QA.
6. Reconcile PR #123 against current main before any readiness decision.

## Blockers and safety
- Configured Production Supabase ref is exactly `htsvvotamlxlkncksssq`; owner-authorized read-only access remains unavailable. Do not substitute another project.
- No verified full Production database backup, separate Storage-object export, or restore rehearsal is available.
- Lovable published source materially differs from GitHub candidate; prior checkpoint records the workspace was out of credits. Do not overwrite either source automatically.
- Production DB/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, and external customer/vendor contact remain prohibited.
- No credentials, secrets, tokens, or customer data recorded.
