# ALLIFY project checkpoint — 2026-12-28

Updated: 2026-12-28 (Asia/Dhaka)

## Run-start source-of-truth checks
- Repository: `shihabsami40-allify/allify`; default branch: `main`; repository is public and current connector reports push permission.
- Latest default-branch commit found by GitHub commit search: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8` (2026-12-01).
- Candidate branch: `fix/store-banner-full-visibility-2026-12-02`.
- Run-start candidate checkpoint reference was `4b79b3b81720a9cbbe7312bbf1ad0e6f9bad3ae2`; exact-head Vercel Preview deployment `dpl_E46x4ziVTZHA3AACGVUxssZDpRPY` was READY.
- PR #3: closed and merged; live issue API reports merged_at 2026-11-24T04:36:27Z. Its body contains stale text claiming open; use live state.
- PR #126: open and draft; issue API updated 2026-12-28. Its description is stale and does not reflect the newer checkout commits; no merge performed.
- PR #123: open and draft. Its description records a base from 2026-11-29 and remains stale; source reconciliation is still required before considering it.
- Latest main commit search returned `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`; no newer default-branch commit was returned.

## Previous checkpoint verification
- Previous checkpoint document `docs/ALLIFY_PROJECT_CHECKPOINT_2026-12-27.md` records checkpoint `0d9f5607b3954f6c81a966e59477c633a8ea76f3`.
- For `0d9f5607...`, GitHub push and PR workflow-run lookups returned no runs. Combined status returned Vercel SUCCESS.
- Exact-head Vercel deployment `dpl_5MLC1Zt4cGshBQwuc7MDhtYcug1D` was verified READY, source SHA `0d9f5607...`, preview URL https://allify-chattogram-mz9wjdzc3-allify.vercel.app.
- The candidate branch had advanced to `4b79b3b8...` by the next run, with deployment `dpl_E46x4ziVTZHA3AACGVUxssZDpRPY` READY, URL https://allify-chattogram-hidv4gutm-allify.vercel.app.

## Work completed in this run
- Inspected candidate branch files `src/lib/cart-validation.ts`, `src/test/cart-validation.test.ts`, `src/lib/order-transitions.ts`, `src/test/order-transitions.test.ts`, and checkout handler in `src/routes/$page.tsx`.
- Found that checkout idempotency request ID was held only in a React ref. Reloading after an uncertain network outcome could generate a new request ID and bypass server-side deduplication.
- Added `src/lib/checkout-request.ts`: reuses a request ID for the same checkout fingerprint across reloads using sessionStorage; stores only a SHA-256 fingerprint and the opaque request ID, not the raw phone/address payload; malformed/unavailable storage degrades to an in-memory fallback.
- Updated checkout caller to reuse the ID for identical payloads, retain the in-memory ID when sessionStorage is unavailable, and clear the matching stored ID only after successful RPC completion.
- Added `src/test/checkout-request.test.ts` with six cases: same-fingerprint reload reuse, changed fingerprint, stale completion not clearing newer request, success cleanup, storage failure fallback, and malformed stored data.
- Commits on candidate branch:
  - helper: `eda8a47afac8dd3e2d71dcc0a07a9b480702aed7`
  - tests: `58719198216fb7ce22b481cbf3b1547b124b1197`
  - checkout integration: `6995b506cddddbebc72f9383709698ed542c41c9`
  - storage-unavailable in-memory retry fix: `787a71116463571c74a20304b13cc4cd28a2ebfb`
- Latest exact commit was fetched from GitHub and its diff confirmed the in-memory fallback retains the same key during retries when sessionStorage is inaccessible.

## Exact-head CI and Preview for latest code
- Latest code commit: `787a71116463571c74a20304b13cc4cd28a2ebfb`.
- GitHub Actions push and pull_request workflow lookups returned no workflow runs for this exact SHA at lookup time.
- Combined commit status contains Vercel pending: https://vercel.com/allify/allify-chattogram/3nsExfk84FEjTye977E7iN87LBcT
- Exact-head Vercel Preview deployment `dpl_3nsExfk84FEjTye977E7iN87LBcT` is BUILDING at last poll, URL https://allify-chattogram-8mgdoiu2k-allify.vercel.app.
- Do not claim CI or Preview success until exact-head results are observed.

## QA limitations and remaining work
- The six new Vitest cases are committed but have not yet been executed by GitHub Actions in this run.
- Need verify Prettier/ESLint formatting and run full install/lint/build/Vitest through CI when a workflow run is available.
- Need browser/network fault-injection test: submit request, simulate lost response, reload, retry same payload, and confirm same request ID; then change one payload field and confirm a new ID.
- Server-side RPC idempotency remains the authoritative duplicate-order guard; client persistence is supplementary.
- Still pending: stale-price and stock race tests, mixed-vendor separation, cancellation exactly-once stock restoration, seller ownership, admin authorization, mobile/desktop accessibility, and PR #123 source reconciliation.

## Blockers and safety
- Configured Production Supabase ref is exactly `htsvvotamlxlkncksssq`; owner-authorized read-only access remains unavailable.
- Do not substitute refs `onqadpqdontbdvecnvby` or `ltwobqpgxmkeylmpkogq`.
- No verified restorable full Production database backup, separate Storage export, or restore rehearsal is established.
- Lovable published source materially differs from GitHub candidate; workspace is out of credits. No overwrite/reconciliation performed.
- Cloudflare detailed build logs require owner-authorized log export or connector access.
- No Production DB/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, or external customer/vendor contact.
- No credentials, secrets, tokens, or customer data recorded.


## Follow-up commit after initial checkpoint
- Test cleanup commit: `adea773641916f3ca6547af8500f62f3a7718277`; removed an unused Vitest import and formatted the new tests.
- The latest candidate head is now `adea773641916f3ca6547af8500f62f3a7718277`.
- Exact-head CI and Vercel Preview must be checked again for this final SHA; previous BUILDING/pending evidence for `fed2fbc...` does not establish the status of this later commit.
